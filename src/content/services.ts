import { CodeXml, Gauge, LayoutDashboard, Server } from 'lucide-react';

export const services = [
    {
        title: 'Frontend development',
        description: 'Responsive, accessible interfaces built with React, Next.js, and TypeScript, with reusable components for easier maintenance.',
        icon: CodeXml,
    },
    {
        title: 'Backend and API development',
        description: 'REST APIs, authentication, and database integrations using Spring Boot, Node.js, and PostgreSQL, MySQL, or MongoDB.',
        icon: Server,
    },
    {
        title: 'Storefronts and dashboards',
        description: 'Product catalogs, checkout flows, and admin dashboards for managing orders, inventory, users, and reports.',
        icon: LayoutDashboard,
    },
    {
        title: 'Performance and technical SEO',
        description: 'Improvements to load times, mobile usability, and search crawlability through rendering, caching, metadata, and structured data.',
        icon: Gauge,
    },
] as const;
