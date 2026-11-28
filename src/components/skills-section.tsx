'use client';
import { skillGroups } from '@/lib/data';
import { useScrollAnimation } from '@/hooks/use-scroll-animation';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { cn } from '@/lib/utils';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1 },
};

export function SkillsSection() {
  const { ref, controls } = useScrollAnimation();
  const { t } = useTranslation();

  // Item names that start with "skills." are translation keys; the rest are proper names.
  const label = (name: string) => (name.startsWith('skills.') ? t(name) : name);

  return (
    <motion.section
      ref={ref}
      id="skills"
      className="w-full scroll-mt-20 py-16 md:py-24 lg:py-32"
      initial="hidden"
      animate={controls}
      variants={containerVariants}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="mb-8 text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">
            {t('skills.title')}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground md:text-lg">
            {t('skills.description')}
          </p>
          <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-card/60 px-4 py-1.5 text-xs text-muted-foreground backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-primary shadow-[0_0_0.5rem_hsl(var(--primary))]" aria-hidden />
            {t('skills.legend')}
          </p>
        </div>

        <motion.div
          className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2 lg:grid-cols-3"
          variants={containerVariants}
        >
          {skillGroups.map((group) => {
            const prodCount = group.items.filter((i) => i.prod).length;
            return (
              <motion.article
                key={group.key}
                variants={itemVariants}
                className={cn(
                  'group relative flex flex-col overflow-hidden rounded-xl border border-border/50 bg-card/60 p-6 shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10',
                  group.wide && 'md:col-span-2 lg:col-span-3'
                )}
              >
                <div
                  aria-hidden
                  className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-primary/10 blur-2xl transition-opacity duration-500 opacity-0 group-hover:opacity-100"
                />
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10 transition-all duration-300 group-hover:scale-110 group-hover:bg-primary/20">
                    <group.icon className="h-6 w-6 text-primary transition-transform duration-300 group-hover:rotate-12" aria-hidden />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-headline text-lg font-bold leading-tight">
                      {t(`skills.groups.${group.key}.title`)}
                    </h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {t(`skills.groups.${group.key}.description`)}
                    </p>
                  </div>
                </div>

                <ul className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item.name}
                      className={cn(
                        'inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition-colors',
                        item.prod
                          ? 'border-primary/50 bg-primary/10 text-foreground'
                          : 'border-border bg-secondary/60 text-secondary-foreground'
                      )}
                    >
                      {item.icon ? <item.icon className="h-3.5 w-3.5" aria-hidden /> : null}
                      {label(item.name)}
                      {item.prod ? (
                        <>
                          <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden />
                          <span className="sr-only">({t('skills.prodShort')})</span>
                        </>
                      ) : null}
                    </li>
                  ))}
                </ul>

                {prodCount > 0 && (
                  <p className="mt-auto pt-5 text-xs text-primary">
                    {t('skills.prodCount', { count: prodCount })}
                  </p>
                )}
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </motion.section>
  );
}
