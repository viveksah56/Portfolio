import Link from 'next/link';
import { ArrowDown, MapPin } from 'lucide-react';
import HeroActions from '@/components/hero/hero-actions';
import HeroEntrance from '@/components/hero/hero-entrance';
import HeroProfileCard from '@/components/hero/hero-profile-card';
import HeroBackdrop from '@/components/hero-backdrop';
import { Badge } from '@/components/ui/badge';
import { TypewriterEffect } from '@/components/ui/typewriter-effect';
import { siteConfig } from '@/content/site';
import { heroStack } from '@/lib/hero';

const emailHref = `mailto:${siteConfig.email}?subject=${encodeURIComponent('Project inquiry')}`;
const roleTitle = siteConfig.role.split(' (', 1)[0];

export default function HeroSections() {
    return (
        <section
            id="home"
            aria-label="Introduction"
            className="relative isolate overflow-hidden pt-24 pb-10 sm:pt-32 sm:pb-14 lg:pt-36"
        >
            <HeroBackdrop />

            <HeroEntrance className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
                <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-10 xl:gap-16">
                    <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
                            <p className="inline-flex max-w-full items-center gap-2 rounded-full border border-brand/25 bg-brand/10 px-3 py-1.5 text-xs font-medium text-brand">
                                <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-brand" />
                                Open to full-time roles
                            </p>
                            <p className="inline-flex items-center gap-1.5 text-xs text-muted-foreground sm:text-sm">
                                <MapPin aria-hidden="true" className="size-3.5 shrink-0" />
                                {siteConfig.location}
                            </p>
                        </div>

                        <h1 data-hero-enter className="mt-5 font-heading font-bold tracking-[-0.045em] sm:mt-7">
                            <span className="block text-[clamp(2rem,4.25vw,4rem)] leading-none text-foreground">
                                {siteConfig.name}
                            </span>
                            {' '}
                            <TypewriterEffect
                                className="mt-2 block max-w-[20ch] text-[clamp(2.125rem,4.8vw+0.5rem,4.75rem)] leading-[1.02] text-brand sm:mt-3"
                                text={roleTitle}
                                initialDelayMs={220}
                            />
                        </h1>

                        <p data-hero-enter className="mt-5 max-w-[47ch] text-base leading-relaxed text-muted-foreground sm:mt-6 sm:text-lg">
                            I build accessible interfaces with React, Next.js, and TypeScript, and reliable APIs with Spring Boot and Node.js.
                        </p>

                        <div data-hero-enter className="mt-6 sm:mt-7">
                            <HeroActions emailHref={emailHref} />
                        </div>

                        <ul aria-label="Core stack" className="mt-5 flex flex-wrap gap-1.5">
                            {heroStack.map((item) => (
                                <li key={item}>
                                    <Badge variant="secondary" className="h-auto rounded-full border border-border/70 bg-card/70 px-2.5 py-0.5 font-mono text-[11px] font-medium text-muted-foreground">
                                        {item}
                                    </Badge>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div data-hero-profile className="w-full min-w-0 max-w-[40rem] lg:max-w-none">
                        <HeroProfileCard role={roleTitle} />
                    </div>
                </div>

                <div className="mt-6 border-t border-border pt-2 sm:mt-9 sm:pt-3">
                    <Link
                        href="#story"
                        className="inline-flex min-h-11 w-fit items-center gap-2 rounded-sm text-sm font-medium text-muted-foreground transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring motion-reduce:transition-none"
                    >
                        Read my story
                        <ArrowDown aria-hidden="true" className="size-4" />
                    </Link>
                </div>
            </HeroEntrance>
        </section>
    );
}
