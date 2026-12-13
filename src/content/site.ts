import { linkedinProfile } from '@/features/linkedIn/config/linkedin-profile';

export const EMAIL = 'sahbibek55@gmail.com';
export const GITHUB = 'https://github.com/viveksah56';
export const CV_REQUEST = `mailto:${EMAIL}?subject=Request%20for%20your%20CV`;
export const PHONE = '+977 9804733759';

export const siteConfig = {
    name: 'Bibek Sah',
    role: 'Full Stack Developer (React, Next.js & TypeScript)',
    location: 'Kathmandu, Nepal',
    email: EMAIL,
    description:
        'I build scalable, production-ready web applications with React, Next.js, TypeScript, Java, Spring Boot, and Node.js. I focus on clean architecture, performance, accessible interfaces, and reliable APIs that turn complex workflows into practical products.',
} as const;

export const navLinks = [
    { label: 'Story', href: '/#story' },
    { label: 'Experience', href: '/#experience' },
    { label: 'Work', href: '/#work' },
    { label: 'Profile', href: '/profile' },
    { label: 'Services', href: '/#services' },
    { label: 'Contact', href: '/#contact' },
] as const;

export const stats = [
    { value: 13, suffix: '+', pad: 0, label: 'Production web applications delivered' },
    { value: 3, suffix: '', pad: 2, label: 'Years of professional development experience' },
    { value: 6, suffix: '+', pad: 0, label: 'Client platforms with admin dashboards' },
    { value: 4, suffix: '', pad: 2, label: 'Industries served: healthcare, education, e-commerce, corporate' },
] as const;

export const statsSummary =
    'Across 13+ production applications and three years of professional development, I have taken features from database schema and API design through to a polished, SEO-optimized interface. I focus on clean architecture, reliable APIs, Core Web Vitals, and accessible UI, and I keep refining how I design, test, and maintain systems at scale.';

export const contactData = {
    section: '05',
    title: 'CONTACT',
    headline: ['Let’s build something', 'reliable together.'],
    intro:
        'Looking for a Full Stack Developer for a production-ready web application, a stronger API layer, or a performance and SEO overhaul? I would like to hear about it.',
    emailSubject: 'Project inquiry',
    primaryLabel: 'Send an email',
    copyLabel: 'Copy email',
    copiedLabel: 'Copied',
    copyrightYear: 2026,
    details: [
        { label: 'Email', value: EMAIL, isEmail: true },
        { label: 'Location', value: siteConfig.location, isEmail: false },
        { label: 'Availability', value: 'Open to full-time Full Stack Developer roles', isEmail: false },
        { label: 'Response time', value: 'Within 24 hours', isEmail: false },
    ],
    socials: [
        { label: 'GitHub', href: GITHUB },
        { label: 'LinkedIn', href: linkedinProfile.url },
    ],
} as const;
