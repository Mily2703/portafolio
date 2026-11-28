'use client';
import { skills } from '@/lib/data';
import { useScrollAnimation } from '@/hooks/use-scroll-animation';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
  },
};

export function SkillsSection() {
    const { ref, controls } = useScrollAnimation();
    const { t } = useTranslation();

  return (
    <motion.section
        ref={ref}
        id="skills"
        className="w-full py-16 md:py-24 lg:py-32"
        initial="hidden"
        animate={controls}
        variants={containerVariants}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="mb-12 text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">
            {t('skills.title')}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground md:text-lg">
            {t('skills.description')}
          </p>
        </div>
        <motion.div 
            className="mx-auto grid max-w-5xl grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4"
            variants={containerVariants}
        >
          {skills.map((skill) => (
            <motion.div
              key={skill.name}
              className="group flex flex-col items-center justify-center gap-4 rounded-xl border border-border/20 bg-card/50 p-6 text-center shadow-sm transition-all duration-300 hover:border-primary/50 hover:bg-primary/10 hover:shadow-lg hover:-translate-y-2"
              variants={itemVariants}
            >
              <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 transition-all duration-300 group-hover:scale-110 group-hover:bg-primary/20">
                <skill.icon aria-hidden className="h-8 w-8 text-primary transition-all duration-300 group-hover:rotate-12" />
              </div>
              <span className="font-medium text-sm transition-colors group-hover:text-primary">
                {skill.name}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
}
