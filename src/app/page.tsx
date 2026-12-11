import Header from '@/components/Header';
import HeroSections from '@/components/sections/hero-sections';
import StorySection from '@/components/sections/story-section';
import ExperienceSection from '@/components/sections/experience-section';
import ProjectsSection from '@/components/sections/projects-section';
import WorkSection from '@/components/sections/work-section';
import ContactSection from '@/components/sections/contact-section';
import ProfileSection from '@/components/sections/profile-section';

export default function Home() {
    return (
        <>
            <Header />
            <main id="main" tabIndex={-1} className="outline-none">
                <HeroSections />
                <StorySection />
                <ExperienceSection />
                <ProjectsSection />
                <WorkSection />
                <ProfileSection />
                <ContactSection />
            </main>
        </>
    );
}
