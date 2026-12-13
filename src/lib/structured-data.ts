import { educationData } from '@/content/experience';
import { selectedExperienceProjects } from '@/content/projects';
import { contactData, siteConfig } from '@/content/site';
import { seoData } from '@/lib/seo';

const { siteUrl, description, knowsAbout } = seoData;

const sameAs = contactData.socials.map((social) => social.href);

const alumniOf = educationData
    .filter((item) => item.institution === 'Pokhara University' || item.institution.includes('ISMT') || item.institution.includes('Sunderland'))
    .map((item) => ({
        '@type': 'EducationalOrganization',
        name: item.institution,
    }));

const projectItems = selectedExperienceProjects.map((project, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: project.name,
    url: `${siteUrl}/projects/${project.slug}`,
}));

export const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
        {
            '@type': 'Person',
            '@id': `${siteUrl}/#person`,
            name: siteConfig.name,
            url: siteUrl,
            jobTitle: siteConfig.role,
            description,
            email: `mailto:${siteConfig.email}`,
            knowsAbout: [...knowsAbout],
            alumniOf,
            hasOccupation: {
                '@type': 'Occupation',
                name: siteConfig.role,
                occupationLocation: { '@type': 'City', name: 'Kathmandu' },
                skills: [...knowsAbout].join(', '),
            },
            address: { '@type': 'PostalAddress', addressLocality: 'Kathmandu', addressCountry: 'NP' },
            sameAs,
        },
        {
            '@type': 'WebSite',
            '@id': `${siteUrl}/#website`,
            url: siteUrl,
            name: siteConfig.name,
            description,
            inLanguage: 'en',
            publisher: { '@id': `${siteUrl}/#person` },
        },
    ],
};

export const homeStructuredData = {
    '@context': 'https://schema.org',
    '@graph': [
        {
            '@type': 'WebPage',
            '@id': `${siteUrl}/#webpage`,
            url: siteUrl,
            name: seoData.title,
            description,
            inLanguage: 'en',
            isPartOf: { '@id': `${siteUrl}/#website` },
            about: { '@id': `${siteUrl}/#person` },
        },
        {
            '@type': 'ItemList',
            '@id': `${siteUrl}/#experience-projects-heading`,
            name: `Projects by ${siteConfig.name}`,
            itemListElement: projectItems,
        },
    ],
};
