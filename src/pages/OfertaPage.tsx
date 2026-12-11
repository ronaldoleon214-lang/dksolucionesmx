import { useEffect, useState, type ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';
import { LegalModal, type LegalDocType } from '../components/LegalModal';

import { BRAND, buildWhatsAppUrl } from '../data/siteContent';

/*
 * Landing de oferta (/oferta), con el mismo diseño de la página principal.
 * Estructura en 7 bloques: 1. Promesa  2. Video  3. Problema  4. Oferta apilada
 * 5. Prueba  6. Garantía  7. Preguntas + cierre.
 * Página de prueba: todos los botones mandan a WhatsApp.
 */

// Cuando el video esté grabado, pon aquí la URL de embed (YouTube/Vimeo) o un .mp4 en /public.
const VIDEO_URL = '';

const WA_URL = buildWhatsAppUrl(
  'Hola DK Soluciones, vi su oferta de renta de equipos y quiero cotizar para mi empresa.',
);

/* Íconos propios, mismo trazo que los de la página principal. */
const iconProps = {
  viewBox: '0 0 48 48',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  className: 'h-6 w-6',
  'aria-hidden': true,
};

function PrinterIcon() {
  // Multifuncional con líneas de velocidad
  return (
    <svg {...iconProps}>
      <path d="M14 15V7h16v8" />
      <rect x="6" y="15" width="32" height="16" rx="3" />
      <path d="M14 27h16v12H14z" />
      <path d="M11 20h4" />
      <path d="M40 22h5M41 27h4" opacity=".6" />
    </svg>
  );
}

function TonerIcon() {
  // Cartucho de tóner con pieza de refacción
  return (
    <svg {...iconProps}>
      <path d="M4 12h28l5 6v10H4z" />
      <path d="M9 18h14" />
      <path d="M9 23h8" strokeWidth="4" />
      <circle cx="37" cy="37" r="6" />
      <path d="M37 33v8M33 37h8" />
    </svg>
  );
}

function WrenchIcon() {
  // Llave sobre engrane: mantenimiento
  return (
    <svg {...iconProps}>
      <circle cx="18" cy="30" r="5" />
      <path d="M18 20v3M18 37v3M8 30h3M25 30h3M11 23l2 2M23 35l2 2M11 37l2-2M23 25l2-2" />
      <path d="M27 21 39 9a5 5 0 0 1 4 4L31 25" />
      <path d="M36 6a6 6 0 0 0 6 6" opacity=".6" />
    </svg>
  );
}

function MonitorIcon() {
  // Pantalla con nivel de tóner y alerta
  return (
    <svg {...iconProps}>
      <rect x="5" y="7" width="38" height="26" rx="3" />
      <path d="M18 41h12M24 33v8" />
      <path d="M11 26V20M17 26v-9M23 26v-4" strokeWidth="3" />
      <path d="M31 14h6l-3 5" />
      <circle cx="34" cy="24" r="1.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

function ClockIcon() {
  // Reloj con marca de 2 horas
  return (
    <svg {...iconProps}>
      <circle cx="24" cy="25" r="17" />
      <path d="M24 14v11l7 4" />
      <path d="M20 4h8M24 4v4" />
      <path d="M38 11l3-3" />
    </svg>
  );
}

function TrainingIcon() {
  // Panel táctil del equipo con un dedo indicando
  return (
    <svg {...iconProps}>
      <rect x="5" y="7" width="30" height="21" rx="3" />
      <path d="M10 13h10M10 18h14M10 23h7" />
      <path d="M30 40v-9.5a2.5 2.5 0 0 1 5 0V35l5.2 1.3A3 3 0 0 1 42.5 39l-.6 4H31.5" />
    </svg>
  );
}

function ShieldIcon({ className = 'h-12 w-12' }: { className?: string }) {
  return (
    <svg {...iconProps} className={className}>
      <path d="M24 4 8 10v12c0 10 7 18 16 22 9-4 16-12 16-22V10z" />
      <path d="M24 13v11l6 4" />
    </svg>
  );
}

function WhatsAppIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.76.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.79-1.47-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.6-.92-2.2-.24-.58-.49-.5-.67-.5h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.75-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.31l-.34-.2-3.57.93.95-3.48-.22-.36a9.39 9.39 0 0 1-1.44-5.01c0-5.2 4.23-9.43 9.44-9.43a9.38 9.38 0 0 1 9.43 9.44c0 5.2-4.24 9.43-9.44 9.43m8.03-17.46A11.27 11.27 0 0 0 12.05.7C5.79.7.7 5.79.7 12.04c0 2 .52 3.95 1.52 5.67L.6 23.6l6.02-1.58a11.33 11.33 0 0 0 5.42 1.38h.01c6.25 0 11.34-5.09 11.34-11.34 0-3.03-1.18-5.88-3.32-8.02" />
    </svg>
  );
}

/* Botón principal: mismo estilo que "Solicitar propuesta" del inicio. */
function CtaButton({ label = 'Quiero mi cotización', dark = false }: { label?: string; dark?: boolean }) {
  return (
    <a
      href={WA_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-xs font-bold tracking-wider whitespace-nowrap uppercase shadow-lg transition-all duration-200 hover:-translate-y-0.5 ${
        dark
          ? 'bg-[#0c131f] text-white shadow-[#0c131f]/20 hover:bg-[#284069]'
          : 'bg-[#8ba5d2] text-[#0c131f] shadow-[#0c131f]/25 hover:bg-[#97aed7]'
      }`}
    >
      <WhatsAppIcon />
      <span>{label}</span>
      <ArrowRight className={`h-4 w-4 ${dark ? 'text-[#8ba5d2]' : ''}`} />
    </a>
  );
}

const PROOF = [
  { value: '+15 años', label: 'en Tabasco y el sureste' },
  { value: '+150', label: 'equipos en renta' },
  { value: '< 2 h', label: 'respuesta técnica' },
];

// Problemas y soluciones tomados del brochure 2026 de DK Soluciones.
const PAINS = [
  {
    problem: 'Tiempos muertos',
    pain: 'Entre buscar técnico, programar la visita y cambiar piezas pasan de 3 a 30 días.',
    fix: 'Con monitoreo KPAX resolvemos la mayoría de las fallas antes de que ocurran. Si se necesita técnico, llega en menos de 2 horas.',
  },
  {
    problem: 'Costos operativos altos',
    pain: 'Cuando la impresora falla y es urgente, terminas pagando de más en centros de copiado.',
    fix: 'La renta es 100% deducible y DK garantiza la continuidad de tu equipo. Uno de los mejores precios del sureste.',
  },
  {
    problem: 'Carga interna',
    pain: 'Tu personal de TI termina de técnico de impresoras y buscando tóner cuando se agota.',
    fix: 'Nosotros nos encargamos de todo. Tu equipo vuelve a lo suyo y la impresora deja de ser un problema.',
  },
];

const STACK: { icon: ReactNode; title: string; desc: string }[] = [
  { icon: <PrinterIcon />, title: 'Equipo de reciente incorporación', desc: 'Alto rendimiento, según tu volumen de trabajo.' },
  { icon: <TonerIcon />, title: 'Instalación y consumibles', desc: 'Lo dejamos configurado y con tóner listo.' },
  { icon: <TrainingIcon />, title: 'Capacitación', desc: 'Tu personal aprovecha el equipo al máximo.' },
  { icon: <WrenchIcon />, title: 'Mantenimiento', desc: 'Preventivo y correctivo para reducir fallas.' },
  { icon: <MonitorIcon />, title: 'Monitoreo KPAX', desc: 'Detectamos fallas y tóner bajo a distancia.' },
  { icon: <ClockIcon />, title: 'Seguimiento y soporte', desc: 'Te acompañamos; atención en menos de 2 horas.' },
];

const FAQS = [
  {
    q: '¿Cuánto cuesta?',
    a: 'Depende de cuántas hojas imprimes al mes y si necesitas color. Mándanos tu volumen por WhatsApp y te cotizamos.',
  },
  { q: '¿Hay inversión inicial?', a: 'No. Pagas una cuota mensual que ya incluye equipo, consumibles, mantenimiento y soporte.' },
  { q: '¿Es deducible?', a: 'Sí, el arrendamiento es un gasto 100% deducible, así que ayuda a reducir tu pago de impuestos.' },
  {
    q: 'Ya tengo mis propios equipos, ¿me sirve?',
    a: 'Sí. Atendemos parques de impresoras propios o en arrendamiento, con mantenimiento, consumibles y monitoreo KPAX.',
  },
  { q: '¿Dónde dan servicio?', a: 'Somos de Villahermosa y damos servicio en todo Tabasco y el sureste.' },
];

function VideoBlock() {
  const frame =
    'relative aspect-video overflow-hidden rounded-2xl bg-[#0c131f] shadow-2xl shadow-black/50 ring-1 ring-white/15';
  if (VIDEO_URL) {
    const isFile = /\.(mp4|webm)$/i.test(VIDEO_URL);
    return (
      <div className={frame}>
        {isFile ? (
          <video src={VIDEO_URL} controls playsInline className="h-full w-full" />
        ) : (
          <iframe
            src={VIDEO_URL}
            title="Video de DK Soluciones"
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
            className="h-full w-full"
          />
        )}
      </div>
    );
  }
  return (
    <div className={frame}>
      <img src="/kpax-monitoring.jpg" alt="" className="absolute inset-0 h-full w-full object-cover opacity-30" />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#0c131f] via-[#0c131f]/40 to-transparent" />
      <div className="relative flex h-full flex-col items-center justify-center gap-3">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-[#13213d] shadow-[0_0_0_6px_rgba(12,19,31,0.6),0_0_0_7px_rgba(139,165,210,0.5)]">
          <svg viewBox="0 0 24 24" fill="currentColor" className="ml-1 h-7 w-7" aria-hidden>
            <path d="M7 4.5v15l12.5-7.5z" />
          </svg>
        </div>
        <p className="text-[11px] font-bold tracking-[0.18em] text-[#d1dbed] uppercase">Video próximamente</p>
      </div>
    </div>
  );
}

export function OfertaPage() {
  const [legalDoc, setLegalDoc] = useState<LegalDocType>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  useEffect(() => {
    document.title = 'Renta de multifuncionales todo incluido | DK Soluciones';
    // Página de prueba: que no la indexen los buscadores todavía.
    const meta = document.createElement('meta');
    meta.name = 'robots';
    meta.content = 'noindex, nofollow';
    document.head.appendChild(meta);
    return () => meta.remove();
  }, []);

  return (
    <div className="min-h-screen bg-white text-[#0c131f]">
      {/* 1 + 2 + 5. Promesa, video y prueba en la primera pantalla */}
      <section className="relative overflow-hidden bg-[#0c131f] text-white">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-48 -left-40 h-[30rem] w-[30rem] rounded-full bg-[#284069] opacity-50 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -right-32 -bottom-48 h-[26rem] w-[26rem] rounded-full bg-[#8ba5d2] opacity-15 blur-3xl"
        />

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
          <header className="flex items-center justify-between py-5">
            <a href="/" className="flex items-center gap-2" aria-label="DK Soluciones, inicio">
              <span className="rounded-lg bg-white px-1.5 py-1">
                <img src="/empresa/logo-dk-navbar.png" alt="DK" className="h-6 w-auto object-contain" />
              </span>
              <span className="font-heading text-lg font-bold tracking-tight">Soluciones</span>
            </a>
            <a
              href={WA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#d1dbed] transition-colors hover:text-white"
            >
              <WhatsAppIcon className="h-4 w-4 text-[#8ba5d2]" />
              {BRAND.whatsappDisplay}
            </a>
          </header>

          <div className="grid items-center gap-10 pt-6 pb-14 lg:grid-cols-2 lg:gap-14 lg:pt-10 lg:pb-16">
            <div>
              <p className="text-xs font-bold tracking-[0.22em] text-[#8ba5d2] uppercase">
                Tecnología sin una gran inversión inicial
              </p>
              <h1 className="mt-3 font-heading text-4xl leading-[1.08] font-bold tracking-tight sm:text-5xl">
                Convierte tu impresora de un problema en un activo útil.
              </h1>
              <p className="mt-4 text-base leading-relaxed text-[#c3cfe4] sm:text-lg">
                Renta con instalación, mantenimiento, consumibles y monitoreo KPAX. Si algo falla, te atendemos en
                menos de 2 horas.
              </p>
              <div className="mt-7">
                <CtaButton />
              </div>
              <dl className="mt-9 flex gap-8 border-t border-white/10 pt-6 sm:gap-12">
                {PROOF.map((p) => (
                  <div key={p.value}>
                    <dt className="font-heading text-2xl font-bold text-white">{p.value}</dt>
                    <dd className="mt-0.5 text-xs text-[#9fb0cc]">{p.label}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <VideoBlock />
          </div>
        </div>
      </section>

      {/* 3. Problema -> solución (contenido del brochure) */}
      <section className="border-b border-slate-200 bg-[#f5f7fa] py-12 sm:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="font-heading text-2xl font-bold tracking-tight sm:text-3xl">
            ¿Tienes alguno de estos problemas?
          </h2>
          <ul className="mt-8 grid gap-6 md:grid-cols-3">
            {PAINS.map((item) => (
              <li key={item.problem} className="flex flex-col">
                <p className="flex items-center gap-2 font-heading text-base font-bold">
                  <span className="h-2 w-2 rounded-full bg-[#d94b4b]" aria-hidden />
                  {item.problem}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">{item.pain}</p>
                <p className="mt-4 flex-1 border-l-2 border-[#284069] pl-3 text-sm leading-relaxed text-[#0c131f]">
                  <span className="font-bold text-[#284069]">Con DK: </span>
                  {item.fix}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 4. Oferta apilada */}
      <section className="py-12 sm:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="font-heading text-2xl font-bold tracking-tight sm:text-3xl">
              ¿Qué incluye el servicio?
            </h2>
            <p className="text-sm text-slate-500">Sin gran inversión inicial · 100% deducible</p>
          </div>
          <ul className="mt-8 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
            {STACK.map((item) => (
              <li key={item.title} className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#13213d] text-white shadow-[0_0_0_4px_#fff,0_0_0_5px_rgba(40,64,105,0.25)]">
                  {item.icon}
                </div>
                <div>
                  <p className="font-heading text-base font-bold">{item.title}</p>
                  <p className="text-sm text-slate-500">{item.desc}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 6 + 7. Garantía, preguntas y cierre */}
      <section className="pb-12 sm:pb-14">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 sm:px-6 lg:grid-cols-5">
          <div className="relative overflow-hidden rounded-3xl bg-[#13213d] p-7 text-white lg:col-span-2">
            <div
              aria-hidden
              className="pointer-events-none absolute -right-20 -bottom-20 h-56 w-56 rounded-full bg-[#284069] opacity-70 blur-3xl"
            />
            <div className="relative">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-[#13213d]">
                <ShieldIcon className="h-8 w-8" />
              </div>
              <p className="mt-5 text-xs font-bold tracking-[0.18em] text-[#8ba5d2] uppercase">
                Garantía de continuidad
              </p>
              <p className="mt-1.5 font-heading text-2xl leading-snug font-bold">
                Si tu equipo falla, te atendemos en menos de 2 horas.
              </p>
              <p className="mt-2 text-sm text-[#c3cfe4]">
                Remoto o presencial, sin costo adicional. Permítenos ser el aliado que garantice la continuidad de tu
                operación.
              </p>
              <div className="mt-6">
                <CtaButton label="Cotizar ahora" />
              </div>
            </div>
          </div>

          <div className="lg:col-span-3">
            <h2 className="font-heading text-lg font-bold">Preguntas frecuentes</h2>
            <div className="mt-3 divide-y divide-slate-200 border-y border-slate-200">
              {FAQS.map((faq, idx) => {
                const open = openFaq === idx;
                return (
                  <div key={faq.q}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(open ? null : idx)}
                      aria-expanded={open}
                      className="flex w-full items-center justify-between gap-4 py-4 text-left"
                    >
                      <span className="font-heading text-base font-bold">{faq.q}</span>
                      <span
                        aria-hidden
                        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-slate-300 leading-none text-[#284069] transition-transform duration-200 ${
                          open ? 'rotate-45' : ''
                        }`}
                      >
                        +
                      </span>
                    </button>
                    {open && <p className="-mt-1 pb-4 text-sm leading-relaxed text-slate-600">{faq.a}</p>}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200 py-5 pb-24 text-xs text-slate-500 sm:pb-5">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 sm:flex-row sm:px-6">
          <span>
            © {new Date().getFullYear()} {BRAND.name} · {BRAND.phoneDisplay} · {BRAND.email}
          </span>
          <button type="button" onClick={() => setLegalDoc('privacidad')} className="underline hover:text-[#0c131f]">
            Aviso de privacidad
          </button>
        </div>
      </footer>

      <LegalModal docType={legalDoc} onClose={() => setLegalDoc(null)} />

      {/* Botón fijo en móvil */}
      <div className="fixed inset-x-0 bottom-0 z-40 bg-gradient-to-t from-white via-white/95 to-white/0 p-3 pt-6 sm:hidden">
        <a
          href={WA_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 rounded-full bg-[#0c131f] py-3.5 text-xs font-bold tracking-wider text-white uppercase shadow-lg"
        >
          <WhatsAppIcon className="h-4 w-4 text-[#8ba5d2]" />
          Cotizar por WhatsApp
        </a>
      </div>
    </div>
  );
}
