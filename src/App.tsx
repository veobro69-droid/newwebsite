import { useEffect, useState } from 'react';
import { motion, useScroll } from 'framer-motion';
import Navbar from './components/Navbar';
import AnnouncementTicker from './components/AnnouncementTicker';
import Hero from './components/Hero';
import About from './components/About';
import MissionVision from './components/MissionVision';
import CoreValues from './components/CoreValues';
import Services from './components/Services';
import Partners from './components/Partners';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';

function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#f5f8ff] text-[#0f172a]">
      <motion.div
        className="fixed top-0 left-0 z-[999] h-1 w-full origin-left bg-gradient-to-r from-[#EE4523] via-[#f97316] to-[#03518F]"
        style={{ scaleX: scrollYProgress }}
      />

      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute inset-0 grid-mask opacity-30"></div>
        <div className="absolute -left-32 top-10 h-80 w-80 rounded-full bg-[#cfe6ff] blur-[140px]"></div>
        <div className="absolute bottom-0 right-0 h-[420px] w-[420px] rounded-full bg-[#ffe1d7] blur-[160px]"></div>
        <div className="noise-layer"></div>
      </div>

      <Navbar isScrolled={isScrolled} />
      <AnnouncementTicker />

      <main className="relative z-10 space-y-0">
        <Hero />
        <About />
        <MissionVision />
        <CoreValues />
        <Services />
        <Partners />
        <Contact />
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}

export default App;
