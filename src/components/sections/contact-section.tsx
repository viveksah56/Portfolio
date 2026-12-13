import { TypewriterEffect } from '@/components/ui/typewriter-effect';
import ContactActions from '@/components/contact/contact-actions';
import ContactInfoCard from '@/components/contact/contact-info-card';
import CurrentYear from '@/components/current-year';
import ScrollReveal from '@/components/animation/scroll-reveal';
import { contactData, siteConfig } from '@/content/site';
import { cn } from '@/lib/utils';

const emailHref = `mailto:${siteConfig.email}?subject=${encodeURIComponent(contactData.emailSubject)}`;

export default function ContactSection() {
    const { section, title, headline, intro, primaryLabel, copyLabel, copiedLabel, copyrightYear, details, socials } =
        contactData;

    return (
        <>
            <section
                id="contact"
                aria-labelledby="contact-heading"
                className="cv-auto relative isolate overflow-hidden pt-12 sm:pt-16 lg:pt-20"
            >
                <div
                    aria-hidden
                    className="pointer-events-none absolute left-1/2 top-1/3 -z-10 size-[min(90vw,60rem)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand/10 blur-3xl"
                />

                <div className="mx-auto w-full max-w-400 px-5 sm:px-8 lg:px-[6%]">
                    <ScrollReveal y={16} duration={0.7}>
                        <p className="type-caption flex items-center gap-4 font-semibold uppercase tracking-[0.2em] text-muted-foreground sm:text-sm">
                            <TypewriterEffect className="text-brand" text={section} />
                            <span>{title}</span>
                        </p>
                    </ScrollReveal>

                    <div className="mt-8 grid grid-cols-1 items-end gap-10 sm:mt-12 lg:grid-cols-12 lg:gap-x-12">
                        <div className="lg:col-span-7">
                            <ScrollReveal y={24} delay={80}>
                                <p className="inline-flex items-center gap-2 rounded-full border border-brand/25 bg-brand/10 px-3.5 py-1 text-xs font-medium text-brand">
                                    <span aria-hidden="true" className="relative flex size-2">
                                        <span className="absolute inline-flex size-full animate-ping rounded-full bg-brand opacity-60 motion-reduce:animate-none" />
                                        <span className="relative inline-flex size-2 rounded-full bg-brand" />
                                    </span>
                                    <TypewriterEffect text="Open to full-time Full Stack Developer roles" />
                                </p>
                            </ScrollReveal>

                            <ScrollReveal className="mt-6" y={36} delay={120} duration={0.9}>
                                <h2
                                    id="contact-heading"
                                    className="text-balance text-[clamp(2.25rem,5.6vw,5.25rem)] font-bold leading-[1.03] tracking-[-0.045em] text-foreground"
                                >
                                    {headline.map((line, index) => (
                                        <span
                                            key={line}
                                            className={cn('block', index === headline.length - 1 && 'text-brand')}
                                        >
                                            {index === headline.length - 1 ? <TypewriterEffect text={line} /> : line}
                                        </span>
                                    ))}
                                </h2>
                            </ScrollReveal>

                            <ScrollReveal className="mt-6" y={24} delay={180}>
                                <p className="max-w-[48ch] text-pretty text-[17px] font-normal leading-relaxed tracking-[-0.018em] text-muted-foreground sm:text-lg">
                                    {intro}
                                </p>
                            </ScrollReveal>

                            <ScrollReveal className="mt-8" y={20} delay={240}>
                                <ContactActions
                                    email={siteConfig.email}
                                    emailHref={emailHref}
                                    primaryLabel={primaryLabel}
                                    copyLabel={copyLabel}
                                    copiedLabel={copiedLabel}
                                />
                            </ScrollReveal>
                        </div>

                        <ScrollReveal className="lg:col-span-5" y={28} delay={220}>
                            <ContactInfoCard details={details} socials={socials} emailHref={emailHref} />
                        </ScrollReveal>
                    </div>
                </div>
            </section>

            <footer className="mx-auto mt-16 w-full max-w-400 px-5 pb-16 sm:mt-24 sm:px-8 sm:pb-16 lg:px-[6%]">
                <div className="flex flex-col gap-2 border-t border-border pt-6 text-[13px] tracking-[-0.01em] text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:text-sm">
                    <p>
                        © <CurrentYear fallback={copyrightYear} /> {siteConfig.name}. All rights reserved.
                    </p>
                    <p>
                        {siteConfig.role} · {siteConfig.location}
                    </p>
                </div>
            </footer>
        </>
    );
}
