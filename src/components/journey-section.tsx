'use client';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Award, Briefcase, GraduationCap, Languages, Sparkles } from 'lucide-react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { useScrollAnimation } from '@/hooks/use-scroll-animation';
import { softSkills, timeline } from '@/lib/data';

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export function JourneySection() {
  const { ref, controls } = useScrollAnimation();
  const { t } = useTranslation();

  return (
    <motion.section
      ref={ref}
      id="journey"
      className="w-full scroll-mt-20 py-16 md:py-24 lg:py-32"
      initial="hidden"
      animate={controls}
      variants={{ visible: { transition: { staggerChildren: 0.2 } } }}
    >
      <div className="container mx-auto px-4 md:px-6">
        <motion.div className="mb-12 text-center" variants={itemVariants}>
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">
            {t('journey.title')}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground md:text-lg">
            {t('journey.description')}
          </p>
        </motion.div>

        <ol className="relative mx-auto max-w-3xl space-y-8 border-l border-primary/30 pl-8">
          {timeline.map((item) => {
            const Icon = item.type === 'education' ? GraduationCap : Briefcase;
            const base = `journey.items.${item.key}`;
            return (
              <motion.li key={item.key} className="relative" variants={itemVariants}>
                <span className="absolute -left-[3.05rem] top-6 flex h-9 w-9 items-center justify-center rounded-full border border-primary/40 bg-background shadow-[0_0_0.75rem_hsl(var(--primary)/0.35)]">
                  <Icon className="h-4 w-4 text-primary" aria-hidden />
                </span>
                <Card className="bg-card/80 p-6 backdrop-blur-sm transition-all duration-300 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wider text-primary">
                        {t(`journey.${item.type}`)}
                      </p>
                      <h3 className="font-headline text-xl font-bold">{t(`${base}.title`)}</h3>
                      <p className="text-sm text-muted-foreground">{t(`${base}.place`)}</p>
                    </div>
                    <Badge variant="secondary" className="whitespace-nowrap">
                      {t(`${base}.date`)}
                    </Badge>
                  </div>
                  <ul className="mt-4 space-y-2 text-sm">
                    {Array.from({ length: item.highlights }, (_, i) => (
                      <li key={i} className="flex gap-2">
                        {item.type === 'education' && i === 0 ? (
                          <Award className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
                        ) : (
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden />
                        )}
                        <span>{t(`${base}.highlights.${i}`)}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              </motion.li>
            );
          })}
        </ol>

        <div className="mx-auto mt-12 grid max-w-3xl gap-8 md:grid-cols-2">
          <motion.div variants={itemVariants}>
            <Card className="h-full bg-card/80 p-6 backdrop-blur-sm">
              <div className="mb-4 flex items-center gap-3">
                <Sparkles className="h-6 w-6 text-primary" aria-hidden />
                <h3 className="font-headline text-lg font-bold">{t('journey.softSkillsTitle')}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {softSkills.map((skill) => (
                  <Badge key={skill} variant="outline" className="border-primary/40">
                    {t(`journey.softSkills.${skill}`)}
                  </Badge>
                ))}
              </div>
            </Card>
          </motion.div>
          <motion.div variants={itemVariants}>
            <Card className="h-full bg-card/80 p-6 backdrop-blur-sm">
              <div className="mb-4 flex items-center gap-3">
                <Languages className="h-6 w-6 text-primary" aria-hidden />
                <h3 className="font-headline text-lg font-bold">{t('journey.languagesTitle')}</h3>
              </div>
              <ul className="space-y-2 text-sm">
                <li className="flex justify-between gap-4">
                  <span>{t('journey.languages.spanish')}</span>
                  <span className="text-muted-foreground">{t('journey.languages.native')}</span>
                </li>
                <li className="flex justify-between gap-4">
                  <span>{t('journey.languages.english')}</span>
                  <span className="text-muted-foreground">{t('journey.languages.intermediate')}</span>
                </li>
              </ul>
              <p className="mt-4 text-sm text-primary">{t('journey.availability')}</p>
            </Card>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}
