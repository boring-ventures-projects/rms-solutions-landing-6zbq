'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import { Mail, Clock, MapPin, ArrowLeft, Send } from 'lucide-react';
import Link from 'next/link';

export default function ContactUsPage() {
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
            Back to Home
          </Link>
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            {t('contactUsTitle')}
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl">
            {t('contactUsSubtitle')}
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="py-20">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                {t('getInTouch')}
              </h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                {t('contactDescription')}
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-12">
              {/* Contact Information */}
              <div className="space-y-8">
                <div className="bg-white border border-gray-200 rounded-2xl shadow-lg p-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                    <Mail className="h-6 w-6 text-primary-600 mr-3" />
                    {t('emailUs')}
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <p className="text-gray-600 mb-2">{t('emailDescription')}</p>
                      <a 
                        href={`mailto:${t('emailAddress')}`}
                        className="text-2xl font-semibold text-primary-600 hover:text-primary-700 transition-colors break-all"
                      >
                        {t('emailAddress')}
                      </a>
                    </div>
                  </div>
                </div>

                {/* Business Hours */}
                <div className="bg-white border border-gray-200 rounded-2xl shadow-lg p-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                    <Clock className="h-6 w-6 text-primary-600 mr-3" />
                    {t('businessHours')}
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <p className="text-lg font-semibold text-gray-900">{t('businessHoursDesc')}</p>
                    </div>
                    <div className="pt-2">
                      <p className="text-sm text-gray-600">
                        <span className="font-medium">{t('responseTime')}:</span> {t('responseTimeDesc')}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Location */}
                <div className="bg-white border border-gray-200 rounded-2xl shadow-lg p-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                    <MapPin className="h-6 w-6 text-primary-600 mr-3" />
                    {t('contactLocation')}
                  </h3>
                  <p className="text-lg text-gray-700">{t('contactLocationDesc')}</p>
                </div>
              </div>

              {/* CTA Section */}
              <div className="flex flex-col justify-center">
                <div className="bg-gradient-to-br from-primary-50 to-primary-100 rounded-2xl p-8 text-center">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">
                    {t('contactReadyToStart')}
                  </h3>
                  <p className="text-lg text-gray-600 mb-8">
                    {t('contactReadyToStartDesc')}
                  </p>
                  <div className="space-y-4">
                    <a 
                      href={`mailto:${t('emailAddress')}`}
                      className="inline-flex items-center justify-center w-full bg-blue-600 text-white px-8 py-4 text-lg font-bold rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      <Mail className="h-5 w-5 mr-2" />
                      {t('sendEmail')}
                    </a>
                    <p className="text-sm text-gray-500">
                      {t('emailAddress')}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Additional CTA Section */}
      <div className="bg-gray-50 py-20">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            {t('contactReadyToStart')}
          </h2>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            {t('contactReadyToStartDesc')}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href={`mailto:${t('emailAddress')}`}
              className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-8 py-4 text-lg font-bold text-white transition-colors hover:bg-blue-700"
            >
              <Mail className="h-5 w-5 mr-2" />
              {t('sendEmail')}
            </a>
            <a 
              href={`mailto:${t('emailAddress')}`}
              className="inline-flex items-center justify-center rounded-lg border border-gray-300 px-8 py-4 text-lg font-bold text-gray-700 transition-colors hover:bg-gray-100"
            >
              <Send className="h-5 w-5 mr-2" />
              {t('emailUs')}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
