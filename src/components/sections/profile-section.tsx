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
        <section id="profile" aria-labelledby="profile-heading" className="py-10 sm:py-14 lg:py-16">
            <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
                <div className="mb-7 border-b border-border pb-5 sm:mb-9">
                    <Heading id="profile-heading" className="type-headline text-foreground">
                        {standalone ? siteConfig.name : 'Profile'}
                    </Heading>
                    {standalone && <p className="mt-2 text-sm text-muted-foreground sm:text-base">{siteConfig.role}</p>}
                </div>

                <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
                    <motion.div {...entrance} className="min-w-0">
                        <GithubActivity headingLevel={cardHeadingLevel} />
                    </motion.div>
                    <motion.div {...entrance} transition={{ ...entrance.transition, delay: 0.08 }} className="min-w-0">
                        <LinkedInProfileCard headingLevel={cardHeadingLevel} />
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
