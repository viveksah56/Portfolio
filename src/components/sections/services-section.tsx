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
            className="cv-auto scroll-mt-20 py-10 sm:py-14 lg:py-16"
        >
            <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
                <ScrollReveal y={12} duration={0.42}>
                    <h2 id="services-heading" className="type-headline border-b border-border pb-6 text-foreground">
                        What I Provide
                    </h2>
                </ScrollReveal>

                <ul className="mt-6 grid gap-4 sm:mt-8 sm:grid-cols-2">
                    {services.map(({ title, description, icon: Icon }, index) => (
                        <li key={title} className="min-w-0">
                            <ScrollReveal className="h-full" y={12} duration={0.42} delay={(index % 2) * 65}>
                                <article className="h-full rounded-2xl border border-border bg-card p-5 sm:p-6">
                                    <span className="grid size-11 place-items-center rounded-xl border border-brand/25 bg-brand/10 text-brand">
                                        <Icon className="size-5" aria-hidden="true" />
                                    </span>
                                    <h3 className="mt-4 text-xl font-semibold tracking-tight">{title}</h3>
                                    <p className="mt-2 text-base leading-relaxed text-muted-foreground">{description}</p>
                                </article>
                            </ScrollReveal>
                        </li>
                    ))}
                </ul>

                <Link
                    href="#contact"
                    className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-sm text-sm font-semibold text-foreground transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                >
                    Discuss your project
                    <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
            </div>
        </section>
    );
}
