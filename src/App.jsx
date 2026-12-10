import { useEffect, useState } from 'react';
import { LayoutGroup, MotionConfig } from 'framer-motion';
import { useTheme } from './hooks/useTheme';
import IntroSplash from './components/IntroSplash';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Methodology from './components/Methodology';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ServiceDetailModal from './components/ServiceDetailModal';
import LegalModal from './components/LegalModal';

export function App() {
  const { theme, toggleTheme } = useTheme();
  const [isPastIntro, setIsPastIntro] = useState(false);
  const [selectedService, setSelectedService] = useState(null);
  const [preselectedService, setPreselectedService] = useState('');
  const [legalModalType, setLegalModalType] = useState(null);

  useEffect(() => {
    let rafId = null;

    const updateScrollState = () => {
      const threshold = window.innerHeight * 0.35;
      setIsPastIntro(window.scrollY > threshold);
      rafId = null;
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateScrollState);
      }
    };

    updateScrollState();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const handleRequestServiceQuote = (service) => {
    setSelectedService(null);
    setPreselectedService(service.title);
    const contactEl = document.getElementById('contacto');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <LayoutGroup>
        <div className="min-h-screen flex flex-col overflow-x-clip bg-white text-[#0F172A] dark:bg-black dark:text-white transition-colors duration-300">
          <Navbar
            theme={theme}
            toggleTheme={toggleTheme}
            isPastIntro={isPastIntro}
          />
          <main className="flex-1">
            <IntroSplash theme={theme} isPastIntro={isPastIntro} />
            <Hero />
            <Services onSelectService={(service) => setSelectedService(service)} />
            <Methodology />
            <About />
            <Contact
              preselectedService={preselectedService}
              onOpenPrivacy={() => setLegalModalType('privacidad')}
            />
          </main>
          <Footer theme={theme} onOpenLegal={(type) => setLegalModalType(type)} />

          <ServiceDetailModal
            service={selectedService}
            onClose={() => setSelectedService(null)}
            onRequestQuote={handleRequestServiceQuote}
          />
          <LegalModal
            type={legalModalType}
            onClose={() => setLegalModalType(null)}
          />
        </div>
      </LayoutGroup>
    </MotionConfig>
  );
}

export default App;
