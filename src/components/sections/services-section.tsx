import Link from 'next/link';
import { ArrowRight, CodeXml, Gauge, LayoutDashboard, Server } from 'lucide-react';
import ScrollReveal from '@/components/animation/scroll-reveal';

const services = [
    {
        title: 'Frontend development',
        description: 'Responsive, accessible interfaces built with React, Next.js, and TypeScript, with reusable components for easier maintenance.',
        icon: CodeXml,
    },
    {
        title: 'Backend and API development',
        description: 'REST APIs, authentication, and database integrations using Spring Boot, Node.js, and PostgreSQL, MySQL, or MongoDB.',
        icon: Server,
    },
    {
        title: 'Storefronts and dashboards',
        description: 'Product catalogs, checkout flows, and admin dashboards for managing orders, inventory, users, and reports.',
        icon: LayoutDashboard,
    },
    {
        title: 'Performance and technical SEO',
        description: 'Improvements to load times, mobile usability, and search crawlability through rendering, caching, metadata, and structured data.',
        icon: Gauge,
    },
] as const;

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
                            <ScrollReveal className="h-full" y={14} duration={0.42} delay={index * 45}>
                                <article className="grid h-full grid-cols-[auto_minmax(0,1fr)] content-start items-start gap-3 rounded-2xl border border-border bg-linear-to-br from-brand/5 to-card p-4 transition-colors hover:border-brand/35 motion-reduce:transition-none sm:gap-4 sm:p-5">
                                    <span className="grid size-10 place-items-center rounded-xl border border-brand/25 bg-brand/10 text-brand sm:size-11">
                                        <Icon className="size-5" aria-hidden="true" />
                                    </span>
                                    <div className="min-w-0">
                                        <h3 className="text-balance text-lg font-semibold leading-snug tracking-tight">{title}</h3>
                                        <p className="mt-2 text-base leading-relaxed text-muted-foreground">{description}</p>
                                    </div>
                                </article>
                            </ScrollReveal>
                        </li>
                    ))}
                </ul>

                <Link
                    href="#contact"
                    className="inline-flex min-h-11 w-fit items-center gap-2 rounded-full border border-border bg-card px-4 text-sm font-semibold text-foreground transition-colors hover:border-brand/40 hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring motion-reduce:transition-none xl:col-start-1 xl:row-start-2"
                >
                    Discuss your project
                    <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
            </div>
        </section>
    );
}
