'use client';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { useTranslation } from 'react-i18next';

export function MobileHeaderInfo() {
  const avatarImage = PlaceHolderImages.find((p) => p.id === 'about-me');
  const { t } = useTranslation();

  return (
    <div className="flex items-center gap-4 lg:hidden">
      {avatarImage && (
        <Image
          src={avatarImage.imageUrl}
          alt={avatarImage.description}
          data-ai-hint={avatarImage.imageHint}
          width={48}
          height={48}
          className="rounded-full object-cover shadow-md"
        />
      )}
      <div>
        <h1 className="text-xl font-bold font-headline">{t('sidebar.name')}</h1>
        <p className="text-sm text-muted-foreground">{t('sidebar.jobTitle')}</p>
      </div>
    </div>
  );
}
