/** Geometry only; display names come from the dictionary (`places[code]`). */
export type Place = {
  code: string;
  lon: number;
  lat: number;
  dx?: number;
  dy?: number;
  anchor?: "start" | "end";
};

export const HUB: Place = { code: "MNL", lon: 120.98, lat: 14.6 };

export const SOURCES: Place[] = [
  { code: "PAL", lon: 118.74, lat: 9.74 },
  { code: "SUR", lon: 125.49, lat: 9.79 },
  { code: "RXS", lon: 122.75, lat: 11.59 },
  { code: "VAL", lon: 123.25, lat: 9.28 },
  { code: "BCD", lon: 122.95, lat: 10.68 },
  { code: "ISB", lon: 121.97, lat: 6.7 },
];

export const MARKETS: Place[] = [
  { code: "CAN", lon: 113.26, lat: 23.13, dx: -14, anchor: "end" },
  { code: "HKG", lon: 114.17, lat: 22.32, dx: 16, dy: -12 },
  { code: "TPE", lon: 121.56, lat: 25.03, dx: 14 },
  { code: "SGN", lon: 106.63, lat: 10.82, dx: -14, anchor: "end" },
  { code: "KUL", lon: 101.69, lat: 3.14, dx: -14, anchor: "end" },
  { code: "SIN", lon: 103.82, lat: 1.35, dx: -14, dy: 6, anchor: "end" },
];

export type Category = "Fish" | "Mollusks" | "Crustaceans";

export type Product = { id: string; latin: string; category: Category; image: string };

/** `id` keys the dictionary's `species` names and the image file. */
const product = (id: string, latin: string, category: Category): Product => ({
  id,
  latin,
  category,
  image: `/images/products/${id}.webp`,
});

export const PRODUCTS: Product[] = [
  product("coral-grouper", "Epinephelus polyphekadion", "Fish"),
  product("brown-marbled-grouper", "Epinephelus corallicola", "Fish"),
  product("highfin-grouper", "Epinephelus fuscoguttatus", "Fish"),
  product("camouflage-grouper", "Epinephelus maculatus", "Fish"),
  product("leopard-coral-grouper", "Plectropomus leopardus", "Fish"),
  product("asian-swamp-eel", "Monopterus albus", "Fish"),
  product("blood-cockle", "Tegillarca granosa", "Mollusks"),
  product("corrugated-lucine", "Austriella corrugata", "Mollusks"),
  product("undulate-venus", "Paratapes undulatus", "Mollusks"),
  product("crucifix-crab", "Charybdis feriata", "Crustaceans"),
  product("longlegged-spiny-lobster", "Panulirus longipes", "Crustaceans"),
];

export const CATEGORIES = ["all", "Fish", "Mollusks", "Crustaceans"] as const;

export const LICENSE = "LFNCR-PAS-0000-00";//LFNCR-PAS-246-25

/** Equirectangular projection: lon 98–130, lat 0–28 → 1200×760 viewBox (with padding). */
export const project = (lon: number, lat: number): [number, number] => [
  40 + ((lon - 98) / 32) * 1120,
  720 - (lat / 28) * 680,
];

/** Quadratic arc between two places; `bend` pushes the control point sideways. */
export const curve = (a: Place, b: Place, bend: number) => {
  const [x1, y1] = project(a.lon, a.lat);
  const [x2, y2] = project(b.lon, b.lat);
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const dx = x2 - x1;
  const dy = y2 - y1;
  return `M${x1},${y1} Q${mx - dy * bend},${my + dx * bend} ${x2},${y2}`;
};

export const pad2 = (n: number) => String(n).padStart(2, "0");
