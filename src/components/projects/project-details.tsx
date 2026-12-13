import { TypewriterEffect } from '@/components/ui/typewriter-effect';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Briefcase, Layers, Sparkles } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import type { PortfolioProjectSummary } from '@/content/projects';
import { cn } from '@/lib/utils';

type ProjectDetailsProps = {
    project: PortfolioProjectSummary;
    className?: string;
};

const smallBadgeClass =
    'h-auto rounded-full border border-border/80 bg-secondary/70 px-2.5 py-0.5 text-[11px] font-medium tracking-normal text-muted-foreground transition-colors hover:border-brand/50 hover:text-foreground';

export default function ProjectDetails({ project, className }: ProjectDetailsProps) {
    return (
        <div className={cn('flex min-w-0 flex-col justify-center', className)}>
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-brand/25 bg-brand/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-brand">
                <span aria-hidden="true" className="size-1.5 rounded-full bg-brand" />
                <TypewriterEffect text={project.name} />
            </div>

            <h3 className="mt-4 text-balance text-2xl font-semibold leading-[1.12] tracking-[-0.03em] text-foreground sm:text-3xl lg:text-[2.25rem]">
                {project.tagline}
            </h3>

            <p className="mt-4 max-w-[52ch] text-pretty text-[15px] leading-relaxed text-muted-foreground sm:text-base lg:text-[17px]">
                {project.description}
            </p>

            <dl className="mt-6 divide-y divide-border/80 border-y border-border/80 sm:mt-8">
                <div className="grid gap-1.5 py-3.5 sm:grid-cols-[8.5rem_minmax(0,1fr)] sm:items-center sm:gap-6 sm:py-4">
                    <dt className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                        <Briefcase className="size-3.5 shrink-0 text-brand" aria-hidden="true" />
                        Role
                    </dt>
                    <dd className="text-sm font-medium leading-snug text-foreground sm:text-[15px]">
                        {project.role}
                    </dd>
                </div>

                <div className="grid gap-2 py-3.5 sm:grid-cols-[8.5rem_minmax(0,1fr)] sm:items-start sm:gap-6 sm:py-4">
                    <dt className="inline-flex items-center gap-2 pt-0.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                        <Layers className="size-3.5 shrink-0 text-brand" aria-hidden="true" />
                        Stack
                    </dt>
                    <dd>
                        <ul aria-label={`${project.name} stack`} className="flex flex-wrap gap-1.5">
                            {project.scope.map((tech) => (
                                <li key={tech}>
                                    <Badge variant="secondary" className={smallBadgeClass}>
                                        {tech}
                                    </Badge>
                                </li>
                            ))}
                        </ul>
                    </dd>
                </div>

                <div className="grid gap-2 py-3.5 sm:grid-cols-[8.5rem_minmax(0,1fr)] sm:items-start sm:gap-6 sm:py-4">
                    <dt className="inline-flex items-center gap-2 pt-0.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                        <Sparkles className="size-3.5 shrink-0 text-brand" aria-hidden="true" />
                        Focus areas
                    </dt>
                    <dd>
                        <ul aria-label={`${project.name} focus areas`} className="flex flex-wrap gap-1.5">
                            {project.focusAreas.map((area) => (
                                <li key={area}>
                                    <Badge variant="secondary" className={smallBadgeClass}>
                                        {area}
                                    </Badge>
                                </li>
                            ))}
                        </ul>
                    </dd>
                </div>
            </dl>

            <div className="mt-6 flex flex-col items-stretch gap-2.5 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center">
                {'challenge' in project && (
                    <Link
                        href={`/projects/${project.slug}`}
                        aria-label={`Read the ${project.name} case study`}
                        className="group inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-primary px-5 text-sm font-medium tracking-[-0.014em] text-primary-foreground shadow-sm outline-none transition-[background-color,transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-[0_10px_24px_-8px_color-mix(in_oklab,var(--foreground)_45%,transparent)] focus-visible:ring-2 focus-visible:ring-ring active:translate-y-0 active:scale-[0.98] motion-reduce:transition-none sm:w-auto"
                    >
                        Read case study
                        <ArrowRight
                            className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none"
                            aria-hidden="true"
                        />
                    </Link>
                )}

                {project.url && (
                    <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Visit ${project.name} (opens in a new tab)`}
                        className="group inline-flex h-11 w-full items-center justify-center gap-2 rounded-full border border-border bg-background/80 px-5 text-sm font-medium tracking-[-0.014em] text-foreground outline-none transition-[border-color,color,transform,background-color] duration-300 hover:-translate-y-0.5 hover:border-brand/60 hover:bg-card hover:text-brand focus-visible:ring-2 focus-visible:ring-ring active:translate-y-0 active:scale-[0.98] motion-reduce:transition-none sm:w-auto"
                    >
                        Visit project
                        <ArrowUpRight
                            className="size-4 text-muted-foreground transition-[transform,color] duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand motion-reduce:transition-none"
                            aria-hidden="true"
                        />
                    </a>
                )}
            </div>
        </div>
    );
}
