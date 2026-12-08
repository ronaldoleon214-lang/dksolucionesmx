// Tarifas oficiales de renta de DK Soluciones
// (documento "¿Cómo calcula DK Soluciones el precio de una renta?").
// Precio mensual = (volumen × costo por copia) + cargo por zona, más IVA 16 %.

export const IVA_RATE = 0.16;

export const EXCESS_RATES = { mono: 0.35, color: 2.5 };

export type PackageName = 'Básico' | 'Empresarial' | 'Plus';

export interface MonoTier {
  name: PackageName;
  min: number;
  max: number | null;
  cpc: number;
  format: 'A4' | 'A3';
}

export const MONO_TIERS: MonoTier[] = [
  { name: 'Básico', min: 5000, max: 7999, cpc: 0.27, format: 'A4' },
  { name: 'Empresarial', min: 8000, max: 9999, cpc: 0.25, format: 'A3' },
  { name: 'Plus', min: 10000, max: null, cpc: 0.23, format: 'A3' },
];

export interface ColorPackage {
  name: PackageName;
  monoPages: number;
  colorPages: number;
  monoCpc: number;
  colorCpc: number;
}

export const COLOR_PACKAGES: ColorPackage[] = [
  { name: 'Básico', monoPages: 5000, colorPages: 500, monoCpc: 0.29, colorCpc: 2.0 },
  { name: 'Empresarial', monoPages: 7000, colorPages: 1500, monoCpc: 0.28, colorCpc: 1.95 },
  { name: 'Plus', monoPages: 9000, colorPages: 7000, monoCpc: 0.21, colorCpc: 1.9 },
];

export interface Zone {
  zone: 1 | 2 | 3 | 4;
  charge: number;
  municipalities: string[];
}

export const ZONES: Zone[] = [
  { zone: 1, charge: 0, municipalities: ['Centro'] },
  { zone: 2, charge: 100, municipalities: ['Nacajuca', 'Jalpa de Méndez', 'Cunduacán', 'Jalapa'] },
  {
    zone: 3,
    charge: 250,
    municipalities: ['Cárdenas', 'Macuspana', 'Teapa', 'Comalcalco', 'Huimanguillo', 'Tacotalpa', 'Centla', 'Paraíso'],
  },
  { zone: 4, charge: 800, municipalities: ['Emiliano Zapata', 'Jonuta', 'Balancán', 'Tenosique'] },
];

export function monoTierFor(pages: number): MonoTier {
  return MONO_TIERS.find((t) => pages >= t.min && (t.max === null || pages <= t.max)) ?? MONO_TIERS[0];
}

export function zoneFor(municipality: string): Zone | null {
  return ZONES.find((z) => z.municipalities.includes(municipality)) ?? null;
}
