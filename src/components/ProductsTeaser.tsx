import { ArrowRight } from 'lucide-react';
import { EQUIPMENT } from '../data/productLines';

const PREVIEW = [
  { img: '/catalogo/arivia-c4165.webp', label: 'Katun Arivia a color', note: 'Nuevos · 25 a 65 ppm', href: '/productos#equipos' },
  { img: '/catalogo/arivia-m3135.webp', label: 'Katun Arivia monocromático', note: 'Nuevos · 25 a 55 ppm', href: '/productos#equipos' },
  { img: '/catalogo/konica-c360i.webp', label: 'Konica Minolta y Ricoh', note: 'Seminuevos garantizados', href: '/productos#equipos' },
  { img: '/catalogo/toner-ricoh-c3003.webp', label: 'Tóner y tintas', note: 'HP, Ricoh, Konica, Epson y más', href: '/productos#toner' },
];

export function ProductsTeaser() {
  return (
    <section id="equipos" className="border-b border-slate-200 bg-white py-12 text-[#0c131f] sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-[0.18em] text-[#284069] uppercase">Equipos y consumibles</p>
            <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight sm:text-4xl">
              {EQUIPMENT.length} modelos de multifuncionales, más tóner y tintas.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              Consulta fichas, precios y agrega lo que necesites a tu cotización en nuestro catálogo.
            </p>
          </div>
          <a
            href="/productos"
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-[#0c131f] px-6 py-3 text-xs font-bold tracking-wider text-white uppercase transition-colors hover:bg-[#284069] md:self-auto"
          >
            <span>Ver catálogo completo</span>
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {PREVIEW.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition-shadow hover:shadow-md"
            >
              <div className="flex h-36 items-center justify-center bg-white p-4 sm:h-44">
                <img
                  src={item.img}
                  alt={item.label}
                  loading="lazy"
                  className="max-h-full w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="border-t border-slate-100 px-4 py-3">
                <p className="font-heading text-sm font-bold">{item.label}</p>
                <p className="mt-0.5 text-xs text-slate-500">{item.note}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
