import { useState } from 'react';
import {
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  Send,
  AlertCircle,
  Loader2,
} from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { SERVICES } from '../data/servicesData';

const INITIAL_FORM = {
  nombre: '',
  institucion: '',
  correo: '',
  telefono: '',
  servicio: '',
  mensaje: '',
};

export default function Contact({ preselectedService, onOpenPrivacy }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [acceptedPolicy, setAcceptedPolicy] = useState(false);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [deliveryMode, setDeliveryMode] = useState('local');
  const [prevPreselected, setPrevPreselected] = useState(preselectedService);

  if (preselectedService !== prevPreselected) {
    setPrevPreselected(preselectedService);
    if (preselectedService) {
      setSubmitted(false);
      setForm((prev) => ({
        ...prev,
        servicio: preselectedService,
      }));
    }
  }

  const validate = () => {
    const nextErrors = {};
    if (!form.nombre.trim() || form.nombre.trim().length < 2) {
      nextErrors.nombre = 'Ingresa tu nombre completo.';
    }
    if (!form.institucion.trim() || form.institucion.trim().length < 2) {
      nextErrors.institucion = 'Indica tu institución educativa o entidad.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.correo.trim())) {
      nextErrors.correo = 'Ingresa un correo electrónico válido.';
    }
    if (!/^[+\d\s()-]{7,20}$/.test(form.telefono.trim())) {
      nextErrors.telefono = 'Ingresa un número de teléfono válido.';
    }
    if (!form.mensaje.trim() || form.mensaje.trim().length < 10) {
      nextErrors.mensaje = 'Cuéntanos brevemente tu requerimiento (mínimo 10 caracteres).';
    }
    if (!acceptedPolicy) {
      nextErrors.policy = 'Debes autorizar el tratamiento de datos personales.';
    }
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    const accessKey = import.meta.env.VITE_CONTACT_ACCESS_KEY;

    if (accessKey) {
      setSubmitting(true);
      const controller = new AbortController();
      const timeoutId = window.setTimeout(() => controller.abort(), 3000);
      try {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          signal: controller.signal,
          body: JSON.stringify({
            access_key: accessKey,
            subject: `Nueva consulta EdTech - ${form.institucion}${form.servicio ? ` (${form.servicio})` : ''}`,
            from_name: form.nombre,
            email: form.correo,
            phone: form.telefono,
            institution: form.institucion,
            service: form.servicio || 'General',
            message: form.mensaje,
          }),
        });
        const data = await res.json();
        setDeliveryMode(data.success ? 'web3forms' : 'fallback');
      } catch {
        setDeliveryMode('fallback');
      } finally {
        window.clearTimeout(timeoutId);
        setSubmitting(false);
        setSubmitted(true);
      }
      return;
    }

    setDeliveryMode('fallback');
    setSubmitted(true);
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setAcceptedPolicy(false);
    setErrors({});
    setSubmitted(false);
  };

  const mailtoFallback = `mailto:${siteConfig.email}?subject=${encodeURIComponent(
    `Solicitud EdTech - ${form.institucion}`
  )}&body=${encodeURIComponent(
    `Nombre: ${form.nombre}\nInstitución/Entidad: ${form.institucion}\nServicio: ${
      form.servicio || 'No especificado'
    }\nCorreo: ${form.correo}\nTeléfono: ${form.telefono}\n\nMensaje:\n${form.mensaje}`
  )}`;

  return (
    <section
      id="contacto"
      className="snap-section flex min-h-screen lg:h-screen flex-col justify-center items-center pt-20 pb-8 bg-white dark:bg-black"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-6">
          <span className="inline-block rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#0F172A] dark:border-[#1E2028] dark:bg-[#0D0E12] dark:text-[#E4E4E7]">
            Contacto
          </span>
          <h2 className="mt-2 text-[clamp(1.55rem,2.6vw,2.2rem)] font-extrabold tracking-tight text-[#0F172A] dark:text-white">
            Hablemos sobre tu proyecto educativo
          </h2>
          <p className="mt-1.5 text-sm sm:text-base text-slate-600 dark:text-neutral-300">
            Solicita una consultoría diagnóstica o una propuesta técnica para tu
            institución educativa o entidad pública.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Direct Channels Column */}
          <div className="lg:col-span-5">
            <div className="h-full rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 sm:p-6 dark:border-neutral-800 dark:bg-[#0A0A0A]">
              <h3 className="text-base sm:text-lg font-bold text-[#0F172A] dark:text-white">
                Canales de atención directa
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-slate-600 dark:text-neutral-300">
                {siteConfig.companyName} — Atención directa en Colombia.
              </p>

              <div className="mt-4 space-y-3">
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-start gap-3 rounded-xl border border-[#E2E8F0] bg-white p-3.5 transition-all hover:border-slate-300 dark:border-neutral-800 dark:bg-black dark:hover:border-[#2563EB]/50"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-[#2563EB] dark:border-neutral-800 dark:bg-[#0A0A0A] dark:text-[#06B6D4]">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-neutral-400">
                      Correo Corporativo
                    </p>
                    <p className="mt-0.5 truncate text-xs sm:text-sm font-bold text-[#0F172A] dark:text-white">
                      {siteConfig.email}
                    </p>
                  </div>
                </a>

                <a
                  href={siteConfig.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 rounded-xl border border-[#E2E8F0] bg-white p-3.5 transition-all hover:border-emerald-500/40 dark:border-neutral-800 dark:bg-black dark:hover:border-emerald-400/40"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                    <MessageCircle className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-neutral-400">
                      Teléfono y WhatsApp Directo
                    </p>
                    <p className="mt-0.5 text-xs sm:text-sm font-bold text-[#0F172A] dark:text-white">
                      {siteConfig.phone}
                    </p>
                    <p className="mt-0.5 text-xs text-emerald-600 dark:text-emerald-400">
                      Escribir por WhatsApp ahora
                    </p>
                  </div>
                </a>

                <div className="flex items-start gap-3 rounded-xl border border-[#E2E8F0] bg-white p-3.5 dark:border-neutral-800 dark:bg-black">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-[#0F172A] dark:border-neutral-800 dark:bg-[#0A0A0A] dark:text-neutral-200">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-neutral-400">
                      Ubicación
                    </p>
                    <p className="mt-0.5 text-xs sm:text-sm font-bold text-[#0F172A] dark:text-white">
                      {siteConfig.cityShort}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500 dark:text-neutral-400">
                      {siteConfig.regionShort}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Validated Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 sm:p-6 dark:border-neutral-800 dark:bg-[#0A0A0A]">
              {submitted ? (
                <div className="flex flex-col items-center justify-center py-6 text-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                    <CheckCircle2 className="h-7 w-7" />
                  </div>
                  <h3 className="mt-3 text-lg font-bold text-[#0F172A] dark:text-white">
                    ¡Solicitud registrada con éxito!
                  </h3>
                  <p className="mt-1.5 max-w-md text-xs sm:text-sm text-slate-600 dark:text-neutral-300">
                    Gracias, <span className="font-semibold">{form.nombre}</span>. Hemos
                    recibido tu consulta para{' '}
                    <span className="font-semibold">{form.institucion}</span>
                    {form.servicio ? ` (${form.servicio})` : ''}.
                    {deliveryMode === 'web3forms'
                      ? ' Tu mensaje fue enviado correctamente a nuestro equipo.'
                      : ' También puedes enviarla directamente por correo o WhatsApp si deseas atención inmediata.'}
                  </p>
                  <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
                    <a
                      href={mailtoFallback}
                      className="inline-flex items-center gap-2 rounded-xl border border-[#E2E8F0] bg-white px-4 py-2 text-xs font-semibold text-[#0F172A] transition-colors hover:bg-slate-50 dark:border-transparent dark:bg-[#2563EB] dark:text-white dark:hover:bg-blue-700"
                    >
                      <Mail className="h-4 w-4" />
                      Enviar por Correo
                    </a>
                    <a
                      href={siteConfig.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-emerald-700"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Abrir WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="rounded-xl border border-[#E2E8F0] bg-white px-4 py-2 text-xs font-semibold text-[#0F172A] transition-colors hover:bg-slate-50 dark:border-neutral-800 dark:bg-black dark:text-white dark:hover:bg-neutral-900"
                    >
                      Enviar otra consulta
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-3">
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="nombre"
                        className="block text-xs font-semibold text-[#0F172A] dark:text-neutral-200"
                      >
                        Nombre completo *
                      </label>
                      <input
                        id="nombre"
                        name="nombre"
                        type="text"
                        value={form.nombre}
                        onChange={handleChange}
                        placeholder="Ej. Laura Gómez"
                        className={`mt-1 w-full rounded-xl border bg-white px-3.5 py-2 text-sm text-[#0F172A] outline-none transition-colors focus:ring-2 dark:bg-black dark:text-white ${
                          errors.nombre
                            ? 'border-rose-500 focus:ring-rose-500/20'
                            : 'border-[#E2E8F0] focus:border-slate-400 focus:ring-slate-200 dark:border-neutral-800 dark:focus:border-[#2563EB] dark:focus:ring-[#2563EB]/20'
                        }`}
                      />
                      {errors.nombre && (
                        <p className="mt-1 flex items-center gap-1 text-[11px] text-rose-600 dark:text-rose-400">
                          <AlertCircle className="h-3 w-3" />
                          {errors.nombre}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="institucion"
                        className="block text-xs font-semibold text-[#0F172A] dark:text-neutral-200"
                      >
                        Institución / Entidad *
                      </label>
                      <input
                        id="institucion"
                        name="institucion"
                        type="text"
                        value={form.institucion}
                        onChange={handleChange}
                        placeholder="Colegio, Universidad o Secretaría"
                        className={`mt-1 w-full rounded-xl border bg-white px-3.5 py-2 text-sm text-[#0F172A] outline-none transition-colors focus:ring-2 dark:bg-black dark:text-white ${
                          errors.institucion
                            ? 'border-rose-500 focus:ring-rose-500/20'
                            : 'border-[#E2E8F0] focus:border-slate-400 focus:ring-slate-200 dark:border-neutral-800 dark:focus:border-[#2563EB] dark:focus:ring-[#2563EB]/20'
                        }`}
                      />
                      {errors.institucion && (
                        <p className="mt-1 flex items-center gap-1 text-[11px] text-rose-600 dark:text-rose-400">
                          <AlertCircle className="h-3 w-3" />
                          {errors.institucion}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-3">
                    <div>
                      <label
                        htmlFor="correo"
                        className="block text-xs font-semibold text-[#0F172A] dark:text-neutral-200"
                      >
                        Correo electrónico *
                      </label>
                      <input
                        id="correo"
                        name="correo"
                        type="email"
                        value={form.correo}
                        onChange={handleChange}
                        placeholder="nombre@institucion.edu.co"
                        className={`mt-1 w-full rounded-xl border bg-white px-3.5 py-2 text-sm text-[#0F172A] outline-none transition-colors focus:ring-2 dark:bg-black dark:text-white ${
                          errors.correo
                            ? 'border-rose-500 focus:ring-rose-500/20'
                            : 'border-[#E2E8F0] focus:border-slate-400 focus:ring-slate-200 dark:border-neutral-800 dark:focus:border-[#2563EB] dark:focus:ring-[#2563EB]/20'
                        }`}
                      />
                      {errors.correo && (
                        <p className="mt-1 flex items-center gap-1 text-[11px] text-rose-600 dark:text-rose-400">
                          <AlertCircle className="h-3 w-3" />
                          {errors.correo}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="telefono"
                        className="block text-xs font-semibold text-[#0F172A] dark:text-neutral-200"
                      >
                        Teléfono / WhatsApp *
                      </label>
                      <input
                        id="telefono"
                        name="telefono"
                        type="tel"
                        value={form.telefono}
                        onChange={handleChange}
                        placeholder={siteConfig.phone}
                        className={`mt-1 w-full rounded-xl border bg-white px-3.5 py-2 text-sm text-[#0F172A] outline-none transition-colors focus:ring-2 dark:bg-black dark:text-white ${
                          errors.telefono
                            ? 'border-rose-500 focus:ring-rose-500/20'
                            : 'border-[#E2E8F0] focus:border-slate-400 focus:ring-slate-200 dark:border-neutral-800 dark:focus:border-[#2563EB] dark:focus:ring-[#2563EB]/20'
                        }`}
                      />
                      {errors.telefono && (
                        <p className="mt-1 flex items-center gap-1 text-[11px] text-rose-600 dark:text-rose-400">
                          <AlertCircle className="h-3 w-3" />
                          {errors.telefono}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="servicio"
                        className="block text-xs font-semibold text-[#0F172A] dark:text-neutral-200"
                      >
                        Servicio de interés
                      </label>
                      <select
                        id="servicio"
                        name="servicio"
                        value={form.servicio}
                        onChange={handleChange}
                        className="mt-1 w-full rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 text-sm text-[#0F172A] outline-none transition-colors focus:border-slate-400 focus:ring-2 focus:ring-slate-200 dark:border-neutral-800 dark:bg-black dark:text-white dark:focus:border-[#2563EB] dark:focus:ring-[#2563EB]/20"
                      >
                        <option value="">Consulta general</option>
                        {SERVICES.map((svc) => (
                          <option key={svc.id} value={svc.title}>
                            {svc.title}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="mensaje"
                      className="block text-xs font-semibold text-[#0F172A] dark:text-neutral-200"
                    >
                      Mensaje o requerimiento *
                    </label>
                    <textarea
                      id="mensaje"
                      name="mensaje"
                      rows={2}
                      value={form.mensaje}
                      onChange={handleChange}
                      placeholder="Cuéntanos sobre los objetivos tecnológicos de tu institución o entidad..."
                      className={`mt-1 w-full rounded-xl border bg-white px-3.5 py-2 text-sm text-[#0F172A] outline-none transition-colors focus:ring-2 dark:bg-black dark:text-white ${
                        errors.mensaje
                          ? 'border-rose-500 focus:ring-rose-500/20'
                          : 'border-[#E2E8F0] focus:border-slate-400 focus:ring-slate-200 dark:border-neutral-800 dark:focus:border-[#2563EB] dark:focus:ring-[#2563EB]/20'
                      }`}
                    />
                    {errors.mensaje && (
                      <p className="mt-1 flex items-center gap-1 text-[11px] text-rose-600 dark:text-rose-400">
                        <AlertCircle className="h-3 w-3" />
                        {errors.mensaje}
                      </p>
                    )}
                  </div>

                  {/* Mandatory Privacy Policy Checkbox */}
                  <div className="pt-0.5">
                    <label className="flex items-start gap-2.5 cursor-pointer select-none">
                      <input
                        id="privacy-policy-checkbox"
                        type="checkbox"
                        checked={acceptedPolicy}
                        onChange={(e) => {
                          setAcceptedPolicy(e.target.checked);
                          if (errors.policy) {
                            setErrors((prev) => ({ ...prev, policy: undefined }));
                          }
                        }}
                        className="mt-0.5 h-4 w-4 rounded border-[#E2E8F0] text-[#2563EB] focus:ring-[#2563EB] dark:border-neutral-700 dark:bg-black"
                      />
                      <span className="text-xs leading-snug text-slate-600 dark:text-neutral-300">
                        Autorizo el tratamiento de mis datos personales conforme a la{' '}
                        <button
                          type="button"
                          onClick={(e) => {
                            e.preventDefault();
                            onOpenPrivacy();
                          }}
                          className="font-semibold text-[#2563EB] underline hover:text-blue-700 dark:text-[#06B6D4]"
                        >
                          Política de Privacidad
                        </button>
                        .
                      </span>
                    </label>
                    {errors.policy && (
                      <p className="mt-1 flex items-center gap-1 text-[11px] text-rose-600 dark:text-rose-400">
                        <AlertCircle className="h-3 w-3" />
                        {errors.policy}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={!acceptedPolicy || submitting}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#E2E8F0] bg-white px-6 py-2.5 text-sm font-semibold text-[#0F172A] shadow-xs transition-all duration-200 hover:border-slate-300 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-[#1E2028] dark:bg-[#0D0E12] dark:text-white dark:hover:-translate-y-0.5 dark:hover:border-[#38bdf8]/40 dark:hover:bg-[#0ea5e9]/[0.08] dark:hover:text-white"
                  >
                    {submitting ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Send className="h-4 w-4" />
                    )}
                    <span>
                      {submitting
                        ? 'Enviando solicitud...'
                        : 'Enviar Solicitud de Consultoría'}
                    </span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
