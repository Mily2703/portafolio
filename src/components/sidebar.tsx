'use client';
import Image from 'next/image';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { socialLinks } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Cat, MapPin, Briefcase, Globe, Mail, Phone } from 'lucide-react';
import { ThemeToggle } from './theme-toggle';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useTranslation } from 'react-i18next';

export function Sidebar() {
  const avatarImage = PlaceHolderImages.find((p) => p.id === 'about-me');
  const { t, i18n } = useTranslation();

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
  };

  return (
    <div className="hidden lg:block p-4 sticky top-0 h-screen">
      <aside className="flex flex-col w-80 bg-card/50 backdrop-blur-sm border border-border/50 p-6 space-y-6 rounded-2xl h-full">
        <div className="flex items-center justify-between">
            <div className='flex items-center gap-3'>
            <Cat className="h-8 w-8 text-primary" />
            <h1 className="text-2xl font-bold font-headline">{t('sidebar.name')}</h1>
            </div>
            <div className="flex items-center gap-2">
                <ThemeToggle />
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                    <Button variant="outline" size="icon">
                        <Globe className="h-5 w-5" />
                    </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                    <DropdownMenuItem onClick={() => changeLanguage('en')}>English</DropdownMenuItem>
                    <DropdownMenuItem onClick={() => changeLanguage('es')}>Español</DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>
        </div>

        <div className="flex justify-center">
            {avatarImage && (
            <Image
                src={avatarImage.imageUrl}
                alt={avatarImage.description}
                data-ai-hint={avatarImage.imageHint}
                width={200}
                height={200}
                className="rounded-2xl object-cover shadow-lg"
            />
            )}
        </div>

        <div className="text-center space-y-4">
            <div className='space-y-1'>
                <p className="text-sm text-muted-foreground">{t('sidebar.specialization')}</p>
                <p className="font-medium text-lg flex items-center justify-center gap-2">
                    <Briefcase className='w-4 h-4' /> {t('sidebar.jobTitle')}
                </p>
            </div>
            <div className='space-y-1'>
                <p className="text-sm text-muted-foreground">{t('sidebar.basedIn')}</p>
                <p className="font-medium text-lg flex items-center justify-center gap-2">
                    <MapPin className='w-4 h-4' /> {t('sidebar.location')}
                </p>
            </div>
        </div>

        <div className="flex justify-center gap-2">
            {socialLinks.map((link) => (
            <Button asChild key={link.href} variant="outline" size="icon">
                <Link href={link.href} target="_blank" rel="noopener noreferrer">
                <link.icon className="h-5 w-5" />
                </Link>
            </Button>
            ))}
        </div>
        
        <div className="space-y-3 text-sm flex flex-col items-center">
             <a href="mailto:milytongo@gmail.com" className="group flex items-center gap-3 transition-colors hover:text-primary">
                <div className="w-10 h-10 flex items-center justify-center rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors">
                    <Mail className="h-5 w-5 text-primary/80 transition-colors group-hover:text-primary" />
                </div>
                <span>milytongo@gmail.com</span>
            </a>
            <a href="tel:+51928358419" className="group flex items-center gap-3 transition-colors hover:text-primary">
                 <div className="w-10 h-10 flex items-center justify-center rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors">
                    <Phone className="h-5 w-5 text-primary/80 transition-colors group-hover:text-primary" />
                </div>
                <span>+51 928 358 419</span>
            </a>
        </div>
        
        <div className="!mt-auto">
            <Button asChild size="lg" className="w-full">
                <Link href="#contact">{t('sidebar.letsWorkTogether')}</Link>
            </Button>
        </div>
        </aside>
    </div>
  );
}
