import { useEffect } from 'react';
import { X, ShieldCheck, FileText } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export default function LegalModal({ type, onClose }) {
  useEffect(() => {
    if (!type) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [type, onClose]);

  if (!type) return null;

  const isPrivacy = type === 'privacidad';

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-2xl sm:p-8 dark:border-neutral-800 dark:bg-[#0A0A0A]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar ventana legal"
          className="absolute right-4 top-4 rounded-lg p-2 text-slate-400 transition-colors hover:bg-[#F8FAFC] hover:text-[#0F172A] dark:hover:bg-neutral-900 dark:hover:text-white"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-3 pr-8">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-[#2563EB] dark:border-neutral-800 dark:bg-black dark:text-[#06B6D4]">
            {isPrivacy ? <ShieldCheck className="h-5 w-5" /> : <FileText className="h-5 w-5" />}
          </div>
          <div>
            <h2
              id="legal-modal-title"
              className="text-lg sm:text-xl font-extrabold text-[#0F172A] dark:text-white"
            >
              {isPrivacy
                ? 'Política de Tratamiento de Datos Personales'
                : 'Términos y Condiciones de Uso'}
            </h2>
            <p className="text-xs text-slate-500 dark:text-neutral-400">
              {siteConfig.companyName} • República de Colombia
            </p>
          </div>
        </div>

        <div className="mt-5 space-y-4 text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-neutral-300">
          {isPrivacy ? (
            <>
              <p>
                En cumplimiento de la normativa vigente sobre protección de datos
                personales en la República de Colombia,{' '}
                <strong>{siteConfig.companyName}</strong>, con domicilio en{' '}
                {siteConfig.location}, informa que los datos personales suministrados a
                través de nuestros formularios de contacto serán tratados de forma
                confidencial, segura y exclusiva para:
              </p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>
                  Atender solicitudes de consultoría, diagnóstico tecnológico y
                  cotizaciones para instituciones educativas y entidades públicas.
                </li>
                <li>
                  Establecer comunicación comercial, técnica o contractual relacionada
                  con nuestros servicios EdTech.
                </li>
                <li>
                  Dar cumplimiento a obligaciones legales y contractuales vigentes en
                  Colombia.
                </li>
              </ul>
              <p>
                Como titular de los datos, usted tiene derecho a conocer, actualizar,
                rectificar y solicitar la supresión de su información personal en
                cualquier momento escribiendo a{' '}
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="font-semibold text-[#2563EB] dark:text-[#06B6D4] underline"
                >
                  {siteConfig.email}
                </a>
                .
              </p>
            </>
          ) : (
            <>
              <p>
                El acceso y navegación en este sitio web perteneciente a{' '}
                <strong>{siteConfig.companyName}</strong> implica la aceptación de los
                presentes Términos y Condiciones de Uso.
              </p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>
                  <strong>Propiedad Intelectual:</strong> Los logotipos, marcas,
                  contenidos, arquitectura visual y materiales técnicos publicados son
                  propiedad exclusiva de {siteConfig.companyName}.
                </li>
                <li>
                  <strong>Uso de la Información:</strong> La información presentada
                  tiene carácter informativo y corporativo sobre nuestros servicios de
                  transformación digital educativa y desarrollo de software académico.
                </li>
                <li>
                  <strong>Acceso a Plataformas:</strong> El portal de ingreso ({siteConfig.appLoginUrl})
                  está reservado para instituciones y usuarios autorizados bajo
                  acuerdos de servicio vigentes.
                </li>
              </ul>
              <p>
                Para consultas legales o soporte corporativo, contáctenos en{' '}
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="font-semibold text-[#2563EB] dark:text-[#06B6D4] underline"
                >
                  {siteConfig.email}
                </a>{' '}
                o al teléfono {siteConfig.phone}.
              </p>
            </>
          )}
        </div>

        <div className="mt-6 flex justify-end border-t border-[#E2E8F0] pt-4 dark:border-neutral-800">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-5 py-2 text-xs font-semibold text-[#0F172A] transition-all duration-200 hover:bg-slate-100 dark:border-[#1E2028] dark:bg-[#0D0E12] dark:text-white dark:hover:-translate-y-0.5 dark:hover:border-[#38bdf8]/40 dark:hover:bg-[#0ea5e9]/[0.08]"
          >
            Entendido
          </button>
        </div>
      </div>
    </div>
  );
}
