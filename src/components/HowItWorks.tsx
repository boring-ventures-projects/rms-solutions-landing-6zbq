'use client';

import { useLanguage } from '@/contexts/LanguageContext';

export const HowItWorks = () => {
  const { t } = useLanguage();

  return (
    <section className="bg-blue-600 py-20 md:py-28">
      <div className="container mx-auto px-6">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl text-white">
            {t('howItWorksTitle')}
          </h2>
          <p className="mt-4 text-lg text-white">
            {t('howItWorksSubtitle')}
          </p>
        </div>
        <div className="mt-16 grid grid-cols-1 gap-12 md:grid-cols-3">
          <div className="text-center">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border-2 border-primary-900 bg-white text-3xl font-bold text-blue-600 shadow-lg">
              01
            </div>
            <h3 className="mt-6 text-xl font-bold text-white">{t('consultation')}</h3>
            <p className="mt-2 text-white">
              {t('consultationDesc')}
            </p>
          </div>
          <div className="text-center">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border-2 border-primary-900 bg-white text-3xl font-bold text-blue-600 shadow-lg">
              02
            </div>
            <h3 className="mt-6 text-xl font-bold text-white">{t('agentMatching')}</h3>
            <p className="mt-2 text-white">
              {t('agentMatchingDesc')}
            </p>
          </div>
          <div className="text-center">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border-2 border-primary-900 bg-white text-3xl font-bold text-blue-600 shadow-lg">
              03
            </div>
            <h3 className="mt-6 text-xl font-bold text-white">{t('onboardingSupport')}</h3>
            <p className="mt-2 text-white">
              {t('onboardingSupportDesc')}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
