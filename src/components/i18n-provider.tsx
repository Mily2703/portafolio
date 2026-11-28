'use client';

import { useEffect } from 'react';
import { I18nextProvider } from 'react-i18next';
import i18n from '@/i18n';

const STORAGE_KEY = 'lang';

export function I18nProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    const browser = navigator.language?.toLowerCase().startsWith('es') ? 'es' : 'en';
    const initial = saved === 'es' || saved === 'en' ? saved : browser;
    if (initial !== i18n.language) i18n.changeLanguage(initial);
    document.documentElement.lang = initial;

    const onChange = (lng: string) => {
      window.localStorage.setItem(STORAGE_KEY, lng);
      document.documentElement.lang = lng;
    };
    i18n.on('languageChanged', onChange);
    return () => i18n.off('languageChanged', onChange);
  }, []);

  return <I18nextProvider i18n={i18n}>{children}</I18nextProvider>;
}
