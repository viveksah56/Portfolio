import { TypewriterEffect } from '@/components/ui/typewriter-effect';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import CountUp from '@/components/animation/count-up';
import Header from '@/components/Header';
import JsonLd from '@/components/json-ld';
import ProjectsDirectory from '@/components/projects/projects-directory';
import { siteConfig } from '@/content/site';
import { caseStudies } from '@/lib/case-studies';
import { seoData } from '@/lib/seo';

const pageTitle = 'Projects & Case Studies';
const pageDescription =
    'Production web applications, storefronts, multi-vendor marketplaces, and admin dashboards built with React, Next.js, TypeScript, and Java Spring Boot.';
const canonicalUrl = `${seoData.siteUrl}/projects`;

export const metadata: Metadata = {
    title: pageTitle,
    description: pageDescription,
    alternates: {
        canonical: canonicalUrl,
        languages: {
            'en-US': canonicalUrl,
            'x-default': canonicalUrl,
        },
    },
    openGraph: {
        type: 'website',
        url: canonicalUrl,
        title: `${pageTitle} | ${siteConfig.name}`,
        description: pageDescription,
        images: [
            {
                url: `${seoData.siteUrl}${seoData.socialCard.url}`,
                width: seoData.socialCard.width,
                height: seoData.socialCard.height,
                alt: `${pageTitle} — ${siteConfig.name}`,
            },
        ],
    },
    twitter: {
        card: 'summary_large_image',
        title: `${pageTitle} | ${siteConfig.name}`,
        description: pageDescription,
        images: [`${seoData.siteUrl}${seoData.socialCard.url}`],
    },
};

export default function ProjectsPage() {
    const jsonLd = {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'CollectionPage',
                '@id': `${canonicalUrl}#webpage`,
                url: canonicalUrl,
                name: `${pageTitle} | ${siteConfig.name}`,
                description: pageDescription,
                inLanguage: 'en',
                isPartOf: { '@id': `${seoData.siteUrl}/#website` },
                about: { '@id': `${seoData.siteUrl}/#person` },
            },
            {
                '@type': 'ItemList',
                itemListElement: caseStudies.map((study, index) => ({
                    '@type': 'ListItem',
                    position: index + 1,
                    name: study.name,
                    url: `${seoData.siteUrl}/projects/${study.slug}`,
                })),
            },
            {
                '@type': 'BreadcrumbList',
                itemListElement: [
                    { '@type': 'ListItem', position: 1, name: siteConfig.name, item: seoData.siteUrl },
                    { '@type': 'ListItem', position: 2, name: 'Projects', item: canonicalUrl },
                ],
            },
        ],
    };

    return (
        <>
            <Header />
            <main id="main" tabIndex={-1} className="min-h-svh bg-background text-foreground focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring">
                <div className="mx-auto w-full max-w-400 px-5 pt-24 pb-20 sm:px-8 sm:pt-36 lg:px-[6%]">
                    <Link
                        href="/"
                        className="mb-6 inline-flex min-h-11 items-center gap-1.5 sm:mb-8 rounded-sm text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                    >
                        <ArrowLeft className="size-4" aria-hidden="true" />
                        Back to portfolio
                    </Link>

                    <header className="page-intro">
                        <p className="type-caption flex items-center gap-4 font-semibold uppercase tracking-[0.2em] text-muted-foreground sm:text-sm">
                            <TypewriterEffect className="text-brand" text="Directory" />
                            <span>
                                <CountUp value={caseStudies.length} duration={0.8} /> Case Studies
                            </span>
                        </p>

                        <h1 className="type-display mt-4 max-w-[18ch] text-foreground">
                            Projects &amp; <TypewriterEffect className="text-brand" text="Case Studies" />
                        </h1>

                        <p className="type-subhead mt-4 max-w-[54ch] text-muted-foreground max-sm:text-base max-sm:leading-relaxed sm:mt-5">
                            {pageDescription}
                        </p>
                    </header>

                    <div className="mt-7 sm:mt-12">
                        <ProjectsDirectory projects={caseStudies} />
                    </div>
                </div>
                <JsonLd data={jsonLd} />
            </main>
        </>
    );
}
