'use client';
import { Card } from './ui/card';
import { Briefcase, Calendar } from 'lucide-react';
import { useScrollAnimation } from '@/hooks/use-scroll-animation';

export function AboutSection() {
    const { ref, controls } = useScrollAnimation();

  return (
    <section id="about" className="w-full py-16 md:py-24 lg:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="space-y-2 text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">
            About Me
          </h2>
          <p className="mx-auto max-w-[800px] text-muted-foreground md:text-lg">
            I am a passionate full-stack developer with a knack for creating
            dynamic and user-friendly web applications. With a strong
            foundation in both front-end and back-end technologies, I enjoy
            bringing ideas to life, from concept to deployment. I am always
            eager to learn new technologies and take on challenging
            projects.
          </p>
        </div>
        <div className="mx-auto mt-12 grid max-w-3xl gap-8 md:grid-cols-2">
            <Card className="p-6">
              <div className="flex items-center gap-4">
                <Briefcase className="h-10 w-10 text-primary" />
                <div>
                  <p className="text-sm text-muted-foreground">Experience</p>
                  <p className="text-xl font-bold">1+ Years</p>
                </div>
              </div>
            </Card>
            <Card className="p-6">
              <div className="flex items-center gap-4">
                <Calendar className="h-10 w-10 text-primary" />
                <div>
                  <p className="text-sm text-muted-foreground">Projects</p>
                  <p className="text-xl font-bold">10+ Completed</p>
                </div>
              </div>
            </Card>
        </div>
      </div>
    </section>
  );
}
