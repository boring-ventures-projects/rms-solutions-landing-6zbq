'use client';

import { GraduationCap, TrendingUp, Globe } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

export const ForAgentsWhyBuild = () => {
  const { t } = useLanguage();

  return (
    <section className="bg-white py-16 md:py-24">
      <div className="container mx-auto px-6">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl text-black">
            {t('forAgentsWhyBuildTitle')}
          </h2>
          <p className="mt-4 text-lg text-black">
            {t('forAgentsWhyBuildSubtitle')}
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          <div className="flex flex-col items-center rounded-lg bg-white p-8 text-center shadow-sm transition-shadow hover:shadow-lg border border-secondary-100">
            <div className="flex h-16 w-16 items-center justify-center">
              <GraduationCap className="h-8 w-8 text-blue-500" />
            </div>
            <h3 className="mt-6 text-xl font-bold text-black">{t('comprehensiveTraining')}</h3>
            <p className="mt-2 text-black">
              {t('comprehensiveTrainingDesc')}
            </p>
          </div>
          <div className="flex flex-col items-center rounded-lg bg-white p-8 text-center shadow-sm transition-shadow hover:shadow-lg border border-secondary-100">
            <div className="flex h-16 w-16 items-center justify-center">
              <TrendingUp className="h-8 w-8 text-blue-500" />
            </div>
            <h3 className="mt-6 text-xl font-bold text-black">{t('careerGrowth')}</h3>
            <p className="mt-2 text-black">
              {t('careerGrowthDesc')}
            </p>
          </div>
          <div className="flex flex-col items-center rounded-lg bg-white p-8 text-center shadow-sm transition-shadow hover:shadow-lg border border-secondary-100">
            <div className="flex h-16 w-16 items-center justify-center">
              <Globe className="h-8 w-8 text-blue-500" />
            </div>
            <h3 className="mt-6 text-xl font-bold text-black">{t('globalOpportunities')}</h3>
            <p className="mt-2 text-black">
              {t('globalOpportunitiesDesc')}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
