// Lista plana de consumibles y utilidades de búsqueda para la página /productos.
import { KATUN_CATALOG } from './catalog';
import { EQUIPMENT, SUPPLY_GROUPS, type EquipmentModel } from './productLines';

export interface SupplyCard {
  sku: string;
  shortName: string;
  brand: string;
  kind: 'Tóner' | 'Tinta' | 'Refacción';
  detail: string;
  image: string | null;
  price: number | null;
  /** Color de la muestra cuando no hay foto (tóner Arivia por color). */
  swatch?: 'K' | 'C' | 'M' | 'Y';
}

const ARIVIA_SUPPLIES: SupplyCard[] = KATUN_CATALOG.filter((p) => p.category !== 'equipos').map((p) => {
  const isPart = p.category === 'revelado' || p.category === 'fusor';
  return {
    sku: p.sku,
    shortName: p.shortName,
    brand: 'Katun Arivia',
    kind: isPart ? 'Refacción' : 'Tóner',
    detail: `${p.compatibility} · ${p.specs}`,
    image: isPart ? '/arivia-part.jpg' : null,
    price: p.price,
    swatch: p.color === 'N/A' ? undefined : p.color,
  };
});

const OTHER_SUPPLIES: SupplyCard[] = SUPPLY_GROUPS.flatMap((g) =>
  g.items.map((i) => ({
    sku: i.sku,
    shortName: i.shortName,
    brand: g.title.split(' · ')[0],
    kind: g.kind,
    detail: i.colors,
    image: g.image,
    price: null,
  })),
);

export const SUPPLIES: SupplyCard[] = [...ARIVIA_SUPPLIES, ...OTHER_SUPPLIES];

function normalize(text: string) {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '');
}

const compact = (text: string) => text.replace(/[^a-z0-9]/g, '');

/** Coincide si cada palabra de la búsqueda aparece en el texto (ignora acentos, espacios y guiones). */
export function matchesQuery(haystack: string, query: string) {
  const q = normalize(query).trim();
  if (!q) return true;
  const h = normalize(haystack);
  const hCompact = compact(h);
  return q.split(/\s+/).every((word) => h.includes(word) || hCompact.includes(compact(word)));
}

export const equipmentText = (m: EquipmentModel) =>
  [m.brand, m.model, m.shortName, m.printType, m.condition, `${m.ppm} ppm`, m.sku, ...m.specs].join(' ');

export const supplyText = (s: SupplyCard) => [s.brand, s.shortName, s.kind, s.detail, s.sku].join(' ');

export { EQUIPMENT };
