import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, Sun, Moon, LogIn } from 'lucide-react';
import { getLoginUrlWithTheme, siteConfig } from '../config/siteConfig';
import BrandLogo from './BrandLogo';

const NAV_LINKS = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Metodología', href: '#metodologia' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Contacto', href: '#contacto' },
];

export default function Navbar({ theme, toggleTheme, isPastIntro }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLoginRedirect = () => {
    window.location.href = getLoginUrlWithTheme(theme);
  };

  return (
    <AnimatePresence>
      {isPastIntro && (
        <motion.header
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none fixed inset-x-0 top-3 z-50 flex flex-col items-center px-3 sm:px-6"
        >
          {/* Unified Centered Capsule Navbar */}
          <nav
            aria-label="Navegación principal"
            className="pointer-events-auto flex items-center gap-2 sm:gap-3 rounded-full border border-[#E2E8F0] bg-white/95 px-3 py-1.5 shadow-lg shadow-slate-900/5 backdrop-blur-md dark:border-[#1E2028] dark:bg-[#0A0A0A]/95 dark:shadow-black/60"
          >
            {/* 1. Logo acoplado (viaja suavemente desde Pantalla 0 con layoutId) */}
            <a
              href="#portada"
              aria-label={`Volver a la portada de ${siteConfig.brandName}`}
              className="flex shrink-0 items-center justify-center rounded-full focus:outline-none"
            >
              <BrandLogo
                theme={theme}
                size="compact"
                layoutId="brand-logo"
                transition={{ type: 'spring', stiffness: 170, damping: 24, mass: 0.85 }}
              />
            </a>

            {/* 2. Botón "Iniciar sesión" — minimalista en oscuro, sin relleno azul rey */}
            <button
              type="button"
              onClick={handleLoginRedirect}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-1.5 text-xs font-semibold text-[#0F172A] transition-all duration-200 hover:border-slate-300 hover:bg-slate-100 dark:border-[#1E2028] dark:bg-[#0D0E12] dark:text-white dark:hover:-translate-y-0.5 dark:hover:border-[#38bdf8]/40 dark:hover:bg-[#0ea5e9]/[0.08] dark:hover:text-white"
            >
              <LogIn className="h-3.5 w-3.5" />
              <span>Iniciar sesión</span>
            </button>

            {/* Divider */}
            <span
              aria-hidden="true"
              className="hidden md:block h-4 w-px bg-[#E2E8F0] dark:bg-[#1E2028]"
            />

            {/* 3. Enlaces: Inicio | Servicios | Metodología | Nosotros | Contacto */}
            <div className="hidden md:flex items-center gap-1 lg:gap-1.5">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="rounded-full border border-transparent px-3 py-1.5 text-xs lg:text-sm font-medium text-slate-700 transition-all duration-200 hover:bg-[#F8FAFC] hover:text-[#0F172A] dark:text-white dark:hover:-translate-y-0.5 dark:hover:border-[#38bdf8]/40 dark:hover:bg-[#0ea5e9]/[0.08] dark:hover:text-white"
                >
                  {link.label}
                </a>
              ))}
            </div>

            {/* Divider */}
            <span
              aria-hidden="true"
              className="hidden md:block h-4 w-px bg-[#E2E8F0] dark:bg-[#1E2028]"
            />

            {/* 4. Interruptor Claro / Oscuro */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
              title={theme === 'dark' ? 'Modo Claro' : 'Modo Oscuro'}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1.5 text-xs font-semibold text-[#0F172A] transition-all duration-200 hover:bg-slate-100 dark:border-[#1E2028] dark:bg-[#0D0E12] dark:text-white dark:hover:-translate-y-0.5 dark:hover:border-[#38bdf8]/40 dark:hover:bg-[#0ea5e9]/[0.08]"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="h-3.5 w-3.5 text-amber-400" />
                  <span className="hidden sm:inline">Claro</span>
                </>
              ) : (
                <>
                  <Moon className="h-3.5 w-3.5 text-slate-700" />
                  <span className="hidden sm:inline">Oscuro</span>
                </>
              )}
            </button>

            {/* Mobile Menu Trigger */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={mobileOpen}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#E2E8F0] bg-[#F8FAFC] text-[#0F172A] dark:border-[#1E2028] dark:bg-[#0D0E12] dark:text-white md:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </nav>

          {/* Mobile Dropdown Drawer */}
          {mobileOpen && (
            <div className="pointer-events-auto mt-2 w-full max-w-xs rounded-2xl border border-[#E2E8F0] bg-white/95 p-3 shadow-xl backdrop-blur-md dark:border-[#1E2028] dark:bg-[#0A0A0A]/95 md:hidden">
              <div className="flex flex-col gap-1">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-xl px-3 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-[#F8FAFC] hover:text-[#0F172A] dark:text-white dark:hover:bg-[#0ea5e9]/[0.08]"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          )}
        </motion.header>
      )}
    </AnimatePresence>
  );
}
