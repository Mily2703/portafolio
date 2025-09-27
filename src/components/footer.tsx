import { CodeXml } from 'lucide-react';

export function Footer() {
  return (
    <footer className="w-full border-t py-8">
      <div className="container mx-auto flex flex-col items-center justify-center gap-4 px-4 text-center text-sm text-muted-foreground md:px-6">
        <div className="flex items-center justify-center gap-2">
          <CodeXml className="h-5 w-5 text-foreground" />
          <p className="font-headline text-lg font-medium text-foreground">
            Code Canvas
          </p>
        </div>
        <p>© {new Date().getFullYear()} Code Canvas. All rights reserved.</p>
      </div>
    </footer>
  );
}
