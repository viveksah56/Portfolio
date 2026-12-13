import type { Metadata } from 'next';
import Header from '@/components/Header';
import JsonLd from '@/components/json-ld';
import HeroSections from '@/components/sections/hero-sections';
import StorySection from '@/components/sections/story-section';
import ExperienceSection from '@/components/sections/experience-section';
import ProjectsSection from '@/components/sections/projects-section';
import WorkSection from '@/components/sections/work-section';
import ServicesSection from '@/components/sections/services-section';
import ContactSection from '@/components/sections/contact-section';
import ProfileSection from '@/components/sections/profile-section';
import { homeStructuredData } from '@/lib/structured-data';

export const metadata: Metadata = {
    alternates: { canonical: '/', languages: { 'en-US': '/', 'x-default': '/' } },
};

export default function Home() {
    return (
        <>
            <JsonLd data={homeStructuredData} />
            <Header />
            <main id="main" tabIndex={-1} className="outline-none">
                <HeroSections />
                <StorySection />
                <ExperienceSection />
                <ProjectsSection />
                <WorkSection />
                <ProfileSection />
                <ServicesSection />
                <ContactSection />
            </main>
        </>
    );
}
