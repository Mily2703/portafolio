'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Menu, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { navLinks } from '@/lib/data';
import { cn } from '@/lib/utils';
import { ThemeToggle } from './theme-toggle';
import { LanguageToggle } from './language-toggle';
import { useTranslation } from 'react-i18next';
import { useActiveSection } from '@/hooks/use-active-section';

const sectionIds = navLinks.map((link) => link.href.slice(1));

export function Header() {
  const [isMenuOpen, setMenuOpen] = useState(false);
  const { t } = useTranslation();
  const activeSection = useActiveSection(sectionIds);

  const renderNavItems = (mobile = false) =>
    navLinks.map((link) => {
      const isActive = activeSection === link.href.slice(1);
      return (
        <Button
          asChild
          variant={isActive ? 'secondary' : 'ghost'}
          key={link.href}
          className={cn(mobile && 'justify-start')}
        >
          <Link
            href={link.href}
            aria-current={isActive ? 'true' : undefined}
            className={cn(
              'text-sm font-medium transition-colors hover:text-foreground',
              isActive ? 'text-primary' : 'text-muted-foreground'
            )}
            onClick={() => isMenuOpen && setMenuOpen(false)}
          >
            {t(`nav.${link.key}`)}
          </Link>
        </Button>
      );
    });

  return (
    <header className="sticky top-0 z-40 w-full">
      <div className="container mx-auto flex h-20 items-center justify-end px-4 md:px-6">
        <nav
          aria-label={t('a11y.mainNav')}
          className="hidden items-center gap-1 rounded-lg border bg-card/80 backdrop-blur-sm p-1 md:flex"
        >
          {renderNavItems()}
          <div className="flex items-center gap-1 lg:hidden">
            <ThemeToggle />
            <LanguageToggle />
          </div>
        </nav>
        <Button asChild size="lg" className="hidden xl:flex ml-4">
          <Link href="#contact">
            {t('nav.letstalk')} <MessageCircle className="ml-2 h-5 w-5" />
          </Link>
        </Button>

        <div className="md:hidden">
          <Sheet open={isMenuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                className="bg-card/80 backdrop-blur-sm"
                aria-label={t('a11y.openMenu')}
              >
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="top" className="bg-background/80 backdrop-blur-sm">
              <SheetTitle className="sr-only">{t('a11y.mainNav')}</SheetTitle>
              <div className="p-6">
                <div className="flex flex-col gap-2">
                  {renderNavItems(true)}
                  <Button asChild size="lg" className="mt-4">
                    <Link href="#contact" onClick={() => setMenuOpen(false)}>
                      {t('nav.letstalk')} <MessageCircle className="ml-2 h-5 w-5" />
                    </Link>
                  </Button>
                  <div className="flex justify-center items-center gap-4 mt-4">
                    <ThemeToggle />
                    <LanguageToggle />
                  </div>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
