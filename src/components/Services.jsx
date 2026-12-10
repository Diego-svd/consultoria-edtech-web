import { Check, ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../data/servicesData';

export default function Services({ onSelectService }) {
  return (
    <section
      id="servicios"
      className="snap-section flex min-h-screen lg:h-screen flex-col justify-center items-center pt-20 pb-6 bg-[#F8FAFC] dark:bg-[#0A0A0A] border-y border-[#E2E8F0] dark:border-neutral-900"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center mb-4">
          <span className="inline-block rounded-full border border-[#E2E8F0] bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#0F172A] dark:border-[#1E2028] dark:bg-[#0D0E12] dark:text-[#E4E4E7]">
            Nuestros Servicios
          </span>
          <h2 className="mt-2 text-[clamp(1.5rem,2.4vw,2.05rem)] font-extrabold tracking-tight text-[#0F172A] dark:text-white">
            Soluciones integrales para el ecosistema educativo
          </h2>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-neutral-300">
            Combinamos ingeniería de software, estrategia institucional y pedagogía
            digital para generar resultados medibles.
          </p>
        </div>

        {/* 4 Clickable Service Cards Grid */}
        <div className="grid gap-3.5 md:grid-cols-2 lg:gap-4">
          {SERVICES.map((service) => {
            const Icon = service.icon;
            return (
              <button
                key={service.id}
                type="button"
                onClick={() => onSelectService(service)}
                className="group relative flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white p-4 sm:p-5 text-left transition-all duration-300 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] dark:border-neutral-800 dark:bg-black dark:hover:border-[#2563EB]/50"
              >
                <div className="w-full">
                  <div className="flex items-start justify-between gap-4">
                    <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-[#2563EB] dark:border-neutral-800 dark:bg-[#0A0A0A] dark:text-[#06B6D4]">
                      <Icon className="h-4 w-4" />
                    </div>
                    <span
                      aria-hidden="true"
                      className="rounded-lg p-1 text-slate-400 transition-colors group-hover:bg-[#F8FAFC] group-hover:text-[#0F172A] dark:group-hover:bg-neutral-900 dark:group-hover:text-[#06B6D4]"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>

                  <h3 className="mt-2.5 text-base font-bold text-[#0F172A] dark:text-white">
                    {service.title}
                  </h3>

                  <p className="mt-1 text-xs sm:text-sm leading-snug text-slate-600 dark:text-neutral-300">
                    {service.description}
                  </p>

                  <ul className="mt-2.5 space-y-1 border-t border-[#E2E8F0] pt-2.5 dark:border-neutral-800">
                    {service.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs text-slate-700 dark:text-neutral-300"
                      >
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#06B6D4]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
