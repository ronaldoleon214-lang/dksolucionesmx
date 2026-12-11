import { useEffect, useState } from 'react';
import { LegalModal, type LegalDocType } from '../components/LegalModal';
import { BRAND, buildWhatsAppUrl } from '../data/siteContent';

/*
 * Landing de oferta (/oferta), estructura en 7 bloques:
 * 1. Promesa  2. Video  3. Problema  4. Oferta apilada  5. Prueba  6. Garantía  7. Cierre + preguntas
 * Página de prueba: todos los botones mandan a WhatsApp.
 */

// Cuando el video esté grabado, pon aquí la URL de embed (YouTube/Vimeo) o un .mp4 en /public.
const VIDEO_URL = '';

const WA_MESSAGE =
  'Hola DK Soluciones, vi su oferta de renta de equipos y quiero cotizar para mi empresa.';
const WA_URL = buildWhatsAppUrl(WA_MESSAGE);

const iconProps = {
  viewBox: '0 0 48 48',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
};

function WhatsAppIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.76.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.79-1.47-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.6-.92-2.2-.24-.58-.49-.5-.67-.5h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.75-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.31l-.34-.2-3.57.93.95-3.48-.22-.36a9.39 9.39 0 0 1-1.44-5.01c0-5.2 4.23-9.43 9.44-9.43a9.38 9.38 0 0 1 9.43 9.44c0 5.2-4.24 9.43-9.44 9.43m8.03-17.46A11.27 11.27 0 0 0 12.05.7C5.79.7.7 5.79.7 12.04c0 2 .52 3.95 1.52 5.67L.6 23.6l6.02-1.58a11.33 11.33 0 0 0 5.42 1.38h.01c6.25 0 11.34-5.09 11.34-11.34 0-3.03-1.18-5.88-3.32-8.02" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg {...iconProps} className="h-4 w-4" strokeWidth={4}>
      <path d="m10 25 9 9 19-20" />
    </svg>
  );
}

function CtaButton({ label = 'Cotizar por WhatsApp', light = false }: { label?: string; light?: boolean }) {
  return (
    <a
      href={WA_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2.5 rounded-full px-8 py-4 text-sm font-bold tracking-wide whitespace-nowrap uppercase shadow-lg transition-all duration-200 hover:-translate-y-0.5 ${
        light
          ? 'bg-white text-[#0c131f] shadow-black/20 hover:bg-[#eef2f9]'
          : 'bg-[#1fa855] text-white shadow-[#1fa855]/25 hover:bg-[#1a9149]'
      }`}
    >
      <WhatsAppIcon />
      <span>{label}</span>
    </a>
  );
}

const PAINS = [
  'El tóner se acaba justo cuando más lo necesitas.',
  'El equipo falla y el técnico tarda días en llegar.',
  'Comprar multifuncionales te descapitaliza.',
  'Cada mes gastas distinto en refacciones y consumibles.',
];

const STACK = [
  {
    title: 'Multifuncional de alta velocidad',
    desc: 'Equipos Katun Arivia de 35 a 65 páginas por minuto, según tu volumen.',
  },
  {
    title: 'Consumibles y refacciones incluidos',
    desc: 'Tóner, piezas y cambios de desgaste van dentro de tu renta.',
  },
  {
    title: 'Mantenimiento preventivo y correctivo',
    desc: 'Limpieza, calibración y reparación sin cargos sorpresa.',
  },
  {
    title: 'Monitoreo KPAX y abasto automático',
    desc: 'Vemos el nivel de tóner de tu equipo y te lo enviamos antes de que se acabe.',
  },
  {
    title: 'Soporte en menos de 2 horas',
    desc: 'Atención remota y presencial sin costo adicional.',
  },
  {
    title: 'Capacitación para tu equipo',
    desc: 'Le enseñamos a tu personal a sacarle provecho al equipo desde el primer día.',
  },
];

const PROOF = [
  { value: '+15 años', label: 'de experiencia en Tabasco y todo el sureste' },
  { value: '+150', label: 'equipos en renta activa' },
  { value: 'Hasta 40%', label: 'de ahorro en insumos de impresión' },
];

const FAQS = [
  {
    q: '¿Cuánto cuesta?',
    a: 'Depende de cuántas hojas imprimes al mes y si necesitas color. Escríbenos por WhatsApp con tu volumen aproximado y te mandamos tu cotización.',
  },
  {
    q: '¿Tengo que hacer una inversión inicial?',
    a: 'No. Con la renta no compras el equipo: pagas una cuota mensual que ya incluye equipo, consumibles, mantenimiento y soporte.',
  },
  {
    q: '¿La renta es deducible?',
    a: 'Sí, la renta es 100% deducible de impuestos.',
  },
  {
    q: '¿Qué pasa si el equipo falla?',
    a: 'Te atendemos en menos de 2 horas, de forma remota o presencial, sin costo adicional.',
  },
  {
    q: 'Ya tengo mis propios equipos, ¿me sirve?',
    a: 'Sí. Damos mantenimiento y consumibles a equipos propios, y con el programa Soluciones DK también los monitoreamos con KPAX.',
  },
  {
    q: '¿Dónde dan servicio?',
    a: 'En Villahermosa, todo Tabasco y el sureste del país.',
  },
];

function SectionTitle({ eyebrow, title, light = false }: { eyebrow: string; title: string; light?: boolean }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className={`text-xs font-bold tracking-[0.22em] uppercase ${light ? 'text-[#8ba5d2]' : 'text-[#284069]'}`}>
        {eyebrow}
      </p>
      <h2
        className={`mt-3 font-heading text-3xl leading-tight font-bold tracking-tight sm:text-4xl ${
          light ? 'text-white' : 'text-[#0c131f]'
        }`}
      >
        {title}
      </h2>
    </div>
  );
}

function VideoBlock() {
  if (VIDEO_URL) {
    const isFile = /\.(mp4|webm)$/i.test(VIDEO_URL);
    return (
      <div className="aspect-video overflow-hidden rounded-2xl bg-black shadow-2xl shadow-black/40 ring-1 ring-white/10">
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
    <div className="relative aspect-video overflow-hidden rounded-2xl bg-[#0c131f] shadow-2xl shadow-black/40 ring-1 ring-white/10">
      <img
        src="/empresa/fachada-dk-mejorada.webp"
        alt=""
        className="absolute inset-0 h-full w-full object-cover opacity-20 blur-[2px]"
      />
      <div className="relative flex h-full flex-col items-center justify-center gap-4 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/95 text-[#0c131f] sm:h-20 sm:w-20">
          <svg viewBox="0 0 24 24" fill="currentColor" className="ml-1 h-7 w-7 sm:h-8 sm:w-8" aria-hidden>
            <path d="M7 4.5v15l12.5-7.5z" />
          </svg>
        </div>
        <p className="text-sm font-semibold text-white/90">Video próximamente</p>
      </div>
    </div>
  );
}

export function OfertaPage() {
  const [legalDoc, setLegalDoc] = useState<LegalDocType>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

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
    <div className="min-h-screen bg-white pb-20 text-[#0c131f] sm:pb-0">
      {/* Barra superior mínima: solo logo, sin menú para no distraer */}
      <header className="absolute inset-x-0 top-0 z-20">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <a href="/" className="flex items-center gap-2" aria-label="DK Soluciones, inicio">
            <span className="rounded-lg bg-white px-2 py-1">
              <img src="/empresa/logo-dk-navbar.png" alt="DK" className="h-6 w-auto sm:h-7" />
            </span>
            <span className="font-heading text-lg font-bold tracking-tight text-white">Soluciones</span>
          </a>
          <a
            href={WA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 text-sm font-semibold text-white/90 hover:text-white sm:flex"
          >
            <WhatsAppIcon className="h-4 w-4" />
            {BRAND.whatsappDisplay}
          </a>
        </div>
      </header>

      {/* 1 y 2. Promesa + video */}
      <section className="relative overflow-hidden bg-[#0c131f] pt-24 pb-16 text-white sm:pt-28 sm:pb-20">
        <div
          aria-hidden
          className="absolute -top-40 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-[#284069]/50 blur-3xl"
        />
        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6">
          <p className="text-xs font-bold tracking-[0.22em] text-[#8ba5d2] uppercase">
            Para empresas e instituciones en Tabasco y el sureste
          </p>
          <h1 className="mt-4 font-heading text-4xl leading-[1.08] font-bold tracking-tight sm:text-5xl lg:text-[56px]">
            Imprime sin preocuparte por tóner, fallas ni inversiones.
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#d1dbed] sm:text-lg">
            Rentamos el multifuncional con consumibles, mantenimiento y soporte incluidos en una sola cuota mensual.
            Si falla, te atendemos en menos de 2 horas.
          </p>

          <div className="mt-10">
            <VideoBlock />
          </div>

          <div className="mt-10 flex flex-col items-center gap-3">
            <CtaButton label="Quiero mi cotización" />
            <p className="text-xs text-[#9fb0cc]">Te respondemos por WhatsApp. Sin compromiso.</p>
          </div>
        </div>
      </section>

      {/* 3. Problema */}
      <section className="bg-[#f5f7fa] py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <SectionTitle eyebrow="¿Te suena?" title="Imprimir no debería ser un problema más de tu oficina." />
          <ul className="mx-auto mt-10 grid max-w-3xl gap-x-10 gap-y-5 sm:grid-cols-2">
            {PAINS.map((pain) => (
              <li key={pain} className="flex items-start gap-3 text-base text-slate-700">
                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#d94b4b]" aria-hidden />
                {pain}
              </li>
            ))}
          </ul>
          <p className="mx-auto mt-10 max-w-2xl text-center font-heading text-xl font-bold text-[#284069]">
            Nosotros nos encargamos de todo eso. Tú solo imprimes.
          </p>
        </div>
      </section>

      {/* 4. Oferta apilada */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <SectionTitle eyebrow="Lo que recibes" title="Todo incluido en una sola cuota mensual" />
          <ol className="mx-auto mt-12 max-w-3xl divide-y divide-slate-200 border-y border-slate-200">
            {STACK.map((item, idx) => (
              <li key={item.title} className="flex gap-5 py-6 sm:gap-7">
                <span className="font-heading text-3xl leading-none font-bold text-[#c3cfe4] tabular-nums sm:text-4xl">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <div>
                  <p className="font-heading text-lg font-bold text-[#0c131f]">{item.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600 sm:text-base">{item.desc}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="mx-auto mt-10 flex max-w-3xl flex-col items-center gap-4 rounded-3xl bg-[#13213d] px-6 py-8 text-center text-white sm:flex-row sm:justify-between sm:text-left">
            <div>
              <p className="font-heading text-xl font-bold">Sin inversión inicial y 100% deducible.</p>
              <p className="mt-1 text-sm text-[#9fb0cc]">El precio depende de tu volumen de impresión.</p>
            </div>
            <CtaButton label="Cotizar ahora" light />
          </div>
        </div>
      </section>

      {/* 5. Prueba */}
      <section className="bg-[#13213d] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <SectionTitle eyebrow="Respaldo real" title="Una empresa de Villahermosa, con equipo propio" light />
          <dl className="mt-12 grid gap-8 text-center sm:grid-cols-3">
            {PROOF.map((p) => (
              <div key={p.value}>
                <dt className="font-heading text-4xl font-bold text-white sm:text-5xl">{p.value}</dt>
                <dd className="mt-2 text-sm text-[#9fb0cc]">{p.label}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-12 grid gap-4 sm:grid-cols-3">
            {[
              { src: '/empresa/fachada-dk-mejorada.webp', alt: 'Oficina de DK Soluciones en Villahermosa' },
              { src: '/empresa/equipo-trabajo.webp', alt: 'Equipo de trabajo de DK Soluciones' },
              { src: '/empresa/stand-evento-1.webp', alt: 'Stand de DK Soluciones en un evento' },
            ].map((img) => (
              <img
                key={img.src}
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="h-56 w-full rounded-2xl object-cover"
              />
            ))}
          </div>
        </div>
      </section>

      {/* 6. Garantía */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 px-4 text-center sm:px-6">
          <div className="flex h-24 w-24 items-center justify-center rounded-full bg-white text-[#13213d] shadow-[0_0_0_6px_#13213d,0_0_0_8px_rgba(139,165,210,0.45)]">
            <svg {...iconProps} className="h-12 w-12">
              <path d="M24 4 8 10v12c0 10 7 18 16 22 9-4 16-12 16-22V10z" />
              <path d="m16 24 6 6 11-12" />
            </svg>
          </div>
          <p className="text-xs font-bold tracking-[0.22em] text-[#284069] uppercase">Garantía de continuidad</p>
          <h2 className="font-heading text-3xl leading-tight font-bold tracking-tight sm:text-4xl">
            Si tu equipo falla, te atendemos en menos de 2 horas.
          </h2>
          <p className="max-w-xl text-base leading-relaxed text-slate-600">
            Atención técnica remota y presencial sin costo adicional. Tu operación no se detiene.
          </p>
        </div>
      </section>

      {/* 7. Cierre + preguntas */}
      <section className="bg-[#f5f7fa] py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <SectionTitle eyebrow="Preguntas frecuentes" title="Lo que nos preguntan antes de rentar" />
          <div className="mt-10 divide-y divide-slate-200 border-y border-slate-200">
            {FAQS.map((faq, idx) => {
              const open = openFaq === idx;
              return (
                <div key={faq.q}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(open ? null : idx)}
                    aria-expanded={open}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left"
                  >
                    <span className="font-heading text-base font-bold text-[#0c131f] sm:text-lg">{faq.q}</span>
                    <span
                      aria-hidden
                      className={`text-2xl leading-none text-[#284069] transition-transform duration-200 ${open ? 'rotate-45' : ''}`}
                    >
                      +
                    </span>
                  </button>
                  {open && <p className="pb-5 text-sm leading-relaxed text-slate-600 sm:text-base">{faq.a}</p>}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#0c131f] py-16 text-center text-white sm:py-20">
        <div
          aria-hidden
          className="absolute -bottom-48 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-[#284069]/50 blur-3xl"
        />
        <div className="relative mx-auto max-w-2xl px-4 sm:px-6">
          <h2 className="font-heading text-3xl leading-tight font-bold tracking-tight sm:text-4xl">
            Deja de preocuparte por tus impresoras.
          </h2>
          <p className="mt-4 text-base text-[#d1dbed]">
            Mándanos un WhatsApp con cuántas hojas imprimes al mes y te enviamos tu cotización.
          </p>
          <ul className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-[#d1dbed]">
            {['Sin inversión inicial', 'Todo incluido', 'Soporte en menos de 2 horas'].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <span className="text-[#5fd08a]">
                  <CheckIcon />
                </span>
                {t}
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <CtaButton label="Quiero mi cotización" />
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-[#0c131f] py-6 text-center text-xs text-[#9fb0cc]">
        <p>
          © {new Date().getFullYear()} {BRAND.name} · {BRAND.phoneDisplay} · {BRAND.email}
        </p>
        <button type="button" onClick={() => setLegalDoc('privacidad')} className="mt-2 underline hover:text-white">
          Aviso de privacidad
        </button>
      </footer>

      {/* Botón fijo en móvil */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-slate-200 bg-white/95 p-3 backdrop-blur sm:hidden">
        <a
          href={WA_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 rounded-full bg-[#1fa855] py-3.5 text-sm font-bold tracking-wide text-white uppercase"
        >
          <WhatsAppIcon />
          Cotizar por WhatsApp
        </a>
      </div>

      <LegalModal docType={legalDoc} onClose={() => setLegalDoc(null)} />
    </div>
  );
}
