'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function LegalPage() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-black text-white py-16">
        <div className="container mx-auto px-6">
          <Link 
            href="/" 
            className="inline-flex items-center gap-2 text-white hover:text-gray-300 transition-colors mb-8"
          >
            <ArrowLeft className="w-5 h-5" />
            {t('backToHome')}
          </Link>
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            {t('legalTitle')}
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl">
            {t('legalSubtitle')}
          </p>
        </div>
      </div>

      {/* Legal Content */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="prose prose-lg max-w-none">
            
            {/* Ownership */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-black mb-4">
                {t('legalOwnership')}
              </h2>
              <p className="text-gray-700 leading-relaxed">
                {t('legalOwnershipText')}
              </p>
            </div>

            {/* Use of Information */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-black mb-4">
                {t('legalUseOfInformation')}
              </h2>
              <p className="text-gray-700 leading-relaxed">
                {t('legalUseOfInformationText')}
              </p>
            </div>

            {/* Privacy */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-black mb-6">
                {t('legalPrivacy')}
              </h2>
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-3 mr-4 flex-shrink-0"></div>
                  <p className="text-gray-700 leading-relaxed">
                    {t('legalPrivacyRespect')}
                  </p>
                </div>
                <div className="flex items-start">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-3 mr-4 flex-shrink-0"></div>
                  <p className="text-gray-700 leading-relaxed">
                    {t('legalPrivacyCollection')}
                  </p>
                </div>
                <div className="flex items-start">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-3 mr-4 flex-shrink-0"></div>
                  <p className="text-gray-700 leading-relaxed">
                    {t('legalPrivacyUsage')}
                  </p>
                </div>
                <div className="flex items-start">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-3 mr-4 flex-shrink-0"></div>
                  <p className="text-gray-700 leading-relaxed">
                    {t('legalPrivacySharing')}
                  </p>
                </div>
              </div>
            </div>

            {/* Cookies */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-black mb-4">
                {t('legalCookies')}
              </h2>
              <p className="text-gray-700 leading-relaxed">
                {t('legalCookiesText')}
              </p>
            </div>

            {/* Security */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-black mb-4">
                {t('legalSecurity')}
              </h2>
              <p className="text-gray-700 leading-relaxed">
                {t('legalSecurityText')}
              </p>
            </div>

            {/* External Links */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-black mb-4">
                {t('legalExternalLinks')}
              </h2>
              <p className="text-gray-700 leading-relaxed">
                {t('legalExternalLinksText')}
              </p>
            </div>

            {/* Contact Information */}
            <div className="bg-gray-50 rounded-lg p-8 mt-12">
              <h3 className="text-xl font-bold text-black mb-4">
                {t('contactInfo')}
              </h3>
              <p className="text-gray-700 mb-2">
                <strong>Email:</strong> marevirtualsolutions@gmail.com
              </p>
              <p className="text-gray-700">
                <strong>{t('contactLocation')}:</strong> {t('contactLocationDesc')}
              </p>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
