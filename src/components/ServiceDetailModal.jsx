import { useEffect } from 'react';
import { ArrowRight, CheckCircle2, Clock, Layers, Users, X } from 'lucide-react';

export default function ServiceDetailModal({ service, onClose, onRequestQuote }) {
  useEffect(() => {
    if (!service) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [service, onClose]);

  if (!service) return null;

  const Icon = service.icon;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-2xl sm:p-8 dark:border-neutral-800 dark:bg-[#0A0A0A]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar detalle del servicio"
          className="absolute right-4 top-4 rounded-lg p-2 text-slate-400 transition-colors hover:bg-[#F8FAFC] hover:text-[#0F172A] dark:hover:bg-neutral-900 dark:hover:text-white"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Header */}
        <div className="flex items-start gap-4 pr-8">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-[#2563EB] dark:border-neutral-800 dark:bg-black dark:text-[#06B6D4]">
            <Icon className="h-6 w-6" />
          </div>
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#2563EB] dark:text-[#06B6D4]">
              Detalle Técnico del Servicio
            </span>
            <h2
              id="service-modal-title"
              className="mt-0.5 text-lg sm:text-xl font-extrabold text-[#0F172A] dark:text-white"
            >
              {service.title}
            </h2>
          </div>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-neutral-300">
          {service.description}
        </p>

        {/* Scope list */}
        <div className="mt-5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 sm:p-5 dark:border-neutral-800 dark:bg-black">
          <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0F172A] dark:text-white">
            <Layers className="h-4 w-4 text-[#2563EB] dark:text-[#06B6D4]" />
            Alcance Técnico y Entregables
          </h3>
          <ul className="mt-3 space-y-2.5">
            {service.technicalScope.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-neutral-300"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#06B6D4]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Metadata cards */}
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-[#E2E8F0] bg-white p-3.5 dark:border-neutral-800 dark:bg-black">
            <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-neutral-400">
              <Users className="h-3.5 w-3.5 text-[#2563EB] dark:text-[#06B6D4]" />
              Dirigido a
            </p>
            <p className="mt-1 text-xs font-medium text-[#0F172A] dark:text-neutral-200">
              {service.targetAudience}
            </p>
          </div>

          <div className="rounded-xl border border-[#E2E8F0] bg-white p-3.5 dark:border-neutral-800 dark:bg-black">
            <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-neutral-400">
              <Clock className="h-3.5 w-3.5 text-[#2563EB] dark:text-[#06B6D4]" />
              Horizonte Estimado
            </p>
            <p className="mt-1 text-xs font-medium text-[#0F172A] dark:text-neutral-200">
              {service.estimatedDuration}
            </p>
          </div>
        </div>

        {/* Action Footer */}
        <div className="mt-6 flex flex-col-reverse gap-2.5 border-t border-[#E2E8F0] pt-5 sm:flex-row sm:justify-end dark:border-neutral-800">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-[#E2E8F0] bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-[#F8FAFC] dark:border-neutral-800 dark:bg-black dark:text-neutral-300 dark:hover:bg-neutral-900"
          >
            Cerrar
          </button>
          <button
            type="button"
            onClick={() => onRequestQuote(service)}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#0F172A] shadow-xs transition-all duration-200 hover:border-slate-300 hover:bg-slate-100 dark:border-[#1E2028] dark:bg-[#0D0E12] dark:text-white dark:hover:-translate-y-0.5 dark:hover:border-[#38bdf8]/40 dark:hover:bg-[#0ea5e9]/[0.08] dark:hover:text-white"
          >
            <span>Solicitar cotización de este servicio</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
