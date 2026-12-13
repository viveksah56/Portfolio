import Link from 'next/link';
import type { ReactNode } from 'react';
import CountUp from '@/components/animation/count-up';
import HeroActions from '@/components/hero/hero-actions';
import HeroEntrance from '@/components/hero/hero-entrance';
import HeroBackdrop from '@/components/hero-backdrop';
import { Badge } from '@/components/ui/badge';
import { TypewriterEffect } from '@/components/ui/typewriter-effect';
import { siteConfig } from '@/content/site';
import { heroStack, heroStats } from '@/lib/hero';

const emailHref = `mailto:${siteConfig.email}?subject=${encodeURIComponent('Project inquiry')}`;

function parseStat(raw: string): { value: number; suffix: string } {
    const match = /^(\d+)(.*)$/.exec(raw.trim());
    if (!match) return { value: 0, suffix: raw };
    return { value: Number(match[1]), suffix: match[2] ?? '' };
}

function Key({ children }: { children: string }) {
    return <TypewriterEffect className="text-brand" text={children} />;
}

function Str({ children }: { children: ReactNode }) {
    return <span className="text-foreground">&quot;{children}&quot;</span>;
}

function Dim({ children }: { children: ReactNode }) {
    return <span className="text-muted-foreground">{children}</span>;
}

function DeveloperCard() {
    return (
        <figure aria-label="Developer profile" className="relative w-full max-w-md justify-self-end">
            <div
                aria-hidden
                className="absolute -inset-10 -z-10 bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--brand)_22%,transparent),transparent)]"
            />
            <div className="overflow-hidden rounded-3xl bg-card/70 shadow-[0_24px_60px_-24px_color-mix(in_oklab,var(--foreground)_35%,transparent)] ring-1 ring-foreground/8 backdrop-blur-md">
                <div className="flex items-center justify-between gap-3 bg-foreground/4 px-5 py-3">
                    <span className="flex items-center gap-3 font-mono text-xs text-muted-foreground">
                        <span aria-hidden className="flex gap-1.5">
                            <i className="size-2.5 rounded-full bg-foreground/15" />
                            <i className="size-2.5 rounded-full bg-foreground/15" />
                            <i className="size-2.5 rounded-full bg-brand" />
                        </span>
                        developer.ts
                    </span>
                    <span className="inline-flex items-center gap-2 font-mono text-[11px] text-muted-foreground">
                        <span aria-hidden className="size-1.5 rounded-full bg-brand" />
                        available
                    </span>
                </div>

                <pre className="overflow-x-auto px-5 py-5 font-mono text-[12.5px] leading-7 sm:text-[13px]">
                    <code className="block">
                        <span className="block">
                            <Dim>{'const '}</Dim>
                            <Key>developer</Key>
                            <Dim>{' = {'}</Dim>
                        </span>
                        <span className="block pl-5">
                            <Key>name</Key>
                            <Dim>{': '}</Dim>
                            <Str>{siteConfig.name}</Str>
                            <Dim>,</Dim>
                        </span>
                        <span className="block pl-5 whitespace-pre-wrap">
                            <Key>role</Key>
                            <Dim>{': '}</Dim>
                            <Str>{siteConfig.role}</Str>
                            <Dim>,</Dim>
                        </span>
                        <span className="block pl-5">
                            <Key>location</Key>
                            <Dim>{': '}</Dim>
                            <Str>{siteConfig.location}</Str>
                            <Dim>,</Dim>
                        </span>
                        <span className="block pl-5">
                            <Key>approach</Key>
                            <Dim>{': '}</Dim>
                            <Str>End to end</Str>
                            <Dim>,</Dim>
                        </span>
                        <span className="block pl-5 whitespace-pre-wrap">
                            <Key>stack</Key>
                            <Dim>{': ['}</Dim>
                            {heroStack.map((item, index) => (
                                <span key={item}>
                                    <Str>{item}</Str>
                                    <Dim>{index < heroStack.length - 1 ? ', ' : ''}</Dim>
                                </span>
                            ))}
                            <Dim>],</Dim>
                        </span>
                        <span className="block pl-5">
                            <Key>focus</Key>
                            <Dim>{': ['}</Dim>
                            <Str>Performance</Str>
                            <Dim>{', '}</Dim>
                            <Str>Clean architecture</Str>
                            <Dim>],</Dim>
                        </span>
                        <span className="block pl-5">
                            <Key>available</Key>
                            <Dim>{': '}</Dim>
                            <TypewriterEffect className="text-brand" text="true" />
                            <Dim>,</Dim>
                        </span>
                        <span className="block">
                            <Dim>{'};'}</Dim>
                        </span>
                    </code>
                </pre>
            </div>
        </figure>
    );
}

export default function HeroSections() {
    return (
        <section
            id="home"
            aria-label="Introduction"
            className="relative isolate flex min-h-svh flex-col overflow-hidden pt-[4.5rem] pb-16 sm:pt-36 sm:pb-24 lg:pt-40"
        >
            <HeroBackdrop />

            <HeroEntrance className="mx-auto flex w-full max-w-400 flex-1 flex-col px-5 sm:px-8 lg:px-[6%]">
                <div className="grid flex-1 items-center gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-16">
                    <div className="flex min-w-0 flex-col">
                        <p className="font-mono text-xs tracking-[0.18em] text-muted-foreground uppercase sm:text-[13px]">
                            {siteConfig.location}
                        </p>

                        <p className="mt-4 inline-flex w-fit items-center gap-2 rounded-full bg-brand/10 px-3.5 py-1.5 text-[13px] font-medium text-brand ring-1 ring-brand/25 sm:mt-5">
                            <span aria-hidden className="relative flex size-2">
                                <span className="absolute inline-flex size-full animate-ping rounded-full bg-brand opacity-60 motion-reduce:animate-none" />
                                <span className="relative inline-flex size-2 rounded-full bg-brand" />
                            </span>
                            <TypewriterEffect text="Open to full-time Full Stack roles" />
                        </p>

                        <h1 data-hero-enter className="type-display mt-4 text-foreground max-sm:text-[clamp(1.75rem,8vw,2.125rem)] max-sm:[text-wrap:wrap] sm:mt-9">
                            <span className="block">{siteConfig.name}{' — '}</span>
                            <span className="relative block text-brand">
                                <TypewriterEffect text={siteConfig.role} />
                                <span aria-hidden className="hero-underline" />
                            </span>
                        </h1>

                        <p data-hero-enter className="type-subhead mt-4 max-w-[46ch] text-muted-foreground max-sm:text-base max-sm:leading-snug sm:mt-9 lg:max-w-[52ch]">
                            {siteConfig.description}
                        </p>

                        <div data-hero-enter className="mt-4 sm:mt-10">
                            <HeroActions emailHref={emailHref} />
                        </div>

                        <ul aria-label="Core stack" className="mt-5 flex flex-wrap gap-1.5">
                            {heroStack.map((item) => (
                                <li key={item}>
                                    <Badge
                                        variant="secondary"
                                        className="h-auto rounded-full border border-border/70 bg-card/70 px-2.5 py-0.5 font-mono text-[11px] font-medium tracking-normal text-muted-foreground transition-colors hover:border-brand/50 hover:text-foreground"
                                    >
                                        {item}
                                    </Badge>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div data-hero-profile className="hidden lg:block">
                        <DeveloperCard />
                    </div>
                </div>

                <dl className="mt-9 grid grid-cols-3 gap-x-3 sm:mt-14 sm:gap-x-8">
                    {heroStats.map((stat, index) => {
                        const parsed = parseStat(stat.value);
                        return (
                            <div
                                key={stat.label}
                                className="flex flex-col gap-2 before:mb-2 before:block before:h-0.5 before:w-6 before:rounded-full before:bg-brand before:content-['']"
                            >
                                <dt className="order-2 text-xs leading-snug text-muted-foreground sm:text-sm">
                                    {stat.label}
                                </dt>
                                <dd className="order-1 font-heading text-2xl leading-none text-foreground tabular-nums min-[400px]:text-4xl sm:text-5xl">
                                    <CountUp value={parsed.value} suffix={parsed.suffix} delay={index * 120} />
                                </dd>
                            </div>
                        );
                    })}
                </dl>

                <div className="mt-auto pt-9 sm:pt-14">
                    <Link
                        href="#story"
                        className="type-caption group flex w-fit items-center gap-4 rounded-sm font-semibold tracking-[0.2em] text-muted-foreground uppercase transition-colors hover:text-foreground focus-visible:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                    >
                        Scroll to begin
                        <span aria-hidden className="relative h-px w-12 bg-foreground/20 sm:w-16">
                            <span className="absolute top-0 left-0 h-px w-3 bg-brand transition-[width] duration-500 group-hover:w-full motion-reduce:transition-none" />
                        </span>
                    </Link>
                </div>
            </HeroEntrance>
        </section>
    );
}
