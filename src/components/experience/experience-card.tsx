import { TypewriterEffect } from '@/components/ui/typewriter-effect';
import { Layers, Server, ShieldCheck, Zap } from 'lucide-react';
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
        <article className="overflow-hidden rounded-3xl border border-border bg-card/70 shadow-[0_20px_50px_-24px_color-mix(in_oklab,var(--foreground)_30%,transparent)] backdrop-blur-md">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/80 bg-foreground/3 px-5 py-4 sm:px-8">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <span className="inline-flex items-center gap-2.5 text-sm font-semibold tracking-[-0.014em] text-brand sm:text-base">
                        <span aria-hidden="true" className="size-2 rounded-full bg-brand ring-4 ring-brand/20" />
                        <TypewriterEffect text={job.company} />
                    </span>
                    <span aria-hidden="true" className="hidden text-border sm:inline">
                        /
                    </span>
                    <h4 className="text-base font-semibold tracking-[-0.02em] text-foreground sm:text-lg">
                        {job.position}
                    </h4>
                </div>

                <span className="rounded-full border border-border/80 bg-background/70 px-3 py-1 font-mono text-[11px] font-medium tracking-wider text-muted-foreground uppercase">
                    {job.startDate} — {job.endDate}
                </span>
            </div>

            <div className="px-5 py-6 sm:px-8 sm:py-7">
                <p className="max-w-[68ch] text-pretty text-[15px] leading-relaxed text-foreground/90 sm:text-base">
                    {leadText}
                </p>

                {job.highlights && job.highlights.length > 0 ? (
                    <div className="mt-6 grid gap-3 sm:grid-cols-2">
                        {job.highlights.map((item) => {
                            const Icon = highlightIcons[item.icon];
                            return (
                                <div
                                    key={item.title}
                                    className="rounded-2xl border border-border/70 bg-background/60 p-4 transition-colors hover:border-border"
                                >
                                    <div className="flex items-center gap-2.5">
                                        <span
                                            aria-hidden="true"
                                            className="flex size-7 shrink-0 items-center justify-center rounded-lg border border-border/80 bg-card text-brand"
                                        >
                                            <Icon className="size-3.5" />
                                        </span>
                                        <h5 className="text-xs font-semibold uppercase tracking-[0.14em] text-foreground">
                                            {item.title}
                                        </h5>
                                    </div>
                                    <p className="mt-2.5 text-[13px] leading-relaxed text-muted-foreground sm:text-sm">
                                        {item.detail}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                ) : null}

                <div className="mt-6 border-t border-border/70 pt-5">
                    <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                        Core stack
                    </p>
                    <ul aria-label={`${job.company} technologies`} className="flex flex-wrap gap-1.5">
                        {job.technologies.map((tech) => (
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
        </article>
    );
}
