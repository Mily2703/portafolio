import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Download, ArrowDown } from 'lucide-react';

export function HeroSection() {
  return (
    <section id="home" className="relative w-full overflow-hidden py-24 md:py-32 lg:py-40">
      <div className="container relative z-10 mx-auto px-4 md:px-6">
        <div className="max-w-3xl">
          <p className="text-lg text-primary font-medium">Let's meet!</p>
          <h1 className="font-headline text-5xl font-bold tracking-tighter text-foreground sm:text-6xl md:text-7xl lg:text-8xl">
            I'm Alex Walker
            <br />
            Digital designer and illustrator.
          </h1>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Button asChild size="lg">
              <Link href="#projects">My Works <ArrowDown className="ml-2 h-5 w-5" /></Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="#resume">
                Download CV <Download className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
       <div className="absolute inset-0 -z-10">
        <div
          className="absolute right-0 top-0 h-96 w-96 animate-blob rounded-full bg-primary/10 opacity-30 filter blur-3xl"
          style={{ animationDelay: '0s' }}
        ></div>
      </div>
    </section>
  );
}
