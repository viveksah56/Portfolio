'use client';

import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useRef, useState, type KeyboardEvent } from 'react';
import { ScrollArea } from '@base-ui/react/scroll-area';
import { ArrowUpRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

type ProjectItem = {
    name: string;
    description: string;
    technologies: readonly string[];
    url?: string;
};

type ProjectTimelineProps = {
    projects: readonly ProjectItem[];
};

const MAX_TAGS = 6;
const SCROLL_AFTER = 5;
const EASE = [0.22, 1, 0.36, 1] as const;

const pad = (value: number) => String(value).padStart(2, '0');

export default function ProjectTimeline({ projects }: ProjectTimelineProps) {
    const [active, setActive] = useState(0);
    const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
    const reduce = useReducedMotion();

    if (!projects || projects.length === 0) {
        return null;
    }

    const safeActive = Math.min(active, projects.length - 1);
    const project = projects[safeActive];
    const scrollable = projects.length > SCROLL_AFTER;

    const select = (index: number) => {
        if (!projects || projects.length === 0) return;
        const next = (index + projects.length) % projects.length;
        setActive(next);
        tabRefs.current[next]?.focus();
    };

    const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
        if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
            event.preventDefault();
            select(safeActive + 1);
        } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
            event.preventDefault();
            select(safeActive - 1);
        } else if (event.key === 'Home') {
            event.preventDefault();
            select(0);
        } else if (event.key === 'End') {
            event.preventDefault();
            select(projects.length - 1);
        }
    };

    return (
        <div className="grid gap-6 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-x-10 xl:gap-x-12">
            <ScrollArea.Root className="relative -mx-5 min-w-0 sm:-mx-8 lg:mx-0">
                <ScrollArea.Viewport
                    className={cn(
                        'overflow-x-auto px-5 py-1 sm:px-8 lg:overflow-x-hidden lg:px-0 lg:pr-2',
                        scrollable && 'lg:max-h-88',
                    )}
                >
                    <ScrollArea.Content>
                        <div
                            role="tablist"
                            aria-label="Projects"
                            onKeyDown={onKeyDown}
                            className="flex w-max gap-2 lg:w-full lg:flex-col lg:gap-1.5"
                        >
                            {projects.map((item, index) => {
                                const selected = index === safeActive;
                                return (
                                    <button
                                        key={item.name}
                                        ref={(node) => {
                                            tabRefs.current[index] = node;
                                        }}
                                        type="button"
                                        role="tab"
                                        id={`project-tab-${index}`}
                                        aria-selected={selected}
                                        aria-controls="project-panel"
                                        tabIndex={selected ? 0 : -1}
                                        onClick={() => setActive(index)}
                                        className={cn(
                                            'relative flex min-h-11 shrink-0 items-center gap-3 rounded-2xl px-4 py-2.5 text-left text-sm font-medium tracking-[-0.012em] outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-ring lg:w-full',
                                            selected
                                                ? 'text-primary-foreground'
                                                : 'border border-border/70 bg-card/50 text-muted-foreground hover:border-border hover:text-foreground lg:border-transparent lg:bg-transparent',
                                        )}
                                    >
                                        {selected ? (
                                            <motion.span
                                                aria-hidden="true"
                                                layoutId="project-pill"
                                                transition={
                                                    reduce
                                                        ? { duration: 0 }
                                                        : { type: 'spring', stiffness: 420, damping: 38 }
                                                }
                                                className="absolute inset-0 rounded-2xl bg-primary shadow-sm"
                                            />
                                        ) : null}
                                        <span
                                            className={cn(
                                                'relative font-mono text-[11px] tabular-nums',
                                                selected ? 'text-primary-foreground/75' : 'text-muted-foreground/70',
                                            )}
                                        >
                                            {pad(index + 1)}
                                        </span>
                                        <span className="relative block truncate">{item.name}</span>
                                    </button>
                                );
                            })}
                        </div>
                    </ScrollArea.Content>
                </ScrollArea.Viewport>

                {scrollable ? (
                    <ScrollArea.Scrollbar
                        orientation="vertical"
                        className="pointer-events-none absolute inset-y-0 right-0 hidden w-1.5 opacity-0 transition-opacity duration-300 data-hovering:pointer-events-auto data-hovering:opacity-100 data-scrolling:pointer-events-auto data-scrolling:opacity-100 lg:flex"
                    >
                        <ScrollArea.Thumb className="w-full rounded-full bg-foreground/25" />
                    </ScrollArea.Scrollbar>
                ) : null}
            </ScrollArea.Root>

            <div role="tabpanel" id="project-panel" aria-labelledby={`project-tab-${safeActive}`} className="min-w-0">
                <AnimatePresence mode="wait" initial={false}>
                    <motion.article
                        key={project.name}
                        initial={{ opacity: 0, y: reduce ? 0 : 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: reduce ? 0 : -8 }}
                        transition={{ duration: reduce ? 0 : 0.3, ease: EASE }}
                        className="relative isolate overflow-hidden rounded-3xl border border-border bg-card/70 shadow-[0_20px_50px_-24px_color-mix(in_oklab,var(--foreground)_30%,transparent)] backdrop-blur-md"
                    >
                        <div
                            aria-hidden="true"
                            className="pointer-events-none absolute -right-16 -top-16 -z-10 size-56 rounded-full bg-brand/10 blur-3xl"
                        />

                        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/80 bg-foreground/3 px-5 py-3.5 sm:px-7">
                            <div className="flex items-center gap-2.5">
                                <span aria-hidden="true" className="size-2 rounded-full bg-brand" />
                                <span className="font-mono text-[11px] font-medium tracking-wider text-muted-foreground uppercase">
                                    Project {pad(safeActive + 1)} / {pad(projects.length)}
                                </span>
                            </div>

                            {project.url ? (
                                <a
                                    href={project.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={`Visit ${project.name} (opens in a new tab)`}
                                    className="group inline-flex h-9 items-center gap-1.5 rounded-full border border-border bg-background/80 px-3.5 text-xs font-medium text-foreground transition-[border-color,color,transform] duration-200 hover:-translate-y-0.5 hover:border-brand/60 hover:text-brand focus-visible:border-brand focus-visible:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring active:translate-y-0 motion-reduce:transition-none"
                                >
                                    Visit site
                                    <ArrowUpRight
                                        className="size-3.5 text-muted-foreground transition-[transform,color] duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand motion-reduce:transition-none"
                                        aria-hidden="true"
                                    />
                                </a>
                            ) : null}
                        </div>

                        <div className="px-5 py-6 sm:px-7 sm:py-7">
                            <h4 className="text-balance break-words text-2xl font-semibold leading-tight tracking-[-0.03em] text-foreground sm:text-3xl lg:text-4xl">
                                {project.name}
                            </h4>

                            <p className="mt-3 max-w-[62ch] text-pretty text-[15px] leading-relaxed text-muted-foreground sm:mt-4 sm:text-base">
                                {project.description}
                            </p>

                            <div className="mt-6 border-t border-border/70 pt-5">
                                <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                                    Stack
                                </p>
                                <ul aria-label="Technologies" className="flex flex-wrap gap-1.5">
                                    {project.technologies.slice(0, MAX_TAGS).map((tech) => (
                                        <li key={tech}>
                                            <Badge
                                                variant="secondary"
                                                className="h-auto rounded-full border border-border/70 bg-background/80 px-2.5 py-0.5 text-[11px] font-medium tracking-normal text-muted-foreground transition-colors hover:border-brand/50 hover:text-foreground"
                                            >
                                                {tech}
                                            </Badge>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </motion.article>
                </AnimatePresence>
            </div>
        </div>
    );
}
