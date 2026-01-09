'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function TermsPage() {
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
            {t('termsTitle')}
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl">
            {t('termsSubtitle')}
          </p>
        </div>
      </div>

      {/* Terms Content */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="prose prose-lg max-w-none">
            
            {/* Acceptance of Terms */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-black mb-4">
                {t('termsAcceptance')}
              </h2>
              <p className="text-gray-700 leading-relaxed">
                {t('termsAcceptanceText')}
              </p>
            </div>

            {/* Confidentiality */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-black mb-4">
                {t('termsConfidentiality')}
              </h2>
              <p className="text-gray-700 leading-relaxed">
                {t('termsConfidentialityText')}
              </p>
            </div>

            {/* Payments & Refunds */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-black mb-4">
                {t('termsPayments')}
              </h2>
              <p className="text-gray-700 leading-relaxed">
                {t('termsPaymentsText')}
              </p>
            </div>

            {/* Limitation of Liability */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-black mb-4">
                {t('termsLiability')}
              </h2>
              <p className="text-gray-700 leading-relaxed">
                {t('termsLiabilityText')}
              </p>
            </div>

            {/* Modifications */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-black mb-4">
                {t('termsModifications')}
              </h2>
              <p className="text-gray-700 leading-relaxed">
                {t('termsModificationsText')}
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

            {/* Last Updated */}
            <div className="mt-8 text-center">
              <p className="text-sm text-gray-500">
                {t('language') === 'en' ? 'Last updated: December 2024' : 'Última actualización: Diciembre 2024'}
              </p>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
