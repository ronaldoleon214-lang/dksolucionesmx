// Catálogo ampliado tomado del "Catálogo de Productos y Servicios" oficial de DK Soluciones.
// Estos artículos no tienen precio publicado: se cotizan con un asesor.
import { KATUN_CATALOG } from './catalog';

export type EquipmentLine = 'arivia-color' | 'arivia-mono' | 'seminuevo';

export interface EquipmentModel {
  sku: string;
  brand: 'Katun Arivia' | 'Konica Minolta' | 'Ricoh';
  model: string;
  shortName: string;
  line: EquipmentLine;
  printType: 'Color' | 'Monocromático';
  condition: 'Nuevo' | 'Seminuevo';
  ppm: number;
  specs: string[];
  image: string;
  /** Precio de lista cuando existe (solo C3135 y C4165). */
  price: number | null;
}

const ARIVIA_SPECS_1200 = [
  'Impresión 1200 × 1200 PPP · Escaneo 600 × 600 DPI',
  '128 GB de almacenamiento · 4 GB RAM',
];
const ARIVIA_SPECS_2400 = [
  'Impresión 1200 × 2400 DPI · Escaneo 600 × 600 DPI',
  '128 GB de almacenamiento · 4 GB RAM',
];
const KONICA_SPECS = [
  'Impresión 1200 × 1200 DPI · Escaneo 600 × 600 DPI',
  '8 GB RAM · 250 GB SSD',
];

const katunPrice = (sku: string) => KATUN_CATALOG.find((p) => p.sku === sku)?.price ?? null;

export const EQUIPMENT: EquipmentModel[] = [
  // Arivia a color
  { sku: 'ARIVIA-C2125', brand: 'Katun Arivia', model: 'C2125', shortName: 'Katun Arivia C2125', line: 'arivia-color', printType: 'Color', condition: 'Nuevo', ppm: 25, specs: ARIVIA_SPECS_2400, image: '/catalogo/arivia-c2125.webp', price: null },
  { sku: 'ARIVIA-C2130', brand: 'Katun Arivia', model: 'C2130', shortName: 'Katun Arivia C2130', line: 'arivia-color', printType: 'Color', condition: 'Nuevo', ppm: 30, specs: ARIVIA_SPECS_2400, image: '/catalogo/arivia-c2130.webp', price: null },
  { sku: '602K1012', brand: 'Katun Arivia', model: 'C3135', shortName: 'Katun Arivia C3135', line: 'arivia-color', printType: 'Color', condition: 'Nuevo', ppm: 35, specs: ARIVIA_SPECS_2400, image: '/catalogo/arivia-c3135.webp', price: katunPrice('602K1012') },
  { sku: 'ARIVIA-C3145', brand: 'Katun Arivia', model: 'C3145', shortName: 'Katun Arivia C3145', line: 'arivia-color', printType: 'Color', condition: 'Nuevo', ppm: 45, specs: ARIVIA_SPECS_2400, image: '/catalogo/arivia-c3145.webp', price: null },
  { sku: 'ARIVIA-C4155', brand: 'Katun Arivia', model: 'C4155', shortName: 'Katun Arivia C4155', line: 'arivia-color', printType: 'Color', condition: 'Nuevo', ppm: 55, specs: ARIVIA_SPECS_2400, image: '/catalogo/arivia-c4155.webp', price: null },
  { sku: '602K1018', brand: 'Katun Arivia', model: 'C4165', shortName: 'Katun Arivia C4165', line: 'arivia-color', printType: 'Color', condition: 'Nuevo', ppm: 65, specs: ARIVIA_SPECS_2400, image: '/catalogo/arivia-c4165.webp', price: katunPrice('602K1018') },
  // Arivia monocromático
  { sku: 'ARIVIA-M2125', brand: 'Katun Arivia', model: 'M2125', shortName: 'Katun Arivia M2125', line: 'arivia-mono', printType: 'Monocromático', condition: 'Nuevo', ppm: 25, specs: ARIVIA_SPECS_1200, image: '/catalogo/arivia-m2125.webp', price: null },
  { sku: 'ARIVIA-M2130', brand: 'Katun Arivia', model: 'M2130', shortName: 'Katun Arivia M2130', line: 'arivia-mono', printType: 'Monocromático', condition: 'Nuevo', ppm: 30, specs: ARIVIA_SPECS_1200, image: '/catalogo/arivia-m2130.webp', price: null },
  { sku: 'ARIVIA-M3135', brand: 'Katun Arivia', model: 'M3135', shortName: 'Katun Arivia M3135', line: 'arivia-mono', printType: 'Monocromático', condition: 'Nuevo', ppm: 35, specs: ARIVIA_SPECS_1200, image: '/catalogo/arivia-m3135.webp', price: null },
  { sku: 'ARIVIA-3145', brand: 'Katun Arivia', model: '3145', shortName: 'Katun Arivia 3145', line: 'arivia-mono', printType: 'Monocromático', condition: 'Nuevo', ppm: 45, specs: ['Desempeño ideal para entornos de alto volumen', ...ARIVIA_SPECS_2400], image: '/catalogo/arivia-3145.webp', price: null },
  { sku: 'ARIVIA-4155', brand: 'Katun Arivia', model: '4155', shortName: 'Katun Arivia 4155', line: 'arivia-mono', printType: 'Monocromático', condition: 'Nuevo', ppm: 55, specs: ['Mayor velocidad para grandes resultados', ...ARIVIA_SPECS_2400], image: '/catalogo/arivia-4155.webp', price: null },
  // Seminuevos
  { sku: 'KM-C250I', brand: 'Konica Minolta', model: 'bizhub C250i', shortName: 'Konica Minolta bizhub C250i', line: 'seminuevo', printType: 'Color', condition: 'Seminuevo', ppm: 25, specs: ['Imprime, copia y escanea a color', ...KONICA_SPECS], image: '/catalogo/konica-c250i.webp', price: null },
  { sku: 'KM-C300I', brand: 'Konica Minolta', model: 'bizhub C300i', shortName: 'Konica Minolta bizhub C300i', line: 'seminuevo', printType: 'Color', condition: 'Seminuevo', ppm: 30, specs: ['Imprime, copia y escanea a color', ...KONICA_SPECS], image: '/catalogo/konica-c300i.webp', price: null },
  { sku: 'KM-C360I', brand: 'Konica Minolta', model: 'bizhub C360i', shortName: 'Konica Minolta bizhub C360i', line: 'seminuevo', printType: 'Color', condition: 'Seminuevo', ppm: 36, specs: ['Imprime, copia y escanea a color', ...KONICA_SPECS], image: '/catalogo/konica-c360i.webp', price: null },
  { sku: 'KM-300I', brand: 'Konica Minolta', model: 'bizhub 300i', shortName: 'Konica Minolta bizhub 300i', line: 'seminuevo', printType: 'Monocromático', condition: 'Seminuevo', ppm: 30, specs: ['Eficiencia y confiabilidad para tu oficina', ...KONICA_SPECS], image: '/catalogo/konica-300i.webp', price: null },
  { sku: 'KM-360I', brand: 'Konica Minolta', model: 'bizhub 360i', shortName: 'Konica Minolta bizhub 360i', line: 'seminuevo', printType: 'Monocromático', condition: 'Seminuevo', ppm: 36, specs: ['Mayor rendimiento para grandes volúmenes', ...KONICA_SPECS], image: '/catalogo/konica-360i.webp', price: null },
  { sku: 'RICOH-IM2500', brand: 'Ricoh', model: 'IM 2500', shortName: 'Ricoh IM 2500', line: 'seminuevo', printType: 'Monocromático', condition: 'Seminuevo', ppm: 25, specs: ['Imprime, copia y escanea · Fax opcional', 'Impresión 1200 × 1200 PPP · Hasta 4,700 hojas'], image: '/catalogo/ricoh-im2500.webp', price: null },
  { sku: 'RICOH-IM3000', brand: 'Ricoh', model: 'IM 3000', shortName: 'Ricoh IM 3000', line: 'seminuevo', printType: 'Monocromático', condition: 'Seminuevo', ppm: 30, specs: ['Imprime, copia y escanea · Fax opcional', 'Impresión 1200 × 1200 PPP · Hasta 4,700 hojas'], image: '/catalogo/ricoh-im3000.webp', price: null },
  { sku: 'RICOH-IMC2500', brand: 'Ricoh', model: 'IM C2500', shortName: 'Ricoh IM C2500', line: 'seminuevo', printType: 'Color', condition: 'Seminuevo', ppm: 25, specs: ['Multifunción láser color · Fax opcional', 'Impresión 1200 × 1200 DPI · Hasta 2,300 hojas'], image: '/catalogo/ricoh-imc2500.webp', price: null },
  { sku: 'RICOH-IMC3000', brand: 'Ricoh', model: 'IM C3000', shortName: 'Ricoh IM C3000', line: 'seminuevo', printType: 'Color', condition: 'Seminuevo', ppm: 30, specs: ['Multifunción láser color · Fax', 'Impresión 1200 × 1200 DPI · Hasta 4,700 hojas'], image: '/catalogo/ricoh-imc3000.webp', price: null },
];

export interface SupplyItem {
  sku: string;
  shortName: string;
  model: string;
  colors: string;
}

export interface SupplyGroup {
  id: string;
  title: string;
  kind: 'Tóner' | 'Tinta';
  image: string | null;
  items: SupplyItem[];
}

const supply = (prefix: string, label: string, model: string, colors: string): SupplyItem => ({
  sku: `${prefix}-${model.replace(/[^A-Za-z0-9]+/g, '')}`,
  shortName: `${label} ${model}`,
  model,
  colors,
});

export const SUPPLY_GROUPS: SupplyGroup[] = [
  {
    id: 'hp', title: 'HP · tóner genérico', kind: 'Tóner', image: null,
    items: [
      supply('HP', 'Tóner genérico HP', '85A', 'Negro'),
      supply('HP', 'Tóner genérico HP', 'CF283A (83A)', 'Negro'),
      supply('HP', 'Tóner genérico HP', 'W1500A (150A)', 'Negro'),
      supply('HP', 'Tóner genérico HP', 'CF279A (79A)', 'Negro'),
      supply('HP', 'Tóner genérico HP', 'CE505A (05A)', 'Negro'),
    ],
  },
  {
    id: 'samsung-kyocera', title: 'Samsung y Kyocera · tóner genérico', kind: 'Tóner', image: null,
    items: [
      supply('SAMSUNG', 'Tóner genérico Samsung', '111L', 'Negro'),
      supply('KYOCERA', 'Tóner genérico', 'MA4000', 'Negro'),
      supply('KYOCERA', 'Tóner genérico', 'MA4500', 'Negro'),
    ],
  },
  {
    id: 'ricoh', title: 'Ricoh · tóner', kind: 'Tóner', image: '/catalogo/toner-ricoh-c3003.webp',
    items: [
      supply('RICOH', 'Tóner Ricoh', 'MP C2003 / C2004', 'Negro, cian, magenta y amarillo'),
      supply('RICOH', 'Tóner Ricoh', 'MP C3003 / C3004', 'Negro, cian, magenta y amarillo'),
      supply('RICOH', 'Tóner Ricoh', 'MP 2555 / 3055', 'Negro'),
    ],
  },
  {
    id: 'konica', title: 'Konica Minolta · tóner', kind: 'Tóner', image: '/catalogo/toner-konica-c250i.webp',
    items: [supply('KM', 'Tóner Konica Minolta', 'bizhub C250i', 'Negro, cian, magenta y amarillo')],
  },
  {
    id: 'canon-brother', title: 'Canon y Brother · tintas', kind: 'Tinta', image: '/catalogo/tinta-canon.webp',
    items: [
      supply('CANON', 'Tinta Canon', 'GI-190', 'Negro, cian, magenta y amarillo'),
      supply('CANON', 'Tinta Canon', 'GI-11', 'Negro, cian, magenta y amarillo'),
      supply('BROTHER', 'Tinta Brother', 'BT6001', 'Negro'),
      supply('BROTHER', 'Tinta Brother', 'BT5001', 'Cian, magenta y amarillo'),
    ],
  },
  {
    id: 'epson', title: 'Epson EcoTank · tintas', kind: 'Tinta', image: '/catalogo/tinta-epson-4.webp',
    items: [
      supply('EPSON', 'Tinta Epson', '664', 'Línea de 4 colores'),
      supply('EPSON', 'Tinta Epson', '544', 'Línea de 4 colores'),
      supply('EPSON', 'Tinta Epson', '504', 'Línea de 4 colores'),
      supply('EPSON', 'Tinta Epson', '673', 'Línea de 6 colores (incluye cian y magenta claro)'),
    ],
  },
];

export interface QuoteProduct {
  sku: string;
  shortName: string;
  price: number | null;
}

const QUOTE_INDEX = new Map<string, QuoteProduct>();
for (const p of KATUN_CATALOG) QUOTE_INDEX.set(p.sku, { sku: p.sku, shortName: p.shortName, price: p.price });
for (const e of EQUIPMENT) if (!QUOTE_INDEX.has(e.sku)) QUOTE_INDEX.set(e.sku, { sku: e.sku, shortName: e.shortName, price: e.price });
for (const g of SUPPLY_GROUPS) for (const i of g.items) QUOTE_INDEX.set(i.sku, { sku: i.sku, shortName: i.shortName, price: null });

export function findQuoteProduct(sku: string): QuoteProduct | undefined {
  return QUOTE_INDEX.get(sku);
}
