import type { ReactNode } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { SERVICES } from '../data/siteContent';

interface ServicesSectionProps {
  onSelectService: (serviceName: string) => void;
}

/* Íconos propios para cada servicio, con el mismo trazo que los de "¿Qué incluye el servicio?". */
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

function RentIcon() {
  // Multifuncional con flechas circulares: cuota mensual recurrente
  return (
    <svg {...iconProps}>
      <path d="M12 14V7h14v7" />
      <rect x="5" y="14" width="28" height="14" rx="3" />
      <path d="M12 24h14v9H12z" />
      <path d="M9 19h3" />
      <path d="M44 33a7 7 0 1 1-2.05-4.95" />
      <path d="M44 26v4h-4" />
    </svg>
  );
}

function RepairIcon() {
  // Multifuncional con llave: servicio técnico
  return (
    <svg {...iconProps}>
      <path d="M12 14V7h14v7" />
      <rect x="5" y="14" width="28" height="14" rx="3" />
      <path d="M12 24h14v9H12z" />
      <path d="M9 19h3" />
      <path d="M43.5 30.5a5 5 0 0 1-6.6 6.1L31 42.5a2.1 2.1 0 0 1-3-3l5.9-5.9a5 5 0 0 1 6.1-6.6l-3 3 .5 2.5 2.5.5z" />
    </svg>
  );
}

function SaleIcon() {
  // Caja de equipo nuevo con cartucho de tóner
  return (
    <svg {...iconProps}>
      <path d="M6 15 20 8l14 7v16l-14 7-14-7z" />
      <path d="m6 15 14 7 14-7M20 22v16" />
      <path d="m13 11.5 14 7" opacity=".6" />
      <path d="M30 30h12l2.5 3v8H30z" />
      <path d="M33 35h7" />
    </svg>
  );
}

const SERVICE_ICONS: ReactNode[] = [<RentIcon key="r" />, <RepairIcon key="m" />, <SaleIcon key="v" />];

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section id="servicios" className="border-b border-slate-200 bg-white py-12 text-[#0c131f] sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-end gap-5 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-bold tracking-[0.18em] text-[#284069] uppercase">
              Servicios &amp; renta empresarial
            </p>
            <h2 className="mt-1.5 font-heading text-3xl font-bold tracking-tight sm:text-4xl">
              Todo lo que tu oficina necesita para imprimir sin fricciones.
            </h2>
          </div>
          <p className="flex items-start gap-3 text-sm leading-relaxed text-slate-600 lg:col-span-5">
            <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#398261] ring-4 ring-[#398261]/15" />
            <span>
              <strong className="font-semibold text-[#0c131f]">Garantía de continuidad:</strong> atención técnica
              remota y presencial en menos de 2 horas sin costo adicional.
            </span>
          </p>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {SERVICES.map((service, idx) => {
            const featured = idx === 0;
            return (
              <article
                key={service.id}
                className={`relative flex flex-col rounded-3xl p-6 transition-shadow duration-200 ${
                  featured
                    ? 'bg-[#13213d] text-white shadow-xl shadow-[#13213d]/20'
                    : 'border border-slate-200 bg-white hover:shadow-lg hover:shadow-slate-200/70'
                }`}
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl ${
                      featured ? 'bg-white text-[#13213d]' : 'bg-[#eef2f8] text-[#284069]'
                    }`}
                  >
                    {SERVICE_ICONS[idx]}
                  </div>
                  <div>
                    <p
                      className={`text-[11px] font-bold tracking-[0.16em] uppercase ${
                        featured ? 'text-[#8ba5d2]' : 'text-[#284069]/70'
                      }`}
                    >
                      {service.badge}
                    </p>
                    <h3 className="mt-0.5 font-heading text-lg leading-snug font-bold">{service.title}</h3>
                  </div>
                </div>
                <p className={`mt-4 text-sm font-semibold ${featured ? 'text-[#8ba5d2]' : 'text-[#284069]'}`}>
                  {service.subtitle}
                </p>

                <ul
                  className={`mt-4 space-y-2 border-t pt-4 ${featured ? 'border-white/15' : 'border-slate-200'}`}
                >
                  {service.bullets.slice(0, 3).map((bullet) => (
                    <li
                      key={bullet}
                      className={`flex items-start gap-2.5 text-sm ${featured ? 'text-white' : 'text-slate-700'}`}
                    >
                      <span
                        className={`mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full ${
                          featured ? 'bg-[#8ba5d2]/25' : 'bg-[#398261]/12'
                        }`}
                      >
                        <Check
                          className={`h-3 w-3 ${featured ? 'text-[#8ba5d2]' : 'text-[#398261]'}`}
                          strokeWidth={3}
                        />
                      </span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-6">
                  {service.scrollToId ? (
                    <a
                      href={`/productos#${service.scrollToId}`}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#284069] px-4 py-3 text-xs font-bold tracking-wide whitespace-nowrap text-[#284069] uppercase transition-colors hover:bg-[#284069] hover:text-white"
                    >
                      <span>{service.cta}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <a
                      href="#cotizar"
                      onClick={() => onSelectService(service.serviceKey)}
                      className={`inline-flex w-full items-center justify-center gap-2 rounded-full px-4 py-3 text-xs font-bold tracking-wide whitespace-nowrap uppercase transition-colors ${
                        featured
                          ? 'bg-white text-[#13213d] hover:bg-[#d1dbed]'
                          : 'bg-[#0c131f] text-white hover:bg-[#284069]'
                      }`}
                    >
                      <span>{service.cta}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>

      </div>
    </section>
  );
}
