import { ArrowUpRight, Clock, Mail, MapPin } from 'lucide-react';

export type ContactDetailItem = {
    readonly label: string;
    readonly value: string;
    readonly isEmail: boolean;
};

export type SocialProfile = {
    readonly label: string;
    readonly href: string;
};

type ContactInfoCardProps = {
    details: readonly ContactDetailItem[];
    socials: readonly SocialProfile[];
    emailHref: string;
    regionTag?: string;
};

const detailIcons = {
    Email: Mail,
    Location: MapPin,
    'Response time': Clock,
} as const;

export default function ContactInfoCard({
    details,
    socials,
    emailHref,
    regionTag = 'KTM · NP',
}: ContactInfoCardProps) {
    const compactDetails = details.filter((item) => item.label !== 'Availability');

    return (
        <div className="relative isolate overflow-hidden rounded-3xl border border-border bg-card/75 shadow-[0_24px_60px_-24px_color-mix(in_oklab,var(--foreground)_32%,transparent)] backdrop-blur-xl">
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -top-12 -z-10 size-44 rounded-full bg-brand/12 blur-3xl"
            />

            <div className="flex items-center justify-between gap-3 border-b border-border/80 bg-foreground/3 px-6 py-4">
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-foreground">
                    Direct channels
                </span>
                <span className="font-mono text-[11px] tracking-wider text-muted-foreground uppercase">
                    {regionTag}
                </span>
            </div>

            <dl className="divide-y divide-border/70 px-6">
                {compactDetails.map((item) => {
                    const DetailIcon = detailIcons[item.label as keyof typeof detailIcons] ?? Mail;

                    return (
                        <div key={item.label} className="flex items-center justify-between gap-4 py-4">
                            <dt className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                                <span
                                    aria-hidden="true"
                                    className="flex size-7 shrink-0 items-center justify-center rounded-lg border border-border/80 bg-background/70 text-brand"
                                >
                                    <DetailIcon className="size-3.5" />
                                </span>
                                {item.label}
                            </dt>
                            <dd className="min-w-0 text-right [overflow-wrap:anywhere] sm:truncate text-sm font-medium text-foreground sm:text-[15px]">
                                {item.isEmail ? (
                                    <a
                                        href={emailHref}
                                        className="rounded-sm underline decoration-border underline-offset-4 transition-colors hover:text-brand hover:decoration-brand focus-visible:text-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                                    >
                                        {item.value}
                                    </a>
                                ) : (
                                    item.value
                                )}
                            </dd>
                        </div>
                    );
                })}
            </dl>

            {socials.length > 0 ? (
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border/80 bg-foreground/2 px-6 py-4">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                        Profiles
                    </span>
                    <ul aria-label="Social profiles" className="flex flex-wrap gap-2">
                        {socials.map((social) => (
                            <li key={social.label}>
                                <a
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={`${social.label} (opens in a new tab)`}
                                    className="group inline-flex h-9 items-center gap-1.5 rounded-full border border-border bg-background/80 px-3.5 text-xs font-medium text-foreground transition-[border-color,color,transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-brand/60 hover:text-brand focus-visible:border-brand focus-visible:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring active:translate-y-0 motion-reduce:transition-none sm:text-[13px]"
                                >
                                    {social.label}
                                    <ArrowUpRight
                                        className="size-3.5 text-muted-foreground transition-[transform,color] duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand motion-reduce:transition-none"
                                        aria-hidden="true"
                                    />
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            ) : null}
        </div>
    );
}
