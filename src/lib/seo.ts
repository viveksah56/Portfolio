import type { Metadata } from 'next';
import { siteConfig } from '@/content/site';

export const seoData = {
    siteUrl: (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.bibeksah1.com.np').replace(/\/$/, ''),
    title: `${siteConfig.name} — ${siteConfig.role}`,
    description:
        'Bibek Sah is a full stack developer in Kathmandu, Nepal. Explore his React and Next.js storefronts, admin dashboards, and Spring Boot APIs.',
    keywords: [
        'Bibek Sah',
        'Full Stack Developer',
        'Full Stack Developer Nepal',
        'Full Stack Developer Kathmandu',
        'Next.js Developer',
        'React Developer',
        'TypeScript Developer',
        'Java Spring Boot Developer',
        'Node.js Developer',
        'Express.js Developer',
        'MERN Stack Developer',
        'REST API Development',
        'MongoDB PostgreSQL MySQL',
        'Tailwind CSS Shadcn/UI',
        'Core Web Vitals',
        'SEO Optimization',
        'Admin Dashboard Development',
        'Web Developer Nepal',
        'Portfolio',
    ],
    locale: 'en_US',
    socialCard: {
        url: '/social-card.png',
        width: 1200,
        height: 630,
        alt: `${siteConfig.name}, ${siteConfig.role}`,
    },
    knowsAbout: [
        'React',
        'Next.js',
        'TypeScript',
        'JavaScript',
        'Java',
        'Spring Boot',
        'Node.js',
        'Express.js',
        'MongoDB',
        'PostgreSQL',
        'MySQL',
        'Redis',
        'REST API Development',
        'Tailwind CSS',
        'Server-side rendering',
        'Core Web Vitals',
        'SEO Optimization',
        'Web Accessibility',
        'Docker',
        'CI/CD',
    ],
} as const;

export function pageMetadata(path: string, title: string, description: string, type: 'website' | 'profile' | 'article' = 'website'): Metadata {
    const url = new URL(path, seoData.siteUrl).href;
    const socialTitle = `${title} | ${siteConfig.name}`;
    const images = [type === 'article'
        ? { ...seoData.socialCard, url: `${url}/opengraph-image`, alt: socialTitle }
        : seoData.socialCard];

    return {
        title,
        description,
        alternates: { canonical: url },
        openGraph: {
            type, title: socialTitle, description, url, images,
            siteName: siteConfig.name,
            locale: seoData.locale,
        },
        twitter: { card: 'summary_large_image', title: socialTitle, description, images },
    };
}
