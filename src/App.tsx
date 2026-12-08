import { useCallback, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { RitualMarquee } from './components/RitualMarquee';
import { CollectionSection } from './components/CollectionSection';
import { WhySection } from './components/WhySection';
import { ProcessSection } from './components/ProcessSection';
import { EmotionalSection } from './components/EmotionalSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { SectionBlend } from './components/SectionBlend';
import { AntarpatIntro } from './components/fx/AntarpatIntro';
import { SectionCompass } from './components/fx/SectionCompass';
import { useActiveSection, useToneUnderNav } from './lib/hooks';

export function App() {
  const [introDone, setIntroDone] = useState(false);
  const active = useActiveSection();
  const tone = useToneUnderNav();

  const onIntroDone = useCallback(() => setIntroDone(true), []);

  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#collection"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[400] focus:rounded-full focus:bg-[#F5D58A] focus:px-4 focus:py-2 focus:text-sm focus:text-[#140D10]"
      >
        Skip to content
      </a>
      <AntarpatIntro onDone={onIntroDone} />
      <SectionCompass active={active} tone={tone} />

      <div className="relative min-h-screen">
        {/* Handmade-paper grain over everything */}
        <div aria-hidden="true" className="hidden lg:block paper-grain pointer-events-none fixed inset-0 z-[70] opacity-[0.22] mix-blend-overlay" />

        <Navbar tone={tone} />

        <main className="relative">
          <HeroSection ready={introDone} />
          <RitualMarquee />
          <CollectionSection />
          <SectionBlend from="#FBF8F3" to="#140D10" />
          <WhySection />
          <SectionBlend from="#140D10" to="#F3ECE0" />
          <ProcessSection />
          <SectionBlend from="#F3ECE0" to="#140D10" />
          <EmotionalSection />
          <SectionBlend from="#3A1620" to="#140D10" />
          <ContactSection selectedStyleName="" selectedOccasionName="Weddings" />
          <SectionBlend from="#211117" to="#140D10" />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
