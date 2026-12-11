import type { Metadata } from 'next';
import Header from '@/components/Header';
import ProfileSection from '@/components/sections/profile-section';
import { siteConfig } from '@/content/site';
import { seoData } from '@/lib/seo';

const title = 'Profile';
const description = `GitHub activity and professional profile for ${siteConfig.name}, a developer in ${siteConfig.location}.`;
const canonical = `${seoData.siteUrl}/profile`;

export const metadata: Metadata = {
    title,
    description,
    alternates: { canonical },
    openGraph: {
        type: 'profile',
        title: `${title} | ${siteConfig.name}`,
        description,
        url: canonical,
        images: [seoData.socialCard],
    },
};

export default function ProfilePage() {
    return (
        <>
            <Header />
            <main id="main" tabIndex={-1} className="min-h-svh bg-background text-foreground focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring">
                <ProfileSection standalone />
            </main>
        </>
    );
}
