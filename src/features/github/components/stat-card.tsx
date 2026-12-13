import type { LucideIcon } from 'lucide-react';

type StatCardProps = {
    label: string;
    value: number;
    icon: LucideIcon;
};

export function StatCard({ label, value, icon: Icon }: StatCardProps) {
    return (
        <div className="min-w-0 rounded-xl border border-border bg-background/65 p-3.5 sm:p-4">
            <div className="flex items-start justify-between gap-2 text-xs text-muted-foreground sm:text-sm">
                <span>{label}</span>
                <Icon className="size-4 shrink-0" aria-hidden="true" />
            </div>
            <p className="mt-2 text-2xl font-semibold tabular-nums sm:text-3xl">{value.toLocaleString('en-US')}</p>
        </div>
    );
}
