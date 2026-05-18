import Hero from '@/src/components/Hero';
import EcosystemLogos from '@/src/components/EcosystemLogos';
import AboutSection from '@/src/components/AboutSection';
import SolutionsSection from '@/src/components/SolutionsSection';
import PlatformSection from '@/src/components/PlatformSection';
import PitchEvaluator from '@/src/components/PitchEvaluator';

export default function HomePage() {
  return (
    <>
      <Hero />
      <EcosystemLogos />
      <AboutSection />
      <PlatformSection />
      <SolutionsSection />
      <PitchEvaluator />
    </>
  );
}