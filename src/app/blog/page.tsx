'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import { ArrowLeft, Calendar, Clock } from 'lucide-react';
import Link from 'next/link';

export default function Blog() {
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
            {t('blog')}
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl">
            Insights, tips, and strategies for real estate professionals looking to scale their business.
          </p>
        </div>
      </div>

      {/* Blog Post */}
      <div className="py-20">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <article className="prose prose-lg max-w-none">
              {/* Article Header */}
              <div className="mb-12">
                <h1 className="text-4xl md:text-5xl font-bold text-black mb-6">
                  Why Every Real Estate Agent Needs a Virtual Assistant — And How MARE Makes It Easy
                </h1>
                <div className="flex items-center gap-6 text-gray-600 mb-8">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span>December 2024</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    <span>5 min read</span>
                  </div>
                </div>
              </div>

              {/* Article Content */}
              <div className="space-y-8 text-lg text-gray-700 leading-relaxed">
                                 <p>
                   Let&apos;s face it: being a real estate agent today means being everywhere at once. You&apos;re showing homes, nurturing leads, writing offers, posting on social media, and following up on inspections—all while trying to maintain a personal life. Sound familiar?
                 </p>

                <p>
                  That&apos;s where a virtual assistant (VA) comes in. But not just any VA—one who understands the fast-paced world of real estate and can jump in to lighten the load without missing a beat. At MARE, we specialize in providing international real estate support built specifically for agents in the U.S.
                </p>

                <h2 className="text-3xl font-bold text-black mt-12 mb-6">
                  What Can a Real Estate Virtual Assistant Actually Do?
                </h2>

                                 <p>
                   Here&apos;s just a glimpse of what our trained professionals can take off your plate:
                 </p>

                <ul className="list-disc pl-6 space-y-2">
                  <li>Responding to leads and client inquiries</li>
                  <li>Managing your calendar and scheduling showings</li>
                  <li>Designing and posting social media content</li>
                  <li>Creating listing flyers and marketing materials</li>
                  <li>Keeping your CRM organized and up-to-date</li>
                  <li>Coordinating inspections and transaction timelines</li>
                </ul>

                <p>
                  In other words, they help you look professional, stay organized, and free up time to focus on closing deals.
                </p>

                <h2 className="text-3xl font-bold text-black mt-12 mb-6">
                  Why International Support Works
                </h2>

                                 <p>
                   You may be wondering—why hire international help? It&apos;s simple: our assistants are bilingual, culturally adaptable, and trained in U.S. real estate workflows. Plus, our Bolivia-based model means you get premium support at a fraction of the cost of hiring in-house staff.
                 </p>

                <p>
                  We operate across time zones that align with U.S. business hours, so your clients never feel the distance.
                </p>

                <h2 className="text-3xl font-bold text-black mt-12 mb-6">
                  Why MARE Is Different
                </h2>

                                 <p>
                   We&apos;re not a gig site or a freelancer directory. MARE is a curated, high-touch solution for agents who want reliability, professionalism, and long-term support. Our founders have experience in real estate management, customer service, social media marketing, hospitality, and sales—which means we understand exactly what you need and how to deliver it.
                 </p>

                <h2 className="text-3xl font-bold text-black mt-12 mb-6">
                  The Bottom Line
                </h2>

                                 <p>
                   You don&apos;t have to do it all alone. Whether you&apos;re an independent agent or part of a growing team, having the right virtual assistant can transform the way you work—and give you the bandwidth to scale.
                 </p>

                <div className="bg-blue-50 border-l-4 border-blue-600 p-6 my-8">
                  <p className="text-blue-800 font-semibold mb-2">
                    Ready to find out how we can help?
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4">
                                         <a 
                       href="mailto:marevirtualsolutions@gmail.com"
                       className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-6 py-3 text-white font-semibold transition-colors hover:bg-blue-700"
                     >
                       Contact us today
                     </a>
                     <a 
                       href="mailto:marevirtualsolutions@gmail.com"
                       className="inline-flex items-center justify-center rounded-lg border border-blue-600 px-6 py-3 text-blue-600 font-semibold transition-colors hover:bg-blue-600 hover:text-white"
                     >
                       Book a free consultation
                     </a>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>

      {/* Related Articles */}
      <div className="bg-gray-50 py-20">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-black mb-8 text-center">
              More Resources
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Link 
                href="/faq"
                className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow"
              >
                <h3 className="text-xl font-semibold text-black mb-3">
                  Frequently Asked Questions
                </h3>
                <p className="text-gray-600">
                  Get answers to common questions about our virtual assistant services.
                </p>
              </Link>
              <Link 
                href="/about-us"
                className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow"
              >
                <h3 className="text-xl font-semibold text-black mb-3">
                  Meet Our Team
                </h3>
                <p className="text-gray-600">
                  Learn about the passionate entrepreneurs behind MARE Virtual Solutions.
                </p>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
