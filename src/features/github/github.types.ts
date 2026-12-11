export type ContributionLevel =
    | 'NONE'
    | 'FIRST_QUARTILE'
    | 'SECOND_QUARTILE'
    | 'THIRD_QUARTILE'
    | 'FOURTH_QUARTILE';

export type GithubContributionDay = {
    date: string;
    contributionCount: number;
    contributionLevel: ContributionLevel;
};

export type GithubRepo = {
    name: string;
    description: string | null;
    url: string;
    stargazerCount: number;
    forkCount: number;
    pushedAt: string;
    isArchived: boolean;
    primaryLanguage: { name: string; color: string | null } | null;
};

export type GithubLanguage = {
    name: string;
    color: string | null;
    count: number;
    percent: number;
};

export type GithubProfile = {
    name: string | null;
    login: string;
    avatarUrl: string;
    url: string;
    followers: number;
    publicRepos: number;
    totalStars: number;
    languages: GithubLanguage[];
    activity: {
        totalContributions: number;
        breakdown: {
            commits: number;
            pullRequests: number;
            issues: number;
            reviews: number;
        };
        streak: {
            current: number;
            longest: number;
        };
        weeks: GithubContributionDay[][];
        pinned: GithubRepo[];
    } | null;
    repositories: GithubRepo[];
    updatedAt: string;
};