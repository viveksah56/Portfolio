import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import Header from '@/components/Header';
import { GithubActivity } from '@/features/github';
import { siteConfig } from '@/content/site';
import { seoData } from '@/lib/seo';

const pageTitle = 'GitHub Activity';
const pageDescription = `Explore ${siteConfig.name}'s public GitHub contributions, activity, and development stats.`;
const canonicalUrl = `${seoData.siteUrl}/github`;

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
        title: `${pageTitle} | ${siteConfig.name}`,
        description: pageDescription,
        type: 'profile',
        url: canonicalUrl,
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

export default function GithubPage() {
    return (
        <>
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
                        <GithubActivity view="profile" />
                    </div>
                </div>
            </main>
        </>
    );
}
