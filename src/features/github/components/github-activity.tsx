'use client';

import { ArrowUpRight, FolderGit2, GitCommitHorizontal, Star, Users } from 'lucide-react';
import Link from 'next/link';
import { useGithubProfile } from '../hooks/use-github-profile';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { GITHUB } from '@/content/site';
import { ContributionGraph } from './contribution-graph';
import { LanguageBar } from './language-bar';
import { RepoCard } from './repositories';
import { StatCard } from './stat-card';

function GithubMark({ className }: { className?: string }) {
    return (
        <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" className={className}>
            <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
        </svg>
    );
}

type GithubActivityProps = {
    view?: 'overview' | 'profile';
    headingLevel?: 2 | 3;
};

export function GithubActivity({ view = 'overview', headingLevel = view === 'profile' ? 2 : 3 }: GithubActivityProps) {
    const { data, isPending, isError, refetch } = useGithubProfile();

    if (isPending) {
        return (
            <div
                className={`${view === 'profile' ? 'h-96' : 'h-64'} animate-pulse rounded-2xl bg-muted motion-reduce:animate-none`}
                aria-busy="true"
            />
        );
    }

    if (!data) {
        return (
            <div role="alert" className="rounded-3xl border p-6 text-sm">
                <p>GitHub activity could not be loaded.</p>
                <div className="mt-3 flex flex-wrap gap-4">
                    <button type="button" onClick={() => refetch()} className="underline underline-offset-4">
                        Try again
                    </button>
                    <a href={GITHUB} className="underline underline-offset-4">View GitHub profile</a>
                </div>
            </div>
        );
    }

    const isProfile = view === 'profile';
    const Heading = headingLevel === 2 ? 'h2' : 'h3';
    const LanguagesHeading = headingLevel === 2 ? 'h3' : 'h4';

    const { activity } = data;
    const highlights = activity ? [
        { label: 'Current streak', value: `${activity.streak.current} days` },
        { label: 'Longest streak', value: `${activity.streak.longest} days` },
        { label: 'Commits', value: activity.breakdown.commits.toLocaleString() },
        { label: 'Pull requests', value: activity.breakdown.pullRequests.toLocaleString() },
        { label: 'Issues', value: activity.breakdown.issues.toLocaleString() },
        { label: 'Code reviews', value: activity.breakdown.reviews.toLocaleString() },
    ] : [];

    return (
        <section aria-labelledby="github-heading" className="space-y-6 rounded-2xl border border-border bg-card p-5 sm:p-7">
            <header className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3">
                    <div className="grid size-11 shrink-0 place-items-center rounded-xl border border-border bg-background">
                        <GithubMark className="size-6" />
                    </div>
                    <div>
                        <Heading id="github-heading" className="text-xl font-semibold tracking-tight">
                            {isProfile ? 'GitHub Activity' : 'GitHub'}
                        </Heading>
                        <a
                            href={data.url}
                            target="_blank"
                            rel="noreferrer"
                            className="mt-1 inline-flex items-center gap-2 rounded-sm text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                        >
                            <Avatar size="sm">
                                <AvatarImage src={data.avatarUrl} alt="" />
                                <AvatarFallback>{(data.name ?? data.login).slice(0, 1)}</AvatarFallback>
                            </Avatar>
                            <span>
                                {data.name ?? data.login} <span className="text-muted-foreground">(@{data.login})</span>
                            </span>
                            <span className="sr-only">View GitHub profile</span>
                            <ArrowUpRight className="size-4 shrink-0" aria-hidden="true" />
                        </a>
                    </div>
                </div>
                {isError && <span role="status" className="text-xs text-muted-foreground">Showing last update</span>}
            </header>

            {isProfile ? (
                <>
                    <div className="grid gap-4 sm:grid-cols-2">
                        <StatCard label="Repositories" value={data.publicRepos} icon={FolderGit2} />
                        {activity && <StatCard label="Contributions" value={activity.totalContributions} icon={GitCommitHorizontal} />}
                        <StatCard label="Total stars" value={data.totalStars} icon={Star} />
                        <StatCard label="Followers" value={data.followers} icon={Users} />
                    </div>

                    {activity ? (
                        <>
                            <div className="space-y-4">
                                <h3 className="text-xl font-semibold">Contribution activity</h3>
                                <ContributionGraph weeks={activity.weeks} total={activity.totalContributions} />
                                <dl className="grid grid-cols-2 gap-x-6 gap-y-4 pt-2 sm:grid-cols-3">
                                    {highlights.map((item) => (
                                        <div key={item.label}>
                                            <dt className="text-sm text-muted-foreground">{item.label}</dt>
                                            <dd className="text-lg font-medium tabular-nums">{item.value}</dd>
                                        </div>
                                    ))}
                                </dl>
                            </div>

                            <div className="space-y-4 border-t pt-8">
                                <h3 className="text-xl font-semibold">Featured repositories</h3>
                                {activity.pinned.length > 0 ? (
                                    <ul className="grid gap-4 sm:grid-cols-2">
                                        {activity.pinned.map((repo) => (
                                            <li key={repo.name}>
                                                <RepoCard repo={repo} />
                                            </li>
                                        ))}
                                    </ul>
                                ) : (
                                    <p className="rounded-2xl border border-dashed p-5 text-sm text-muted-foreground">
                                        No featured repositories yet. Pin repositories on GitHub to show them here.
                                    </p>
                                )}
                            </div>
                        </>
                    ) : (
                        <p className="rounded-2xl border border-dashed p-5 text-sm text-muted-foreground">
                            <a
                                href={data.url}
                                className="font-medium text-foreground underline underline-offset-4"
                            >
                                View contributions and pinned repositories on GitHub
                            </a>
                        </p>
                    )}
                </>
            ) : (
                <>
                    <div className="grid grid-cols-2 gap-3">
                        <StatCard label="Public repositories" value={data.publicRepos} icon={FolderGit2} />
                        <StatCard label="Followers" value={data.followers} icon={Users} />
                    </div>

                    {data.languages.length > 0 && (
                        <div className="space-y-4 border-t border-border pt-5">
                            <div>
                                <LanguagesHeading className="text-base font-semibold">Top languages</LanguagesHeading>
                                <p className="mt-1 text-xs text-muted-foreground">Share of repositories by primary language</p>
                            </div>
                            <LanguageBar languages={data.languages} />
                        </div>
                    )}

                    <Link
                        href="/github"
                        className="inline-flex items-center gap-1.5 rounded-sm text-sm font-semibold text-foreground underline decoration-border underline-offset-4 transition-colors hover:text-brand hover:decoration-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                    >
                        View GitHub activity details
                        <ArrowUpRight className="size-4" aria-hidden="true" />
                    </Link>
                </>
            )}
        </section>
    );
}
