'use client';

import Link from 'next/link';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, FileText, Mail } from 'lucide-react';
import { cn } from '@/lib/utils';

type HeroActionsProps = {
    emailHref: string;
    workHref?: string;
    workLabel?: string;
    resumeHref?: string;
    resumeLabel?: string;
    emailLabel?: string;
    className?: string;
};

const primaryClass =
    'group inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-primary px-5 text-sm font-medium tracking-[-0.014em] text-primary-foreground shadow-[0_10px_28px_-10px_color-mix(in_oklab,var(--foreground)_50%,transparent)] outline-none transition-[background-color,box-shadow] duration-300 hover:bg-primary/90 hover:shadow-[0_14px_32px_-10px_color-mix(in_oklab,var(--brand)_45%,transparent)] focus-visible:ring-2 focus-visible:ring-ring sm:w-auto';

const secondaryClass =
    'group inline-flex h-11 w-full items-center justify-center gap-2 rounded-full border border-border bg-card/80 px-4.5 text-sm font-medium tracking-[-0.014em] text-foreground backdrop-blur-md outline-none transition-[border-color,color,background-color,box-shadow] duration-300 hover:border-brand/60 hover:bg-card hover:text-brand hover:shadow-[0_10px_24px_-10px_color-mix(in_oklab,var(--foreground)_35%,transparent)] focus-visible:ring-2 focus-visible:ring-ring sm:w-auto';

const tertiaryClass =
    'group inline-flex h-11 w-full items-center justify-center gap-2 rounded-full border border-transparent bg-secondary/75 px-4.5 text-sm font-medium tracking-[-0.014em] text-foreground outline-none transition-[background-color,border-color,color] duration-300 hover:border-border hover:bg-secondary hover:text-brand focus-visible:ring-2 focus-visible:ring-ring sm:w-auto';

export default function HeroActions({
    emailHref,
    workHref = '#work',
    workLabel = 'View selected work',
    resumeHref = '/Bibek-Sah-Resume.pdf',
    resumeLabel = 'Download Resume',
    emailLabel = 'Email me',
    className,
}: HeroActionsProps) {
    const reduce = useReducedMotion();
    const hoverMotion = reduce ? undefined : { y: -2 };
    const tapMotion = reduce ? undefined : { scale: 0.98 };
    const spring = reduce ? { duration: 0 } : { type: 'spring' as const, stiffness: 420, damping: 28 };

    return (
        <div
            className={cn(
                'flex flex-col items-stretch gap-2.5 sm:flex-row sm:flex-wrap sm:items-center',
                className,
            )}
        >
            <motion.div whileHover={hoverMotion} whileTap={tapMotion} transition={spring} className="w-full sm:w-auto">
                <Link href={workHref} className={primaryClass}>
                    {workLabel}
                    <ArrowRight
                        className="size-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 motion-reduce:transition-none"
                        aria-hidden="true"
                    />
                </Link>
            </motion.div>

            <motion.div whileHover={hoverMotion} whileTap={tapMotion} transition={spring} className="w-full sm:w-auto">
                <a
                    href={resumeHref}
                    download="Bibek-Sah-Resume.pdf"
                    className={secondaryClass}
                    aria-label="Download Bibek Sah's resume PDF"
                >
                    <FileText
                        className="size-4 shrink-0 text-muted-foreground transition-colors duration-300 group-hover:text-brand motion-reduce:transition-none"
                        aria-hidden="true"
                    />
                    {resumeLabel}
                </a>
            </motion.div>

            <motion.div whileHover={hoverMotion} whileTap={tapMotion} transition={spring} className="w-full sm:w-auto">
                <a href={emailHref} className={tertiaryClass}>
                    <Mail
                        className="size-4 shrink-0 text-muted-foreground transition-colors duration-300 group-hover:text-brand motion-reduce:transition-none"
                        aria-hidden="true"
                    />
                    {emailLabel}
                </a>
            </motion.div>
        </div>
    );
}
