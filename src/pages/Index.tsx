import { SmoothScroll } from '@/components/SmoothScroll';
import { Hero } from '@/components/Hero';
import { AboutMe } from '@/components/AboutMe';
import { About } from '@/components/About';
import { Skills } from '@/components/Skills';
import { TerminalSection } from '@/components/TerminalSection';
import { Projects } from '@/components/Projects';
import { ImmersiveSection } from '@/components/ImmersiveSection';
import { Services } from '@/components/Services';
import { Contact } from '@/components/Contact';

const Index = () => {
  return (
    <SmoothScroll>
      <div className="relative bg-background">
        {/* Scanline overlay */}
        <div className="scanline-overlay" />

        <Hero />
        <AboutMe />
        <About />
        <Skills />
        <TerminalSection />
        <Projects />
        <ImmersiveSection />
        <Services />
        <Contact />
      </div>
    </SmoothScroll>
  );
};

export default Index;
