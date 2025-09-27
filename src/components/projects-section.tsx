'use client';
import Image from 'next/image';
import Link from 'next/link';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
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

export function ProjectsSection() {
    const { ref, controls } = useScrollAnimation();
    const { t } = useTranslation();

  return (
    <motion.section
        ref={ref}
        id="portfolio"
        className="w-full py-16 md:py-24 lg:py-32"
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
          plugins={[Autoplay({ delay: 3000, stopOnInteraction: true })]}
          opts={{
            align: 'start',
            loop: true,
          }}
          className="w-full max-w-6xl mx-auto"
        >
          <CarouselContent className="-ml-4">
            {projects.map((project, index) => {
              const projectImage = PlaceHolderImages.find(
                (p) => p.id === project.image
              );
              return (
                <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3 pl-4">
                  <Link
                    href={project.repositoryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Card className="group h-full overflow-hidden shadow-lg transition-all duration-300 ease-in-out hover:shadow-primary/20 bg-card/80 backdrop-blur-sm">
                      {projectImage && (
                        <div className="aspect-video overflow-hidden">
                          <Image
                            src={projectImage.imageUrl}
                            alt={project.name}
                            data-ai-hint={projectImage.imageHint}
                            width={600}
                            height={400}
                            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                          />
                        </div>
                      )}
                      <CardHeader>
                        <CardTitle className="font-headline text-xl group-hover:text-primary transition-colors">
                          {t(project.name)}
                        </CardTitle>
                        <CardDescription>{t(project.description)}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="flex flex-wrap gap-2">
                          {project.techStack.map((tech) => (
                            <Badge key={tech} variant="secondary">
                              {tech}
                            </Badge>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                </CarouselItem>
              );
            })}
          </CarouselContent>
          <CarouselPrevious className="ml-12" />
          <CarouselNext className="mr-12" />
        </Carousel>
      </div>
    </motion.section>
  );
}
