import 'server-only';
import axios from 'axios';
import { cacheLife } from 'next/cache';
import type { GithubRepo, GithubContributionDay, GithubProfile } from '../github.types';

type GraphqlResponse = {
  data?: {
    user: {
      name: string | null;
      login: string;
      avatarUrl: string;
      url: string;
      followers: { totalCount: number };
      repositories: {
        totalCount: number;
        nodes: GithubRepo[];
      };
      pinnedItems: { nodes: GithubRepo[] };
      contributionsCollection: {
        contributionCalendar: {
          totalContributions: number;
          weeks: { contributionDays: GithubContributionDay[] }[];
        };
        commitContributionsByRepository: { contributions: { totalCount: number } }[];
        pullRequestContributionsByRepository: { contributions: { totalCount: number } }[];
        issueContributionsByRepository: { contributions: { totalCount: number } }[];
        pullRequestReviewContributionsByRepository: { contributions: { totalCount: number } }[];
      };
    } | null;
  };
  errors?: { message: string }[];
};

const githubGraphql = axios.create({
  baseURL: 'https://api.github.com',
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
});

const PROFILE_QUERY = `
query ($login: String!) {
  user(login: $login) {
    name
    login
    avatarUrl
    url
    followers { totalCount }
    repositories(first: 100, ownerAffiliations: OWNER, isFork: false, privacy: PUBLIC, orderBy: { field: PUSHED_AT, direction: DESC }) {
      totalCount
      nodes {
        name
        description
        url
        stargazerCount
        forkCount
        pushedAt
        isArchived
        primaryLanguage { name color }
      }
    }
    pinnedItems(first: 6, types: REPOSITORY) {
      nodes {
        ... on Repository {
          name
          description
          url
          stargazerCount
          forkCount
          pushedAt
          isArchived
          primaryLanguage { name color }
        }
      }
    }
    contributionsCollection {
      commitContributionsByRepository(maxRepositories: 100) {
        contributions { totalCount }
      }
      pullRequestContributionsByRepository(maxRepositories: 100) {
        contributions { totalCount }
      }
      issueContributionsByRepository(maxRepositories: 100) {
        contributions { totalCount }
      }
      pullRequestReviewContributionsByRepository(maxRepositories: 100) {
        contributions { totalCount }
      }
      contributionCalendar {
        totalContributions
        weeks {
          contributionDays { date contributionCount color contributionLevel }
        }
      }
    }
  }
}`;

function calculateStreak(weeks: GithubContributionDay[][]) {
  const days = weeks.flat().sort((a, b) => a.date.localeCompare(b.date));
  let longest = 0;
  let running = 0;

  for (const day of days) {
    if (day.contributionCount > 0) {
      running += 1;
      longest = Math.max(longest, running);
    } else {
      running = 0;
    }
  }

  let current = 0;
  for (let index = days.length - 1; index >= 0; index -= 1) {
    if (days[index].contributionCount === 0) break;
    current += 1;
  }

  return { current, longest };
}

function sumRepositoryContributions(
  groups: { contributions: { totalCount: number } }[],
) {
  return groups.reduce((total, group) => total + group.contributions.totalCount, 0);
}

function summarizeLanguages(repositories: GithubRepo[]) {
  const languageCounts = new Map<string, { color: string | null; count: number }>();

  for (const repository of repositories) {
    if (!repository.primaryLanguage) continue;
    const existing = languageCounts.get(repository.primaryLanguage.name);
    languageCounts.set(repository.primaryLanguage.name, {
      color: repository.primaryLanguage.color,
      count: (existing?.count ?? 0) + 1,
    });
  }

  const languageEntries = [...languageCounts.entries()].sort((a, b) => b[1].count - a[1].count);
  const totalLanguageRepos = languageEntries.reduce((total, [, value]) => total + value.count, 0);
  return languageEntries.slice(0, 8).map(([name, value]) => ({
    name,
    color: value.color,
    count: value.count,
    percent: totalLanguageRepos > 0 ? Math.round((value.count / totalLanguageRepos) * 100) : 0,
  }));

}

type PublicGithubUser = {
  name: string | null;
  login: string;
  avatar_url: string;
  html_url: string;
  followers: number;
};

type PublicGithubRepo = {
  name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  pushed_at: string;
  archived: boolean;
  fork: boolean;
  language: string | null;
};

const publicLanguageColors: Readonly<Record<string, string>> = {
  TypeScript: '#3178c6',
  Java: '#b07219',
  HTML: '#e34c26',
};

async function fetchPublicGithub<T>(path: string): Promise<{ data: T; hasNextPage: boolean }> {
  const response = await fetch(`https://api.github.com${path}`, {
    headers: { Accept: 'application/vnd.github+json' },
    next: { revalidate: 3600 },
    signal: AbortSignal.timeout(10000),
  });
  if (!response.ok) throw new Error(`GitHub public API returned ${response.status}`);
  return {
    data: await response.json() as T,
    hasNextPage: /rel="next"/.test(response.headers.get('link') ?? ''),
  };
}

async function fetchPublicRepos(userPath: string): Promise<GithubRepo[]> {
  const repositories: GithubRepo[] = [];
  let hasNextPage = true;

  for (let page = 1; hasNextPage; page += 1) {
    const result = await fetchPublicGithub<PublicGithubRepo[]>(
      `${userPath}/repos?type=owner&sort=pushed&direction=desc&per_page=100&page=${page}`,
    );
    hasNextPage = result.hasNextPage;

    for (const repository of result.data) {
      if (repository.fork) continue;
      repositories.push({
        name: repository.name,
        description: repository.description,
        url: repository.html_url,
        stargazerCount: repository.stargazers_count,
        forkCount: repository.forks_count,
        pushedAt: repository.pushed_at,
        isArchived: repository.archived,
        primaryLanguage: repository.language ? {
          name: repository.language,
          color: publicLanguageColors[repository.language] ?? null,
        } : null,
      });
    }
  }
  return repositories;
}

async function fetchPublicGithubProfile(login: string): Promise<GithubProfile> {
  const userPath = `/users/${encodeURIComponent(login)}`;
  const [{ data: user }, repositories] = await Promise.all([
    fetchPublicGithub<PublicGithubUser>(userPath),
    fetchPublicRepos(userPath),
  ]);

  return {
    name: user.name,
    login: user.login,
    avatarUrl: user.avatar_url,
    url: user.html_url,
    followers: user.followers,
    publicRepos: repositories.length,
    totalStars: repositories.reduce((total, repository) => total + repository.stargazerCount, 0),
    languages: summarizeLanguages(repositories),
    activity: null,
    repositories,
    updatedAt: new Date().toISOString(),
  };
}

export async function fetchGithubProfile(): Promise<GithubProfile> {
  'use cache';
  cacheLife('minutes');
  const token = process.env.GITHUB_TOKEN;
  const login = process.env.GITHUB_USERNAME || 'viveksah56';

  if (!token) return fetchPublicGithubProfile(login);

  const { data: json } = await githubGraphql.post<GraphqlResponse>(
    '/graphql',
    { query: PROFILE_QUERY, variables: { login } },
    { headers: { Authorization: `Bearer ${token}` } },
  );

  const user = json.data?.user;

  if (!user) throw new Error(json.errors?.[0]?.message ?? 'GitHub user not found');

  const calendar = user.contributionsCollection.contributionCalendar;
  const weeks = calendar.weeks.map((week) => week.contributionDays);
  const streak = calculateStreak(weeks);
  const repositories = user.repositories.nodes;

  return {
    name: user.name,
    login: user.login,
    avatarUrl: user.avatarUrl,
    url: user.url,
    followers: user.followers.totalCount,
    publicRepos: user.repositories.totalCount,
    totalStars: repositories.reduce((total, repository) => total + repository.stargazerCount, 0),
    languages: summarizeLanguages(repositories),
    activity: {
      totalContributions: calendar.totalContributions,
      breakdown: {
        commits: sumRepositoryContributions(user.contributionsCollection.commitContributionsByRepository),
        pullRequests: sumRepositoryContributions(user.contributionsCollection.pullRequestContributionsByRepository),
        issues: sumRepositoryContributions(user.contributionsCollection.issueContributionsByRepository),
        reviews: sumRepositoryContributions(user.contributionsCollection.pullRequestReviewContributionsByRepository),
      },
      streak,
      weeks,
      pinned: user.pinnedItems.nodes,
    },
    repositories,
    updatedAt: new Date().toISOString(),
  };
}
