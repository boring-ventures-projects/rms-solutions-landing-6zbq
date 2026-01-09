import { Navbar } from '@/components/Navbar';
import { ForAgentsMetrics } from '@/components/ForAgentsMetrics';
import { Footer } from '@/components/Footer';
import { ForAgentsHero } from '@/components/ForAgentsHero';
import { ForAgentsWhyBuild } from '@/components/ForAgentsWhyBuild';
import { ForAgentsRole } from '@/components/ForAgentsRole';
import { ForAgentsTestimonials } from '@/components/ForAgentsTestimonials';
import { ForAgentsCTA } from '@/components/ForAgentsCTA';

export default function ForAgents() {
  return (
    <div className="relative flex min-h-screen flex-col overflow-x-hidden">
      <Navbar />
      
      <main className="flex-grow">
        <ForAgentsHero />
        <ForAgentsWhyBuild />
        <ForAgentsMetrics />
        <ForAgentsRole />
        <ForAgentsTestimonials />
        <ForAgentsCTA />
      </main>

      <Footer />
    </div>
  );
}
