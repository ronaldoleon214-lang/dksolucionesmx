import { useState } from 'react';
import { ArrowRight, BadgePercent, Calculator, Info, MapPin } from 'lucide-react';
import { formatMXN } from '../data/catalog';
import {
  COLOR_PACKAGES,
  EXCESS_RATES,
  IVA_RATE,
  ZONES,
  monoTierFor,
  zoneFor,
  type PackageName,
} from '../data/rentPricing';

interface RentCalculatorProps {
  onSelectPlan: (service: string, notes: string) => void;
}

const OUTSIDE = 'Fuera de Tabasco';

const fmt = (n: number) =>
  new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN', minimumFractionDigits: 2 }).format(n);

export function RentCalculator({ onSelectPlan }: RentCalculatorProps) {
  const [mode, setMode] = useState<'mono' | 'color'>('mono');
  const [monoPages, setMonoPages] = useState(5000);
  const [colorPkg, setColorPkg] = useState<PackageName>('Básico');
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
      label: `${monoPages.toLocaleString('es-MX')} impresiones B/N × ${fmt(tier.cpc)}`,
      amount: monoPages * tier.cpc,
    });
  } else {
    const pkg = COLOR_PACKAGES.find((p) => p.name === colorPkg) ?? COLOR_PACKAGES[0];
    packageLabel = `${pkg.name} color`;
    format = 'A3';
    lines.push({
      label: `${pkg.monoPages.toLocaleString('es-MX')} impresiones B/N × ${fmt(pkg.monoCpc)}`,
      amount: pkg.monoPages * pkg.monoCpc,
    });
    lines.push({
      label: `${pkg.colorPages.toLocaleString('es-MX')} impresiones color × ${fmt(pkg.colorCpc)}`,
      amount: pkg.colorPages * pkg.colorCpc,
    });
  }
  if (zone) {
    lines.push({ label: `Cargo por zona ${zone.zone} (${municipality})`, amount: zoneCharge });
  }

  const subtotal = lines.reduce((s, l) => s + l.amount, 0);
  const iva = subtotal * IVA_RATE;
  const total = subtotal + iva;

  function handleQuote() {
    const volume =
      mode === 'mono'
        ? `${monoPages.toLocaleString('es-MX')} impresiones B/N al mes`
        : (() => {
            const p = COLOR_PACKAGES.find((x) => x.name === colorPkg)!;
            return `${p.monoPages.toLocaleString('es-MX')} B/N + ${p.colorPages.toLocaleString('es-MX')} color al mes`;
          })();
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
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <label htmlFor="rent-pages" className="text-xs font-bold tracking-wider text-slate-600 uppercase">
                    Impresiones al mes
                  </label>
                  <p className="font-heading text-2xl font-bold text-[#284069]">
                    {monoPages.toLocaleString('es-MX')}{' '}
                    <span className="text-sm font-medium text-slate-500">B/N</span>
                  </p>
                </div>
                <input
                  id="rent-pages"
                  type="range"
                  min={5000}
                  max={30000}
                  step={500}
                  value={monoPages}
                  onChange={(e) => setMonoPages(Number(e.target.value))}
                  className="mt-3 h-2 w-full cursor-pointer accent-[#284069]"
                />
                <div className="mt-3 grid grid-cols-3 gap-2 text-center text-[11px]">
                  {[
                    ['Básico', '5,000 – 7,999', '$0.27'],
                    ['Empresarial', '8,000 – 9,999', '$0.25'],
                    ['Plus', '10,000 o más', '$0.23'],
                  ].map(([name, range, cpc]) => {
                    const active = monoTierFor(monoPages).name === name;
                    return (
                      <div
                        key={name}
                        className={`rounded-xl border px-2 py-2 ${
                          active ? 'border-[#284069] bg-[#284069]/5' : 'border-slate-200'
                        }`}
                      >
                        <p className="font-bold text-[#0c131f]">{name}</p>
                        <p className="text-slate-500">{range}</p>
                        <p className="font-semibold text-[#284069]">{cpc} por copia</p>
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className="mt-5">
                <p className="text-xs font-bold tracking-wider text-slate-600 uppercase">Elige tu paquete</p>
                <div className="mt-2 grid gap-2 sm:grid-cols-3">
                  {COLOR_PACKAGES.map((p) => (
                    <button
                      key={p.name}
                      type="button"
                      onClick={() => setColorPkg(p.name)}
                      aria-pressed={colorPkg === p.name}
                      className={`rounded-xl border p-3 text-left text-xs transition-colors ${
                        colorPkg === p.name
                          ? 'border-[#284069] bg-[#284069]/5'
                          : 'border-slate-200 hover:border-[#8ba5d2]'
                      }`}
                    >
                      <p className="font-heading text-sm font-bold text-[#0c131f]">{p.name}</p>
                      <p className="mt-1 text-slate-600">
                        {p.monoPages.toLocaleString('es-MX')} B/N · {fmt(p.monoCpc)}
                      </p>
                      <p className="text-slate-600">
                        {p.colorPages.toLocaleString('es-MX')} color · {fmt(p.colorCpc)}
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
