import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { Benefits } from '@/components/Benefits';
import { Metrics } from '@/components/Metrics';
import { UnlockPotential } from '@/components/UnlockPotential';
import { HowItWorks } from '@/components/HowItWorks';
import { SuccessStories } from '@/components/SuccessStories';

import { CTA } from '@/components/CTA';
import { Footer } from '@/components/Footer';

export default function Home() {
  return (
    <div className="relative flex min-h-screen flex-col overflow-x-hidden">
      <Navbar />
      
      <main className="flex-grow">
        <Hero />
        <Benefits />
        <Metrics />
        <UnlockPotential />
        <HowItWorks />
        <SuccessStories />
        <CTA />
      </main>

      <Footer />
    </div>
  );
}
