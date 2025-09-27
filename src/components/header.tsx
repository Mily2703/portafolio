'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, CodeXml, Wand2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from '@/components/ui/sheet';
import { navLinks, projects } from '@/lib/data';
import { LayoutGenerator } from './layout-generator';
import { cn } from '@/lib/utils';
import { Separator } from './ui/separator';

export function Header() {
  const [isMenuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isGeneratorOpen, setGeneratorOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = navLinks.map((link) => (
    <Link
      key={link.href}
      href={link.href}
      className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
      onClick={() => isMenuOpen && setMenuOpen(false)}
    >
      {link.label}
    </Link>
  ));

  return (
    <>
      <header
        className={cn(
          'sticky top-0 z-50 w-full transition-all duration-300',
          isScrolled ? 'border-b bg-background/80 backdrop-blur-sm' : ''
        )}
      >
        <div className="container mx-auto flex h-20 items-center justify-between px-4 md:px-6">
          <Link href="/" className="flex items-center gap-2">
            <CodeXml className="h-6 w-6 text-primary" />
            <span className="font-headline text-2xl font-bold text-foreground">
              Code Canvas
            </span>
          </Link>

          <nav className="hidden items-center gap-6 md:flex">
            {navItems}
            <Button variant="outline" onClick={() => setGeneratorOpen(true)}>
              <Wand2 className="mr-2 h-4 w-4" />
              Generate Layout
            </Button>
          </nav>

          <div className="md:hidden">
            <Sheet open={isMenuOpen} onOpenChange={setMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left">
                <div className="p-6">
                  <Link
                    href="/"
                    className="mb-6 flex items-center gap-2"
                    onClick={() => setMenuOpen(false)}
                  >
                    <CodeXml className="h-6 w-6 text-primary" />
                    <span className="font-headline text-2xl font-bold">
                      Code Canvas
                    </span>
                  </Link>
                  <div className="flex flex-col gap-4">
                    {navItems}
                    <Separator className="my-2" />
                    <Button
                      variant="outline"
                      onClick={() => {
                        setMenuOpen(false);
                        setGeneratorOpen(true);
                      }}
                    >
                      <Wand2 className="mr-2 h-4 w-4" />
                      Generate Layout
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      <Sheet open={isGeneratorOpen} onOpenChange={setGeneratorOpen}>
        <SheetContent className="w-full max-w-lg p-0 sm:max-w-xl">
          <LayoutGenerator projects={projects} />
        </SheetContent>
      </Sheet>
    </>
  );
}
