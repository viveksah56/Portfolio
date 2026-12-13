import type { MetadataRoute } from 'next';
import { caseStudies } from '@/lib/case-studies';
import { seoData } from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
    return [
        {
            url: seoData.siteUrl,
            images: [`${seoData.siteUrl}${seoData.socialCard.url}`],
        },
        {
            url: `${seoData.siteUrl}/projects`,
            images: [`${seoData.siteUrl}${seoData.socialCard.url}`],
        },
        {
            url: `${seoData.siteUrl}/profile`,
        },
        {
            url: `${seoData.siteUrl}/github`,
        },
        ...caseStudies.map((study) => ({
            url: `${seoData.siteUrl}/projects/${study.slug}`,
            images: [`${seoData.siteUrl}/projects/${study.slug}/opengraph-image`],
        })),
    ];
}
