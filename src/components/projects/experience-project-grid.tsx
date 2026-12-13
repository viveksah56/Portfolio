import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import ScrollReveal from '@/components/animation/scroll-reveal';
import { Badge } from '@/components/ui/badge';
import type { selectedExperienceProjects } from '@/content/projects';
import { cn } from '@/lib/utils';

const actionClass = 'inline-flex min-h-11 items-center gap-2 rounded-sm text-sm font-semibold text-foreground transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring';

export default function ExperienceProjectGrid({ projects }: { projects: typeof selectedExperienceProjects }) {
    return (
        <ul role="list" aria-labelledby="experience-projects-heading" className="mt-6 grid gap-4 sm:mt-8 sm:grid-cols-2 xl:grid-cols-3">
            {projects.map((project, index) => {
                const featured = index === 0;

                return (
                    <li key={project.slug} className={cn('min-w-0', featured && 'sm:col-span-2')}>
                        <ScrollReveal className="h-full" y={12} duration={0.42} delay={index * 40}>
                            <article
                                className={cn(
                                    'flex h-full flex-col rounded-2xl border border-border bg-card p-4 hover:border-brand/40 focus-within:border-brand/40 motion-safe:transition-[border-color,transform] motion-safe:duration-200 motion-safe:hover:-translate-y-0.5 sm:p-6',
                                    featured && 'border-brand/25 bg-linear-to-br from-brand/10 to-card md:grid md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] md:gap-6 xl:gap-8',
                                )}
                            >
                                <div>
                                    <h4 className="text-balance text-xl font-semibold tracking-tight">{project.name}</h4>
                                    <p className="mt-2 max-w-[65ch] text-sm leading-relaxed text-muted-foreground sm:text-base">{project.description}</p>
                                </div>
                                <div className={cn(
                                    'mt-4 flex flex-1 flex-col',
                                    featured && 'md:mt-0 md:border-s md:border-border md:ps-6 xl:ps-8',
                                )}>
                                    <ul aria-label={`${project.name} technologies`} className="mb-4 flex flex-wrap gap-1.5">
                                        {project.technologies.slice(0, 6).map(technology => (
                                            <li key={technology}>
                                                <Badge variant="secondary" className="h-auto rounded-full px-2.5 py-0.5">{technology}</Badge>
                                            </li>
                                        ))}
                                    </ul>
                                    <div className="mt-auto flex flex-wrap gap-x-4 border-t border-border pt-1">
                                        <Link
                                            href={`/projects/${project.slug}`}
                                            aria-label={`Read the ${project.name} case study`}
                                            className={actionClass}
                                        >
                                            Case study
                                            <ArrowRight className="size-4" aria-hidden="true" />
                                        </Link>
                                        {'url' in project && project.url ? (
                                            <a href={project.url} className={actionClass} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${project.name} (opens in a new tab)`}>
                                                Visit site
                                                <ArrowUpRight className="size-4" aria-hidden="true" />
                                            </a>
                                        ) : null}
                                    </div>
                                </div>
                            </article>
                        </ScrollReveal>
                    </li>
                );
            })}
        </ul>
    );
}
