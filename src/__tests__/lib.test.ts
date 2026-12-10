import { describe, expect, it } from 'vitest';
import { featuredProjects } from '@/content/projects';
import { siteConfig } from '@/content/site';
import { caseStudies, getCaseStudy } from '@/lib/case-studies';
import { seoData } from '@/lib/seo';
import { isTheme, THEME_COLORS, themes } from '@/lib/themes';

describe('caseStudies', () => {
    const publishedSlugs = [
        'examnepal',
        'medishop',
        'babycare-marketplace',
        'lookscart',
        'dwork-it',
        'applymyfile',
    ];

    it('preserves the published URLs', () => {
        expect(caseStudies.map((study) => study.slug)).toEqual(expect.arrayContaining(publishedSlugs));
    });

    it('features the requested projects with the appropriate destinations', () => {
        expect(featuredProjects.map((project) => [project.slug, project.url])).toEqual([
            ['lookscart', 'https://www.lookscart.com/'],
            ['babycare-marketplace', 'https://www.thebabycareapp.com/'],
            ['examnepal', 'https://www.examsnepal.com/'],
            ['dworklabs', 'https://www.dworklabs.com/'],
            ['medishop', undefined],
        ]);
        expect(getCaseStudy('dworklabs')).toBeUndefined();
        expect(getCaseStudy('medishop')?.name).toBe('Medishop');
    });

    it('produces unique, non-empty slugs', () => {
        const slugs = caseStudies.map((study) => study.slug);
        expect(new Set(slugs).size).toBe(slugs.length);
        for (const slug of slugs) {
            expect(slug.length).toBeGreaterThan(0);
            expect(slug).toMatch(/^[a-z0-9-]+$/);
        }
    });

    it('every case study has the complete narrative structure', () => {
        for (const study of caseStudies) {
            expect(study.challenge.length, `${study.name} challenge`).toBeGreaterThan(40);
            expect(study.outcome.length, `${study.name} outcome`).toBeGreaterThan(40);
            expect(study.reflection.length, `${study.name} reflection`).toBeGreaterThan(40);
            expect(study.process.length, `${study.name} process`).toBeGreaterThanOrEqual(3);
            expect(study.highlights.length, `${study.name} highlights`).toBeGreaterThanOrEqual(3);
            for (const step of study.process) {
                expect(step.title.length).toBeGreaterThan(5);
                expect(step.detail.length).toBeGreaterThan(30);
            }
        }
    });

    it('exposes valid external URLs', () => {
        for (const study of caseStudies.filter((study) => study.url)) {
            expect(study.url).toMatch(/^https:\/\/.+\..+/);
        }
    });
});

describe('homepage branding', () => {
    it('uses the same name and role in the homepage and search title', () => {
        expect(`${siteConfig.name} — ${siteConfig.role}`).toBe(
            'Bibek Sah — Full Stack Developer (React, Next.js & TypeScript)',
        );
        expect(seoData.title).toBe(`${siteConfig.name} — ${siteConfig.role}`);
    });
});

describe('getCaseStudy', () => {
    it('finds a study by slug', () => {
        const study = getCaseStudy('examnepal');
        expect(study?.name).toBe('ExamNepal');
    });

    it('returns undefined for unknown slugs', () => {
        expect(getCaseStudy('does-not-exist')).toBeUndefined();
    });
});

describe('themes', () => {
    it('matches theme picker options to THEME_COLORS keys', () => {
        expect(themes.map((theme) => theme.value).sort()).toEqual(
            Object.keys(THEME_COLORS).sort(),
        );
    });

    it('isTheme guards against invalid values', () => {
        expect(isTheme('midnight')).toBe(true);
        expect(isTheme('porcelain')).toBe(true);
        expect(isTheme('neon-pink')).toBe(false);
        expect(isTheme(null)).toBe(false);
        expect(isTheme(undefined)).toBe(false);
    });
});
