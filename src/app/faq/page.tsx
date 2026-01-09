'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import { ArrowLeft, ChevronDown, ChevronUp } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

const faqData = [
  {
    question: "What does a real estate virtual assistant do?",
    answer: "A real estate virtual assistant (VA) provides remote support to agents and brokerages by handling administrative tasks, client communication, social media, marketing, scheduling, and more—freeing up your time to focus on selling and building relationships."
  },
  {
    question: "How can a virtual assistant help grow my real estate business?",
    answer: "By offloading time-consuming tasks like lead follow-up, calendar management, and social media posting, you gain back valuable hours to focus on revenue-generating activities. Our VAs also help you stay consistent with client communication and marketing—key drivers of long-term growth."
  },
  {
    question: "Are your virtual assistants trained in real estate?",
    answer: "Yes. All of our assistants are trained in real estate workflows, CRM systems, listing coordination, and communication etiquette specifically tailored to agents working in the U.S. market."
  },
  {
    question: "What kind of tasks can I delegate to a VA?",
    answer: "You can delegate tasks such as: • Following up with leads • Scheduling showings or appointments • Managing your CRM and calendar • Designing marketing flyers • Posting on social media • Transaction support (inspection scheduling, deadline tracking)"
  },
  {
    question: "How do I communicate with my virtual assistant?",
    answer: "You'll communicate via email, phone, and tools like Slack, Follow Up Boss, WhatsApp, Zoom, or whatever platform you prefer. We'll also set up a shared calendar or task tracker to keep everything organized and efficient."
  },
  {
    question: "What time zones do your assistants work in?",
    answer: "Our assistants are based in Bolivia and work U.S.-friendly hours, aligned with your time zone and preferred schedule."
  },
  {
    question: "Is there a contract or long-term commitment required?",
    answer: "We offer flexible packages with monthly agreements. No long-term contracts are required—just clear expectations, fair pricing, and reliable support."
  },
  {
    question: "How is billing handled?",
    answer: "Clients are billed monthly in USD via a secure invoicing system. We accept payments via bank transfer, Stripe, Deal, or other preferred payment methods."
  },
  {
    question: "Can I request a specific skill set in an assistant?",
    answer: "Absolutely. Whether you need someone focused on marketing, client communication, or admin support, we'll match you with the right person based on your business needs."
  },
  {
    question: "What makes MARE different?",
    answer: "MARE combines the professionalism of U.S.-level service with the efficiency and warmth of our international team. We're not just task-doers—we're strategic partners who understand real estate, sales, and client care."
  }
];

export default function FAQ() {
  const { t } = useLanguage();
  const [openItems, setOpenItems] = useState<number[]>([]);

  const toggleItem = (index: number) => {
    setOpenItems(prev => 
      prev.includes(index) 
        ? prev.filter(item => item !== index)
        : [...prev, index]
    );
  };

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
            {t('faq')}
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl">
            Find answers to the most common questions about our virtual assistant services for real estate professionals.
          </p>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="py-20">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="space-y-4">
              {faqData.map((item, index) => (
                <div key={index} className="border border-gray-200 rounded-lg">
                  <button
                    className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
                    onClick={() => toggleItem(index)}
                  >
                    <h3 className="text-lg font-semibold text-black pr-4">
                      {item.question}
                    </h3>
                    {openItems.includes(index) ? (
                      <ChevronUp className="w-5 h-5 text-gray-500 flex-shrink-0" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-gray-500 flex-shrink-0" />
                    )}
                  </button>
                  {openItems.includes(index) && (
                    <div className="px-6 pb-4">
                      <p className="text-gray-700 leading-relaxed">
                        {item.answer}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gray-50 py-20">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-black mb-6">
            Still Have Questions?
          </h2>
                     <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
             Can&apos;t find what you&apos;re looking for? Our team is here to help answer any questions you might have.
           </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="mailto:marevirtualsolutions@gmail.com"
              className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-8 py-4 text-lg font-bold text-white transition-colors hover:bg-blue-700"
            >
              Contact Us
            </a>
            <a 
              href="mailto:marevirtualsolutions@gmail.com"
              className="inline-flex items-center justify-center rounded-lg border border-black px-8 py-4 text-lg font-bold text-black transition-colors hover:bg-black hover:text-white"
            >
              Get Started
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
