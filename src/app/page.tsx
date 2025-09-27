import { Header } from '@/components/header';
import { HeroSection } from '@/components/hero-section';
import { AboutSection } from '@/components/about-section';
import { ProjectsSection } from '@/components/projects-section';
import { ContactSection } from '@/components/contact-section';
import { Footer } from '@/components/footer';
import { Sidebar } from '@/components/sidebar';
import { ResumeSection } from '@/components/resume-section';

export default function Home() {
  return (
    <div className="flex min-h-dvh bg-background text-foreground">
      <Sidebar />
      <div className="flex flex-1 flex-col">
        <Header />
        <main className="flex-1 px-4 sm:px-8 md:px-12 lg:px-16">
          <HeroSection />
          <ProjectsSection />
          <AboutSection />
          <ResumeSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </div>
  );
}
