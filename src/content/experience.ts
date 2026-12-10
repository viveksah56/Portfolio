export const experienceData = {
    section: '02',
    title: 'EXPERIENCE',
    subtitle: 'Professional experience',
    headline: 'Build impactful solutions across different industries.',
    experience: [
        {
            startDate: 'Jan 2023',
            endDate: 'Jan 2026',
            position: 'Full Stack Developer',
            company: 'Dwork IT Solutions',
            summary:
                'Architected and delivered 13+ enterprise-level web applications end-to-end across healthcare, education, e-commerce, and corporate sectors.',
            description:
                'Architected and delivered 13+ enterprise-level web applications end-to-end across healthcare, education, e-commerce, and corporate sectors. Built React.js, Next.js, and TypeScript frontends backed by Java/Spring Boot and Node.js/Express.js REST APIs, with MongoDB, MySQL, PostgreSQL, and Redis. Designed database schemas and JWT/OAuth-based authentication, built reusable Tailwind CSS and Shadcn/UI component libraries reused across all 13+ production projects, implemented Context API and Zustand state management on data-heavy admin dashboards with role-based access control, and applied SSR, SSG, and ISR with code splitting and lazy loading to improve load times and Core Web Vitals.',
            highlights: [
                {
                    title: 'Frontend & Design Systems',
                    detail: 'Built React.js, Next.js, and TypeScript interfaces with reusable Tailwind CSS and Shadcn/UI component libraries shared across all 13+ production apps.',
                    icon: 'layers',
                },
                {
                    title: 'APIs & Data Architecture',
                    detail: 'Engineered Java/Spring Boot and Node.js/Express.js REST APIs with MongoDB, MySQL, PostgreSQL, and Redis schemas.',
                    icon: 'server',
                },
                {
                    title: 'Auth & Admin Dashboards',
                    detail: 'Implemented JWT/OAuth authentication, role-based access control, and Context API / Zustand state on data-heavy admin dashboards.',
                    icon: 'shield',
                },
                {
                    title: 'Performance & Web Vitals',
                    detail: 'Applied SSR, SSG, and ISR with code splitting and lazy loading to improve load times and Core Web Vitals.',
                    icon: 'zap',
                },
            ],
            technologies: [
                'React.js',
                'Next.js',
                'TypeScript',
                'Node.js',
                'Express.js',
                'Java',
                'Spring Boot',
                'MongoDB',
                'MySQL',
                'PostgreSQL',
                'Redis',
                'Tailwind CSS',
                'Shadcn/UI',
                'Zustand',
                'JWT/OAuth',
            ],
        },
    ],
} as const;

export const skillGroups = [
    { label: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'Tailwind', 'Shadcn/UI', 'Styled Components'] },
    { label: 'Backend', items: ['Java', 'Spring Boot', 'Node.js', 'Express.js', 'REST APIs', 'JWT/OAuth', 'GraphQL'] },
    { label: 'Data', items: ['MongoDB', 'MySQL', 'PostgreSQL', 'Redis', 'Mongoose'] },
    { label: 'State & Forms', items: ['Context API', 'Zustand', 'React Query', 'React Hook Form', 'Zod', 'Yup'] },
    { label: 'API & Integration', items: ['Axios', 'Fetch API'] },
    { label: 'Tooling', items: ['Git', 'GitHub', 'CI/CD', 'Docker', 'Postman', 'Vercel', 'Render', 'Cloudinary', 'Webpack', 'Vite'] },
    { label: 'Testing', items: ['Jest', 'React Testing Library'] },
    { label: 'Methodologies', items: ['Agile/Scrum', 'Clean Code Architecture', 'Test-Driven Development'] },
] as const;

export const educationData = [
    {
        title: 'Master of Computer Science and Information Technology (MCSIT)',
        institution: 'Pokhara University',
        status: 'In progress',
    },
    {
        title: 'BSc (Hons) Computer Systems Engineering (IT)',
        institution: 'University of Sunderland — ISMT College, Kathmandu',
        status: 'Graduated 2023',
    },
    {
        title: 'Advanced React Web Development Training',
        institution: 'Broadway Infosys Nepal',
        status: 'Professional certification',
    },
    {
        title: 'Java Programming',
        institution: 'Broadway Infosys Nepal',
        status: 'Certification',
    },
] as const;
