import { TypewriterEffect } from '@/components/ui/typewriter-effect';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import * as motion from 'motion/react-client';
import ScrollReveal from '@/components/animation/scroll-reveal';
import ProjectDetails from '@/components/projects/project-details';
import ProjectVisual from '@/components/projects/project-visual';
import { Badge } from '@/components/ui/badge';
import { featuredProjects, selectedProjectsSection } from '@/content/projects';
import { cn } from '@/lib/utils';

const labelClass =
    'text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground sm:text-xs';

const statusBadgeClass =
    'h-auto rounded-full border-border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-muted-foreground sm:text-xs';

export default function ProjectsSection() {
    const { section, title, headline, intro } = selectedProjectsSection;

    return (
        <section
            id="work"
            aria-labelledby="projects-heading"
            className="cv-auto relative isolate overflow-hidden py-10 sm:py-14 lg:py-16"
        >
            <div className="mx-auto w-full max-w-400 px-5 sm:px-8 lg:px-[6%]">
                <ScrollReveal y={16} duration={0.7}>
                    <p className="type-caption flex items-center gap-4 font-semibold uppercase tracking-[0.2em] text-muted-foreground sm:text-sm">
                        <TypewriterEffect className="text-brand" text={section} />
                        <span>{title}</span>
                    </p>
                </ScrollReveal>

                <div className="mt-8 grid gap-8 sm:mt-12 lg:grid-cols-12 lg:items-end lg:gap-x-12">
                    <ScrollReveal className="lg:col-span-8" y={40} delay={120} duration={0.9}>
                        <h2
                            id="projects-heading"
                            className="text-balance text-[clamp(2.25rem,6.2vw,6rem)] font-bold leading-[1.04] tracking-[-0.05em] text-foreground"
                        >
                            {headline.map((line) => (
                                <span key={line} className="block">
                                    {line}
                                </span>
                            ))}
                        </h2>
                    </ScrollReveal>

                    <ScrollReveal className="lg:col-span-4" y={24} delay={240}>
                        <p className="max-w-[40ch] text-pretty text-[17px] font-normal leading-[1.47059] tracking-[-0.022em] text-muted-foreground sm:text-[19px] sm:leading-[1.42105] sm:tracking-[0.012em] lg:text-[17px] lg:leading-[1.47059] lg:tracking-[-0.022em]">
                            {intro}
                        </p>
                        <Link
                            href="/projects"
                            className="mt-4 inline-flex items-center gap-1.5 rounded-sm text-sm font-semibold text-foreground underline decoration-border underline-offset-4 transition-colors hover:text-brand hover:decoration-brand focus-visible:text-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                        >
                            Browse project directory
                            <ArrowUpRight className="size-4" aria-hidden="true" />
                        </Link>
                    </ScrollReveal>
                </div>

                <ol className="mt-12 border-t border-border sm:mt-16">
                    {featuredProjects.map((project) => (
                        <li key={project.slug} className="border-b border-border py-10 sm:py-14 lg:py-16">
                            <ScrollReveal y={18} duration={0.48} amount={0.1} once>
                                <div className="flex items-center justify-between gap-4">
                                    <p className={cn(labelClass, 'flex items-center gap-4 sm:gap-6')}>
                                        <span>{project.index}</span>
                                        <span>{project.category}</span>
                                    </p>
                                    <Badge variant="outline" className={statusBadgeClass}>
                                        {project.url ? 'Live production' : 'Case study'}
                                    </Badge>
                                </div>

                                <div className="mt-6 grid gap-10 lg:mt-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:items-center lg:gap-x-16 xl:gap-x-24">
                                    <motion.div
                                        className={cn(project.visualPosition === 'right' && 'lg:order-2')}
                                        whileHover={{ y: -4 }}
                                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                                    >
                                        <ProjectVisual project={project} />
                                    </motion.div>
                                    <ProjectDetails
                                        project={project}
                                        className={cn(project.visualPosition === 'right' && 'lg:order-1')}
                                    />
                                </div>
                            </ScrollReveal>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
}
