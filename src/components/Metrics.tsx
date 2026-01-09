'use client';

import { NumberTicker } from './NumberTicker';
import { useLanguage } from '@/contexts/LanguageContext';

export const Metrics = () => {
  const { t } = useLanguage();

  return (
    <section className="bg-white py-6 sm:py-8 md:py-12">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight md:text-4xl text-black">
            {t('metricsTitle')}
          </h2>
          <p className="mt-3 sm:mt-4 text-base sm:text-lg text-black">
            {t('metricsSubtitle')}
          </p>
        </div>
        <div className="mt-8 sm:mt-12 grid grid-cols-1 gap-6 sm:gap-8 text-center md:grid-cols-3">
          <div className="rounded-lg border border-secondary-100 bg-white p-6 sm:p-8 shadow-sm transition-shadow hover:shadow-lg">
            <NumberTicker value={40} suffix="%" className="text-4xl sm:text-5xl" refreshInterval={8000} />
            <p className="mt-2 text-sm sm:text-base font-medium text-black">{t('efficiencyIncrease')}</p>
            <p className="mt-1 text-xs sm:text-sm text-gray-600">{t('efficiencyDesc')}</p>
          </div>
          <div className="rounded-lg border border-secondary-100 bg-white p-6 sm:p-8 shadow-sm transition-shadow hover:shadow-lg">
            <NumberTicker value={3} suffix="x" className="text-4xl sm:text-5xl" refreshInterval={8000} />
            <p className="mt-2 text-sm sm:text-base font-medium text-black">{t('moreDeals')}</p>
            <p className="mt-1 text-xs sm:text-sm text-gray-600">{t('dealsDesc')}</p>
          </div>
          <div className="rounded-lg border border-secondary-100 bg-white p-6 sm:p-8 shadow-sm transition-shadow hover:shadow-lg">
            <NumberTicker value={85} suffix="%" className="text-4xl sm:text-5xl" refreshInterval={8000} />
            <p className="mt-2 text-sm sm:text-base font-medium text-black">{t('costReduction')}</p>
            <p className="mt-1 text-xs sm:text-sm text-gray-600">{t('costDesc')}</p>
          </div>
        </div>
      </div>
    </section>
  );
};
