'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import { CheckCircle, Mail, MapPin, Clock, Laptop, Headphones, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function CareersPage() {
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
            {t('careersTitle')}
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl">
            {t('careersSubtitle')}
          </p>
        </div>
      </div>

      {/* Digital Marketing Position */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="bg-white border border-gray-200 rounded-2xl shadow-lg p-8 mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                {t('digitalMarketingTitle')}
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                {t('digitalMarketingDesc')}
              </p>

              <div className="grid md:grid-cols-2 gap-8 mb-8">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                    <CheckCircle className="h-5 w-5 text-primary-600 mr-2" />
                    {t('weAreSeeking')}
                  </h3>
                  <ul className="space-y-3">
                    <li className="flex items-start">
                      <span className="text-primary-600 mr-2">•</span>
                      <span className="text-gray-700">{t('socialMediaExp')}</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary-600 mr-2">•</span>
                      <span className="text-gray-700">{t('seoSemKnowledge')}</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary-600 mr-2">•</span>
                      <span className="text-gray-700">{t('emailMarketingSkills')}</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary-600 mr-2">•</span>
                      <span className="text-gray-700">{t('contentCreation')}</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary-600 mr-2">•</span>
                      <span className="text-gray-700">{t('englishCommunication')}</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary-600 mr-2">•</span>
                      <span className="text-gray-700">{t('professionalTraits')}</span>
                    </li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                    <CheckCircle className="h-5 w-5 text-primary-600 mr-2" />
                    {t('whatWeOffer')}
                  </h3>
                  <ul className="space-y-3">
                    <li className="flex items-start">
                      <span className="text-primary-600 mr-2">•</span>
                      <span className="text-gray-700">{t('internationalClients')}</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary-600 mr-2">•</span>
                      <span className="text-gray-700">{t('competitiveSalary')}</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary-600 mr-2">•</span>
                      <span className="text-gray-700">{t('professionalGrowth')}</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary-600 mr-2">•</span>
                      <span className="text-gray-700">{t('flexibleWork')}</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary-600 mr-2">•</span>
                      <span className="text-gray-700">{t('globalTeam')}</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="bg-gray-50 rounded-lg p-6 mb-8">
                <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                  <CheckCircle className="h-5 w-5 text-primary-600 mr-2" />
                  {t('requirements')}
                </h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="flex items-start">
                    <Laptop className="h-5 w-5 text-primary-600 mr-2 mt-0.5" />
                    <span className="text-gray-700">{t('laptopRequirements')}</span>
                  </div>
                  <div className="flex items-start">
                    <Headphones className="h-5 w-5 text-primary-600 mr-2 mt-0.5" />
                    <span className="text-gray-700">{t('headsetRequirements')}</span>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-primary-600 mr-2 mt-0.5" />
                    <span className="text-gray-700">{t('englishCertificate')}</span>
                  </div>
                  <div className="flex items-start">
                    <Clock className="h-5 w-5 text-primary-600 mr-2 mt-0.5" />
                    <span className="text-gray-700">{t('fullTimeAvailability')}</span>
                  </div>
                </div>
                <div className="mt-4">
                  <div className="flex items-start">
                    <span className="text-primary-600 mr-2">•</span>
                    <span className="text-gray-700">
                      <a href="https://www.efset.org/" target="_blank" rel="noopener noreferrer" className="text-primary-600 hover:underline">
                        {t('efsetTest')}
                      </a>
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center mb-6">
                <MapPin className="h-5 w-5 text-primary-600 mr-2" />
                <span className="text-gray-700 font-medium">{t('location')} {t('cochabambaLocation')}</span>
              </div>

              <div className="bg-primary-50 rounded-lg p-6 text-center">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{t('applyNow')}</h3>
                <p className="text-gray-700 mb-4">{t('applyInstructions')}</p>
                <a 
                  href="mailto:marevirtualsolutions@gmail.com"
                  className="inline-flex items-center bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700 transition-colors"
                >
                  <Mail className="h-5 w-5 mr-2" />
                  marevirtualsolutions@gmail.com
                </a>
                <p className="text-sm text-gray-600 mt-4 font-medium">
                  {t('digitalMarketingCTA')}
                </p>
              </div>
            </div>

            {/* Virtual Assistant Position */}
            <div className="bg-white border border-gray-200 rounded-2xl shadow-lg p-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                {t('virtualAssistantTitle')}
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                {t('virtualAssistantDesc')}
              </p>

              <div className="grid md:grid-cols-2 gap-8 mb-8">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                    <CheckCircle className="h-5 w-5 text-primary-600 mr-2" />
                    {t('weAreSeeking')}
                  </h3>
                  <ul className="space-y-3">
                    <li className="flex items-start">
                      <span className="text-primary-600 mr-2">•</span>
                      <span className="text-gray-700">{t('vaExperience')}</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary-600 mr-2">•</span>
                      <span className="text-gray-700">{t('crmSkills')}</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary-600 mr-2">•</span>
                      <span className="text-gray-700">{t('mlsKnowledge')}</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary-600 mr-2">•</span>
                      <span className="text-gray-700">{t('communicationManagement')}</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary-600 mr-2">•</span>
                      <span className="text-gray-700">{t('socialMediaManagement')}</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary-600 mr-2">•</span>
                      <span className="text-gray-700">{t('englishCommunication')}</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary-600 mr-2">•</span>
                      <span className="text-gray-700">{t('detailOriented')}</span>
                    </li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                    <CheckCircle className="h-5 w-5 text-primary-600 mr-2" />
                    {t('whatWeOffer')}
                  </h3>
                  <ul className="space-y-3">
                    <li className="flex items-start">
                      <span className="text-primary-600 mr-2">•</span>
                      <span className="text-gray-700">{t('internationalClients')}</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary-600 mr-2">•</span>
                      <span className="text-gray-700">{t('competitiveSalary')}</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary-600 mr-2">•</span>
                      <span className="text-gray-700">{t('professionalGrowth')}</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary-600 mr-2">•</span>
                      <span className="text-gray-700">{t('flexibleWork')}</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary-600 mr-2">•</span>
                      <span className="text-gray-700">{t('globalTeam')}</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="bg-gray-50 rounded-lg p-6 mb-8">
                <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                  <CheckCircle className="h-5 w-5 text-primary-600 mr-2" />
                  {t('requirements')}
                </h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="flex items-start">
                    <Laptop className="h-5 w-5 text-primary-600 mr-2 mt-0.5" />
                    <span className="text-gray-700">{t('laptopRequirements')}</span>
                  </div>
                  <div className="flex items-start">
                    <Headphones className="h-5 w-5 text-primary-600 mr-2 mt-0.5" />
                    <span className="text-gray-700">{t('headsetRequirements')}</span>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-primary-600 mr-2 mt-0.5" />
                    <span className="text-gray-700">{t('englishCertificate')}</span>
                  </div>
                  <div className="flex items-start">
                    <Clock className="h-5 w-5 text-primary-600 mr-2 mt-0.5" />
                    <span className="text-gray-700">{t('fullTimeAvailability')}</span>
                  </div>
                </div>
                <div className="mt-4">
                  <div className="flex items-start">
                    <span className="text-primary-600 mr-2">•</span>
                    <span className="text-gray-700">
                      <a href="https://www.efset.org/" target="_blank" rel="noopener noreferrer" className="text-primary-600 hover:underline">
                        {t('efsetTest')}
                      </a>
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center mb-6">
                <MapPin className="h-5 w-5 text-primary-600 mr-2" />
                <span className="text-gray-700 font-medium">{t('location')} {t('cochabambaLocation')}</span>
              </div>

              <div className="bg-primary-50 rounded-lg p-6 text-center">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{t('applyNow')}</h3>
                <p className="text-gray-700 mb-4">{t('applyInstructions')}</p>
                <a 
                  href="mailto:marevirtualsolutions@gmail.com"
                  className="inline-flex items-center bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700 transition-colors"
                >
                  <Mail className="h-5 w-5 mr-2" />
                  marevirtualsolutions@gmail.com
                </a>
                <p className="text-sm text-gray-600 mt-4 font-medium">
                  {t('virtualAssistantCTA')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
