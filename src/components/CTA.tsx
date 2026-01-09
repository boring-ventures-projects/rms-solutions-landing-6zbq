'use client';

import { useLanguage } from '@/contexts/LanguageContext';

export const CTA = () => {
  const { t } = useLanguage();

  return (
    <section className="bg-gradient-to-r from-blue-50 to-indigo-50 py-16 md:py-24">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-3xl font-extrabold tracking-tight text-black md:text-4xl">
          {t('ctaTitle')}
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-black">
          {t('ctaSubtitle')}
        </p>
        <div className="mt-8 flex justify-center">
          <a className="inline-flex items-center justify-center rounded-lg bg-[#0b59de] hover:bg-[#0947b3] px-8 py-4 text-base font-bold text-white transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl whitespace-nowrap h-14" href="mailto:marevirtualsolutions@gmail.com">
            {t('getStartedNow')}
          </a>
        </div>
      </div>
    </section>
  );
};
