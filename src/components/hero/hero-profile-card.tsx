import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { siteConfig } from '@/content/site';

export default function HeroProfileCard({ role }: { role: string }) {
    return (
        <article
            aria-labelledby="hero-profile-heading"
            className="portfolio-card relative isolate px-4 pt-4 pb-3 sm:px-6 sm:pt-5 sm:pb-4"
        >
            <div className="flex items-center gap-3">
                <Image
                    src="/brand/bibek-sah-icon.svg"
                    alt=""
                    width={44}
                    height={44}
                    unoptimized
                    className="size-11 shrink-0 rounded-xl"
                />
                <div className="min-w-0">
                    <h2 id="hero-profile-heading" className="font-heading text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                        {siteConfig.name}
                    </h2>
                    <p className="text-sm text-muted-foreground">{role}</p>
                </div>
            </div>

            <div className="pointer-events-none relative -mx-4 aspect-[2/1] sm:-mx-6">
                <Image
                    src="/brand/hero-himalayas.webp"
                    preload
                    alt=""
                    fill
                    sizes="(min-width: 1280px) 478px, (min-width: 1024px) 40vw, (min-width: 768px) 640px, 94vw"
                    className="object-cover object-[58%_center] opacity-85 [mask-image:radial-gradient(ellipse_at_center,black_27%,transparent_72%)]"
                />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-x-3 border-t border-border/75 pt-2 sm:pt-3">
                <p className="flex items-center gap-1.5 text-xs text-muted-foreground sm:text-sm">
                    <MapPin aria-hidden="true" className="size-3.5 shrink-0 text-brand" />
                    {siteConfig.location}
                </p>
                <Link
                    href="/profile"
                    className="inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-sm text-sm font-semibold text-foreground transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring motion-reduce:transition-none"
                >
                    View profile
                    <ArrowUpRight aria-hidden="true" className="size-4 text-brand" />
                </Link>
            </div>
        </article>
    );
}
