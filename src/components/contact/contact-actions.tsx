import { FileText, Mail } from 'lucide-react';
import CopyEmail from '@/components/copy-email';
import { cn } from '@/lib/utils';

type ContactActionsProps = {
    email: string;
    emailHref: string;
    primaryLabel: string;
    copyLabel: string;
    copiedLabel: string;
    resumeHref?: string;
    resumeLabel?: string;
    className?: string;
};

const primaryActionClass =
    'inline-flex h-11 w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-primary px-3.5 text-[13px] font-medium tracking-[-0.012em] text-primary-foreground shadow-sm outline-none transition-[background-color,transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-[0_10px_24px_-8px_color-mix(in_oklab,var(--foreground)_45%,transparent)] focus-visible:ring-2 focus-visible:ring-ring active:translate-y-0 active:scale-[0.98] motion-reduce:transition-none sm:w-auto';

const secondaryActionClass =
    'inline-flex h-11 w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-border bg-background/80 px-3.5 text-[13px] font-medium tracking-[-0.012em] text-foreground outline-none transition-[border-color,color,transform,background-color] duration-300 hover:-translate-y-0.5 hover:border-brand/60 hover:bg-card hover:text-brand focus-visible:ring-2 focus-visible:ring-ring active:translate-y-0 active:scale-[0.98] motion-reduce:transition-none sm:w-auto';

export default function ContactActions({
    email,
    emailHref,
    primaryLabel,
    copyLabel,
    copiedLabel,
    resumeHref = '/Bibek-Sah-Resume.pdf',
    resumeLabel = 'Download Resume',
    className,
}: ContactActionsProps) {
    return (
        <div className={cn('flex flex-col items-stretch gap-2 sm:flex-row sm:flex-wrap sm:items-center xl:gap-2.5', className)}>
            <a href={emailHref} className={primaryActionClass}>
                <Mail className="size-4 shrink-0" aria-hidden="true" />
                {primaryLabel}
            </a>

            <CopyEmail
                email={email}
                label={copyLabel}
                copiedLabel={copiedLabel}
                className="w-full sm:w-auto"
            />

            <a
                href={resumeHref}
                download="Bibek-Sah-Resume.pdf"
                className={secondaryActionClass}
                aria-label="Download Bibek Sah's resume PDF"
            >
                <FileText className="size-4 shrink-0" aria-hidden="true" />
                {resumeLabel}
            </a>
        </div>
    );
}
