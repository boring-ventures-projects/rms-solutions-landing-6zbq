'use client';

import { BarChart3, Users, Briefcase, Megaphone, CreditCard, Handshake } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

export const ForTrainingModules = () => {
  const { t } = useLanguage();

  return (
    <section className="bg-slate-50 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tighter text-slate-900 sm:text-4xl">
            {t('trainingModulesTitle')}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">
            {t('trainingModulesSubtitle')}
          </p>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          <div className="flex flex-col gap-4 rounded-lg border border-gray-200 bg-white p-6 shadow-sm transition-all hover:shadow-md">
            <div className="flex h-12 w-12 items-center justify-center">
              <BarChart3 className="h-6 w-6 text-[#0e5ddd]" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">{t('marketAnalysis')}</h3>
            <p className="text-slate-600">{t('marketAnalysisDesc')}</p>
          </div>
          <div className="flex flex-col gap-4 rounded-lg border border-gray-200 bg-white p-6 shadow-sm transition-all hover:shadow-md">
            <div className="flex h-12 w-12 items-center justify-center">
              <Users className="h-6 w-6 text-[#0e5ddd]" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">{t('clientCommunication')}</h3>
            <p className="text-slate-600">{t('clientCommunicationDesc')}</p>
          </div>
          <div className="flex flex-col gap-4 rounded-lg border border-gray-200 bg-white p-6 shadow-sm transition-all hover:shadow-md">
            <div className="flex h-12 w-12 items-center justify-center">
              <Briefcase className="h-6 w-6 text-[#0e5ddd]" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">{t('administrativeTasks')}</h3>
            <p className="text-slate-600">{t('administrativeTasksDesc')}</p>
          </div>
          <div className="flex flex-col gap-4 rounded-lg border border-gray-200 bg-white p-6 shadow-sm transition-all hover:shadow-md">
            <div className="flex h-12 w-12 items-center justify-center">
              <Megaphone className="h-6 w-6 text-[#0e5ddd]" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">{t('marketingLeadGen')}</h3>
            <p className="text-slate-600">{t('marketingLeadGenDesc')}</p>
          </div>
          <div className="flex flex-col gap-4 rounded-lg border border-gray-200 bg-white p-6 shadow-sm transition-all hover:shadow-md">
            <div className="flex h-12 w-12 items-center justify-center">
              <CreditCard className="h-6 w-6 text-[#0e5ddd]" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">{t('financialManagement')}</h3>
            <p className="text-slate-600">{t('financialManagementDesc')}</p>
          </div>
          <div className="flex flex-col gap-4 rounded-lg border border-gray-200 bg-white p-6 shadow-sm transition-all hover:shadow-md">
            <div className="flex h-12 w-12 items-center justify-center">
              <Handshake className="h-6 w-6 text-[#0e5ddd]" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">{t('negotiationClosing')}</h3>
            <p className="text-slate-600">{t('negotiationClosingDesc')}</p>
          </div>
        </div>
      </div>
    </section>
  );
};
