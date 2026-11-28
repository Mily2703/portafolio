'use client';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Award, BadgeCheck, Briefcase, GraduationCap, Languages, Star } from 'lucide-react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { useScrollAnimation } from '@/hooks/use-scroll-animation';
import { timeline } from '@/lib/data';

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

function Bullet() {
  return <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden />;
}

/** Renders "Label: text" with the label in bold when the translation has a colon prefix. */
function Highlight({ text }: { text: string }) {
  const idx = text.indexOf(': ');
  if (idx > 0 && idx < 40) {
    return (
      <span>
        <strong className="font-semibold text-foreground">{text.slice(0, idx)}:</strong>{' '}
        <span className="text-muted-foreground">{text.slice(idx + 2)}</span>
      </span>
    );
  }
  return <span className="text-muted-foreground">{text}</span>;
}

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
                          <Bullet />
                        )}
                        <Highlight text={t(`${base}.highlights.${i}`)} />
                      </li>
                    ))}
                  </ul>
                  {item.featured ? (
                    <div className="mt-5 rounded-xl border border-primary/30 bg-primary/5 p-4">
                      <p className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-primary">
                        <Star className="h-3.5 w-3.5" aria-hidden /> {t('journey.featuredLabel')}
                      </p>
                      <p className="mt-1 font-headline font-bold">{t(`${base}.featured.title`)}</p>
                      <p className="text-xs text-muted-foreground">{t(`${base}.featured.stack`)}</p>
                      <ul className="mt-3 space-y-2 text-sm">
                        {Array.from({ length: item.featured }, (_, i) => (
                          <li key={i} className="flex gap-2">
                            <Bullet />
                            <Highlight text={t(`${base}.featured.highlights.${i}`)} />
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                </Card>
              </motion.li>
            );
          })}
        </ol>

        <div className="mx-auto mt-12 grid max-w-3xl gap-8 md:grid-cols-2">
          <motion.div variants={itemVariants}>
            <Card className="h-full bg-card/80 p-6 backdrop-blur-sm">
              <div className="mb-4 flex items-center gap-3">
                <BadgeCheck className="h-6 w-6 text-primary" aria-hidden />
                <h3 className="font-headline text-lg font-bold">{t('journey.certificationsTitle')}</h3>
              </div>
              <p className="font-medium">{t('journey.certification.name')}</p>
              <p className="text-sm text-muted-foreground">{t('journey.certification.issuer')}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <Badge variant="secondary">{t('journey.certification.date')}</Badge>
                <Badge variant="outline" className="border-primary/40">
                  {t('journey.certification.credential')}
                </Badge>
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
              <p className="mt-4 text-sm text-primary">{t('journey.banking')}</p>
            </Card>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}
