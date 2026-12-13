import { TypewriterEffect } from '@/components/ui/typewriter-effect';
import { Building2, Layers, Server, ShieldCheck, Zap } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export type ExperienceHighlight = {
    readonly title: string;
    readonly detail: string;
    readonly icon: 'layers' | 'server' | 'shield' | 'zap';
};

export type ExperienceItem = {
    readonly startDate: string;
    readonly endDate: string;
    readonly position: string;
    readonly company: string;
    readonly summary?: string;
    readonly description: string;
    readonly highlights?: readonly ExperienceHighlight[];
    readonly technologies: readonly string[];
};

const highlightIcons = {
    layers: Layers,
    server: Server,
    shield: ShieldCheck,
    zap: Zap,
} as const;

export default function ExperienceCard({ job }: { job: ExperienceItem }) {
    const leadText = job.summary ?? job.description;

    return (
        <article className="portfolio-card portfolio-card-accent">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/75 px-5 py-4 sm:px-8">
                <div className="flex min-w-0 items-center gap-3">
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-brand/25 text-brand">
                        <Building2 aria-hidden="true" className="size-5" />
                    </span>
                    <div className="min-w-0">
                        <h4 className="text-lg font-semibold tracking-tight text-foreground sm:text-xl">
                            {job.position}
                        </h4>
                        <p className="text-sm font-medium text-brand">
                            <TypewriterEffect text={job.company} />
                        </p>
                    </div>
                </div>

                <span className="rounded-full border border-border/75 px-3 py-1 font-mono text-xs font-medium text-muted-foreground">
                    {job.startDate} — {job.endDate}
                </span>
            </div>

            <div className="px-5 py-6 sm:px-8 sm:py-7">
                <p className="max-w-[68ch] text-pretty text-base leading-relaxed text-foreground/90">
                    {leadText}
                </p>

                {job.highlights && job.highlights.length > 0 ? (
                    <div className="mt-6 grid gap-3 sm:grid-cols-2">
                        {job.highlights.map((item) => {
                            const Icon = highlightIcons[item.icon];
                            return (
                                <div
                                    key={item.title}
                                    className="rounded-2xl border border-border/70 p-4"
                                >
                                    <div className="flex items-center gap-2.5">
                                        <span
                                            aria-hidden="true"
                                            className="flex size-7 shrink-0 items-center justify-center rounded-lg border border-brand/25 text-brand"
                                        >
                                            <Icon className="size-3.5" />
                                        </span>
                                        <h5 className="text-sm font-semibold text-foreground">
                                            {item.title}
                                        </h5>
                                    </div>
                                    <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                                        {item.detail}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                ) : null}

                <div className="mt-6 border-t border-border/70 pt-5">
                    <p className="mb-3 text-xs font-semibold text-muted-foreground">
                        Core stack
                    </p>
                    <ul aria-label={`${job.company} technologies`} className="flex flex-wrap gap-1.5">
                        {job.technologies.map((tech) => (
                            <li key={tech}>
                                <Badge
                                    variant="secondary"
                                    className="h-auto rounded-full border border-border/70 bg-transparent px-2.5 py-0.5 text-xs font-medium tracking-normal text-muted-foreground transition-colors hover:border-brand/50 hover:text-foreground"
                                >
                                    {tech}
                                </Badge>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </article>
    );
}
