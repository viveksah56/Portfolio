import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import * as motion from 'motion/react-client';
import { siteConfig } from '@/content/site';
import { GithubActivity } from '@/features/github';
import { LinkedInProfileCard } from '@/features/linkedIn';

const entrance = {
    initial: { opacity: 0.85, y: 12 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.15 },
    transition: { duration: 0.45, ease: 'easeOut' },
} as const;

export default function ProfileSection({ standalone = false }: { standalone?: boolean }) {
    const Heading = standalone ? 'h1' : 'h2';
    const cardHeadingLevel = standalone ? 2 : 3;

    return (
        <section id="profile" aria-labelledby="profile-heading" className={standalone ? 'pt-24 pb-24 sm:pt-32' : 'py-10 sm:py-14 lg:py-16'}>
            <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
                {standalone ? (
                    <Link
                        href="/"
                        className="mb-2 inline-flex min-h-11 items-center gap-1.5 sm:mb-6 sm:min-h-0 rounded-sm text-sm text-muted-foreground transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                    >
                        <ArrowLeft className="size-4" aria-hidden="true" />
                        Back to portfolio
                    </Link>
                ) : null}

                <header className={`${standalone ? 'page-intro ' : ''}mb-6 border-b border-border pb-6 sm:mb-8 sm:pb-8`}>
                    <Heading
                        id="profile-heading"
                        className={standalone ? 'text-4xl font-semibold tracking-tight sm:text-5xl' : 'type-headline text-foreground'}
                    >
                        {standalone ? siteConfig.name : 'Profile'}
                    </Heading>
                    {standalone ? (
                        <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">{siteConfig.role}</p>
                    ) : null}
                </header>

                <div className="grid gap-5 sm:gap-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
                    <motion.div {...entrance} className="min-w-0 motion-reduce:opacity-100! motion-reduce:transform-none!">
                        <GithubActivity headingLevel={cardHeadingLevel} />
                    </motion.div>
                    <motion.div {...entrance} transition={{ ...entrance.transition, delay: 0.08 }} className="min-w-0 motion-reduce:opacity-100! motion-reduce:transform-none!">
                        <LinkedInProfileCard headingLevel={cardHeadingLevel} />
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
