'use client';

import { useLanguage } from '@/contexts/LanguageContext';

export const ForTrainingCTA = () => {
  const { t } = useLanguage();

  return (
    <section className="bg-slate-50 py-16 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold tracking-tighter text-slate-900 sm:text-4xl">
          {t('readyToStart')}
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-slate-600">
          {t('readyToStartSubtitle')}
        </p>
        <div className="mt-8 flex justify-center">
          <a href="mailto:marevirtualsolutions@gmail.com" className="flex h-12 min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-md bg-[#0e5ddd] px-6 text-base font-bold text-white shadow-lg transition-all hover:bg-[#0b4ab3] active:scale-95">
            <span className="truncate">{t('enrollNow')}</span>
          </a>
        </div>
      </div>
    </section>
  );
};
