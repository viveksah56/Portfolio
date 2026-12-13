import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { services } from '@/content/services';
import ScrollReveal from '@/components/animation/scroll-reveal';

export default function ServicesSection() {
    return (
        <section
            id="services"
            aria-labelledby="services-heading"
            className="cv-auto py-10 sm:py-14 lg:py-16"
        >
            <div className="mx-auto grid w-full max-w-6xl gap-6 px-5 sm:gap-8 sm:px-8 xl:grid-cols-[minmax(0,1fr)_minmax(0,3fr)] xl:grid-rows-[auto_1fr] xl:items-start xl:gap-x-10 xl:gap-y-5">
                <ScrollReveal className="border-b border-border pb-5 xl:border-b-0 xl:pb-0" y={12} duration={0.4}>
                    <h2 id="services-heading" className="type-headline text-balance text-foreground">
                        Software Development Services
                    </h2>
                </ScrollReveal>

                <ul role="list" className="grid gap-3 md:grid-cols-2 lg:gap-4 xl:col-start-2 xl:row-span-2 xl:row-start-1">
                    {services.map(({ title, description, icon: Icon }, index) => (
                        <li key={title} className="min-w-0">
                            <ScrollReveal className="h-full" y={18} duration={0.5} delay={index * 55}>
                                <article className="portfolio-card portfolio-card-accent h-full p-4 transition-colors hover:border-brand/40 motion-reduce:transition-none sm:p-5">
                                    <div className="flex min-w-0 items-center gap-3 border-b border-border/75 pb-3">
                                        <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-brand/25 text-brand">
                                            <Icon className="size-5" aria-hidden="true" />
                                        </span>
                                        <h3 className="text-balance text-lg font-semibold leading-snug tracking-tight">{title}</h3>
                                    </div>
                                    <p className="mt-3 text-base leading-relaxed text-muted-foreground">{description}</p>
                                </article>
                            </ScrollReveal>
                        </li>
                    ))}
                </ul>

                <Link
                    href="#contact"
                    className="inline-flex min-h-11 w-fit items-center gap-2 rounded-full border border-border/75 px-4 text-sm font-semibold text-foreground transition-colors hover:border-brand/40 hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring motion-reduce:transition-none xl:col-start-1 xl:row-start-2"
                >
                    Discuss your project
                    <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
            </div>
        </section>
    );
}
