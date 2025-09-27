import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { MoveRight } from 'lucide-react';

export function HeroSection() {
  return (
    <section className="relative w-full overflow-hidden py-24 md:py-32 lg:py-40">
      <div className="container relative z-10 mx-auto px-4 text-center md:px-6">
        <div className="mx-auto max-w-3xl">
          <h1 className="font-headline text-4xl font-bold tracking-tighter text-foreground sm:text-5xl md:text-6xl lg:text-7xl">
            Crafting Digital Experiences
          </h1>
          <p className="mt-6 text-lg text-muted-foreground md:text-xl">
            A creative full-stack developer passionate about building beautiful,
            functional, and user-centric web applications.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button asChild size="lg">
              <Link href="#projects">View My Work</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="#contact">
                Get in Touch <MoveRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
      <div className="absolute inset-0 -z-10">
        <div
          className="absolute left-1/4 top-1/4 h-32 w-32 animate-blob rounded-full bg-accent/10 opacity-50 filter blur-3xl"
          style={{ animationDelay: '0s' }}
        ></div>
        <div
          className="absolute right-1/4 top-1/2 h-32 w-32 animate-blob rounded-full bg-primary/10 opacity-50 filter blur-3xl"
          style={{ animationDelay: '2s' }}
        ></div>
        <div
          className="absolute bottom-1/4 left-1/3 h-32 w-32 animate-blob rounded-full bg-secondary/20 opacity-50 filter blur-3xl"
          style={{ animationDelay: '4s' }}
        ></div>
      </div>
    </section>
  );
}
