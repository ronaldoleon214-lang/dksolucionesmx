import type { ReactNode } from 'react';

/* Íconos propios (no genéricos): cada uno gira alrededor del equipo de impresión. */
const iconProps = {
  viewBox: '0 0 48 48',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  className: 'h-10 w-10',
  'aria-hidden': true,
};

function InstallIcon() {
  // Multifuncional con hoja saliendo y palomita de "listo para trabajar"
  return (
    <svg {...iconProps}>
      <path d="M14 16V8h16v8" />
      <rect x="6" y="16" width="32" height="16" rx="3" />
      <path d="M14 28h16v10H14z" />
      <path d="M11 21h4" />
      <circle cx="37" cy="36" r="8" fill="currentColor" stroke="none" opacity=".18" />
      <path d="m33.5 36 2.5 2.5 4.5-5" />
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
      <path d="M32.5 24.5v-2" opacity=".6" />
      <path d="M38 26l1.4-1.4M27 26l-1.4-1.4" opacity=".6" />
    </svg>
  );
}

function MaintenanceIcon() {
  // Cartucho de tóner con engrane: preventivo y correctivo
  return (
    <svg {...iconProps}>
      <path d="M5 14h24l4 5v9H5z" />
      <path d="M9 28v4h18v-4" />
      <path d="M10 19h12" />
      <circle cx="36" cy="34" r="4" />
      <path d="M36 25.5v3M36 39.5v3M27.5 34h3M41.5 34h3M30 28l2.1 2.1M39.9 37.9 42 40M30 40l2.1-2.1M39.9 30.1 42 28" />
    </svg>
  );
}

function FollowUpIcon() {
  // Globo de conversación con pulso de monitoreo
  return (
    <svg {...iconProps}>
      <path d="M8 9h32a3 3 0 0 1 3 3v18a3 3 0 0 1-3 3H22l-8 7v-7H8a3 3 0 0 1-3-3V12a3 3 0 0 1 3-3z" />
      <path d="M11 21h6l3-6 5 12 3-6h9" />
    </svg>
  );
}

const STEPS: { icon: ReactNode; title: string; desc: string }[] = [
  {
    icon: <InstallIcon />,
    title: 'Instalación',
    desc: 'Realizamos la instalación y configuración del equipo, asegurándonos de que quede listo para comenzar a trabajar correctamente desde el primer momento.',
  },
  {
    icon: <TrainingIcon />,
    title: 'Capacitación',
    desc: 'Te enseñamos a utilizar correctamente tu equipo, sus principales funciones y herramientas para que aproveches al máximo su rendimiento.',
  },
  {
    icon: <MaintenanceIcon />,
    title: 'Mantenimiento',
    desc: 'Brindamos mantenimiento preventivo y correctivo para conservar tus equipos en óptimas condiciones y reducir posibles fallas.',
  },
  {
    icon: <FollowUpIcon />,
    title: 'Seguimiento',
    desc: 'Te acompañamos después de la instalación, brindando atención y soporte para resolver dudas y mantener el buen funcionamiento de tu equipo.',
  },
];

export function ServiceIncludesSection() {
  return (
    <section id="incluye" className="relative overflow-hidden bg-[#13213d] py-14 text-white sm:py-16">
      {/* Brillo decorativo de fondo */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 -right-40 h-[28rem] w-[28rem] rounded-full bg-[#284069] opacity-60 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-end gap-5 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-bold tracking-[0.18em] text-[#8ba5d2] uppercase">Servicio integral</p>
            <h2 className="mt-1.5 font-heading text-3xl font-bold tracking-tight sm:text-4xl">
              ¿Qué incluye el servicio?
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-[#c3cfe4] lg:col-span-5">
            Su institución merece centrarse en lo importante, no en las impresoras. Permítanos ser el aliado que
            garantice la continuidad de su operación.
          </p>
        </div>

        <div className="relative mt-12">
          {/* Línea que une los pasos: vertical en móvil, horizontal en escritorio */}
          <div
            aria-hidden
            className="absolute top-10 bottom-10 left-10 w-px bg-gradient-to-b from-[#8ba5d2]/60 via-[#8ba5d2]/30 to-transparent lg:top-10 lg:right-[12.5%] lg:bottom-auto lg:left-[12.5%] lg:h-px lg:w-auto lg:bg-gradient-to-r lg:from-[#8ba5d2]/60 lg:via-[#8ba5d2]/40 lg:to-[#8ba5d2]/60"
          />

          <ol className="relative grid gap-10 lg:grid-cols-4 lg:gap-8">
            {STEPS.map((step, idx) => (
              <li key={step.title} className="relative grid grid-cols-[5rem_1fr] gap-5 lg:block lg:text-center">
                <div className="relative z-10 flex h-20 w-20 items-center justify-center rounded-full bg-white text-[#13213d] shadow-[0_0_0_6px_#13213d,0_0_0_7px_rgba(139,165,210,0.35)] lg:mx-auto">
                  {step.icon}
                  <span className="absolute -top-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full bg-[#8ba5d2] font-heading text-[11px] font-bold text-[#0c131f]">
                    {idx + 1}
                  </span>
                </div>

                <div className="lg:mt-6">
                  <h3 className="font-heading text-xl font-bold">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#c3cfe4] lg:mx-auto lg:max-w-[16rem]">{step.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
