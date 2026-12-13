import { Award, GraduationCap } from 'lucide-react';
import ScrollReveal from '@/components/animation/scroll-reveal';
import { Badge } from '@/components/ui/badge';

export type EducationItem = {
    readonly title: string;
    readonly institution: string;
    readonly status: string;
};

export default function EducationGrid({ items }: { items: readonly EducationItem[] }) {
    return (
        <ul role="list" className="grid gap-4 sm:grid-cols-2">
            {items.map((item, index) => {
                const isCert = item.status.toLowerCase().includes('certification');
                const Icon = isCert ? Award : GraduationCap;

                return (
                    <li key={`${item.title}-${item.institution}`} className="min-w-0">
                        <ScrollReveal className="h-full" y={16} duration={0.5} delay={index * 55}>
                            <article className="portfolio-card flex h-full flex-col justify-between p-5">
                                <div className="flex items-start justify-between gap-3">
                                    <span
                                        aria-hidden="true"
                                        className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-brand/25 text-brand"
                                    >
                                        <Icon className="size-4" />
                                    </span>
                                    <Badge
                                        variant="secondary"
                                        className="h-auto rounded-full border border-border/70 bg-transparent px-2.5 py-0.5 text-xs font-medium tracking-normal text-muted-foreground"
                                    >
                                        {item.status}
                                    </Badge>
                                </div>

                                <div className="mt-4">
                                    <h4 className="text-base font-semibold leading-snug tracking-[-0.016em] text-foreground">
                                        {item.title}
                                    </h4>
                                    <p className="mt-1 text-sm text-muted-foreground">{item.institution}</p>
                                </div>
                            </article>
                        </ScrollReveal>
                    </li>
                );
            })}
        </ul>
    );
}
