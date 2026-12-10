import { Search, PenTool, Rocket, LifeBuoy } from 'lucide-react';

const PHASES = [
  {
    number: '01',
    title: 'Diagnóstico',
    icon: Search,
    description:
      'Evaluamos la infraestructura actual, flujos académicos, necesidades docentes y requerimientos normativos de la institución o entidad.',
  },
  {
    number: '02',
    title: 'Diseño de Solución',
    icon: PenTool,
    description:
      'Definimos la arquitectura tecnológica, el plan de implementación por etapas y la estrategia de apropiación digital a la medida.',
  },
  {
    number: '03',
    title: 'Implementación',
    icon: Rocket,
    description:
      'Desplegamos plataformas, migramos datos con seguridad, integramos sistemas académicos y capacitamos a los equipos clave.',
  },
  {
    number: '04',
    title: 'Soporte y Escalabilidad',
    icon: LifeBuoy,
    description:
      'Brindamos monitoreo continuo, mesa de ayuda especializada y evolución tecnológica para crecer junto con su comunidad educativa.',
  },
];

export default function Methodology() {
  return (
    <section
      id="metodologia"
      className="snap-section flex min-h-screen lg:h-screen flex-col justify-center items-center pt-20 pb-8 bg-white dark:bg-black"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center mb-10">
          <span className="inline-block rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#0F172A] dark:border-[#1E2028] dark:bg-[#0D0E12] dark:text-[#E4E4E7]">
            Metodología
          </span>
          <h2 className="mt-2.5 text-[clamp(1.55rem,2.6vw,2.2rem)] font-extrabold tracking-tight text-[#0F172A] dark:text-white">
            Cómo Trabajamos
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-slate-600 dark:text-[#94A3B8]">
            Un proceso estructurado en cuatro fases que garantiza adopciones
            tecnológicas exitosas, sin fricciones y con impacto sostenible.
          </p>
        </div>

        {/* 4 Phases Timeline */}
        <div className="relative">
          {/* Connector Line (Desktop) */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-11 left-[12%] right-[12%] h-px bg-[#E2E8F0] dark:bg-[#1E293B]"
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PHASES.map((phase) => {
              const Icon = phase.icon;
              return (
                <div
                  key={phase.number}
                  className="group relative flex flex-col rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-slate-300 hover:bg-white hover:shadow-md dark:border-[#1E293B] dark:bg-[#0A0A0A] dark:hover:border-[#2563EB] dark:hover:bg-[#111111] dark:hover:shadow-[0_0_24px_-6px_rgba(37,99,235,0.35)]"
                >
                  <div className="mb-4 flex items-center justify-between">
                    <div className="relative z-10 flex h-11 w-11 items-center justify-center rounded-xl border border-[#E2E8F0] bg-white text-[#2563EB] shadow-2xs transition-colors dark:border-[#1E293B] dark:bg-[#111111] dark:text-[#06B6D4] dark:group-hover:border-[#2563EB]/60">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-display text-3xl font-extrabold text-slate-200 transition-colors dark:text-[#1E293B] dark:group-hover:text-[#2563EB]/40">
                      {phase.number}
                    </span>
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-[#0F172A] dark:text-white">
                    {phase.number}. {phase.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-[#94A3B8]">
                    {phase.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
