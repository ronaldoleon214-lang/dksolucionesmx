import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Droplet,
  MessageCircle,
  PackageSearch,
  Plus,
  Search,
  ShieldCheck,
  X,
  ZoomIn,
} from 'lucide-react';
import { formatMXN } from '../data/catalog';
import type { EquipmentLine } from '../data/productLines';
import { EQUIPMENT, SUPPLIES, equipmentText, matchesQuery, supplyText, type SupplyCard } from '../data/productSearch';
import { buildWhatsAppUrl } from '../data/siteContent';

interface ProductsCatalogProps {
  selectedSkus: Record<string, number>;
  onAddProduct: (product: { sku: string }) => void;
}

type View = 'equipos' | 'toner';
type EquipFilter = 'all' | EquipmentLine;
type SupplyFilter = 'all' | 'arivia' | 'toner' | 'tinta';

const SEARCH_DELAY_MS = 500;
const PAGE_SIZE: Record<View, number> = { equipos: 8, toner: 12 };

const EQUIP_FILTERS: { id: EquipFilter; label: string }[] = [
  { id: 'all', label: 'Todos' },
  { id: 'arivia-color', label: 'Arivia a color' },
  { id: 'arivia-mono', label: 'Arivia monocromático' },
  { id: 'seminuevo', label: 'Seminuevos' },
];

const SUPPLY_FILTERS: { id: SupplyFilter; label: string }[] = [
  { id: 'all', label: 'Todos' },
  { id: 'arivia', label: 'Katun Arivia' },
  { id: 'toner', label: 'Tóner otras marcas' },
  { id: 'tinta', label: 'Tintas' },
];

const SWATCH_BG = { K: 'bg-neutral-900', C: 'bg-cyan-500', M: 'bg-fuchsia-600', Y: 'bg-amber-400' } as const;

const MYQ_FEATURES = [
  { name: 'Control de impresión', desc: 'Cuotas, reglas y reportes por usuario o departamento para mantener el gasto bajo control.' },
  { name: 'Seguridad', desc: 'Solo personal autorizado libera documentos sensibles, con PIN, tarjeta o smartphone.' },
  { name: 'Productividad', desc: 'Imprime desde PC, tableta o celular y escanea directo a correo, carpetas o la nube.' },
];

const supplyMatchesFilter = (s: SupplyCard, f: SupplyFilter) =>
  f === 'all' ||
  (f === 'arivia' && s.brand === 'Katun Arivia') ||
  (f === 'toner' && s.brand !== 'Katun Arivia' && s.kind === 'Tóner') ||
  (f === 'tinta' && s.kind === 'Tinta');

function initialView(): View {
  const hash = window.location.hash.slice(1);
  return hash === 'toner' || hash === 'catalogo' ? 'toner' : 'equipos';
}

export function ProductsCatalog({ selectedSkus, onAddProduct }: ProductsCatalogProps) {
  const [view, setView] = useState<View>(initialView);
  const [equipFilter, setEquipFilter] = useState<EquipFilter>('all');
  const [supplyFilter, setSupplyFilter] = useState<SupplyFilter>('all');
  const [input, setInput] = useState('');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const gridTopRef = useRef<HTMLDivElement>(null);
  const [zoom, setZoom] = useState<ZoomImage | null>(null);
  const closeZoom = useCallback(() => setZoom(null), []);

  function applyQuery(q: string) {
    setQuery(q);
    setPage(1);
  }

  // Busca solo cuando el usuario deja de escribir.
  useEffect(() => {
    if (input === query) return;
    const t = window.setTimeout(() => applyQuery(input), SEARCH_DELAY_MS);
    return () => window.clearTimeout(t);
  }, [input, query]);

  const equipMatches = useMemo(() => EQUIPMENT.filter((m) => matchesQuery(equipmentText(m), query)), [query]);
  const supplyMatches = useMemo(() => SUPPLIES.filter((s) => matchesQuery(supplyText(s), query)), [query]);

  const equipResults = useMemo(
    () => equipMatches.filter((m) => equipFilter === 'all' || m.line === equipFilter),
    [equipMatches, equipFilter],
  );
  const supplyResults = useMemo(
    () => supplyMatches.filter((s) => supplyMatchesFilter(s, supplyFilter)),
    [supplyMatches, supplyFilter],
  );

  const total = view === 'equipos' ? equipResults.length : supplyResults.length;
  const pageSize = PAGE_SIZE[view];
  const pageCount = Math.max(1, Math.ceil(total / pageSize));
  const currentPage = Math.min(page, pageCount);
  const start = (currentPage - 1) * pageSize;
  const otherViewCount = view === 'equipos' ? supplyMatches.length : equipMatches.length;

  function switchView(next: View) {
    setView(next);
    setPage(1);
    window.history.replaceState(null, '', `#${next}`);
  }

  function goToPage(p: number) {
    setPage(p);
    gridTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function clearSearch() {
    setInput('');
    applyQuery('');
  }

  const filters = view === 'equipos' ? EQUIP_FILTERS : SUPPLY_FILTERS;
  const activeFilter = view === 'equipos' ? equipFilter : supplyFilter;
  const filterCount = (id: string) =>
    view === 'equipos'
      ? equipMatches.filter((m) => id === 'all' || m.line === id).length
      : supplyMatches.filter((s) => supplyMatchesFilter(s, id as SupplyFilter)).length;

  return (
    <section id="catalogo" className="bg-white py-10 text-[#0c131f] sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Pestañas: equipos / tóner */}
        <div ref={gridTopRef} className="scroll-mt-28 flex border-b border-slate-200" role="tablist" aria-label="Tipo de producto">
          {(
            [
              { id: 'equipos', label: 'Equipos', short: 'Equipos', count: equipMatches.length },
              { id: 'toner', label: 'Tóner y consumibles', short: 'Tóner', count: supplyMatches.length },
            ] as const
          ).map((v) => {
            const active = view === v.id;
            return (
              <button
                key={v.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => switchView(v.id)}
                className={`-mb-px flex-1 border-b-2 px-2 pb-3 text-center font-heading text-sm font-bold transition-colors sm:flex-none sm:px-6 sm:text-base ${
                  active
                    ? 'border-[#284069] text-[#284069]'
                    : 'border-transparent text-slate-500 hover:border-slate-300 hover:text-[#0c131f]'
                }`}
              >
                <span className="sm:hidden">{v.short}</span>
                <span className="hidden sm:inline">{v.label}</span>
                <span className={`ml-1.5 text-xs font-semibold ${active ? 'text-[#284069]/70' : 'text-slate-400'}`}>
                  {v.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Búsqueda + filtros */}
        <div className="mt-5 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <form
            role="search"
            className="relative w-full lg:max-w-md"
            onSubmit={(e) => {
              e.preventDefault();
              applyQuery(input);
            }}
          >
            <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={view === 'equipos' ? 'Buscar modelo, marca o velocidad…' : 'Buscar tóner, tinta o modelo…'}
              aria-label="Buscar productos"
              className="w-full rounded-full border border-slate-300 bg-white py-2.5 pr-10 pl-11 text-base focus:border-[#284069] focus:ring-2 focus:ring-[#284069]/15 focus:outline-none sm:text-sm [&::-webkit-search-cancel-button]:hidden"
            />
            {input && (
              <button
                type="button"
                onClick={clearSearch}
                className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full p-1 text-slate-400 hover:bg-slate-100 hover:text-[#0c131f]"
                aria-label="Borrar búsqueda"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </form>

          <div className="flex flex-wrap gap-1.5">
            {filters.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => {
                  if (view === 'equipos') setEquipFilter(f.id as EquipFilter);
                  else setSupplyFilter(f.id as SupplyFilter);
                  setPage(1);
                }}
                className={`rounded-full px-3 py-1.5 text-xs font-bold transition-colors ${
                  activeFilter === f.id ? 'bg-[#284069] text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {f.label} ({filterCount(f.id)})
              </button>
            ))}
          </div>
        </div>

        <p className="mt-3 text-xs text-slate-500" aria-live="polite">
          {total === 0 ? 'Sin resultados' : `Mostrando ${start + 1}–${Math.min(start + pageSize, total)} de ${total}`}
          {query && ` para “${query}”`}
        </p>

        {/* Resultados */}
        {total === 0 ? (
          <div className="mt-4 rounded-2xl border border-dashed border-slate-300 p-6 text-center sm:p-8">
            <PackageSearch className="mx-auto h-8 w-8 text-slate-400" />
            <p className="mt-3 text-sm font-semibold">No encontramos “{query}” en {view === 'equipos' ? 'equipos' : 'tóner y consumibles'}.</p>
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              {otherViewCount > 0 && (
                <button
                  type="button"
                  onClick={() => switchView(view === 'equipos' ? 'toner' : 'equipos')}
                  className="rounded-full bg-[#0c131f] px-4 py-2 text-xs font-bold text-white hover:bg-[#284069]"
                >
                  Ver {otherViewCount} resultado{otherViewCount === 1 ? '' : 's'} en{' '}
                  {view === 'equipos' ? 'tóner y consumibles' : 'equipos'}
                </button>
              )}
              <button
                type="button"
                onClick={clearSearch}
                className="rounded-full border border-slate-300 px-4 py-2 text-xs font-bold hover:bg-slate-100"
              >
                Borrar búsqueda
              </button>
              <a
                href={buildWhatsAppUrl(`Hola DK Soluciones, busco: ${query}`)}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-slate-300 px-4 py-2 text-xs font-bold hover:bg-slate-100"
              >
                Preguntar por WhatsApp
              </a>
            </div>
          </div>
        ) : view === 'equipos' ? (
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {equipResults.slice(start, start + pageSize).map((m) => {
              const qty = selectedSkus[m.sku] ?? 0;
              return (
                <article
                  key={m.sku}
                  className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition-all hover:border-[#8ba5d2] hover:shadow-md"
                >
                  <div className="relative bg-white p-3">
                    <button
                      type="button"
                      onClick={() => setZoom({ src: largeImage(m.image), alt: m.shortName, caption: `${m.brand} · ${m.printType} · ${m.ppm} PPM` })}
                      className="group/img relative block w-full cursor-zoom-in"
                      aria-label={`Ver imagen grande de ${m.shortName}`}
                    >
                      <img src={m.image} alt={m.shortName} loading="lazy" className="mx-auto h-40 w-full object-contain" />
                      <ZoomHint />
                    </button>
                    <span className="absolute top-3 left-3 rounded-full bg-[#0c131f] px-2.5 py-1 text-[11px] font-bold text-white">
                      {m.ppm} PPM
                    </span>
                    <span
                      className={`absolute top-3 right-3 rounded-full px-2.5 py-1 text-[11px] font-bold ${
                        m.condition === 'Nuevo' ? 'bg-[#398261]/10 text-[#398261]' : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {m.condition}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col border-t border-slate-100 p-4">
                    <p className="text-[11px] font-bold tracking-wider text-[#284069] uppercase">
                      {m.brand} · {m.printType}
                    </p>
                    <h3 className="mt-0.5 font-heading text-lg font-bold">{m.model}</h3>
                    <ul className="mt-2 space-y-1 text-xs text-slate-600">
                      {m.specs.map((s) => (
                        <li key={s}>{s}</li>
                      ))}
                    </ul>
                    <div className="mt-auto flex items-center justify-between gap-2 pt-4">
                      <p className="text-sm font-bold">
                        {m.price !== null ? formatMXN(m.price) : <span className="text-slate-500">Precio a cotizar</span>}
                      </p>
                      <ItemActions
                        qty={qty}
                        onAdd={() => onAddProduct(m)}
                        whatsappText={`Hola DK Soluciones, me interesa el equipo ${m.shortName} (${m.condition.toLowerCase()}) en venta o renta.`}
                        name={m.shortName}
                      />
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {supplyResults.slice(start, start + pageSize).map((s) => {
              const qty = selectedSkus[s.sku] ?? 0;
              return (
                <article
                  key={s.sku}
                  className="flex flex-col rounded-2xl border border-slate-200 bg-white p-4 shadow-xs transition-all hover:border-[#8ba5d2] hover:shadow-md"
                >
                  <div className="flex items-start gap-3">
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-100 bg-[#f8fafd]">
                      {s.image ? (
                        <button
                          type="button"
                          onClick={() => setZoom({ src: largeImage(s.image!), alt: s.shortName, caption: `${s.kind} · ${s.brand}` })}
                          className="group/img relative h-full w-full cursor-zoom-in"
                          aria-label={`Ver imagen grande de ${s.shortName}`}
                        >
                          <img src={s.image} alt={s.shortName} loading="lazy" className="h-full w-full object-contain p-1" />
                          <ZoomHint small />
                        </button>
                      ) : s.swatch ? (
                        <span className={`h-7 w-7 rounded-full border border-black/10 shadow-xs ${SWATCH_BG[s.swatch]}`} />
                      ) : (
                        <Droplet className="h-6 w-6 text-[#284069]" />
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-[11px] font-bold tracking-wider text-[#284069] uppercase">
                        {s.kind} · {s.brand}
                      </p>
                      <h3 className="mt-0.5 font-heading text-sm leading-snug font-bold">{s.shortName}</h3>
                    </div>
                  </div>
                  <p className="mt-2 line-clamp-2 text-xs text-slate-600">{s.detail}</p>
                  <div className="mt-auto flex items-center justify-between gap-2 pt-3">
                    <p className="text-sm font-bold">
                      {s.price !== null ? formatMXN(s.price) : <span className="text-slate-500">Precio a cotizar</span>}
                    </p>
                    <ItemActions
                      qty={qty}
                      onAdd={() => onAddProduct(s)}
                      whatsappText={`Hola DK Soluciones, me interesa ${s.shortName}.`}
                      name={s.shortName}
                    />
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Paginación */}
        {pageCount > 1 && (
          <nav className="mt-8 flex items-center justify-center gap-1.5" aria-label="Paginación">
            <button
              type="button"
              onClick={() => goToPage(currentPage - 1)}
              disabled={currentPage === 1}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-300 text-[#0c131f] hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
              aria-label="Página anterior"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            {Array.from({ length: pageCount }, (_, i) => i + 1).map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => goToPage(p)}
                aria-current={p === currentPage ? 'page' : undefined}
                className={`h-9 min-w-9 rounded-full px-3 text-sm font-bold transition-colors ${
                  p === currentPage ? 'bg-[#0c131f] text-white' : 'border border-slate-300 hover:bg-slate-100'
                }`}
              >
                {p}
              </button>
            ))}
            <button
              type="button"
              onClick={() => goToPage(currentPage + 1)}
              disabled={currentPage === pageCount}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-300 text-[#0c131f] hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
              aria-label="Página siguiente"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </nav>
        )}

        {view === 'equipos' ? (
          <>
            <p className="mt-4 text-center text-[11px] text-slate-500">
              Las fotos pueden incluir opciones que no forman parte de la configuración estándar.
            </p>

            {/* Video Katun Arivia */}
            <div className="mt-12 grid items-center gap-8 overflow-hidden rounded-2xl bg-[#0c131f] text-white lg:grid-cols-12">
              <div className="p-6 sm:p-8 lg:col-span-5">
                <p className="text-xs font-bold tracking-[0.18em] text-[#8ba5d2] uppercase">Conoce Katun Arivia</p>
                <h2 className="mt-2 font-heading text-2xl font-bold tracking-tight sm:text-3xl">
                  Equipos nuevos y seminuevos para cada volumen de trabajo.
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#d1dbed]">
                  La línea Arivia de Katun combina tecnología avanzada con un diseño intuitivo para optimizar
                  operaciones, aumentar la productividad y reducir costos. También manejamos equipos seminuevos Konica
                  Minolta y Ricoh revisados por nuestros técnicos.
                </p>
              </div>
              <div className="lg:col-span-7">
                <video
                  className="aspect-video w-full bg-black"
                  src="/empresa/katun-arivia.mp4"
                  poster="/empresa/katun-arivia-poster.jpg"
                  controls
                  preload="none"
                  playsInline
                  aria-label="Video de presentación de los equipos Katun Arivia"
                />
              </div>
            </div>

            {/* Software MyQ */}
            <div className="mt-8 grid gap-6 rounded-2xl border border-slate-200 bg-[#f8fafd] p-6 sm:p-8 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="text-xs font-bold tracking-[0.18em] text-[#284069] uppercase">Soluciones de software</p>
                <h2 className="mt-1.5 font-heading text-2xl font-bold tracking-tight">MyQ: imprime inteligente, trabaja mejor</h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Complementamos tus equipos con MyQ para controlar costos, proteger la información y digitalizar
                  documentos: impresión segura con PIN, tarjeta o smartphone, impresión desde cualquier dispositivo y
                  escaneo directo a correo, carpetas o la nube (Google Drive, OneDrive, SharePoint).
                </p>
                <p className="mt-2 text-xs font-semibold text-[#284069]">Disponible en ediciones Smart, Enterprise y Ultimate.</p>
              </div>
              <div className="grid gap-3 sm:grid-cols-3 lg:col-span-7">
                {MYQ_FEATURES.map((e) => (
                  <div key={e.name} className="rounded-xl border border-slate-200 bg-white p-4">
                    <ShieldCheck className="h-5 w-5 text-[#284069]" />
                    <p className="mt-2 font-heading text-sm font-bold">{e.name}</p>
                    <p className="mt-1 text-xs text-slate-600">{e.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </>
        ) : (
          <div className="mt-8 flex flex-col items-start justify-between gap-3 rounded-2xl border border-dashed border-[#284069]/40 bg-[#284069]/5 p-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <PackageSearch className="h-6 w-6 shrink-0 text-[#284069]" />
              <p className="text-sm">
                <strong>¿No encuentras el modelo que buscas?</strong> También manejamos tóners y consumibles sobre pedido.
              </p>
            </div>
            <a
              href={buildWhatsAppUrl('Hola DK Soluciones, busco un consumible sobre pedido para mi equipo.')}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 rounded-full bg-[#0c131f] px-4 py-2 text-xs font-bold text-white hover:bg-[#284069]"
            >
              Pedir mi modelo
            </a>
          </div>
        )}
      </div>
      {zoom && <ImageViewer image={zoom} onClose={closeZoom} />}
    </section>
  );
}

interface ZoomImage {
  src: string;
  alt: string;
  caption: string;
}

/** Versión en alta resolución de las fotos del catálogo (public/catalogo/grande). */
const largeImage = (src: string) => src.replace(/^\/catalogo\/(?!grande\/)/, '/catalogo/grande/');

function ZoomHint({ small = false }: { small?: boolean }) {
  return (
    <span
      className={`pointer-events-none absolute flex items-center justify-center rounded-full bg-[#0c131f]/75 text-white opacity-0 transition-opacity group-hover/img:opacity-100 ${
        small ? 'right-0.5 bottom-0.5 h-5 w-5' : 'right-0 bottom-0 h-8 w-8'
      }`}
    >
      <ZoomIn className={small ? 'h-3 w-3' : 'h-4 w-4'} />
    </span>
  );
}

function ImageViewer({ image, onClose }: { image: ZoomImage; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={image.alt}
      onClick={onClose}
    >
      <figure
        className="relative flex max-h-full w-full max-w-3xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="absolute top-3 right-3 z-10 rounded-full bg-white/90 p-2 text-[#0c131f] shadow-sm hover:bg-slate-100"
          aria-label="Cerrar imagen"
        >
          <X className="h-5 w-5" />
        </button>
        <div className="flex min-h-0 flex-1 items-center justify-center p-6 sm:p-10">
          <img
            src={image.src}
            alt={image.alt}
            className="max-h-[70vh] min-h-[35vh] w-auto max-w-full object-contain"
          />
        </div>
        <figcaption className="border-t border-slate-100 px-5 py-3">
          <p className="font-heading text-base font-bold text-[#0c131f]">{image.alt}</p>
          <p className="text-xs text-slate-500">{image.caption}</p>
        </figcaption>
      </figure>
    </div>
  );
}

function ItemActions({
  qty,
  onAdd,
  whatsappText,
  name,
}: {
  qty: number;
  onAdd: () => void;
  whatsappText: string;
  name: string;
}) {
  return (
    <div className="flex shrink-0 gap-1.5">
      <button
        type="button"
        onClick={onAdd}
        className={`inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors ${
          qty > 0 ? 'bg-[#398261] text-white' : 'bg-[#0c131f] text-white hover:bg-[#284069]'
        }`}
      >
        {qty > 0 ? <Check className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
        <span>{qty > 0 ? `(${qty})` : 'Cotizar'}</span>
      </button>
      <a
        href={buildWhatsAppUrl(whatsappText)}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center rounded-full border border-slate-300 p-1.5 text-[#0c131f] hover:bg-slate-100"
        aria-label={`Consultar ${name} por WhatsApp`}
      >
        <MessageCircle className="h-4 w-4" />
      </a>
    </div>
  );
}
