import 'server-only';
import { cacheLife } from 'next/cache';
import { ArrowUpRight } from 'lucide-react';

import { GITHUB } from '@/content/site';
import {
    featuredRepositories,
    fetchFeaturedRepository,
    type FeaturedRepository,
} from '../api/featured-repositories.api';

async function getFeaturedRepository(project: FeaturedRepository) {
    'use cache';

    const metadata = await fetchFeaturedRepository(project);
    cacheLife(metadata
        ? { stale: 300, revalidate: 1800, expire: 3600 }
        : { stale: 30, revalidate: 60, expire: 360 });
    return metadata ? { ...project, ...metadata } : null;
}

const dateFormatter = new Intl.DateTimeFormat('en', {
    dateStyle: 'medium',
    timeZone: 'UTC',
});

export default async function FeaturedGitHubProjects() {
    const projects = (await Promise.all(featuredRepositories.map(getFeaturedRepository)))
        .filter((project) => project !== null);

    return (
        <section aria-labelledby="featured-github-heading" className="py-8 sm:py-12">
            <div className="mx-auto w-full max-w-400 px-5 sm:px-8 lg:px-[6%]">
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
                    <h2 id="featured-github-heading" className="text-2xl font-semibold tracking-tight sm:text-3xl">
                        On GitHub
                    </h2>
                    <a href={GITHUB} className="inline-flex min-h-11 items-center gap-1.5 rounded-sm text-sm font-semibold underline underline-offset-4 hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring">
                        View GitHub profile
                        <ArrowUpRight className="size-4" aria-hidden="true" />
                    </a>
                </div>
                {projects.length > 0 && (
                    <ul className="mt-5 grid gap-4 sm:grid-cols-2">
                        {projects.map((project) => (
                            <li key={project.slug}>
                                <a
                                    href={`${GITHUB}/${project.slug}`}
                                    className="block h-full rounded-xl border border-border bg-card p-5 text-card-foreground hover:border-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                                >
                                    <h3 className="flex items-center gap-2 font-semibold">
                                        {project.title}
                                        <ArrowUpRight className="size-4" aria-hidden="true" />
                                    </h3>
                                    {project.language && (
                                        <p className="mt-2 text-sm text-muted-foreground">{project.language}</p>
                                    )}
                                    {project.pushedAt && (
                                        <p className="mt-1 text-sm text-muted-foreground">
                                            Last push: <time dateTime={project.pushedAt}>{dateFormatter.format(new Date(project.pushedAt))}</time>
                                        </p>
                                    )}
                                </a>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </section>
    );
}
