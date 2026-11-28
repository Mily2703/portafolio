'use client';
import Image from 'next/image';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { projects } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { useScrollAnimation } from '@/hooks/use-scroll-animation';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import Autoplay from 'embla-carousel-autoplay';
import { ExternalLink, Github, GraduationCap } from 'lucide-react';
import { cn } from '@/lib/utils';

const MAX_TECH = 6;

export function ProjectsSection() {
  const { ref, controls } = useScrollAnimation();
  const { t } = useTranslation();

  return (
    <motion.section
      ref={ref}
      id="portfolio"
      className="w-full scroll-mt-20 py-16 md:py-24 lg:py-32"
      initial="hidden"
      animate={controls}
      variants={{
        visible: { opacity: 1, y: 0 },
        hidden: { opacity: 0, y: 50 },
      }}
      transition={{ duration: 0.5 }}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="mb-12 text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">
            {t('projects.title')}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground md:text-lg">
            {t('projects.description')}
          </p>
        </div>
        <Carousel
          plugins={[Autoplay({ delay: 4000, stopOnInteraction: true, stopOnMouseEnter: true })]}
          opts={{ align: 'start', loop: true }}
          className="w-full max-w-6xl mx-auto"
        >
          <CarouselContent className="-ml-4">
            {projects.map((project) => {
              const projectImage = PlaceHolderImages.find((p) => p.id === project.image);
              const name = t(`projects.${project.key}.name`);
              const mainUrl = project.demoUrl ?? project.repositoryUrl;
              return (
                <CarouselItem key={project.key} className="md:basis-1/2 lg:basis-1/3 pl-4">
                  <Card
                    className={cn(
                      'group relative flex h-full flex-col overflow-hidden shadow-lg transition-all duration-300 ease-in-out hover:-translate-y-1 hover:border-primary/50 hover:shadow-primary/20 bg-card/80 backdrop-blur-sm',
                      project.featured && 'border-primary/60 shadow-primary/20'
                    )}
                  >
                    {project.featured && (
                      <span className="absolute right-3 top-3 z-10 inline-flex items-center gap-1 rounded-full bg-primary px-3 py-1 text-xs font-bold text-primary-foreground shadow-[0_0_0.75rem_hsl(var(--primary)/0.6)]">
                        <GraduationCap className="h-3.5 w-3.5" aria-hidden />
                        {t(`projects.badges.${project.featured}`)}
                      </span>
                    )}
                    <a
                      href={mainUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      tabIndex={-1}
                      className="relative block aspect-video overflow-hidden"
                    >
                      {projectImage ? (
                        <Image
                          src={projectImage.imageUrl}
                          alt={t('a11y.projectScreenshot', { name })}
                          fill
                          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                          className="object-cover object-top transition-transform duration-300 group-hover:scale-105"
                        />
                      ) : project.cover ? (
                        <div
                          aria-hidden
                          className="relative flex h-full w-full flex-col justify-end gap-1 bg-gradient-to-br from-primary/30 via-card to-card p-5 font-code text-xs transition-transform duration-300 group-hover:scale-105"
                        >
                          <project.cover.icon className="absolute right-6 top-1/2 h-16 w-16 -translate-y-1/2 text-primary/30" />
                          {project.cover.lines.map((line, i) => (
                            <span
                              key={i}
                              className={cn('whitespace-pre', i === 0 ? 'text-primary' : 'text-muted-foreground')}
                            >
                              {line}
                            </span>
                          ))}
                        </div>
                      ) : null}
                      <span className="absolute left-3 top-3 rounded-full bg-background/80 px-3 py-1 text-xs font-medium text-primary backdrop-blur-sm">
                        {t(`projects.${project.key}.category`)}
                      </span>
                    </a>
                    <CardHeader>
                      <CardTitle className="font-headline text-xl group-hover:text-primary transition-colors">
                        {name}
                      </CardTitle>
                      <CardDescription>{t(`projects.${project.key}.description`)}</CardDescription>
                    </CardHeader>
                    <CardContent className="flex-1">
                      <div className="flex flex-wrap gap-2">
                        {project.techStack.slice(0, MAX_TECH).map((tech) => (
                          <Badge key={tech} variant="secondary">
                            {tech}
                          </Badge>
                        ))}
                        {project.techStack.length > MAX_TECH && (
                          <Badge
                            variant="outline"
                            className="border-primary/40 text-primary"
                            title={project.techStack.slice(MAX_TECH).join(', ')}
                          >
                            +{project.techStack.length - MAX_TECH}
                          </Badge>
                        )}
                      </div>
                    </CardContent>
                    <CardFooter className="gap-2">
                      {project.demoUrl && (
                        <Button asChild size="sm" className="flex-1">
                          <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                            {t('projects.demo')} <ExternalLink className="ml-2 h-4 w-4" />
                          </a>
                        </Button>
                      )}
                      {project.repositoryUrl && (
                        <Button asChild size="sm" variant="outline" className="flex-1">
                          <a href={project.repositoryUrl} target="_blank" rel="noopener noreferrer">
                            {t('projects.code')} <Github className="ml-2 h-4 w-4" />
                          </a>
                        </Button>
                      )}
                    </CardFooter>
                  </Card>
                </CarouselItem>
              );
            })}
          </CarouselContent>
          <CarouselPrevious className="hidden sm:flex ml-12" aria-label={t('a11y.previous')} />
          <CarouselNext className="hidden sm:flex mr-12" aria-label={t('a11y.next')} />
        </Carousel>
      </div>
    </motion.section>
  );
}
