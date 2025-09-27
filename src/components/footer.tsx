'use client';
import { useTranslation } from 'react-i18next';
import { useState, useEffect } from 'react';

export function Footer() {
  const { t } = useTranslation();
  const [year, setYear] = useState(new Date().getFullYear());

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="w-full py-8">
      <div className="container mx-auto flex flex-col items-center justify-center gap-4 px-4 text-center text-sm text-muted-foreground md:px-6">
        <p>© {year} {t('footer.copyright')}</p>
      </div>
    </footer>
  );
}
