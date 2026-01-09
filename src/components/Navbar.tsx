'use client';

import Link from 'next/link';
import { Menu, Globe, X } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useState } from 'react';

export const Navbar = () => {
  const { language, setLanguage, t } = useLanguage();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'es' : 'en');
  };

  const toggleMobileMenu = () => {
    console.log('Toggle mobile menu, current state:', isMobileMenuOpen);
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header className="sticky top-0 z-50 relative flex items-center justify-between border-b border-secondary-100 bg-white px-4 sm:px-6 py-3 sm:py-4 md:px-10">
      <Link className="flex items-center gap-3 text-black" href="/">
        <h1 className="text-lg sm:text-xl font-bold leading-tight tracking-tighter text-black">MARE Virtual Solutions</h1>
      </Link>
      <nav className="hidden items-center gap-8 md:flex">
        <Link className="text-sm font-medium text-black transition-colors hover:text-blue-600" href="/">{t('home')}</Link>
        <Link className="text-sm font-medium text-black transition-colors hover:text-blue-600" href="/for-agents">{t('forAgents')}</Link>
        <Link className="text-sm font-medium text-black transition-colors hover:text-blue-600" href="/for-training">{t('training')}</Link>
      </nav>
      <div className="hidden items-center gap-4 md:flex">
        <button
          onClick={toggleLanguage}
          className="flex items-center gap-2 rounded-lg border border-gray-300 px-3 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50"
        >
          <Globe className="h-4 w-4" />
          {language === 'en' ? 'ES' : 'EN'}
        </button>
        <a className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-blue-700" href="mailto:marevirtualsolutions@gmail.com">
          {t('getStarted')}
        </a>
      </div>
      <button 
        onClick={toggleMobileMenu}
        className="ml-auto rounded-md p-2 text-black hover:bg-blue-50 hover:text-blue-600 md:hidden"
        style={{ backgroundColor: isMobileMenuOpen ? '#e5f3ff' : 'transparent' }}
      >
        {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
      </button>
      
      {/* Menú móvil desplegable */}
      {isMobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-white border-b border-secondary-100 shadow-lg z-50 md:hidden">
          <nav className="flex flex-col px-4 py-4 space-y-4">
            <Link 
              className="text-sm font-medium text-black transition-colors hover:text-blue-600 py-2" 
              href="/"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {t('home')}
            </Link>
            <Link 
              className="text-sm font-medium text-black transition-colors hover:text-blue-600 py-2" 
              href="/for-agents"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {t('forAgents')}
            </Link>
            <Link 
              className="text-sm font-medium text-black transition-colors hover:text-blue-600 py-2" 
              href="/for-training"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {t('training')}
            </Link>
            <div className="flex items-center justify-between pt-4 border-t border-gray-200">
              <button
                onClick={toggleLanguage}
                className="flex items-center gap-2 rounded-lg border border-gray-300 px-3 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50"
              >
                <Globe className="h-4 w-4" />
                {language === 'en' ? 'ES' : 'EN'}
              </button>
              <a 
                className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-blue-700" 
                href="mailto:marevirtualsolutions@gmail.com"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {t('getStarted')}
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
