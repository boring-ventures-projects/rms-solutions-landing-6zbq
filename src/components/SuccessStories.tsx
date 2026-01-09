'use client';

import Image from 'next/image';
import { useLanguage } from '@/contexts/LanguageContext';

export const SuccessStories = () => {
  const { t } = useLanguage();

  return (
    <section className="bg-secondary-50 py-20 md:py-28">
      <div className="container mx-auto px-6">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            {t('successStoriesTitle')}
          </h2>
          <p className="mt-4 text-lg text-black">
            {t('successStoriesSubtitle')}
          </p>
        </div>
        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-lg border border-secondary-100 bg-white p-8 shadow-sm">
            <div className="flex items-center gap-4">
              <Image 
                alt="Realtor portrait" 
                className="h-14 w-14 rounded-full object-cover" 
                src="https://images.unsplash.com/photo-1560087637-bf797bc7796a?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                width={56}
                height={56}
              />
              <div>
                <h3 className="text-lg font-bold text-black">{t('sarahName')}</h3>
                <p className="text-sm text-black">{t('sarahRole')}</p>
              </div>
            </div>
            <blockquote className="mt-6 border-l-4 border-primary-900 pl-6 italic text-black">
              &quot;{t('sarahQuote')}&quot;
            </blockquote>
            <div className="mt-6 border-t border-secondary-200 pt-6">
              <h4 className="font-semibold text-black">{t('sarahCaseTitle')}</h4>
              <p className="mt-2 text-sm text-black">
                {t('sarahCaseDesc')}
              </p>
            </div>
          </div>
          <div className="rounded-lg border border-secondary-100 bg-white p-8 shadow-sm">
            <div className="flex items-center gap-4">
              <Image 
                alt="Realtor portrait" 
                className="h-14 w-14 rounded-full object-cover" 
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1974&q=80"
                width={56}
                height={56}
              />
              <div>
                <h3 className="text-lg font-bold text-black">{t('michaelName')}</h3>
                <p className="text-sm text-black">{t('michaelRole')}</p>
              </div>
            </div>
            <blockquote className="mt-6 border-l-4 border-primary-900 pl-6 italic text-black">
              &quot;{t('michaelQuote')}&quot;
            </blockquote>
            <div className="mt-6 border-t border-secondary-200 pt-6">
              <h4 className="font-semibold text-black">{t('michaelCaseTitle')}</h4>
              <p className="mt-2 text-sm text-black">
                {t('michaelCaseDesc')}
              </p>
            </div>
          </div>
          <div className="rounded-lg border border-secondary-100 bg-white p-8 shadow-sm">
            <div className="flex items-center gap-4">
              <Image 
                alt="Realtor portrait" 
                className="h-14 w-14 rounded-full object-cover" 
                src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
                width={56}
                height={56}
              />
              <div>
                <h3 className="text-lg font-bold text-black">{t('jessicaName')}</h3>
                <p className="text-sm text-black">{t('jessicaRole')}</p>
              </div>
            </div>
            <blockquote className="mt-6 border-l-4 border-primary-900 pl-6 italic text-black">
              &quot;{t('jessicaQuote')}&quot;
            </blockquote>
            <div className="mt-6 border-t border-secondary-200 pt-6">
              <h4 className="font-semibold text-black">{t('jessicaCaseTitle')}</h4>
              <p className="mt-2 text-sm text-black">
                {t('jessicaCaseDesc')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
