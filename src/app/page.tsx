import { Navbar } from '@/components/sections/Navbar';
import { Hero } from '@/components/sections/Hero';
import { About } from '@/components/sections/About';
import { Skills } from '@/components/sections/Skills';
import { Projects } from '@/components/sections/Projects';
import { Writing } from '@/components/sections/Writing';
import { Experience } from '@/components/sections/Experience';
import { Contact } from '@/components/sections/Contact';
import { Footer } from '@/components/sections/Footer';
import { FloatingBottomDock } from '@/components/ui/FloatingBottomDock';
import { HeroIntroProvider } from '@/components/ui/HeroIntroContext';

export default function Home() {
  return (
    <HeroIntroProvider>
      <div className="relative flex min-h-screen flex-col">
        <Navbar />
        <main id="main-content" className="relative z-20 flex-1">
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Writing />
          <Experience />
          <Contact />
        </main>
        <Footer />
        <FloatingBottomDock />
      </div>
    </HeroIntroProvider>
  );
}
