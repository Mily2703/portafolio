'use client';
import { Card } from './ui/card';
import { BadgeCheck, Briefcase, GraduationCap } from 'lucide-react';
import { useScrollAnimation } from '@/hooks/use-scroll-animation';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0 },
};

export function AboutSection() {
    const { ref, controls } = useScrollAnimation();
    const { t } = useTranslation();

  return (
    <motion.section 
        ref={ref}
        id="about" 
        className="w-full scroll-mt-20 py-16 md:py-24 lg:py-32"
        initial="hidden"
        animate={controls}
        variants={{
            visible: { transition: { staggerChildren: 0.2 } },
        }}
    >
      <div className="container mx-auto px-4 md:px-6">
        <motion.div 
            className="space-y-2 text-center"
            variants={cardVariants}
        >
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">
            {t('about.title')}
          </h2>
          <p className="mx-auto max-w-[800px] text-muted-foreground md:text-lg">
            {t('about.description')}
          </p>
        </motion.div>
        <div className="mx-auto mt-12 grid max-w-4xl gap-6 md:grid-cols-3">
            <motion.div variants={cardVariants}>
                <Card className="p-6 h-full">
                <div className="flex items-center gap-4">
                    <Briefcase className="h-10 w-10 shrink-0 text-primary" aria-hidden />
                    <div>
                    <p className="text-sm text-muted-foreground">{t('about.experienceLabel')}</p>
                    <p className="text-xl font-bold">{t('about.experienceValue')}</p>
                    </div>
                </div>
                </Card>
            </motion.div>
            <motion.div variants={cardVariants}>
                <Card className="p-6 h-full">
                <div className="flex items-center gap-4">
                    <GraduationCap className="h-10 w-10 shrink-0 text-primary" aria-hidden />
                    <div>
                    <p className="text-sm text-muted-foreground">{t('about.projectsLabel')}</p>
                    <p className="text-xl font-bold">{t('about.projectsValue')}</p>
                    </div>
                </div>
                </Card>
            </motion.div>
            <motion.div variants={cardVariants}>
                <Card className="p-6 h-full">
                <div className="flex items-center gap-4">
                    <BadgeCheck className="h-10 w-10 shrink-0 text-primary" aria-hidden />
                    <div>
                    <p className="text-sm text-muted-foreground">{t('about.certLabel')}</p>
                    <p className="text-xl font-bold">{t('about.certValue')}</p>
                    </div>
                </div>
                </Card>
            </motion.div>
        </div>
      </div>
    </motion.section>
  );
}
