'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import { ArrowLeft, Users, CheckCircle, Globe, Target } from 'lucide-react';
import Link from 'next/link';

export default function Help() {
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
            {t('helpCenter')}
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl">
            Everything you need to know about our virtual assistant services and how we can help transform your real estate business.
          </p>
        </div>
      </div>

      {/* Main Article */}
      <div className="py-20">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <article className="prose prose-lg max-w-none">
              {/* Article Header */}
              <div className="mb-12">
                <h1 className="text-4xl md:text-5xl font-bold text-black mb-6">
                  Why Every Real Estate Agent Needs a Virtual Assistant — And How MARE Makes It Easy
                </h1>
              </div>

              {/* Introduction */}
              <div className="space-y-6 text-lg text-gray-700 leading-relaxed">
                <h2 className="text-3xl font-bold text-black mt-12 mb-6">Introduction</h2>
                
                <p>
                  Let&apos;s face it: being a real estate agent today means being everywhere at once. You&apos;re showing homes, nurturing leads, writing offers, posting on social media, and following up on inspections—all while trying to maintain a personal life. Sound familiar?
                </p>

                <p>
                  That&apos;s where a virtual assistant (VA) comes in. But not just any VA—one who understands the fast-paced world of real estate and can jump in to lighten the load without missing a beat. At MARE, we specialize in providing international real estate support built specifically for agents in the U.S.
                </p>

                {/* What Can a VA Do */}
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
                </ul>

                <p>
                  In other words, they help you look professional, stay organized, and free up time to focus on closing deals.
                </p>

                {/* Why International Support Works */}
                <h2 className="text-3xl font-bold text-black mt-12 mb-6">
                  Why International Support Works
                </h2>

                <p>
                  You may be wondering—why hire international help? It&apos;s simple: our assistants are bilingual, culturally adaptable, and trained in U.S. real estate workflows. Plus, our Bolivia-based model means you get premium support at a fraction of the cost of hiring in-house staff.
                </p>

                <p>
                  We operate across time zones that align with U.S. business hours, so your clients never feel the distance.
                </p>

                {/* Why MARE Is Different */}
                <h2 className="text-3xl font-bold text-black mt-12 mb-6">
                  Why MARE Is Different
                </h2>

                <p>
                  We&apos;re not a gig site or a freelancer directory. MARE is a curated, high-touch solution for agents who want reliability, professionalism, and long-term support. Our founders have experience in real estate management, customer service, social media marketing, hospitality, and sales—which means we understand exactly what you need and how to deliver it.
                </p>

                {/* The Bottom Line */}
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
                  </div>
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>

      {/* Meet the Team Section */}
      <div className="bg-gray-50 py-20">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-black mb-8 text-center">
              Meet the Team / Our Approach to Hiring
            </h2>
            
            <div className="space-y-8 text-lg text-gray-700 leading-relaxed">
              <p>
                Our assistants go through a vetting and training process designed specifically for the real estate industry. We don&apos;t just provide help—we provide trusted, trained support.
              </p>

              <h3 className="text-2xl font-bold text-black mt-8 mb-4">
                Why International Support Works
              </h3>
              
              <p>
                Our team operates from Bolivia—allowing us to provide high-quality, bilingual support at a fraction of the cost of local hires. And with time zones aligned to U.S. business hours, your clients won&apos;t notice a thing—except how much smoother your business runs.
              </p>

              <h3 className="text-2xl font-bold text-black mt-8 mb-4">
                Our Hiring Standards
              </h3>
              
              <p>
                At MARE, we believe your assistant should feel like an extension of your team—not just someone checking off tasks. That&apos;s why we&apos;ve built a highly selective hiring and training process to ensure every assistant we place is professional, reliable, and equipped to thrive in the real estate world.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Hiring Process */}
      <div className="py-20">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Selective Recruitment */}
              <div className="bg-white p-8 rounded-lg shadow-sm border">
                <div className="flex items-center gap-3 mb-4">
                  <Users className="w-6 h-6 text-blue-600" />
                  <h3 className="text-xl font-bold text-black">1. Selective Recruitment</h3>
                </div>
                <p className="text-gray-700 mb-4">
                  We don&apos;t just accept anyone—we handpick talent from a pool of experienced professionals in Bolivia and Latin America with:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-gray-700">
                  <li>Strong English fluency (written & verbal)</li>
                  <li>Real-world experience in administration, marketing, or customer service</li>
                  <li>A demonstrated understanding of North American culture and work standards</li>
                  <li>A proactive, detail-oriented personality</li>
                </ul>
                <p className="text-gray-700 mt-4 font-semibold">
                  Only a small percentage of applicants make it through our initial screening.
                </p>
              </div>

              {/* Real Estate Training */}
              <div className="bg-white p-8 rounded-lg shadow-sm border">
                <div className="flex items-center gap-3 mb-4">
                  <Target className="w-6 h-6 text-blue-600" />
                  <h3 className="text-xl font-bold text-black">2. Real Estate-Focused Training</h3>
                </div>
                <p className="text-gray-700 mb-4">
                  Once selected, our assistants go through customized onboarding focused on the U.S. real estate industry, including:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-gray-700">
                  <li>Lead follow-up and CRM usage</li>
                  <li>Calendar and inbox management</li>
                  <li>Canva and social media tools (Instagram, Facebook, LinkedIn)</li>
                  <li>Basic understanding of listing and transaction timelines</li>
                  <li>Client communication etiquette tailored to U.S. buyers and sellers</li>
                </ul>
              </div>

              {/* Soft Skills */}
              <div className="bg-white p-8 rounded-lg shadow-sm border">
                <div className="flex items-center gap-3 mb-4">
                  <CheckCircle className="w-6 h-6 text-blue-600" />
                  <h3 className="text-xl font-bold text-black">3. Soft Skills & Professionalism</h3>
                </div>
                <p className="text-gray-700 mb-4">
                  We know agents need VAs who can think on their feet. That&apos;s why we assess:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-gray-700">
                  <li>Communication style (tone, responsiveness, clarity)</li>
                  <li>Reliability under deadlines</li>
                  <li>Organization and time management</li>
                  <li>Tech comfort with tools like Google Workspace, Slack, Canva, Follow Up Boss, Mailchimp, Zoom, etc.</li>
                </ul>
              </div>

              {/* Ongoing Support */}
              <div className="bg-white p-8 rounded-lg shadow-sm border">
                <div className="flex items-center gap-3 mb-4">
                  <Globe className="w-6 h-6 text-blue-600" />
                  <h3 className="text-xl font-bold text-black">4. Ongoing Support & Evaluation</h3>
                </div>
                <p className="text-gray-700 mb-4">
                  We don&apos;t believe in &quot;set it and forget it.&quot; Once matched, we check in regularly to ensure:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-gray-700">
                  <li>The assistant is performing to your expectations</li>
                  <li>You have a clear feedback channel</li>
                  <li>Additional training or adjustments can be made as needed</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* The MARE Standard */}
      <div className="bg-black text-white py-20">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              The MARE Standard
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              We&apos;re not here to just fill roles—we&apos;re here to help your business grow with people you can trust, backed by systems that work.
            </p>
            <p className="text-2xl font-semibold text-blue-400">
              Our assistants don&apos;t just support your business. They elevate it.
            </p>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-20">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-black mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Join thousands of real estate professionals who have transformed their operations with MARE Virtual Solutions.
          </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="mailto:marevirtualsolutions@gmail.com"
              className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-8 py-4 text-lg font-bold text-white transition-colors hover:bg-blue-700"
            >
              Contact Us
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
