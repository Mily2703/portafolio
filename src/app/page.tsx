'use client';
import { Header } from '@/components/header';
import { HeroSection } from '@/components/hero-section';
import { AboutSection } from '@/components/about-section';
import { ProjectsSection } from '@/components/projects-section';
import { ContactSection } from '@/components/contact-section';
import { Footer } from '@/components/footer';
import { Sidebar } from '@/components/sidebar';
import { SkillsSection } from '@/components/skills-section';
import { LayoutGenerator } from '@/components/layout-generator';
import { projects } from '@/lib/data';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Wand2 } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex min-h-dvh bg-background/80 text-foreground backdrop-blur-sm">
      <Sidebar />
      <div className="flex flex-1 flex-col">
        <Header />
        <main className="flex-1 px-4 sm:px-8 md:px-12 lg:px-16">
          <HeroSection />
          <ProjectsSection />
          <AboutSection />
          <SkillsSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
      <div className="fixed bottom-8 right-8 z-50">
        <Sheet>
          <SheetTrigger asChild>
            <Button size="lg" className="rounded-full shadow-lg">
              <Wand2 className="mr-2 h-5 w-5" />
              Generate Layout
            </Button>
          </SheetTrigger>
          <SheetContent className="w-[400px] sm:w-[540px] p-0">
            <LayoutGenerator projects={projects.map(p => ({...p, name: p.name.split('.').pop() || '', description: p.description.split('.').pop() || ''}))} />
          </SheetContent>
        </Sheet>
      </div>
    </div>
  );
}
