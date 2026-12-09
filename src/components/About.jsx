import { Award, Building2, Code2, GraduationCap, ShieldCheck, Server, Headphones } from 'lucide-react';

const PILLARS = [
  {
    icon: Code2,
    title: 'Ingeniería de Software a Medida',
    description:
      'Diseñamos sistemas académicos, plataformas LMS/SIS e integraciones en la nube adaptadas a los flujos reales de cada institución educativa.',
  },
  {
    icon: Building2,
    title: 'Gestión Pública Educativa',
    description:
      'Acompañamos a Secretarías de Educación y entes territoriales en la estructuración, despliegue multisede y seguimiento de proyectos EdTech.',
  },
  {
    icon: GraduationCap,
    title: 'Apropiación Pedagógica',
    description:
      'Integramos capacitación docente práctica y acompañamiento cercano para que la tecnología se traduzca en innovación real en el aula.',
  },
];

export default function About() {
  return (
    <section
      id="nosotros"
      className="snap-section flex min-h-screen lg:h-screen flex-col justify-center items-center pt-20 pb-8 bg-[#F8FAFC] dark:bg-[#0A0A0A] border-y border-[#E2E8F0] dark:border-neutral-900"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left: Narrative & 3 Strategic Pillars */}
          <div className="lg:col-span-7 space-y-4">
            <span className="inline-block rounded-full border border-[#E2E8F0] bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#0F172A] dark:border-neutral-800 dark:bg-black dark:text-[#06B6D4]">
              Enfoque Institucional
            </span>

            <h2 className="text-[clamp(1.55rem,2.6vw,2.2rem)] font-extrabold tracking-tight text-[#0F172A] dark:text-white">
              Pilares estratégicos para la transformación educativa en Colombia
            </h2>

            <p className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-neutral-300">
              En <strong className="font-semibold text-[#0F172A] dark:text-white">Consultoría Education Technology S.A.S.</strong>{' '}
              combinamos rigor técnico, conocimiento del sector público y visión
              pedagógica para construir ecosistemas digitales confiables y sostenibles.
            </p>

            <div className="space-y-3 pt-1">
              {PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="flex items-start gap-3.5 rounded-xl border border-[#E2E8F0] bg-white p-3.5 transition-colors hover:border-slate-300 dark:border-neutral-800 dark:bg-black dark:hover:border-[#2563EB]/50"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-[#2563EB] dark:border-neutral-800 dark:bg-[#0A0A0A] dark:text-[#06B6D4]">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <h3 className="text-sm sm:text-base font-bold text-[#0F172A] dark:text-white">
                        {pillar.title}
                      </h3>
                      <p className="mt-0.5 text-xs sm:text-sm text-slate-600 dark:text-neutral-300">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Technical Metrics Card — Pure White in Light Mode, Deep Black in Dark Mode */}
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:p-7 text-[#0F172A] shadow-sm dark:border-neutral-800 dark:bg-black dark:text-white">
              <div className="relative space-y-4">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1 text-xs font-semibold text-[#0F172A] dark:border-neutral-800 dark:bg-[#0A0A0A] dark:text-[#06B6D4]">
                  <Award className="h-4 w-4 text-[#2563EB] dark:text-[#06B6D4]" />
                  <span>Estándares Técnicos</span>
                </div>

                <h3 className="text-lg sm:text-xl font-bold leading-snug text-[#0F172A] dark:text-white">
                  Tecnología con propósito pedagógico y respaldo corporativo
                </h3>

                <p className="text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-neutral-300">
                  Operamos desde Zipaquirá / Sabana Centro con cobertura nacional,
                  garantizando plataformas seguras, escalables y alineadas con la
                  normativa colombiana vigente.
                </p>

                <div className="space-y-2.5 border-t border-[#E2E8F0] pt-4 dark:border-neutral-800">
                  <div className="flex items-center gap-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3 dark:border-neutral-800 dark:bg-[#0A0A0A]">
                    <Server className="h-5 w-5 shrink-0 text-[#2563EB] dark:text-[#06B6D4]" />
                    <div>
                      <p className="text-sm font-bold text-[#0F172A] dark:text-white">
                        100% Arquitectura Escalable
                      </p>
                      <p className="text-xs text-slate-600 dark:text-neutral-400">
                        Infraestructura modular preparada para crecer por sedes
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3 dark:border-neutral-800 dark:bg-[#0A0A0A]">
                    <ShieldCheck className="h-5 w-5 shrink-0 text-[#2563EB] dark:text-[#06B6D4]" />
                    <div>
                      <p className="text-sm font-bold text-[#0F172A] dark:text-white">
                        Seguridad Integral
                      </p>
                      <p className="text-xs text-slate-600 dark:text-neutral-400">
                        Protección, cifrado y confidencialidad de datos
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3 dark:border-neutral-800 dark:bg-[#0A0A0A]">
                    <Headphones className="h-5 w-5 shrink-0 text-[#2563EB] dark:text-[#06B6D4]" />
                    <div>
                      <p className="text-sm font-bold text-[#0F172A] dark:text-white">
                        Soporte Especializado
                      </p>
                      <p className="text-xs text-slate-600 dark:text-neutral-400">
                        Acompañamiento técnico y pedagógico continuo
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
