'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function AboutUs() {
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
            {t('aboutUs')}
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl">
            At the heart of MARE is a team of passionate entrepreneurs with a shared commitment to elevating the real estate experience through smart, international support.
          </p>
        </div>
      </div>

      {/* Team Section */}
      <div className="py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-black mb-6">
              Our Founders
            </h2>
            <p className="text-lg text-gray-600 max-w-4xl mx-auto">
              With combined backgrounds in real estate management, virtual assistance, social media marketing, customer service, hospitality, and sales, our founders understand what today&apos;s agents truly need to run a smooth, scalable business.
            </p>
          </div>

          {/* Team Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            <div className="text-center">
              <div className="w-32 h-32 bg-gray-200 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl font-bold text-gray-600">GA</span>
              </div>
              <h3 className="text-xl font-semibold text-black mb-2">Gustavo Arratia</h3>
              <p className="text-gray-600">Co-Founder</p>
            </div>

            <div className="text-center">
              <div className="w-32 h-32 bg-gray-200 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl font-bold text-gray-600">AS</span>
              </div>
              <h3 className="text-xl font-semibold text-black mb-2">Andrea Sempertegui</h3>
              <p className="text-gray-600">Co-Founder</p>
            </div>

            <div className="text-center">
              <div className="w-32 h-32 bg-gray-200 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl font-bold text-gray-600">JA</span>
              </div>
              <h3 className="text-xl font-semibold text-black mb-2">Jorge Amusquivar</h3>
              <p className="text-gray-600">Co-Founder</p>
            </div>

            <div className="text-center">
              <div className="w-32 h-32 bg-gray-200 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl font-bold text-gray-600">PA</span>
              </div>
              <h3 className="text-xl font-semibold text-black mb-2">Pavel Arratia</h3>
              <p className="text-gray-600">Co-Founder</p>
            </div>
          </div>
        </div>
      </div>

      {/* Mission Section */}
      <div className="bg-gray-50 py-20">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-black mb-8">
              Our Mission
            </h2>
            <div className="space-y-6 text-lg text-gray-700 leading-relaxed">
              <p>
                We&apos;ve walked in the shoes of property managers, client-facing professionals, and behind-the-scenes operators — and we bring all of that insight into every solution we offer.
              </p>
              <p>
                Together, we bridge North and South America with one goal: to empower real estate professionals with the tools, people, and processes they need to thrive — without burnout.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-20">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-black mb-6">
            Ready to Transform Your Business?
          </h2>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Join thousands of real estate professionals who have already transformed their operations with MARE Virtual Solutions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="mailto:marevirtualsolutions@gmail.com"
              className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-8 py-4 text-lg font-bold text-white transition-colors hover:bg-blue-700"
            >
              Get Started Today
            </a>
            <a 
              href="mailto:marevirtualsolutions@gmail.com"
              className="inline-flex items-center justify-center rounded-lg border border-black px-8 py-4 text-lg font-bold text-black transition-colors hover:bg-black hover:text-white"
            >
              Contact Us
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
