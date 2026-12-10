import EducationGrid from '@/components/experience/education-grid';
import ExperienceCard from '@/components/experience/experience-card';
import ProjectTimeline from '@/components/projects/project-timeline';
import ScrollReveal from '@/components/animation/scroll-reveal';
import { educationData, experienceData } from '@/content/experience';
import { workTimelineProjects } from '@/content/projects';

const LEAD_PROJECTS = 5;

const groupHeadingClass = 'type-eyebrow font-semibold tracking-[-0.016em] text-brand';

export default function ExperienceSection() {
    const { section, title, subtitle, headline, experience } = experienceData;
    const leadProjects = workTimelineProjects.slice(0, LEAD_PROJECTS);

    return (
        <section
            id="experience"
            aria-labelledby="experience-heading"
            className="cv-auto relative isolate overflow-hidden py-10 sm:py-14 lg:py-16"
        >
            <div className="mx-auto w-full max-w-400 px-5 sm:px-8 lg:px-[6%]">
                <ScrollReveal y={16} duration={0.7}>
                    <p className="type-caption flex items-center gap-4 font-semibold uppercase tracking-[0.2em] text-muted-foreground sm:text-sm">
                        <span className="text-brand">{section}</span>
                        <span>{title}</span>
                    </p>
                </ScrollReveal>

                <div className="mt-8 grid gap-6 sm:mt-12 lg:mt-14 lg:grid-cols-12 lg:gap-x-12">
                    <ScrollReveal className="lg:col-span-4" y={20} delay={80}>
                        <p className={groupHeadingClass}>{subtitle}</p>
                    </ScrollReveal>

                    <ScrollReveal className="lg:col-span-8" y={40} delay={160} duration={0.9}>
                        <h2
                            id="experience-heading"
                            className="text-balance text-[clamp(2.25rem,6.2vw,6rem)] font-bold leading-[1.04] tracking-[-0.05em] text-foreground"
                        >
                            {headline}
                        </h2>
                    </ScrollReveal>
                </div>

                <div className="mt-12 sm:mt-16 lg:mt-20">
                    <h3 className="sr-only">Work history</h3>
                    <ul className="space-y-6">
                        {experience.map((job) => (
                            <li key={`${job.company}-${job.position}`}>
                                <ScrollReveal y={28}>
                                    <ExperienceCard job={job} />
                                </ScrollReveal>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="mt-16 sm:mt-24">
                    <ScrollReveal y={16} duration={0.7}>
                        <h3 className={groupHeadingClass}>Selected projects</h3>
                    </ScrollReveal>

                    <ScrollReveal className="mt-8 sm:mt-10" y={32} delay={80}>
                        <ProjectTimeline projects={leadProjects} />
                    </ScrollReveal>
                </div>

                <div className="mt-16 sm:mt-24">
                    <ScrollReveal y={16} duration={0.7}>
                        <h3 className={groupHeadingClass}>Education &amp; certifications</h3>
                    </ScrollReveal>

                    <ScrollReveal className="mt-8 sm:mt-10" y={28} delay={80}>
                        <EducationGrid items={educationData} />
                    </ScrollReveal>
                </div>
            </div>
        </section>
    );
}
