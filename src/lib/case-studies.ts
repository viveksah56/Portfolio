import { projectCatalog, type PortfolioProject } from '@/content/projects';

export const caseStudies = projectCatalog.filter(
    (project): project is PortfolioProject => 'challenge' in project,
);

export function getCaseStudy(slug: string): PortfolioProject | undefined {
    return caseStudies.find((study) => study.slug === slug);
}
