'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Menu, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { navLinks } from '@/lib/data';
import { cn } from '@/lib/utils';
import { usePathname } from 'next/navigation';
import { ThemeToggle } from './theme-toggle';
import { useTranslation } from 'react-i18next';
import { MobileHeaderInfo } from './mobile-header-info';

export function Header() {
  const [isMenuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const { t } = useTranslation();

  const navItems = navLinks.map((link) => {
    const isActive = pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href));
    return (
    <Button asChild variant={isActive ? "secondary" : "ghost"} key={link.href}>
      <Link
        href={link.href}
        className={cn(
          "text-sm font-medium transition-colors hover:text-foreground",
          isActive ? 'text-foreground' : 'text-muted-foreground'
        )}
        onClick={() => isMenuOpen && setMenuOpen(false)}
      >
        {t(`nav.${link.label.toLowerCase().replace(' ', '')}`)}
      </Link>
    </Button>
  )});

  return (
    <header
      className={cn(
        'sticky top-0 z-40 w-full transition-all duration-300'
      )}
    >
      <div className="container mx-auto flex h-20 items-center justify-between px-4 md:px-6">
        <MobileHeaderInfo />
        <nav className="hidden items-center gap-2 rounded-lg border bg-card/80 backdrop-blur-sm p-1 md:flex">
          {navItems}
          <ThemeToggle />
        </nav>
        <Button asChild size="lg" className="hidden md:flex ml-4">
          <Link href="#contact">{t('nav.letstalk')} <MessageCircle className="ml-2 h-5 w-5" /></Link>
        </Button>

        <div className="md:hidden">
          <Sheet open={isMenuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="top" className='bg-background/80 backdrop-blur-sm'>
              <div className="p-6">
                <div className="flex flex-col gap-4">
                  {navItems}
                  <Button asChild size="lg" className="mt-4">
                    <Link href="#contact" onClick={() => setMenuOpen(false)}>{t('nav.letstalk')} <MessageCircle className="ml-2 h-5 w-5" /></Link>
                  </Button>
                  <div className="flex justify-center items-center gap-4 mt-4">
                    <ThemeToggle />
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
