'use client';

import { Users, TrendingUp, HeadphonesIcon } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

export const Benefits = () => {
  const { t } = useLanguage();

  return (
    <section id="benefits" className="bg-slate-50 py-16 md:py-24">
      <div className="container mx-auto px-6">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl text-black">
            {t('benefitsTitle')}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-black">
            {t('benefitsSubtitle')}
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          <div className="flex flex-col items-center rounded-lg bg-white p-8 text-center shadow-sm transition-shadow hover:shadow-lg border border-secondary-100">
            <div className="flex h-16 w-16 items-center justify-center">
              <Users className="h-8 w-8 text-blue-500" />
            </div>
            <h3 className="mt-6 text-xl font-bold text-black">{t('globalTalent')}</h3>
            <p className="mt-2 text-black">
              {t('globalTalentDesc')}
            </p>
          </div>
          <div className="flex flex-col items-center rounded-lg bg-white p-8 text-center shadow-sm transition-shadow hover:shadow-lg border border-secondary-100">
            <div className="flex h-16 w-16 items-center justify-center">
              <TrendingUp className="h-8 w-8 text-blue-500" />
            </div>
            <h3 className="mt-6 text-xl font-bold text-black">{t('scalableSolutions')}</h3>
            <p className="mt-2 text-black">
              {t('scalableSolutionsDesc')}
            </p>
          </div>
          <div className="flex flex-col items-center rounded-lg bg-white p-8 text-center shadow-sm transition-shadow hover:shadow-lg border border-secondary-100">
            <div className="flex h-16 w-16 items-center justify-center">
              <HeadphonesIcon className="h-8 w-8 text-blue-500" />
            </div>
            <h3 className="mt-6 text-xl font-bold text-black">{t('dedicatedSupport')}</h3>
            <p className="mt-2 text-black">
              {t('dedicatedSupportDesc')}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
