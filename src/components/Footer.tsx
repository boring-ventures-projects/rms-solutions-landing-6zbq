'use client';

import { Facebook, Instagram, Linkedin } from 'lucide-react';
import Link from 'next/link';
import { useLanguage } from '@/contexts/LanguageContext';

export const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-white text-gray-800">
      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="flex flex-col items-start -ml-6 pl-6">
              <a className="flex items-center gap-3 text-gray-900" href="#">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-600 text-white">
                  <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12.378 1.602a.75.75 0 00-.756 0L3 6.632l9 5.25 9-5.25-8.622-5.03zM21.75 7.93l-9 5.25v9l8.628-5.032a.75.75 0 00.372-.648V7.93zM2.25 7.93v8.54a.75.75 0 00.372.648L11.25 22.17v-9l-9-5.25z"></path>
                  </svg>
                </div>
                <h1 className="text-2xl font-bold">MARE Virtual Solutions</h1>
              </a>
              <p className="mt-4 text-gray-600">{t('footerDescription')}</p>
            </div>
          </div>
          <div className="lg:col-span-8">
            <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
              <div>
                <h3 className="font-semibold uppercase tracking-wider text-gray-900">{t('solutions')}</h3>
                                 <ul className="mt-4 space-y-3">
                   <li><Link className="text-gray-600 hover:text-blue-600" href="/">{t('forRealtors')}</Link></li>
                   <li><Link className="text-gray-600 hover:text-blue-600" href="/for-agents">{t('forAgents')}</Link></li>
                   <li><Link className="text-gray-600 hover:text-blue-600" href="/for-training">{t('trainingPrograms')}</Link></li>
                 </ul>
              </div>
              <div>
                <h3 className="font-semibold uppercase tracking-wider text-gray-900">{t('company')}</h3>
                <ul className="mt-4 space-y-3">
                  <li><Link className="text-gray-600 hover:text-blue-600" href="/about-us">{t('aboutUs')}</Link></li>
                  <li><Link className="text-gray-600 hover:text-blue-600" href="/careers">{t('careers')}</Link></li>
                  <li><Link className="text-gray-600 hover:text-blue-600" href="/blog">{t('blog')}</Link></li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold uppercase tracking-wider text-gray-900">{t('support')}</h3>
                <ul className="mt-4 space-y-3">
                  <li><Link className="text-gray-600 hover:text-blue-600" href="/contact-us">{t('contactUs')}</Link></li>
                  <li><Link className="text-gray-600 hover:text-blue-600" href="/faq">{t('faq')}</Link></li>
                  <li><Link className="text-gray-600 hover:text-blue-600" href="/help">{t('helpCenter')}</Link></li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold uppercase tracking-wider text-gray-900">{t('legal')}</h3>
                <ul className="mt-4 space-y-3">
                  <li><Link className="text-gray-600 hover:text-blue-600" href="/legal">{t('privacy')}</Link></li>
                  <li><Link className="text-gray-600 hover:text-blue-600" href="/terms">{t('terms')}</Link></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-12 flex flex-col items-start justify-between border-t border-gray-200 pt-8 sm:flex-row">
          <p className="text-sm text-gray-600">{t('copyright')}</p>
          <div className="mt-4 flex items-center gap-4 sm:mt-0">
            <a 
              className="text-gray-600 hover:text-blue-600 transition-colors duration-200" 
              href="https://www.facebook.com/share/16CFsbQNYr/?mibextid=wwXIfr"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
            >
              <Facebook className="h-6 w-6" />
            </a>
            <a 
              className="text-gray-600 hover:text-blue-600 transition-colors duration-200" 
              href="https://www.instagram.com/marevirtualsolutions?igsh=MTFlbHdiNWtxcTdvOQ=="
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <Instagram className="h-6 w-6" />
            </a>
            <a 
              className="text-gray-600 hover:text-blue-600 transition-colors duration-200" 
              href="https://www.linkedin.com/company/mare-virtual-solutions/about/?viewAsMember=true"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-6 w-6" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
