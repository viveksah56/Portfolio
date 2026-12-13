import type { Metadata } from 'next';
import Header from '@/components/Header';
import JsonLd from '@/components/json-ld';
import ProfileSection from '@/components/sections/profile-section';
import { siteConfig } from '@/content/site';
import { pageMetadata, seoData } from '@/lib/seo';

const title = 'Developer Profile, GitHub & LinkedIn';
const socialTitle = `${title} | ${siteConfig.name}`;
const description = `Explore ${siteConfig.name}’s GitHub activity, top programming languages, and LinkedIn profile. Full stack developer based in ${siteConfig.location}.`;
const canonical = `${seoData.siteUrl}/profile`;

export const metadata: Metadata = pageMetadata('/profile', title, description, 'profile');

const profileStructuredData = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    '@id': `${canonical}#webpage`,
    url: canonical,
    name: socialTitle,
    description,
    inLanguage: 'en',
    isPartOf: { '@id': `${seoData.siteUrl}/#website` },
    mainEntity: { '@id': `${seoData.siteUrl}/#person` },
};

export default function ProfilePage() {
    return (
        <>
            <JsonLd data={profileStructuredData} />
            <Header />
            <main id="main" tabIndex={-1} className="min-h-svh bg-background text-foreground focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring">
                <ProfileSection standalone />
            </main>
        </>
    );
}
