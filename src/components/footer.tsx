'use client';
import { useTranslation } from 'react-i18next';
import { useState, useEffect } from 'react';
import { socialLinks } from '@/lib/data';
import { Button } from './ui/button';
import Link from 'next/link';

export function Footer() {
  const { t } = useTranslation();
  const [year, setYear] = useState(new Date().getFullYear());

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="w-full py-8">
      <div className="container mx-auto flex flex-col items-center justify-center gap-4 px-4 text-center text-sm text-muted-foreground md:px-6">
        <div className="flex justify-center gap-2">
            {socialLinks.map((link) => (
            <Button asChild key={link.href} variant="outline" size="icon" className="transition-colors hover:border-primary/50 hover:text-primary">
                <Link href={link.href} target="_blank" rel="noopener noreferrer" aria-label={link.label}>
                <link.icon className="h-5 w-5" />
                </Link>
            </Button>
            ))}
        </div>
        <p>© {year} {t('footer.copyright')}</p>
      </div>
    </footer>
  );
}
