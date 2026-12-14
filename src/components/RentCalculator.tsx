import { useState } from 'react';
import { ArrowRight, BadgePercent, Calculator, Info, MapPin } from 'lucide-react';
import { formatMXN } from '../data/catalog';
import {
  COLOR_PACKAGES,
  EXCESS_RATES,
  IVA_RATE,
  MONO_TIERS,
  ZONES,
  monoTierFor,
  zoneFor,
  type ColorPackage,
  type PackageName,
} from '../data/rentPricing';

interface RentCalculatorProps {
  onSelectPlan: (service: string, notes: string) => void;
}

const OUTSIDE = 'Fuera de Tabasco';
const MIN_MONO_PAGES = MONO_TIERS[0].min;
const TYPED_MAX = 999999;

const fmt = (n: number) =>
  new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN', minimumFractionDigits: 2 }).format(n);
const num = (n: number) => n.toLocaleString('es-MX');

/** Costo del paquete de color con los volúmenes del cliente: lo incluido + excedentes. */
function colorCost(pkg: ColorPackage, bw: number, color: number) {
  const extraBw = Math.max(0, bw - pkg.monoPages);
  const extraColor = Math.max(0, color - pkg.colorPages);
  return {
    extraBw,
    extraColor,
    total:
      pkg.monoPages * pkg.monoCpc +
      pkg.colorPages * pkg.colorCpc +
      extraBw * EXCESS_RATES.mono +
      extraColor * EXCESS_RATES.color,
  };
}

function cheapestColorPackage(bw: number, color: number): ColorPackage {
  return COLOR_PACKAGES.reduce((best, p) => (colorCost(p, bw, color).total < colorCost(best, bw, color).total ? p : best));
}

interface VolumeFieldProps {
  id: string;
  label: string;
  unit: string;
  value: number;
  onChange: (n: number) => void;
  min: number;
  sliderMax: number;
  step: number;
}

/** Cantidad que se puede escribir o ajustar con la barra. */
function VolumeField({ id, label, unit, value, onChange, min, sliderMax, step }: VolumeFieldProps) {
  // Texto mientras el usuario escribe; null = mostrar el valor formateado.
  const [draft, setDraft] = useState<string | null>(null);
  const belowMinimum = draft !== null && Number(draft || 0) < min;

  function handleTyping(text: string) {
    const digits = text.replace(/\D/g, '').slice(0, 6);
    setDraft(digits);
    const n = Number(digits);
    if (digits !== '' && n >= min) onChange(n);
  }

  function commit() {
    if (draft === null) return;
    onChange(Math.min(Math.max(Number(draft || 0), min), TYPED_MAX));
    setDraft(null);
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <label htmlFor={id} className="text-xs font-bold tracking-wider text-slate-600 uppercase">
          {label}
        </label>
        <div className="flex items-baseline gap-1.5">
          <input
            id={id}
            type="text"
            inputMode="numeric"
            autoComplete="off"
            value={draft ?? num(value)}
            onFocus={(e) => {
              setDraft(String(value));
              const el = e.target;
              requestAnimationFrame(() => el.select());
            }}
            onChange={(e) => handleTyping(e.target.value)}
            onBlur={commit}
            onKeyDown={(e) => {
              if (e.key === 'Enter') e.currentTarget.blur();
            }}
            className={`w-32 rounded-lg border bg-white px-2.5 py-1 text-right font-heading text-2xl font-bold text-[#284069] transition-colors outline-none focus:ring-2 focus:ring-[#284069]/20 ${
              belowMinimum ? 'border-amber-400' : 'border-slate-300 hover:border-[#284069] focus:border-[#284069]'
            }`}
          />
          <span className="w-10 text-sm font-medium text-slate-500">{unit}</span>
        </div>
      </div>
      {belowMinimum && (
        <p className="mt-1 text-right text-[11px] text-amber-600">El mínimo es de {num(min)} impresiones.</p>
      )}
      <input
        type="range"
        aria-label={label}
        min={min}
        max={sliderMax}
        step={step}
        value={Math.min(value, sliderMax)}
        onChange={(e) => {
          setDraft(null);
          onChange(Number(e.target.value));
        }}
        className="mt-2 h-2 w-full cursor-pointer accent-[#284069]"
      />
    </div>
  );
}

const cardClass = (active: boolean) =>
  `rounded-xl border transition-colors ${
    active ? 'border-[#284069] bg-[#284069]/5 ring-1 ring-[#284069]' : 'border-slate-200 hover:border-[#8ba5d2]'
  }`;

export function RentCalculator({ onSelectPlan }: RentCalculatorProps) {
  const [mode, setMode] = useState<'mono' | 'color'>('mono');
  const [monoPages, setMonoPages] = useState(MIN_MONO_PAGES);
  const [colorPkg, setColorPkg] = useState<PackageName>('Básico');
  const [colorBw, setColorBw] = useState(COLOR_PACKAGES[0].monoPages);
  const [colorPages, setColorPages] = useState(COLOR_PACKAGES[0].colorPages);
  const [municipality, setMunicipality] = useState('Centro');

  const zone = zoneFor(municipality);
  const zoneCharge = zone?.charge ?? 0;

  const lines: { label: string; amount: number }[] = [];
  let packageLabel: string;
  let format: 'A4' | 'A3';

  if (mode === 'mono') {
    const tier = monoTierFor(monoPages);
    packageLabel = `${tier.name} monocromático`;
    format = tier.format;
    lines.push({
      label: `${num(monoPages)} impresiones B/N × ${fmt(tier.cpc)}`,
      amount: monoPages * tier.cpc,
    });
  } else {
    const pkg = COLOR_PACKAGES.find((p) => p.name === colorPkg) ?? COLOR_PACKAGES[0];
    const { extraBw, extraColor } = colorCost(pkg, colorBw, colorPages);
    packageLabel = `${pkg.name} color`;
    format = 'A3';
    lines.push({
      label: `${num(pkg.monoPages)} impresiones B/N × ${fmt(pkg.monoCpc)}`,
      amount: pkg.monoPages * pkg.monoCpc,
    });
    lines.push({
      label: `${num(pkg.colorPages)} impresiones color × ${fmt(pkg.colorCpc)}`,
      amount: pkg.colorPages * pkg.colorCpc,
    });
    if (extraBw > 0) {
      lines.push({ label: `Excedente ${num(extraBw)} B/N × ${fmt(EXCESS_RATES.mono)}`, amount: extraBw * EXCESS_RATES.mono });
    }
    if (extraColor > 0) {
      lines.push({
        label: `Excedente ${num(extraColor)} color × ${fmt(EXCESS_RATES.color)}`,
        amount: extraColor * EXCESS_RATES.color,
      });
    }
  }
  if (zone) {
    lines.push({ label: `Cargo por zona ${zone.zone} (${municipality})`, amount: zoneCharge });
  }

  const subtotal = lines.reduce((s, l) => s + l.amount, 0);
  const iva = subtotal * IVA_RATE;
  const total = subtotal + iva;

  // Al cambiar volúmenes de color se elige el paquete más barato para ese uso.
  function updateColorVolumes(bw: number, color: number) {
    setColorBw(bw);
    setColorPages(color);
    setColorPkg(cheapestColorPackage(bw, color).name);
  }

  function handleQuote() {
    const volume =
      mode === 'mono'
        ? `${num(monoPages)} impresiones B/N al mes`
        : `${num(colorBw)} B/N + ${num(colorPages)} color al mes`;
    onSelectPlan(
      'Renta de equipos multifuncionales',
      `Paquete ${packageLabel} (${volume}, equipo ${format}). Ubicación: ${municipality}.` +
        (zone ? ` Renta estimada: ${fmt(total)} al mes con IVA.` : ' Requiero cotización de cargo por zona.')
    );
  }

  return (
    <section id="ahorro" className="border-b border-slate-200 bg-[#f5f7fa] pt-2 pb-10 text-[#0c131f] sm:pb-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg shadow-slate-200/70 lg:grid-cols-12">
          {/* Controles */}
          <div className="p-6 sm:p-8 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#284069]/10 px-3 py-1 text-xs font-bold text-[#284069]">
                <Calculator className="h-3.5 w-3.5" />
                <span>Calculadora de renta</span>
              </div>
              <div className="inline-flex rounded-full border border-slate-200 bg-slate-50 p-1" role="tablist">
                {(
                  [
                    ['mono', 'Monocromático'],
                    ['color', 'Color'],
                  ] as const
                ).map(([id, label]) => (
                  <button
                    key={id}
                    type="button"
                    role="tab"
                    aria-selected={mode === id}
                    onClick={() => setMode(id)}
                    className={`rounded-full px-3.5 py-1 text-xs font-bold transition-colors ${
                      mode === id ? 'bg-[#0c131f] text-white' : 'text-slate-600 hover:text-[#0c131f]'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <h2 className="mt-5 font-heading text-2xl font-bold text-[#0c131f] sm:text-3xl">
              ¿Cuánto cuesta rentar tu multifuncional?
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Equipo, consumibles, mantenimiento y soporte incluidos en una sola renta mensual.
            </p>

            {mode === 'mono' ? (
              <div className="mt-5">
                <VolumeField
                  id="rent-pages"
                  label="Impresiones al mes"
                  unit="B/N"
                  value={monoPages}
                  onChange={setMonoPages}
                  min={MIN_MONO_PAGES}
                  sliderMax={30000}
                  step={500}
                />
                <div className="mt-3 grid grid-cols-3 gap-2 text-center text-[11px]">
                  {MONO_TIERS.map((tier) => {
                    const active = monoTierFor(monoPages).name === tier.name;
                    return (
                      <button
                        key={tier.name}
                        type="button"
                        onClick={() => setMonoPages(tier.min)}
                        aria-pressed={active}
                        className={`${cardClass(active)} px-2 py-2 text-center text-[11px]`}
                      >
                        <p className="font-bold text-[#0c131f]">{tier.name}</p>
                        <p className="text-slate-500">
                          {tier.max === null ? `${num(tier.min)} o más` : `${num(tier.min)} – ${num(tier.max)}`}
                        </p>
                        <p className="font-semibold text-[#284069]">{fmt(tier.cpc)} por copia</p>
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className="mt-5">
                <div className="space-y-4">
                  <VolumeField
                    id="rent-color-bw"
                    label="Impresiones B/N al mes"
                    unit="B/N"
                    value={colorBw}
                    onChange={(n) => updateColorVolumes(n, colorPages)}
                    min={0}
                    sliderMax={30000}
                    step={500}
                  />
                  <VolumeField
                    id="rent-color-color"
                    label="Impresiones a color al mes"
                    unit="color"
                    value={colorPages}
                    onChange={(n) => updateColorVolumes(colorBw, n)}
                    min={0}
                    sliderMax={10000}
                    step={100}
                  />
                </div>
                <p className="mt-4 text-xs font-bold tracking-wider text-slate-600 uppercase">Paquete</p>
                <div className="mt-2 grid gap-2 sm:grid-cols-3">
                  {COLOR_PACKAGES.map((p) => (
                    <button
                      key={p.name}
                      type="button"
                      onClick={() => {
                        setColorPkg(p.name);
                        setColorBw(p.monoPages);
                        setColorPages(p.colorPages);
                      }}
                      aria-pressed={colorPkg === p.name}
                      className={`${cardClass(colorPkg === p.name)} p-3 text-left text-xs`}
                    >
                      <p className="font-heading text-sm font-bold text-[#0c131f]">{p.name}</p>
                      <p className="mt-1 text-slate-600">
                        {num(p.monoPages)} B/N · {fmt(p.monoCpc)}
                      </p>
                      <p className="text-slate-600">
                        {num(p.colorPages)} color · {fmt(p.colorCpc)}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-5">
              <label htmlFor="rent-zone" className="flex items-center gap-1.5 text-xs font-bold tracking-wider text-slate-600 uppercase">
                <MapPin className="h-3.5 w-3.5" /> Municipio
              </label>
              <select
                id="rent-zone"
                value={municipality}
                onChange={(e) => setMunicipality(e.target.value)}
                className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-[#0c131f] focus:border-[#284069] focus:outline-none"
              >
                {ZONES.map((z) => (
                  <optgroup key={z.zone} label={`Zona ${z.zone} · ${z.charge === 0 ? 'sin cargo' : `cargo ${formatMXN(z.charge)}`}`}>
                    {z.municipalities.map((m) => (
                      <option key={m} value={m}>
                        {m}
                      </option>
                    ))}
                  </optgroup>
                ))}
                <option value={OUTSIDE}>{OUTSIDE}</option>
              </select>
            </div>

            <p className="mt-4 flex items-start gap-2 text-[11px] leading-relaxed text-slate-500">
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
              Excedentes (impresiones fuera del paquete): {fmt(EXCESS_RATES.mono)} en B/N y{' '}
              {fmt(EXCESS_RATES.color)} a color, más IVA. El paquete Básico monocromático incluye equipo A4; los demás,
              equipo A3.
            </p>
          </div>

          {/* Resultado */}
          <div className="flex flex-col justify-between bg-gradient-to-br from-[#0c131f] via-[#14233d] to-[#284069] p-6 text-white sm:p-8 lg:col-span-5">
            <div>
              <p className="text-xs font-bold tracking-widest text-[#8ba5d2] uppercase">Renta mensual estimada</p>
              {zone ? (
                <>
                  <p className="mt-2 font-heading text-4xl font-bold text-white sm:text-5xl">{fmt(total)}</p>
                  <p className="mt-1 text-xs text-[#d1dbed]">
                    IVA incluido · Paquete {packageLabel} · equipo {format}
                  </p>
                  <dl className="mt-5 space-y-1.5 border-t border-white/15 pt-4 text-xs text-[#d1dbed]">
                    {lines.map((l) => (
                      <div key={l.label} className="flex justify-between gap-3">
                        <dt>{l.label}</dt>
                        <dd className="shrink-0 font-semibold text-white">{fmt(l.amount)}</dd>
                      </div>
                    ))}
                    <div className="flex justify-between gap-3 border-t border-white/10 pt-1.5">
                      <dt>Precio antes de IVA</dt>
                      <dd className="font-semibold text-white">{fmt(subtotal)}</dd>
                    </div>
                    <div className="flex justify-between gap-3">
                      <dt>IVA 16%</dt>
                      <dd className="font-semibold text-white">{fmt(iva)}</dd>
                    </div>
                  </dl>
                </>
              ) : (
                <>
                  <p className="mt-2 font-heading text-2xl font-bold text-white">Te cotizamos tu zona</p>
                  <p className="mt-2 text-sm text-[#d1dbed]">
                    La tarifa publicada cubre los municipios de Tabasco. Para otras ubicaciones, un asesor calcula el
                    cargo por zona y te envía tu propuesta.
                  </p>
                </>
              )}

              <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#6ee7b7]/15 px-3 py-1.5 text-xs font-bold text-[#6ee7b7]">
                <BadgePercent className="h-4 w-4" />
                La renta es 100% deducible de impuestos
              </p>
            </div>

            <a
              href="#cotizar"
              onClick={handleQuote}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#8ba5d2] px-6 py-3.5 text-xs font-bold tracking-wider text-[#0c131f] uppercase shadow-lg transition-all hover:bg-[#97aed7]"
            >
              <span>Cotizar esta renta</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
