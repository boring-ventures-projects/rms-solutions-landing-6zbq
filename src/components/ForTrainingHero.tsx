'use client';

import { useLanguage } from '@/contexts/LanguageContext';

export const ForTrainingHero = () => {
  const { t } = useLanguage();

  return (
    <section className="relative">
      <div 
        className="flex min-h-[520px] items-end bg-cover bg-center bg-no-repeat px-4 py-16 sm:px-10 md:px-20"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.2) 0%, rgba(0, 0, 0, 0.5) 100%), url("https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2071&q=80")`
        }}
      >
        <div className="mx-auto max-w-4xl text-left text-white">
          <h1 className="text-4xl font-bold leading-tight tracking-tighter md:text-5xl lg:text-6xl">
            {t('forTrainingHeroTitle')}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-slate-200">
            {t('forTrainingHeroSubtitle')}
          </p>
          <a 
            href="mailto:marevirtualsolutions@gmail.com" 
            className="mt-8 inline-flex items-center justify-center rounded-lg bg-[#0e5ddd] px-8 py-4 text-base font-bold text-white transition-all hover:bg-[#0b4ab3] active:scale-95 shadow-lg"
          >
            {t('enrollNow')}
          </a>
        </div>
      </div>
    </section>
  );
};
