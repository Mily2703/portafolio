'use client';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowDown, Download } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function HeroSection() {
    const { t } = useTranslation();
    const avatarImage = PlaceHolderImages.find((p) => p.id === 'about-me');

  return (
    <section id="home" className="relative w-full overflow-hidden py-24 md:py-32 lg:py-40">
      <div className="container relative z-10 mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row items-center justify-center gap-12 text-center lg:text-left">
             {avatarImage && (
                <div className="lg:hidden">
                    <Image
                        src={avatarImage.imageUrl}
                        alt={avatarImage.description}
                        data-ai-hint={avatarImage.imageHint}
                        width={180}
                        height={180}
                        className="rounded-full object-cover shadow-2xl aspect-square"
                    />
                </div>
            )}
            <div className="max-w-3xl">
                <p className="text-lg text-primary font-medium">{t('hero.greeting')}</p>
                <h1 className="font-headline text-5xl font-bold tracking-tighter text-foreground sm:text-6xl md:text-7xl lg:text-8xl">
                    {t('hero.title')}
                    <br />
                    {t('hero.subtitle')}
                </h1>
                <div className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-4">
                    <Button asChild size="lg" className="group">
                    <Link href="#portfolio">{t('hero.myWorks')} <ArrowDown className="ml-2 h-5 w-5 transition-transform group-hover:translate-y-1" /></Link>
                    </Button>
                    <Button asChild size="lg" variant="outline">
                    <a href="/cv-milagros-tongo-alejandro.pdf" download>{t('hero.downloadCV')} <Download className="ml-2 h-5 w-5" /></a>
                    </Button>
                </div>
            </div>
        </div>
      </div>
       <div className="absolute inset-0 -z-10">
        <div
          className="absolute right-0 top-0 h-96 w-96 animate-blob rounded-full bg-primary/20 opacity-30 filter blur-3xl"
          style={{ animationDelay: '0s' }}
        ></div>
        <div
          className="absolute -left-32 bottom-16 h-96 w-96 animate-blob rounded-full bg-accent/20 opacity-30 filter blur-3xl"
          style={{ animationDelay: '2s' }}
        ></div>
      </div>
    </section>
  );
}
