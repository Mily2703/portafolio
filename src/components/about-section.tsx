'use client';
import { Card } from './ui/card';
import { Briefcase, Calendar } from 'lucide-react';
import { useScrollAnimation } from '@/hooks/use-scroll-animation';
import { useTranslation } from 'react-i18next';

export function AboutSection() {
    const { ref, controls } = useScrollAnimation();
    const { t } = useTranslation();

  return (
    <section id="about" className="w-full py-16 md:py-24 lg:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="space-y-2 text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">
            {t('about.title')}
          </h2>
          <p className="mx-auto max-w-[800px] text-muted-foreground md:text-lg">
            {t('about.description')}
          </p>
        </div>
        <div className="mx-auto mt-12 grid max-w-3xl gap-8 md:grid-cols-2">
            <Card className="p-6">
              <div className="flex items-center gap-4">
                <Briefcase className="h-10 w-10 text-primary" />
                <div>
                  <p className="text-sm text-muted-foreground">{t('about.experienceLabel')}</p>
                  <p className="text-xl font-bold">{t('about.experienceValue')}</p>
                </div>
              </div>
            </Card>
            <Card className="p-6">
              <div className="flex items-center gap-4">
                <Calendar className="h-10 w-10 text-primary" />
                <div>
                  <p className="text-sm text-muted-foreground">{t('about.projectsLabel')}</p>
                  <p className="text-xl font-bold">{t('about.projectsValue')}</p>
                </div>
              </div>
            </Card>
        </div>
      </div>
    </section>
  );
}
