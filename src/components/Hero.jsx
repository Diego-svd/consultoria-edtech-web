import { useState } from 'react';
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  GraduationCap,
  Layers,
  TrendingUp,
  Users,
} from 'lucide-react';

const DASHBOARD_TABS = {
  academico: {
    label: 'Gestión Académica',
    chartTitle: 'Evolución de Adopción Digital Institucional',
    chartBadge: '+28% eficiencia',
    kpi1: { title: 'Arquitectura Escalable', value: '100%', delta: 'Infraestructura Cloud' },
    kpi2: { title: 'Protección de Datos', value: 'Seguridad de Datos', delta: 'Cifrado y Respaldo' },
    bars: [
      { label: 'Ene', height: '42%' },
      { label: 'Feb', height: '58%' },
      { label: 'Mar', height: '71%' },
      { label: 'Abr', height: '65%' },
      { label: 'May', height: '84%' },
      { label: 'Jun', height: '94%' },
    ],
    statusTitle: 'Ecosistema de Gestión Académica e Institucional',
  },
  territorial: {
    label: 'Entidades Públicas',
    chartTitle: 'Cobertura y Despliegue en Entidades Públicas',
    chartBadge: '+35% cobertura',
    kpi1: { title: 'Gestión Territorial', value: 'Multisede', delta: 'Secretarías de Educación' },
    kpi2: { title: 'Soporte Especializado', value: 'Directo', delta: 'Acompañamiento Local' },
    bars: [
      { label: 'Sede 1', height: '60%' },
      { label: 'Sede 2', height: '74%' },
      { label: 'Sede 3', height: '81%' },
      { label: 'Sede 4', height: '88%' },
      { label: 'Sede 5', height: '93%' },
      { label: 'Sede 6', height: '98%' },
    ],
    statusTitle: 'Gestión Unificada de Sedes e Indicadores',
  },
};

export default function Hero() {
  const [activeTab, setActiveTab] = useState('academico');
  const current = DASHBOARD_TABS[activeTab];

  return (
    <section
      id="inicio"
      className="snap-section relative flex min-h-screen lg:h-screen flex-col justify-center items-center overflow-hidden bg-white pt-20 pb-8 dark:bg-black"
    >
      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Copy & CTAs */}
          <div className="lg:col-span-6 space-y-5">
            <span className="inline-block rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#0F172A] dark:border-[#1E2028] dark:bg-[#0D0E12] dark:text-[#E4E4E7]">
              EdTech Solutions Colombia
            </span>

            <h1 className="text-[clamp(1.75rem,3.1vw,2.85rem)] font-extrabold tracking-tight text-[#0F172A] leading-[1.13] dark:text-white">
              Infraestructura digital e inteligencia aplicada para la{' '}
              <span className="text-[#2563EB] dark:text-white">
                educación del futuro
              </span>
            </h1>

            <p className="max-w-xl text-[clamp(0.95rem,1.15vw,1.06rem)] leading-relaxed text-slate-600 dark:text-[#E4E4E7]">
              Acompañamos a instituciones educativas, universidades y entidades públicas en
              Colombia en la modernización de su gestión académica, desarrollo de software
              a medida y apropiación tecnológica.
            </p>

            {/* Light Mode intact; Dark Mode uses minimalist #0D0E12 + #1E2028 with subtle hover */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center pt-1">
              <a
                href="#contacto"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-6 py-3 text-sm font-semibold text-[#0F172A] shadow-xs transition-all duration-200 hover:border-slate-300 hover:bg-white hover:shadow-sm dark:border-[#1E2028] dark:bg-[#0D0E12] dark:text-white dark:hover:-translate-y-0.5 dark:hover:border-[#38bdf8]/40 dark:hover:bg-[#0ea5e9]/[0.08] dark:hover:text-white"
              >
                <span>Solicitar Propuesta</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href="#servicios"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#E2E8F0] bg-white px-6 py-3 text-sm font-semibold text-[#0F172A] transition-all duration-200 hover:bg-[#F8FAFC] dark:border-[#1E2028] dark:bg-[#0D0E12] dark:text-white dark:hover:-translate-y-0.5 dark:hover:border-[#38bdf8]/40 dark:hover:bg-[#0ea5e9]/[0.08] dark:hover:text-white"
              >
                <span>Explorar Soluciones</span>
              </a>
            </div>

            {/* Technical Trust Indicators */}
            <div className="grid grid-cols-3 gap-4 border-t border-[#E2E8F0] pt-5 dark:border-[#1E2028]">
              <div>
                <p className="text-base sm:text-lg font-bold text-[#0F172A] dark:text-white">
                  100%
                </p>
                <p className="text-xs text-slate-500 dark:text-neutral-400">
                  Arquitectura Escalable
                </p>
              </div>
              <div>
                <p className="text-base sm:text-lg font-bold text-[#0F172A] dark:text-white">
                  Seguridad Integral
                </p>
                <p className="text-xs text-slate-500 dark:text-neutral-400">
                  Protección y Confidencialidad
                </p>
              </div>
              <div>
                <p className="text-base sm:text-lg font-bold text-[#0F172A] dark:text-white">
                  Directo
                </p>
                <p className="text-xs text-slate-500 dark:text-neutral-400">
                  Soporte Especializado
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Educational Analytics Dashboard */}
          <div className="lg:col-span-6">
            <div className="relative rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 shadow-sm sm:p-6 dark:border-[#1E2028] dark:bg-[#0A0A0A]">
              {/* Top Window Bar */}
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] pb-3.5 dark:border-[#1E2028]">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#E2E8F0] bg-white text-[#0F172A] dark:border-[#1E2028] dark:bg-[#0D0E12] dark:text-white">
                    <BarChart3 className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#0F172A] dark:text-white">
                      Analítica Educativa Integral
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-neutral-400">
                      Monitoreo en tiempo real • Arquitectura Cloud
                    </p>
                  </div>
                </div>

                {/* Interactive Dashboard Mode Switcher */}
                <div className="inline-flex gap-1 rounded-lg border border-[#E2E8F0] bg-white p-0.5 dark:border-[#1E2028] dark:bg-black">
                  <button
                    type="button"
                    onClick={() => setActiveTab('academico')}
                    className={`rounded-md border px-2.5 py-1 text-xs font-semibold transition-all duration-200 ${
                      activeTab === 'academico'
                        ? 'border-transparent bg-[#F8FAFC] text-[#0F172A] shadow-2xs dark:border-[#38bdf8]/45 dark:bg-[#12141C] dark:text-white'
                        : 'border-transparent text-slate-500 hover:text-[#0F172A] dark:text-neutral-300 dark:hover:-translate-y-0.5 dark:hover:border-[#38bdf8]/40 dark:hover:bg-[#0ea5e9]/[0.08] dark:hover:text-white'
                    }`}
                  >
                    Institucional
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('territorial')}
                    className={`rounded-md border px-2.5 py-1 text-xs font-semibold transition-all duration-200 ${
                      activeTab === 'territorial'
                        ? 'border-transparent bg-[#F8FAFC] text-[#0F172A] shadow-2xs dark:border-[#38bdf8]/45 dark:bg-[#12141C] dark:text-white'
                        : 'border-transparent text-slate-500 hover:text-[#0F172A] dark:text-neutral-300 dark:hover:-translate-y-0.5 dark:hover:border-[#38bdf8]/40 dark:hover:bg-[#0ea5e9]/[0.08] dark:hover:text-white'
                    }`}
                  >
                    Sector Público
                  </button>
                </div>
              </div>

              {/* KPI Grid */}
              <div className="mb-4 grid grid-cols-2 gap-3.5">
                <div className="rounded-xl border border-[#E2E8F0] bg-white p-3.5 dark:border-[#1E2028] dark:bg-black">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-slate-500 dark:text-neutral-400">
                      {current.kpi1.title}
                    </span>
                    <Users className="h-4 w-4 text-[#2563EB] dark:text-white" />
                  </div>
                  <p className="mt-1.5 text-lg sm:text-xl font-extrabold text-[#0F172A] dark:text-white">
                    {current.kpi1.value}
                  </p>
                  <p className="mt-1 inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600 dark:text-[#E4E4E7]">
                    <TrendingUp className="h-3 w-3" />
                    {current.kpi1.delta}
                  </p>
                </div>

                <div className="rounded-xl border border-[#E2E8F0] bg-white p-3.5 dark:border-[#1E2028] dark:bg-black">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-slate-500 dark:text-neutral-400">
                      {current.kpi2.title}
                    </span>
                    <GraduationCap className="h-4 w-4 text-[#06B6D4] dark:text-white" />
                  </div>
                  <p className="mt-1.5 text-lg sm:text-xl font-extrabold text-[#0F172A] dark:text-white">
                    {current.kpi2.value}
                  </p>
                  <p className="mt-1 inline-flex items-center gap-1 text-[11px] font-semibold text-[#2563EB] dark:text-[#E4E4E7]">
                    <CheckCircle2 className="h-3 w-3" />
                    {current.kpi2.delta}
                  </p>
                </div>
              </div>

              {/* Bar Chart Visualization */}
              <div className="rounded-xl border border-[#E2E8F0] bg-white p-4 dark:border-[#1E2028] dark:bg-black">
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#0F172A] dark:text-white">
                    {current.chartTitle}
                  </span>
                  <span className="shrink-0 rounded-full bg-emerald-500/10 px-2 py-0.5 text-[11px] font-semibold text-emerald-600 dark:bg-[#12141C] dark:text-white">
                    {current.chartBadge}
                  </span>
                </div>

                <div className="flex h-28 items-end justify-between gap-2.5 pt-1">
                  {current.bars.map((bar) => (
                    <div
                      key={bar.label}
                      className="flex h-full flex-1 flex-col items-center justify-end gap-1.5"
                    >
                      <div className="relative flex w-full flex-1 items-end overflow-hidden rounded-t-md bg-slate-100 dark:bg-neutral-900">
                        <div
                          style={{ height: bar.height }}
                          className="w-full rounded-t-md bg-gradient-to-t from-[#2563EB] to-[#06B6D4] transition-all duration-500"
                        />
                      </div>
                      <span className="text-[11px] font-medium text-slate-500 dark:text-neutral-400">
                        {bar.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Status Strip */}
              <div className="mt-3.5 flex items-center gap-2.5 rounded-xl border border-[#E2E8F0] bg-white px-4 py-2.5 dark:border-[#1E2028] dark:bg-black">
                <Layers className="h-4 w-4 shrink-0 text-[#2563EB] dark:text-white" />
                <span className="text-xs font-semibold text-[#0F172A] dark:text-white">
                  {current.statusTitle}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
