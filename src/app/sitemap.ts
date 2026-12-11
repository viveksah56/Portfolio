import type { MetadataRoute } from 'next';
import { caseStudies } from '@/lib/case-studies';
import { seoData } from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
    return [
        {
            url: seoData.siteUrl,
            lastModified: seoData.lastUpdated,
            changeFrequency: 'monthly',
            priority: 1,
            images: [`${seoData.siteUrl}${seoData.socialCard.url}`],
        },
        {
            url: `${seoData.siteUrl}/projects`,
            lastModified: seoData.lastUpdated,
            changeFrequency: 'monthly',
            priority: 0.85,
            images: [`${seoData.siteUrl}${seoData.socialCard.url}`],
        },
        {
            url: `${seoData.siteUrl}/profile`,
            lastModified: seoData.lastUpdated,
            changeFrequency: 'monthly',
            priority: 0.7,
        },
        {
            url: `${seoData.siteUrl}/github`,
            lastModified: seoData.lastUpdated,
            changeFrequency: 'weekly',
            priority: 0.65,
        },
        ...caseStudies.map((study) => ({
            url: `${seoData.siteUrl}/projects/${study.slug}`,
            lastModified: seoData.lastUpdated,
            changeFrequency: 'monthly' as const,
            priority: 0.7,
            images: [`${seoData.siteUrl}/projects/${study.slug}/opengraph-image`],
        })),
    ];
}
