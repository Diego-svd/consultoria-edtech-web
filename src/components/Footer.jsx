import { siteConfig } from '../config/siteConfig';

export default function Footer({ theme, onOpenLegal }) {
  const logoSrc = theme === 'dark' ? '/images/logo-oscuro.jpg' : '/images/logo-claro.jpg';

  return (
    <footer className="snap-section flex min-h-screen lg:h-screen flex-col justify-center items-center pt-20 pb-8 bg-[#F8FAFC] dark:bg-black border-t border-[#E2E8F0] dark:border-neutral-900">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Corporate Closing Card — Light in Light Mode, Dark in Dark Mode */}
        <div className="rounded-3xl border border-[#E2E8F0] bg-white p-8 sm:p-12 text-[#475569] shadow-sm dark:border-neutral-800 dark:bg-[#0A0A0A] dark:text-neutral-300 dark:shadow-2xl">
          <div className="grid gap-10 md:grid-cols-12 items-start">
            {/* Brand & Dynamic Theme Logo */}
            <div className="md:col-span-5 space-y-4">
              <a href="#portada" className="inline-block">
                <img
                  src={logoSrc}
                  alt={siteConfig.brandName}
                  className="h-16 sm:h-20 w-auto object-contain mix-blend-multiply dark:mix-blend-screen"
                />
              </a>
              <p className="max-w-sm text-sm leading-relaxed text-[#475569] dark:text-neutral-400">
                Firma colombiana especializada en transformación digital, software
                académico y soluciones EdTech escalables para instituciones educativas y
                entidades del sector público.
              </p>
            </div>

            {/* Quick Links */}
            <div className="md:col-span-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#07101E] dark:text-white">
                Enlaces Rápidos
              </h4>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <a
                    href="#inicio"
                    className="transition-colors hover:text-[#2563EB] dark:hover:text-[#06B6D4]"
                  >
                    Inicio
                  </a>
                </li>
                <li>
                  <a
                    href="#servicios"
                    className="transition-colors hover:text-[#2563EB] dark:hover:text-[#06B6D4]"
                  >
                    Servicios
                  </a>
                </li>
                <li>
                  <a
                    href="#metodologia"
                    className="transition-colors hover:text-[#2563EB] dark:hover:text-[#06B6D4]"
                  >
                    Metodología
                  </a>
                </li>
                <li>
                  <a
                    href="#nosotros"
                    className="transition-colors hover:text-[#2563EB] dark:hover:text-[#06B6D4]"
                  >
                    Nosotros
                  </a>
                </li>
                <li>
                  <a
                    href="#contacto"
                    className="transition-colors hover:text-[#2563EB] dark:hover:text-[#06B6D4]"
                  >
                    Contacto
                  </a>
                </li>
              </ul>
            </div>

            {/* Institutional Info */}
            <div className="md:col-span-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#07101E] dark:text-white">
                Información Institucional
              </h4>
              <ul className="mt-4 space-y-2.5 text-sm text-[#475569] dark:text-neutral-400">
                <li>
                  <span className="font-semibold text-[#07101E] dark:text-neutral-200">
                    Razón Social:
                  </span>{' '}
                  {siteConfig.companyName}
                </li>
                <li>
                  <span className="font-semibold text-[#07101E] dark:text-neutral-200">
                    Ubicación:
                  </span>{' '}
                  {siteConfig.location}
                </li>
                <li>
                  <span className="font-semibold text-[#07101E] dark:text-neutral-200">
                    Correo:
                  </span>{' '}
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="hover:text-[#2563EB] dark:hover:text-[#06B6D4] transition-colors break-all"
                  >
                    {siteConfig.email}
                  </a>
                </li>
                <li>
                  <span className="font-semibold text-[#07101E] dark:text-neutral-200">
                    WhatsApp:
                  </span>{' '}
                  <a
                    href={siteConfig.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#2563EB] dark:hover:text-[#06B6D4] transition-colors"
                  >
                    {siteConfig.phone}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-[#E2E8F0] pt-6 text-xs text-[#475569] dark:border-neutral-800 dark:text-neutral-400 sm:flex-row">
            <p>{siteConfig.copyright}</p>
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onOpenLegal('privacidad')}
                className="transition-colors hover:text-[#2563EB] dark:hover:text-[#06B6D4]"
              >
                Política de Tratamiento de Datos
              </button>
              <span aria-hidden="true" className="text-slate-300 dark:text-neutral-700">
                •
              </span>
              <button
                type="button"
                onClick={() => onOpenLegal('terminos')}
                className="transition-colors hover:text-[#2563EB] dark:hover:text-[#06B6D4]"
              >
                Términos de Uso
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
