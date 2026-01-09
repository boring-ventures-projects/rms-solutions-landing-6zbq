'use client';

import { NumberTicker } from './NumberTicker';
import { useLanguage } from '@/contexts/LanguageContext';

export const ForAgentsMetrics = () => {
  const { t } = useLanguage();

  return (
    <section className="bg-white py-8 md:py-12">
      <div className="container mx-auto px-6">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl text-black">
            {t('metricsTitle')}
          </h2>
          <p className="mt-4 text-lg text-black">
            {t('metricsSubtitle')}
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-8 text-center md:grid-cols-3">
          <div className="rounded-lg border border-secondary-100 bg-white p-8 shadow-sm">
            <NumberTicker value={500} suffix="+" className="text-5xl" />
            <p className="mt-2 text-base font-medium text-black">{t('agentsTrained')}</p>
          </div>
          <div className="rounded-lg border border-secondary-100 bg-white p-8 shadow-sm">
            <NumberTicker value={200} suffix="+" className="text-5xl" />
            <p className="mt-2 text-base font-medium text-black">{t('realtorPartnerships')}</p>
          </div>
          <div className="rounded-lg border border-secondary-100 bg-white p-8 shadow-sm">
            <NumberTicker value={1000} suffix="+" className="text-5xl" />
            <p className="mt-2 text-base font-medium text-black">{t('successfulTransactions')}</p>
          </div>
        </div>
      </div>
    </section>
  );
};
