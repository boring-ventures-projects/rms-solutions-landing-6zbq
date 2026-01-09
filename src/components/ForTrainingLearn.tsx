'use client';

import { CheckCircle, Award, GraduationCap, Clock, TrendingUp } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

export const ForTrainingLearn = () => {
  const { t } = useLanguage();

  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div>
            <h2 className="text-3xl font-bold tracking-tighter text-slate-900 sm:text-4xl">
              {t('whatYouLearnTitle')}
            </h2>
            <p className="mt-4 text-lg text-slate-600">
              {t('whatYouLearnSubtitle2')}
            </p>
            <ul className="mt-8 space-y-4">
              <li className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 mt-1 text-blue-500" />
                <p className="text-slate-700">{t('marketDynamics')}</p>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 mt-1 text-blue-500" />
                <p className="text-slate-700">{t('effectiveCommunication')}</p>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 mt-1 text-blue-500" />
                <p className="text-slate-700">{t('adminTasks')}</p>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 mt-1 text-blue-500" />
                <p className="text-slate-700">{t('marketingStrategies')}</p>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 mt-1 text-blue-500" />
                <p className="text-slate-700">{t('financialManagementLearn')}</p>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 mt-1 text-blue-500" />
                <p className="text-slate-700">{t('negotiationTactics')}</p>
              </li>
            </ul>
          </div>
          <div className="rounded-lg bg-slate-100 p-8">
            <h3 className="text-2xl font-bold tracking-tighter text-slate-900">
              {t('trainingBenefitsTitle')}
            </h3>
            <div className="mt-6 grid gap-6">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center">
                  <Award className="h-6 w-6 text-[#0e5ddd]" />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-800">{t('industryCertification')}</h4>
                  <p className="mt-1 text-sm text-slate-600">{t('industryCertificationDesc')}</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center">
                  <GraduationCap className="h-6 w-6 text-[#0e5ddd]" />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-800">{t('expertInstructors')}</h4>
                  <p className="mt-1 text-sm text-slate-600">{t('expertInstructorsDesc')}</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center">
                  <Clock className="h-6 w-6 text-[#0e5ddd]" />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-800">{t('flexibleLearning')}</h4>
                  <p className="mt-1 text-sm text-slate-600">{t('flexibleLearningDesc')}</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center">
                  <TrendingUp className="h-6 w-6 text-[#0e5ddd]" />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-800">{t('careerAdvancement')}</h4>
                  <p className="mt-1 text-sm text-slate-600">{t('careerAdvancementDesc')}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
