'use client';

import { useState } from 'react';
import { ArrowUpRight, BookMarked, GitFork, LayoutGrid, List, Star } from 'lucide-react';
import type { GithubRepo } from '../github.types';
import { formatRelativeTime } from '../github.utils';


type View = 'card' | 'list';

const INITIAL_COUNT = 6;

const VIEW_OPTIONS: { value: View; label: string; icon: typeof LayoutGrid }[] = [
    { value: 'card', label: 'Card view', icon: LayoutGrid },
    { value: 'list', label: 'List view', icon: List },
];

function LanguageDot({ repo }: { repo: GithubRepo }) {
    if (!repo.primaryLanguage) return null;

    return (
        <span className="inline-flex items-center gap-2">
            <span
                className="size-2.5 rounded-full"
                style={{ backgroundColor: repo.primaryLanguage.color ?? 'currentColor' }}
            />
            {repo.primaryLanguage.name}
        </span>
    );
}

export function RepoCard({ repo, referenceTime, headingLevel = 3 }: { referenceTime?: number; repo: GithubRepo; headingLevel?: 3 | 4 }) {
    const Heading = headingLevel === 4 ? 'h4' : 'h3';

    return (
        <a
            href={repo.url}
            target="_blank"
            rel="noreferrer"
            className="group flex h-full flex-col rounded-2xl border border-border bg-card p-4 transition-colors hover:border-brand/50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring sm:p-5"
        >
            <div className="flex items-start gap-3">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-brand/20 bg-brand/10 text-brand">
                    <BookMarked className="size-4" aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1 self-center">
                    <Heading className="font-semibold tracking-tight break-words transition-colors group-hover:text-brand">
                        {repo.name}
                    </Heading>
                </div>
                <ArrowUpRight
                    className="mt-1 size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-brand motion-safe:transition-[translate,color] motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
                    aria-hidden="true"
                />
            </div>
            {repo.description ? (
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{repo.description}</p>
            ) : null}
            <div className="mt-auto pt-4">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-border pt-3 text-xs text-muted-foreground">
                    <LanguageDot repo={repo} />
                    <span className="inline-flex items-center gap-1.5">
                        <Star className="size-3.5" aria-hidden="true" />
                        <span className="sr-only">Stars</span>
                        {repo.stargazerCount}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                        <GitFork className="size-3.5" aria-hidden="true" />
                        <span className="sr-only">Forks</span>
                        {repo.forkCount}
                    </span>
                    <span className="ml-auto">Updated {formatRelativeTime(repo.pushedAt, referenceTime)}</span>
                </div>
            </div>
        </a>
    );
}

function RepoRow({ repo }: { repo: GithubRepo }) {
    return (
        <a
            href={repo.url}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-muted/40 focus-visible:ring-2 focus-visible:ring-ring"
        >
            <div className="min-w-0">
                <p className="truncate font-medium">
                    {repo.name}
                    {repo.isArchived && (
                        <span className="ml-2 rounded-full border px-2 py-0.5 text-xs font-normal text-muted-foreground">
                            Archived
                        </span>
                    )}
                </p>
                {repo.description && <p className="truncate text-sm text-muted-foreground">{repo.description}</p>}
            </div>
            <div className="flex shrink-0 items-center gap-4 text-sm text-muted-foreground">
                <span className="hidden sm:inline-flex">
                    <LanguageDot repo={repo} />
                </span>
                <span className="inline-flex items-center gap-1.5">
                    <Star className="size-3.5" aria-hidden="true" />
                    {repo.stargazerCount}
                </span>
                <span className="hidden md:inline">{formatRelativeTime(repo.pushedAt)}</span>
            </div>
        </a>
    );
}

export function Repositories({ repos }: { repos: GithubRepo[] }) {
    const [view, setView] = useState<View>('card');
    const [expanded, setExpanded] = useState(false);
    const visible = expanded ? repos : repos.slice(0, INITIAL_COUNT);

    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between gap-4">
                <h3 className="text-xl font-semibold">All repositories</h3>
                <div role="group" aria-label="Repository layout" className="inline-flex rounded-full border p-1">
                    {VIEW_OPTIONS.map(({ value, label, icon: Icon }) => (
                        <button
                            key={value}
                            type="button"
                            aria-label={label}
                            aria-pressed={view === value}
                            onClick={() => setView(value)}
                            className={`rounded-full p-2 transition-colors focus-visible:ring-2 focus-visible:ring-ring ${view === value
                                ? 'bg-primary text-primary-foreground'
                                : 'text-muted-foreground hover:text-foreground'
                                }`}
                        >
                            <Icon className="size-4" aria-hidden="true" />
                        </button>
                    ))}
                </div>
            </div>

            {view === 'card' ? (
                <ul className="grid gap-4 sm:grid-cols-2">
                    {visible.map((repo) => (
                        <li key={repo.name}>
                            <RepoCard repo={repo} />
                        </li>
                    ))}
                </ul>
            ) : (
                <ul className="divide-y rounded-2xl border">
                    {visible.map((repo) => (
                        <li key={repo.name}>
                            <RepoRow repo={repo} />
                        </li>
                    ))}
                </ul>
            )}

            {repos.length > INITIAL_COUNT && (
                <button
                    type="button"
                    onClick={() => setExpanded((value) => !value)}
                    className="text-sm underline underline-offset-4"
                >
                    {expanded ? 'Show fewer' : `Show all ${repos.length} repositories`}
                </button>
            )}
        </div>
    );
}