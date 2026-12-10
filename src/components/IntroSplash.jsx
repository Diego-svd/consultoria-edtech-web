import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import BrandLogo from './BrandLogo';

export default function IntroSplash({ theme, isPastIntro }) {
  return (
    <section
      id="portada"
      aria-label={`Portada ${siteConfig.brandName}`}
      className="snap-section relative flex h-screen w-full flex-col items-center justify-center bg-white dark:bg-black"
    >
      {/* Protagonist Monochromatic Logo */}
      <div className="flex flex-1 items-center justify-center px-6">
        {!isPastIntro ? (
          <BrandLogo
            theme={theme}
            size="full"
            layoutId="brand-logo"
            transition={{ type: 'spring', stiffness: 170, damping: 24, mass: 0.85 }}
            className="w-64 md:w-80"
          />
        ) : (
          <div className="w-64 md:w-80 h-44" aria-hidden="true" />
        )}
      </div>

      {/* Subtle animated down arrow inviting scroll */}
      <a
        href="#inicio"
        aria-label="Desplazar hacia Inicio"
        className="mb-8 inline-flex flex-col items-center gap-1 rounded-full p-2 text-slate-400 transition-colors hover:text-[#0F172A] dark:text-neutral-500 dark:hover:text-white"
      >
        <motion.div
          animate={{ y: [0, 7, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown className="h-6 w-6" />
        </motion.div>
      </a>
    </section>
  );
}
