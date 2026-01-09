'use client';

import Image from 'next/image';
import { useLanguage } from '@/contexts/LanguageContext';

export const ForAgentsHero = () => {
  const { t } = useLanguage();

  return (
    <section className="relative py-20 md:py-32 bg-white">
      <div className="absolute inset-0">
        <Image 
          alt="Diverse group of professionals in a modern office" 
          className="h-full w-full object-cover opacity-20" 
          src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2071&q=80"
          width={2071}
          height={1381}
          priority
        />
      </div>
      <div className="container relative mx-auto px-6 text-center text-black">
        <h1 className="text-4xl font-extrabold leading-tight tracking-tighter md:text-6xl">
          {t('forAgentsHeroTitle')}
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-black">
          {t('forAgentsHeroSubtitle')}
        </p>
        <div className="mt-8 flex justify-center">
          <a 
            href="mailto:marevirtualsolutions@gmail.com" 
            className="flex h-12 min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-md bg-[#0e5ddd] px-6 text-base font-bold text-white shadow-lg transition-all hover:bg-[#0b4ab3] active:scale-95"
          >
            <span className="truncate">{t('enrollNow')}</span>
          </a>
        </div>

      </div>
    </section>
  );
};
