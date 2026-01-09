'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import ScrollExpandMedia from '@/components/ui/scroll-expansion-hero';

export const Hero = () => {
  const { t } = useLanguage();

  return (
    <ScrollExpandMedia
      mediaType="video"
      mediaSrc="https://cdn.pixabay.com/video/2024/07/13/220941_large.mp4"
      posterSrc="https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=1280&auto=format&fit=crop"
      bgImageSrc="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTkyMCIgaGVpZ2h0PSIxMDgwIiB2aWV3Qm94PSIwIDAgMTkyMCAxMDgwIiBmaWxsPSJub25lIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPjxyZWN0IHdpZHRoPSIxOTIwIiBoZWlnaHQ9IjEwODAiIGZpbGw9IiMwMDAwMDAiLz48L3N2Zz4="
      title={t('heroTitle')}
      date=""
      scrollToExpand="Scroll to explore"
      textBlend={false}
    >
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-2xl sm:text-3xl font-bold mb-1 sm:mb-2 text-black">
          {t('heroSubtitle')}
        </h2>
        <div className="mt-1 sm:mt-2 flex flex-col gap-2 sm:gap-4 sm:flex-row sm:justify-center">
                      <a 
              className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-6 sm:px-8 py-3 sm:py-4 text-sm sm:text-base font-bold text-white transition-colors hover:bg-blue-700" 
              href="mailto:marevirtualsolutions@gmail.com"
            >
              {t('getStartedBtn')}
            </a>
            <a 
              className="inline-flex items-center justify-center rounded-lg border border-black px-6 sm:px-8 py-3 sm:py-4 text-sm sm:text-base font-bold text-black transition-colors hover:bg-black hover:text-white" 
              href="/help"
            >
              {t('learnMoreBtn')}
            </a>
        </div>
      </div>
    </ScrollExpandMedia>
  );
};
