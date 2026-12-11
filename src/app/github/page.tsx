import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import Header from '@/components/Header';
import { GithubActivity } from '@/features/github';
import { siteConfig } from '@/content/site';
import { seoData } from '@/lib/seo';

const pageTitle = 'GitHub Profile';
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
            <main id="main" tabIndex={-1} className="min-h-svh bg-background text-foreground outline-none">
                <div className="mx-auto w-full max-w-400 px-5 pt-28 pb-20 sm:px-8 sm:pt-36 lg:px-[6%]">
                    <Link
                        href="/"
                        className="mb-8 inline-flex items-center gap-1.5 rounded-sm text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                    >
                        <ArrowLeft className="size-4" aria-hidden="true" />
                        Back to portfolio
                    </Link>

                    <p className="type-caption font-semibold uppercase tracking-[0.2em] text-muted-foreground sm:text-sm">
                        Profile
                    </p>
                    <h1 className="type-display mt-4 text-foreground">GitHub activity</h1>
                    <p className="type-subhead mt-5 max-w-[54ch] text-muted-foreground">
                        Recent contributions, development activity, and profile statistics.
                    </p>

                    <div className="mt-10 sm:mt-12">
                        <GithubActivity view="profile" />
                    </div>
                </div>
            </main>
        </>
    );
}
