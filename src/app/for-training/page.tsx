import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { ForTrainingHero } from '@/components/ForTrainingHero';
import { ForTrainingModules } from '@/components/ForTrainingModules';
import { ForTrainingLearn } from '@/components/ForTrainingLearn';
import { ForTrainingCTA } from '@/components/ForTrainingCTA';

export default function ForTraining() {
  return (
    <div className="relative flex min-h-screen flex-col overflow-x-hidden">
      <Navbar />
      
      <main className="flex-grow">
        <ForTrainingHero />
        <ForTrainingModules />
        <ForTrainingLearn />
        <ForTrainingCTA />
      </main>

      <Footer />
    </div>
  );
}
