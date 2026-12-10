import { Award, GraduationCap } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export type EducationItem = {
    readonly title: string;
    readonly institution: string;
    readonly status: string;
};

export default function EducationGrid({ items }: { items: readonly EducationItem[] }) {
    return (
        <ul className="grid gap-4 sm:grid-cols-2">
            {items.map((item) => {
                const isCert = item.status.toLowerCase().includes('certification');
                const Icon = isCert ? Award : GraduationCap;

                return (
                    <li
                        key={`${item.title}-${item.institution}`}
                        className="flex flex-col justify-between rounded-2xl border border-border bg-card/60 p-5 backdrop-blur-md transition-[border-color,transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:border-brand/40 hover:shadow-[0_16px_36px_-18px_color-mix(in_oklab,var(--foreground)_30%,transparent)] motion-reduce:transition-none"
                    >
                        <div className="flex items-start justify-between gap-3">
                            <span
                                aria-hidden="true"
                                className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-border/80 bg-background/70 text-brand"
                            >
                                <Icon className="size-4" />
                            </span>
                            <Badge
                                variant="secondary"
                                className="h-auto rounded-full border border-border/70 bg-background/80 px-2.5 py-0.5 text-[11px] font-medium tracking-normal text-muted-foreground"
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
                    </li>
                );
            })}
        </ul>
    );
}
