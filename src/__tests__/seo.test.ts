import { describe, expect, it } from 'vitest';
import sitemap from '@/app/sitemap';
import { caseStudies } from '@/lib/case-studies';
import { pageMetadata, seoData } from '@/lib/seo';
import { homeStructuredData } from '@/lib/structured-data';
import { services } from '@/content/services';

describe('portfolio SEO', () => {
    it('lists each published page exactly once', () => {
        const urls = sitemap().map(entry => entry.url);
        const paths = ['', '/projects', '/profile', '/github', ...caseStudies.map(s => `/projects/${s.slug}`)];
        expect(urls.sort()).toEqual(paths.map(path => seoData.siteUrl + path).sort());
        expect(new Set(urls).size).toBe(urls.length);
    });

    it('gives each case study unique copy and a matching canonical and share image', () => {
        for (const key of ['searchTitle', 'searchDescription'] as const) {
            expect(new Set(caseStudies.map(study => study[key])).size).toBe(caseStudies.length);
        }
        for (const study of caseStudies) {
            const path = `/projects/${study.slug}`;
            const url = seoData.siteUrl + path;
            const metadata = pageMetadata(path, study.searchTitle, study.searchDescription, 'article');
            expect(metadata.alternates?.canonical).toBe(url);
            expect(metadata.openGraph).toMatchObject({ url, images: [{ url: url + '/opengraph-image' }] });
            expect(metadata.twitter?.images).toEqual(metadata.openGraph?.images);
        }
    });

    it('describes the services displayed on the homepage', () => {
        const list = homeStructuredData['@graph'].find(node => node['@id'].endsWith('#services'));
        expect(list?.itemListElement).toMatchObject(services.map(({ title, description }) => ({
            item: { '@type': 'Service', name: title, description },
        })));
    });
});
