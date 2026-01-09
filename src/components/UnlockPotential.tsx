'use client';

import { Check } from 'lucide-react';
import Image from 'next/image';
import { useLanguage } from '@/contexts/LanguageContext';

export const UnlockPotential = () => {
  const { t } = useLanguage();

  return (
    <section className="bg-slate-50 py-16 md:py-24">
      <div className="container mx-auto px-6">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div className="order-2 md:order-1">
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl text-black">
              {t('unlockTitle')}
            </h2>
            <p className="mt-4 text-lg text-black">
              {t('unlockSubtitle')}
            </p>
            <ul className="mt-6 space-y-4">
              <li className="flex items-start gap-3">
                <div className="flex h-6 w-6 flex-shrink-0 items-center justify-center">
                  <Check className="h-4 w-4 text-blue-500" />
                </div>
                <span className="text-black">{t('streamlinedOps')}</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="flex h-6 w-6 flex-shrink-0 items-center justify-center">
                  <Check className="h-4 w-4 text-blue-500" />
                </div>
                <span className="text-black">{t('globalTalentAccess')}</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="flex h-6 w-6 flex-shrink-0 items-center justify-center">
                  <Check className="h-4 w-4 text-blue-500" />
                </div>
                <span className="text-black">{t('support247')}</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="flex h-6 w-6 flex-shrink-0 items-center justify-center">
                  <Check className="h-4 w-4 text-blue-500" />
                </div>
                <span className="text-black">{t('scalableGrowth')}</span>
              </li>
            </ul>
          </div>
          <div className="order-1 md:order-2">
            <Image 
              alt="Business growth and success" 
              className="rounded-lg shadow-xl w-full h-80 object-cover" 
              src="https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
              width={2070}
              height={1380}
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
};
