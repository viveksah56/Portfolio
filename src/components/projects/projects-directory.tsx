'use client';

import { TypewriterEffect } from '@/components/ui/typewriter-effect';
import Link from 'next/link';
import { useMemo, useState, useSyncExternalStore } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { Badge } from '@/components/ui/badge';
import type { PortfolioProject } from '@/content/projects';
import { cn } from '@/lib/utils';

type ProjectsDirectoryProps = {
    projects: readonly PortfolioProject[];
};

const MAX_BADGES = 5;
const GRID_MEDIA_QUERY = '(min-width: 768px)';

function subscribeToGrid(callback: () => void) {
    const media = window.matchMedia(GRID_MEDIA_QUERY);
    media.addEventListener('change', callback);
    return () => media.removeEventListener('change', callback);
}

function isMultiColumnGrid() {
    return window.matchMedia(GRID_MEDIA_QUERY).matches;
}

function isMultiColumnOnServer() {
    return false;
}

export default function ProjectsDirectory({ projects }: ProjectsDirectoryProps) {
    const [selectedCategory, setSelectedCategory] = useState<string>('All');
    const reduceMotion = useReducedMotion();
    const multiColumn = useSyncExternalStore(subscribeToGrid, isMultiColumnGrid, isMultiColumnOnServer);
    const animateFilter = !multiColumn && !reduceMotion;

    const categories = useMemo(
        () => ['All', ...Array.from(new Set(projects.map((project) => project.category)))],
        [projects],
    );

    const filtered = useMemo(
        () =>
            selectedCategory === 'All'
                ? projects
                : projects.filter((project) => project.category === selectedCategory),
        [projects, selectedCategory],
    );

    return (
        <div>
            <div
                role="group"
                aria-label="Filter projects by category"
                className="flex flex-wrap items-center gap-2"
            >
                {categories.map((category) => {
                    const active = selectedCategory === category;
                    return (
                        <button
                            key={category}
                            type="button"
                            onClick={() => setSelectedCategory(category)}
                            aria-pressed={active}
                            className={cn(
                                'inline-flex min-h-11 items-center rounded-full px-3 text-xs sm:px-4 font-medium tracking-[-0.01em] transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring sm:text-[13px]',
                                active
                                    ? 'bg-primary text-primary-foreground shadow-sm'
                                    : 'border border-border bg-card/60 text-muted-foreground hover:border-brand/50 hover:text-foreground',
                            )}
                        >
                            {category}
                        </button>
                    );
                })}
            </div>

            <motion.div
                key={animateFilter ? selectedCategory : undefined}
                initial={animateFilter && selectedCategory !== 'All' ? { opacity: 0.85 } : false}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.18 }}
                className="mt-6 grid gap-5 md:mt-8 md:grid-cols-2 md:gap-6 lg:grid-cols-3"
            >
                {filtered.map((project) => (
                    <motion.article
                        key={project.slug}
                        layout={multiColumn && !reduceMotion ? 'position' : false}
                        whileHover={reduceMotion ? undefined : { y: -4 }}
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="flex flex-col overflow-hidden rounded-3xl border border-border bg-card/70 shadow-[0_20px_50px_-24px_color-mix(in_oklab,var(--foreground)_30%,transparent)] backdrop-blur-md transition-colors duration-200 hover:border-brand/40 focus-within:border-brand/40 motion-reduce:transition-none"
                    >
                        <div className="flex items-center justify-between gap-3 border-b border-border/80 bg-foreground/3 px-5 py-3.5">
                            <span className="font-mono text-[11px] font-medium tracking-wider text-muted-foreground uppercase">
                                {project.index} · {project.category}
                            </span>
                            <Badge
                                variant="outline"
                                className="h-auto rounded-full border-border px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-muted-foreground"
                            >
                                {project.url ? 'Live' : 'Case study'}
                            </Badge>
                        </div>

                        <div className="flex flex-1 flex-col p-5 sm:p-6">
                            <h2 className="text-xl font-semibold tracking-[-0.025em] text-foreground sm:text-2xl">
                                <Link
                                    href={`/projects/${project.slug}`}
                                    className="rounded-sm transition-colors hover:text-brand focus-visible:text-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                                >
                                    {project.name}
                                </Link>
                            </h2>

                            <p className="mt-1.5 text-sm font-medium text-brand"><TypewriterEffect text={project.role} /></p>

                            <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                                {project.description}
                            </p>

                            <ul aria-label={`${project.name} stack`} className="mt-5 flex flex-wrap gap-1.5">
                                {project.scope.slice(0, MAX_BADGES).map((tech) => (
                                    <li key={tech}>
                                        <Badge
                                            variant="secondary"
                                            className="h-auto rounded-full border border-border/70 bg-background/80 px-2.5 py-0.5 text-[11px] font-medium tracking-normal text-muted-foreground"
                                        >
                                            {tech}
                                        </Badge>
                                    </li>
                                ))}
                            </ul>

                            <div className="mt-auto pt-5">
                                <div className="flex flex-wrap items-center justify-between gap-x-3 border-t border-border/70 pt-1 sm:pt-2">
                                    <Link
                                        href={`/projects/${project.slug}`}
                                        aria-label={`Read the ${project.name} case study`}
                                        className="group inline-flex min-h-11 items-center gap-1.5 rounded-sm text-sm font-semibold text-foreground transition-colors hover:text-brand focus-visible:text-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                                    >
                                        Read case study
                                        <ArrowRight
                                            className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none"
                                            aria-hidden="true"
                                        />
                                    </Link>

                                    {project.url ? (
                                        <a
                                            href={project.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label={`Visit ${project.name} (opens in a new tab)`}
                                            className="group inline-flex min-h-11 items-center gap-1 rounded-sm text-sm font-medium text-muted-foreground transition-colors hover:text-brand focus-visible:text-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                                        >
                                            Visit site
                                            <ArrowUpRight
                                                className="size-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none"
                                                aria-hidden="true"
                                            />
                                        </a>
                                    ) : null}
                                </div>
                            </div>
                        </div>
                    </motion.article>
                ))}
            </motion.div>
        </div>
    );
}
