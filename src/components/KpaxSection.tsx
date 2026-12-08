import type { ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';

/* Íconos propios, mismo trazo que los de "¿Qué incluye el servicio?". */
const iconProps = {
  viewBox: '0 0 48 48',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  className: 'h-8 w-8',
  'aria-hidden': true,
};

function DiscountIcon() {
  // Etiqueta de precio con signo de porcentaje
  return (
    <svg {...iconProps}>
      <path d="M6 8h16l20 20-14 14L8 22z" />
      <circle cx="14" cy="15" r="2.5" />
      <path d="m19 33 10-10" />
      <circle cx="20.5" cy="25.5" r="1.8" />
      <circle cx="27.5" cy="31" r="1.8" />
    </svg>
  );
}

function TonerRefillIcon() {
  // Cartucho de tóner con nivel bajo y flecha de envío
  return (
    <svg {...iconProps}>
      <path d="M4 14h26l5 6v10H4z" />
      <path d="M9 20h10" />
      <path d="M9 25h4" strokeWidth="4" />
      <path d="M26 39h17M38 34l5 5-5 5" />
    </svg>
  );
}

function FaultAlertIcon() {
  // Multifuncional con señal de alerta
  return (
    <svg {...iconProps}>
      <path d="M11 14V7h14v7" />
      <rect x="4" y="14" width="28" height="14" rx="3" />
      <path d="M11 24h14v9H11z" />
      <path d="M37 23 45 38H29z" />
      <path d="M37 28.5v4M37 35.2v.1" />
    </svg>
  );
}

function FleetIcon() {
  // Dos equipos conectados: propios y en renta
  return (
    <svg {...iconProps}>
      <rect x="4" y="11" width="18" height="12" rx="2.5" />
      <path d="M8 11V6h10v5M8 19h10v6H8z" />
      <rect x="26" y="21" width="18" height="12" rx="2.5" />
      <path d="M30 21v-5h10v5M30 29h10v6H30z" />
      <path d="M13 29v9h17" strokeDasharray="2 3" />
    </svg>
  );
}

const KPAX_BENEFITS: { icon: ReactNode; title: string; desc: string }[] = [
  {
    icon: <DiscountIcon />,
    title: 'Precios especiales en consumibles',
    desc: 'Tarifas preferenciales en tóner y refacciones para miembros activos del programa.',
  },
  {
    icon: <TonerRefillIcon />,
    title: 'Abasto automático de tóner',
    desc: 'Nos anticipamos a tus necesidades. Antes de que se agote tu cartucho, ya va en camino.',
  },
  {
    icon: <FaultAlertIcon />,
    title: 'Alertas tempranas de fallas',
    desc: 'Detectamos códigos de error y desgaste de piezas antes de que detengan tu oficina.',
  },
  {
    icon: <FleetIcon />,
    title: 'Equipos propios o en renta',
    desc: 'Compatible con impresoras pequeñas y multifuncionales en red de tu empresa.',
  },
];

export function KpaxSection() {
  return (
    <section id="kpax" className="relative overflow-hidden bg-[#0c131f] py-10 text-white sm:py-12">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-[0.2em] text-[#8ba5d2] uppercase">
              Programa Soluciones DK · Gestión = Ahorro
            </p>
            <h2 className="mt-1.5 font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Monitoreo KPAX: tu flota de impresión en piloto automático.
            </h2>
          </div>
          <a
            href="#cotizar"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#8ba5d2] px-6 py-3 text-xs font-bold tracking-wider text-[#0c131f] uppercase transition-all hover:bg-[#97aed7]"
          >
            <span>Activar Soluciones DK</span>
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        {/* Compact Bento Grid — Zero empty voids inside cards */}
        <div className="mt-7 grid gap-4 md:grid-cols-12">
          {/* Photo Tile */}
          <div className="relative overflow-hidden rounded-2xl border border-white/15 md:col-span-5">
            <img
              src="/kpax-monitoring.jpg"
              alt="Especialista monitoreando flota de impresión con KPAX"
              className="h-64 w-full object-cover object-center md:h-full md:min-h-[260px]"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0c131f] via-[#0c131f]/75 to-transparent p-5">
              <p className="font-heading text-base font-bold text-white">
                Visibilidad total en tiempo real
              </p>
              <p className="mt-1 text-xs text-[#d1dbed]">
                Control de consumo de tóner, papel y alertas preventivas por equipo.
              </p>
            </div>
          </div>

          {/* Beneficios sin recuadros, con íconos propios en círculo blanco */}
          <ul className="grid content-center gap-x-10 gap-y-8 py-2 sm:grid-cols-2 md:col-span-7 md:pl-4">
            {KPAX_BENEFITS.map(({ icon, title, desc }) => (
              <li key={title} className="flex items-start gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-white text-[#13213d] shadow-[0_0_0_5px_#0c131f,0_0_0_6px_rgba(139,165,210,0.35)]">
                  {icon}
                </div>
                <div>
                  <p className="font-heading text-base font-bold text-white">{title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-[#9fb0cc]">{desc}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
