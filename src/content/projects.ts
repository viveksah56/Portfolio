type CaseStudyProcessStep = {
    title: string;
    detail: string;
};

type CaseStudyHighlight = {
    label: string;
    value: string;
};

export type PortfolioProjectSummary = {
    slug: string;
    featured: boolean;
    index: string;
    category: string;
    name: string;
    monogram: string;
    tagline: string;
    description: string;
    role: string;
    scope: readonly string[];
    focusAreas: readonly string[];
    url?: string;
    urlLabel?: string;
    visualPosition: 'left' | 'right';
    imageSrc?: string;
    imageAlt?: string;
};

export type PortfolioProject = PortfolioProjectSummary & {
    searchTitle: string;
    searchDescription: string;
    challenge: string;
    process: readonly CaseStudyProcessStep[];
    outcome: string;
    reflection: string;
    highlights: readonly CaseStudyHighlight[];
};

export const selectedProjectsSection = {
    section: '03',
    title: 'SELECTED PROJECTS',
    headline: ['Selected work.', 'From requirements to implementation.'],
    intro:
        'Explore my work on storefronts, an exam platform, and a corporate website.',
} as const;

const dworkLabs = {
    slug: 'dworklabs',
    featured: true,
    index: '04',
    category: 'Corporate website',
    name: 'D.workLabs',
    monogram: 'DL',
    tagline: 'A website for a digital technology company.',
    description: 'Corporate website showcasing digital and technology services.',
    role: 'Frontend development',
    scope: ['Next.js', 'React.js', 'Tailwind CSS', 'Shadcn/UI'],
    focusAreas: ['Static site generation', 'SEO', 'Responsive design'],
    url: 'https://www.dworklabs.com/',
    urlLabel: 'dworklabs.com',
    visualPosition: 'right',
} as const satisfies PortfolioProjectSummary;

export const projectCatalog: readonly (PortfolioProject | PortfolioProjectSummary)[] = [
    {
        slug: 'examnepal',
        searchTitle: 'ExamNepal Online Exam Platform Case Study',
        searchDescription: 'How Bibek Sah built mock tests, assessment analytics, and a question bank dashboard for ExamNepal with Next.js, Spring Boot, and PostgreSQL.',
        featured: true,
        index: '03',
        category: 'Education platform',
        name: 'ExamNepal',
        monogram: 'EN',
        tagline: 'Online examinations. Learning tools. Assessment insights.',
        description:
            'An online examination and learning platform supporting mock tests, assessments, analytics, and user management for students, institutes, and corporate organizations on a single shared platform.',
        role: 'Student-facing platform and companion admin dashboard',
        scope: ['React.js', 'Next.js', 'TypeScript', 'Java', 'Spring Boot', 'PostgreSQL'],
        focusAreas: ['Online assessments', 'User management', 'Admin dashboard', 'Analytics'],
        url: 'https://www.examsnepal.com/',
        urlLabel: 'examsnepal.com',
        visualPosition: 'left',
        imageSrc: undefined,
        imageAlt: '',

        challenge:
            'Institutes and corporate organizations were running mock tests, assessments, and analytics on fragmented tools with no shared platform for exam delivery, question banks, or user management.',
        process: [
            {
                title: 'Separate student and administration workflows',
                detail:
                    'A dedicated student-facing experience for taking exams was paired with a companion admin dashboard for managing users, exams, and question banks — so operational staff and learners never share an interface.',
            },
            {
                title: 'Design the API and schema first',
                detail:
                    'Exams, question banks, roles, and results were modeled in PostgreSQL, exposed through Java/Spring Boot REST services with JWT-based authentication for consistent, secure access across both apps.',
            },
            {
                title: 'Build a shared component system',
                detail:
                    'Reusable React/Next.js/TypeScript components with Tailwind CSS and Shadcn/UI kept the two applications visually and behaviorally consistent while speeding up feature delivery.',
            },
            {
                title: 'Surface performance and outcomes through analytics',
                detail:
                    'Assessment analytics were built into the platform so institutes and corporate clients can track candidate performance instead of exporting data elsewhere.',
            },
        ],
        outcome:
            'Powers exam delivery and analytics for multiple institutes and corporate clients on a single shared platform, with the student platform and admin dashboard in production.',
        reflection:
            'Splitting student and admin experiences early — while keeping them on one backend contract — removed the workflow conflicts that usually appear when a platform tries to serve both at once.',
        highlights: [
            { label: 'Delivery', value: 'Student platform + companion admin dashboard in production' },
            { label: 'Clients', value: 'Multiple institutes and corporate organizations' },
            { label: 'Backend', value: 'Java/Spring Boot REST APIs with PostgreSQL' },
        ],
    },
    {
        slug: 'medishop',
        searchTitle: 'Medishop Pharmacy E-commerce Case Study',
        searchDescription: 'Explore the Medishop pharmacy storefront and admin dashboard. See how Bibek Sah connected product browsing, orders, and inventory with Next.js and Spring Boot.',
        featured: true,
        index: '05',
        category: 'Healthcare e-commerce',
        name: 'Medishop',
        monogram: 'MS',
        tagline: 'Healthcare products. Inventory control. One storefront.',
        description:
            'A medical e-commerce platform for browsing and purchasing healthcare and pharmacy products, paired with an admin system for inventory, orders, and customer management.',
        role: 'End-to-end ownership of storefront and admin panel',
        scope: ['Next.js', 'React.js', 'Chart.js', 'Java', 'Spring Boot', 'MySQL', 'Cloudinary'],
        focusAreas: ['Inventory APIs', 'Order management', 'Admin analytics', 'Media handling'],
        visualPosition: 'right',
        imageSrc: undefined,
        imageAlt: '',

        challenge:
            'Healthcare commerce needs trustworthy product discovery and purchasing for customers, while operations need tight control over inventory, orders, and customers — two workloads that pull the product in different directions.',
        process: [
            {
                title: 'Connect the storefront to operations',
                detail:
                    'The Next.js storefront consumes the same Java/Spring Boot inventory and order APIs as the admin panel, so stock and order state are always consistent between customer and staff views.',
            },
            {
                title: 'Model inventory and orders properly',
                detail:
                    'MySQL schemas were designed for products, inventory, orders, and customers, with role-protected admin workflows built on top.',
            },
            {
                title: 'Manage media at scale with Cloudinary',
                detail:
                    'Product imagery and media run through Cloudinary, keeping large media out of the application bundle and the storefront fast.',
            },
            {
                title: 'Give admins Chart.js visibility',
                detail:
                    'The admin panel includes Chart.js dashboards for sales, inventory, and customer analytics so day-to-day decisions are data-backed.',
            },
        ],
        outcome:
            'An end-to-end medical e-commerce platform in production covering storefront, inventory, orders, customers, and administration.',
        reflection:
            'Owning the storefront and admin panel end-to-end made integration decisions cheaper: one API change could be validated against both customer and operations flows in the same release.',
        highlights: [
            { label: 'Ownership', value: 'End-to-end: storefront + admin panel + backend integration' },
            { label: 'Operations', value: 'Inventory, order, and customer management' },
            { label: 'Media', value: 'Cloudinary-managed product media' },
        ],
    },
    {
        slug: 'babycare-marketplace',
        searchTitle: 'BabyCare Multi-Vendor Marketplace Case Study',
        searchDescription: 'See how Bibek Sah built the BabyCare marketplace with Next.js and Node.js, including APIs and dashboards for managing vendors, products, and orders.',
        featured: true,
        index: '02',
        category: 'Multi-vendor marketplace',
        name: 'BabyCare Marketplace',
        monogram: 'BC',
        tagline: 'Many vendors. One marketplace. Clear operations.',
        description:
            'A multi-vendor marketplace for baby and parenting products with a dedicated admin dashboard for products, orders, users, and vendors.',
        role: 'Marketplace frontend, APIs, and role-based dashboards',
        scope: ['React.js', 'Next.js', 'TypeScript', 'Node.js', 'Express.js', 'MongoDB', 'Cloudinary'],
        focusAreas: ['Multi-vendor', 'Role-based access', 'Order tracking', 'Data visualization'],
        url: 'https://www.thebabycareapp.com/',
        urlLabel: 'thebabycareapp.com',
        visualPosition: 'left',
        imageSrc: undefined,
        imageAlt: '',

        challenge:
            'A marketplace with many vendors needs separate workflows for products, orders, users, and vendor management — without giving every vendor access to every operation.',
        process: [
            {
                title: 'Support multi-vendor operations',
                detail:
                    'The platform includes dedicated workflows for managing products, orders, users, and vendors, so each operational role works inside its own lane.',
            },
            {
                title: 'Enforce role-based dashboards',
                detail:
                    'Role-based dashboards built with React/Next.js and TypeScript give vendors and operators exactly the tools their role permits, backed by Node.js/Express.js APIs and MongoDB.',
            },
            {
                title: 'Track marketplace activity in real time',
                detail:
                    'Order tracking and data visualization were built into the dashboards so marketplace operators can see activity as it happens.',
            },
        ],
        outcome:
            'A production multi-vendor marketplace with customer shopping, role-based administration, and operational order tracking.',
        reflection:
            'Role-based access turned out to be the key architectural decision: it kept the vendor, operations, and customer surfaces simple because each one only ever renders what its role allows.',
        highlights: [
            { label: 'Model', value: 'Multi-vendor marketplace' },
            { label: 'Operations', value: 'Role-based dashboards with real-time order tracking' },
            { label: 'Stack', value: 'Node.js/Express.js + MongoDB with Cloudinary media' },
        ],
    },
    {
        slug: 'lookscart',
        searchTitle: 'LooksCart Eyewear Store Case Study',
        searchDescription: 'Follow the LooksCart shopping experience from browsing prescription glasses to checkout. See how Bibek Sah integrated payments into a React storefront.',
        featured: true,
        index: '01',
        category: 'E-commerce',
        name: 'LooksCart',
        monogram: 'LC',
        tagline: 'Browse eyewear. Check out securely.',
        description:
            'An eyewear e-commerce platform for prescription glasses, sunglasses, and fashion eyewear with a full purchase flow from browsing to secure payment.',
        role: 'Storefront and payment integration',
        scope: ['React.js', 'Context API', 'Styled Components', 'Shadcn/UI', 'Payment Integration'],
        focusAreas: ['Product catalog', 'Checkout', 'Payments', 'Responsive design'],
        url: 'https://www.lookscart.com/',
        urlLabel: 'lookscart.com',
        visualPosition: 'right',
        imageSrc: undefined,
        imageAlt: '',

        challenge:
            'Eyewear shoppers browse across prescription glasses, sunglasses, and fashion eyewear — the hard part is keeping the path from discovery to payment smooth for every category.',
        process: [
            {
                title: 'Keep the purchase journey focused',
                detail:
                    'Product browsing and checkout were designed as one continuous flow, organized around the three eyewear categories so category-specific options never break the journey.',
            },
            {
                title: 'Use component-driven UI',
                detail:
                    'React with Context API, Styled Components, and Shadcn/UI supported reusable, category-agnostic interface patterns for catalog, cart, and checkout.',
            },
            {
                title: 'Integrate payments end-to-end',
                detail:
                    'The full purchase flow — from product discovery through secure online payment — was built and integrated, with the app deployed on Vercel.',
            },
        ],
        outcome:
            'A production eyewear commerce platform supporting product discovery, online checkout, and integrated payments.',
        reflection:
            'A focused purchase flow beat a feature-rich one: fewer steps between product and payment meant fewer places for shoppers to drop off.',
        highlights: [
            { label: 'Commerce', value: 'Full purchase flow: browsing to secure payment' },
            { label: 'Categories', value: 'Prescription, sunglasses, and fashion eyewear' },
            { label: 'Deployment', value: 'Vercel' },
        ],
    },
    {
        slug: 'dwork-it',
        searchTitle: 'Dwork-it Next.js Website & SEO Case Study',
        searchDescription: 'How Bibek Sah used Next.js server rendering and technical SEO to make Dwork-it’s software services easier to discover and its corporate website faster to load.',
        featured: false,
        index: '07',
        category: 'Corporate website',
        name: 'Dwork-it',
        monogram: 'DW',
        tagline: 'Server-rendered. Search-ready. Fast.',
        description:
            'A corporate website showcasing IT services and software solutions, with server-side rendering and structured SEO that improved organic search visibility.',
        role: 'Frontend development and SEO implementation',
        scope: ['Next.js', 'React.js', 'Tailwind CSS', 'Shadcn/UI', 'SSR'],
        focusAreas: ['SSR', 'Structured SEO', 'Core Web Vitals', 'Responsive design'],
        url: 'https://www.dworkit.com',
        urlLabel: 'dworkit.com',
        visualPosition: 'left',
        imageSrc: undefined,
        imageAlt: '',

        challenge:
            'A corporate IT-services website needs to present services and software solutions credibly — and be findable in organic search when prospective clients look for them.',
        process: [
            {
                title: 'Render on the server for search',
                detail:
                    'Server-side rendering in Next.js ensured complete, crawlable HTML for services and solution pages instead of client-only content.',
            },
            {
                title: 'Structure the SEO deliberately',
                detail:
                    'Metadata, headings, and structured data were planned per page so search engines could map services to queries.',
            },
            {
                title: 'Protect page-load performance',
                detail:
                    'Code splitting and lazy loading kept the marketing pages fast despite media-heavy sections, protecting Core Web Vitals.',
            },
        ],
        outcome:
            'Improved organic search visibility through SSR and structured SEO implementation, deployed via Render.',
        reflection:
            'SSR plus deliberate, page-level SEO structure — not just keywords — is what moved the visibility needle for the corporate site.',
        highlights: [
            { label: 'SEO', value: 'SSR + structured SEO implementation' },
            { label: 'Performance', value: 'Code splitting and lazy loading' },
            { label: 'Deployment', value: 'Render' },
        ],
    },
    {
        slug: 'applymyfile',
        searchTitle: 'ApplyMyFile Visa Application Case Study',
        searchDescription: 'See how Bibek Sah used React and Next.js to guide ApplyMyFile clients through visa applications, document collection, and multi-step forms.',
        featured: false,
        index: '06',
        category: 'Consultancy platform',
        name: 'ApplyMyFile',
        monogram: 'AM',
        tagline: 'Visa guidance. Documentation. One guided flow.',
        description:
            'A consultancy service platform for visa, documentation, and application services, streamlining multi-step client application workflows into a single guided experience.',
        role: 'Frontend development and guided workflow design',
        scope: ['React.js', 'Next.js', 'Context API', 'Tailwind CSS', 'Shadcn/UI'],
        focusAreas: ['Multi-step workflows', 'Document guidance', 'Client portal', 'Responsive design'],
        url: 'https://www.applymyfile.com',
        urlLabel: 'applymyfile.com',
        visualPosition: 'right',

        challenge:
            'Visa, documentation, and application services involve long, multi-step client workflows that were previously scattered across offices, emails, and manual checklists.',
        process: [
            {
                title: 'Map the client journey end-to-end',
                detail:
                    'The visa and application process was broken into guided multi-step workflows so clients always know their current step, requirements, and next action.',
            },
            {
                title: 'Centralize documentation guidance',
                detail:
                    'Documentation requirements and application services were consolidated into one platform, replacing ad-hoc guidance with consistent, self-serve information.',
            },
            {
                title: 'Keep state predictable with Context API',
                detail:
                    'React/Next.js with Context API and a Tailwind CSS/Shadcn/UI component system kept the multi-step flow state predictable across long sessions.',
            },
        ],
        outcome:
            'Streamlined multi-step client application workflows into a single guided platform for the consultancy and its clients.',
        reflection:
            'Treating the service as a guided workflow — not a form — is what made a document-heavy, high-anxiety process feel manageable to clients.',
        highlights: [
            { label: 'Domain', value: 'Visa, documentation, and application services' },
            { label: 'Workflow', value: 'Guided multi-step client application flow' },
            { label: 'Client', value: 'CenturyClassec' },
        ],
    },
    dworkLabs,
];

export const featuredProjects = projectCatalog
    .filter((project) => project.featured)
    .sort((first, second) => first.index.localeCompare(second.index));

const workTimelineProjects = [
    {
        slug: 'examnepal',
        name: 'ExamNepal',
        description:
            'Online examination and learning platform with mock tests, assessments, analytics, and user management for students, institutes, and corporate organizations, with a companion admin dashboard for exams and question banks.',
        technologies: ['React.js', 'Next.js', 'TypeScript', 'Context API', 'Tailwind CSS', 'Shadcn/UI', 'Java', 'Spring Boot', 'PostgreSQL'],
        url: 'https://www.examsnepal.com',
    },
    {
        slug: 'medishop',
        name: 'Medishop',
        description:
            'Online medical e-commerce platform for browsing and purchasing healthcare and pharmacy products, with an admin system for inventory, orders, and customer management.',
        technologies: ['Next.js', 'React.js', 'Context API', 'Tailwind CSS', 'Shadcn/UI', 'Chart.js', 'Java', 'Spring Boot', 'MySQL', 'Cloudinary'],
    },
    {
        slug: 'babycare-marketplace',
        name: 'BabyCare Marketplace',
        description:
            'Multi-vendor marketplace for baby and parenting products, with a dedicated admin dashboard for managing products, orders, users, and vendors.',
        technologies: ['React.js', 'Next.js', 'TypeScript', 'Context API', 'Tailwind CSS', 'Shadcn/UI', 'Node.js', 'Express.js', 'MongoDB', 'Cloudinary', 'Data Visualization'],
        url: 'https://www.thebabycareapp.com',
    },
    {
        slug: 'lookscart',
        name: 'LooksCart',
        description:
            'Eyewear e-commerce platform for prescription glasses, sunglasses, and fashion eyewear, with integrated online checkout and payment processing.',
        technologies: ['React.js', 'Context API', 'Styled Components', 'Shadcn/UI', 'Payment Integration', 'Vercel'],
        url: 'https://www.lookscart.com',
    },
    {
        slug: 'dwork-it',
        name: 'Dwork-it',
        description:
            'Corporate website and digital platform showcasing IT services and software solutions, built with server-side rendering and structured SEO.',
        technologies: ['Next.js', 'React.js', 'Tailwind CSS', 'Shadcn/UI', 'SEO Optimization', 'SSR', 'Render'],
        url: 'https://www.dworkit.com',
    },
    {
        name: 'Hitayu Clinic',
        description:
            'Healthcare clinic website with service details, appointment information, and SEO-optimized patient guidance.',
        technologies: ['Next.js', 'React.js', 'Tailwind CSS', 'Shadcn/UI', 'SEO Optimization'],
        url: 'https://www.hitayuclinic.com',
    },
    {
        name: 'ApplyMyFile',
        description:
            'Consultancy platform for visa, documentation, and application services, with multi-step client workflows in one guided experience.',
        technologies: ['React.js', 'Next.js', 'Context API', 'Tailwind CSS', 'Shadcn/UI'],
        url: 'https://www.applymyfile.com',
    },
    {
        name: 'ExamNepal Admin Panel',
        description: 'Administration dashboard for managing users, exams, question banks, and roles.',
        technologies: ['React.js', 'Next.js', 'TypeScript', 'Context API', 'Shadcn/UI', 'Node.js', 'Express.js', 'MongoDB'],
        url: 'https://admin-examsnepal.vercel.app',
    },
    {
        name: 'Medishop Admin Panel',
        description: 'Admin dashboard for managing products, inventory, orders, and customers.',
        technologies: ['React.js', 'Next.js', 'Context API', 'Shadcn/UI', 'Chart.js', 'Node.js', 'Express.js', 'MongoDB'],
    },
    {
        name: 'BabyCare Admin Panel',
        description: 'Marketplace operations dashboard for managing products, orders, users, and vendors.',
        technologies: ['React.js', 'Next.js', 'Context API', 'Shadcn/UI', 'Data Visualization'],
        url: 'https://babycare-admin-marketplace.vercel.app',
    },
    {
        name: 'KSM Nepal',
        description: 'Corporate website and digital presence.',
        technologies: ['Next.js', 'React.js', 'Tailwind CSS', 'Shadcn/UI', 'SEO Optimization', 'SSG', 'Responsive Design'],
        url: 'https://www.ksmnepal.com',
    },
    {
        name: dworkLabs.name,
        description: dworkLabs.description,
        technologies: [...dworkLabs.scope, 'SEO Optimization', 'SSG', 'Responsive Design'],
        url: dworkLabs.url,
    },
    {
        name: 'Black and White',
        description: 'Corporate and brand website.',
        technologies: ['Next.js', 'React.js', 'Tailwind CSS', 'Shadcn/UI', 'SEO Optimization', 'SSG', 'Responsive Design'],
        url: 'https://blackandwhite-frontend.vercel.app',
    },
] as const;

export const selectedExperienceProjects = workTimelineProjects.filter(project => 'slug' in project);
