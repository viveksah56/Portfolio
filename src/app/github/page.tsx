import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import Header from '@/components/Header';
import { GithubActivity } from '@/features/github';
import JsonLd from '@/components/json-ld';
import { fetchGithubProfile } from '@/features/github/api/github.api';
import { GITHUB, siteConfig } from '@/content/site';
import { pageMetadata, seoData } from '@/lib/seo';

const pageTitle = 'GitHub Activity & Pinned Repositories';
const pageDescription = `Explore ${siteConfig.name}’s GitHub contributions over the past year, view pinned repositories, and follow links to the source code on GitHub.`;
const canonicalUrl = `${seoData.siteUrl}/github`;

export const metadata: Metadata = pageMetadata('/github', pageTitle, pageDescription);

const githubStructuredData = {
    '@context': 'https://schema.org',
    '@graph': [
        {
            '@type': 'WebPage',
            '@id': `${canonicalUrl}#webpage`,
            url: canonicalUrl,
            name: `${pageTitle} | ${siteConfig.name}`,
            description: pageDescription,
            inLanguage: 'en',
            isPartOf: { '@id': `${seoData.siteUrl}/#website` },
            about: { '@id': `${seoData.siteUrl}/#person` },
            relatedLink: GITHUB,
        },
        {
            '@type': 'BreadcrumbList',
            itemListElement: [
                { '@type': 'ListItem', position: 1, name: siteConfig.name, item: seoData.siteUrl },
                { '@type': 'ListItem', position: 2, name: 'Profile', item: `${seoData.siteUrl}/profile` },
                { '@type': 'ListItem', position: 3, name: 'GitHub activity', item: canonicalUrl },
            ],
        },
    ],
};

export default async function GithubPage() {
    // Keep the client query available if GitHub is unavailable during prerendering.
    const profile = await fetchGithubProfile().catch(() => undefined);
    return (
        <>
            <JsonLd data={githubStructuredData} />
            <Header />
            <main id="main" tabIndex={-1} className="min-h-svh bg-background text-foreground focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring">
                <div className="mx-auto w-full max-w-6xl px-5 pt-24 pb-24 sm:px-8 sm:pt-32">
                    <Link
                        href="/profile"
                        className="mb-2 inline-flex min-h-11 items-center gap-1.5 sm:mb-6 sm:min-h-0 rounded-sm text-sm text-muted-foreground transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                    >
                        <ArrowLeft className="size-4" aria-hidden="true" />
                        Back to profile
                    </Link>

                    <header className="page-intro border-b border-border pb-6 sm:pb-8">
                        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">GitHub activity</h1>
                        <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                            A year of contributions, repository activity, and pinned projects.
                        </p>
                    </header>

                    <div className="mt-6 sm:mt-8">
                        <GithubActivity view="profile" initialData={profile} />
                    </div>
                </div>
            </main>
        </>
    );
}
