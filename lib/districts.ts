import districtData from "@/data/districts.json";
import geometryData from "@/data/district-geometry-v1.json";
import sourceData from "@/data/sources.json";

export type DistrictFamily = "residential" | "senior" | "commercial" | "civic" | "parks";
export type DistrictKey =
  | "wine"
  | "wellness"
  | "orchardgrove"
  | "heritage"
  | "abr"
  | "harvest"
  | "summit"
  | "discovery"
  | "preserve"
  | "hotel";

type Point = [number, number];

/**
 * A named place or idea from the July 2026 masterplan, shown under "What's planned here"
 * (docs/11-plan-and-districts-content.md). A text ending in "(concept)" shows that word muted.
 */
export type Place = { name: string; text: string };

/**
 * A map cut from one of the masterplan's district sheets, with its legend as text (owner decision,
 * Dec 15, 2026; see `masterplanMaps` in districts.json's _meta). `numbered[i]` is the place marked
 * with the circled number i + 1 on the map; `areas` are legend lines without a number. The image is
 * found by district slug and `id` in lib/district-maps.ts.
 * `intro` (optional) is the sheet's lead text, shown above the legend; `groups` (optional) are headed
 * lists from the sheet, such as Heritage Grove's club house amenities (page 10). A legend line with an
 * empty `text` shows its name alone.
 */
export type MasterplanGroup = { name: string; intro?: string; items: string[] };
export type MasterplanMap = {
  id: string;
  title: string;
  alt: string;
  intro?: string;
  areas: Place[];
  numbered: Place[];
  groups?: MasterplanGroup[];
};

/**
 * A headed list with one picture, shown instead of "What's planned here" (owner request, Dec 18,
 * 2026; Discovery Commons, from page 18 of the July 16, 2026 masterplan). The picture is found by
 * `image` in lib/district-feature.ts. The district's `places` still feed The Plan page.
 */
export type DistrictFeature = { title: string; items: Place[]; image: string; alt: string };

/**
 * A painted area inside a district, in another color, as on the July 2026 masterplan: Apple Blossom
 * Residence's green edge and lawns, Summit Recreation Park's green southern park and its pond. Drawn
 * over the district's own color, in list order, with no outline of its own. The color comes from
 * districts.json and the shapes from the geometry file's `zones`, matched by `key`.
 */
export type Zone = { key: string; label: string; color: string; polys: Point[][] };

/** Public fields only. `internalNotes` in districts.json must never reach a page. */
export type District = {
  key: DistrictKey;
  n: number;
  slug: string;
  code: string;
  name: string;
  family: DistrictFamily;
  familyLabel: string;
  color: string;
  summary: string;
  /**
   * The district's line from the legend on page 3 of the July 2026 masterplan PDF, approved by Andy
   * word for word (owner decision, Dec 12, 2026). The Plan page shows it beside the district map.
   */
  sheetDescription: string;
  publicFacts: string[];
  /**
   * The `publicFacts` lines the district page's "At a glance" shows: figures, location and status.
   * Lines that only name a place are left to "What's planned here". May be empty.
   */
  glanceFacts: string[];
  places: Place[];
  /**
   * Places whose photos join the mini-map in the hero's slideshow (owner request, Dec 16, 2026), in
   * order. Each must name one of `places`. May be empty: the hero then shows the mini-map alone.
   */
  heroPlaces: string[];
  /** Maps from the masterplan's district sheets, shown above "What's planned here". May be empty. */
  masterplanMaps: MasterplanMap[];
  /** Shown in place of "What's planned here" when present. */
  feature?: DistrictFeature;
  status: string;
  /**
   * Polygons as stored in the geometry file: pixels of the source sheet, origin at the
   * center, y pointing UP (y = 347 − pixel_y). The 3D model uses them as stored; SVG must
   * negate y (see polyToPath).
   */
  polys: Point[][];
  /**
   * Roundel positions (Summit has two), stored as [x, z] for the 3D model. z points DOWN
   * the sheet, so these are already SVG coordinates and are used as stored in both views.
   */
  labels: Point[];
  /** Painted areas, drawn over `color` in this order. Empty for most districts. */
  zones: Zone[];
};

const families = districtData._meta.families as Record<DistrictFamily, { label: string }>;
const geometry = geometryData as unknown as {
  size: [number, number];
  polys: Record<DistrictKey, Point[][]>;
  labels: Record<DistrictKey, Point[]>;
  zones?: Partial<Record<DistrictKey, { key: string; polys: Point[][] }[]>>;
};

type ZoneColor = { key: string; label: string; color: string };

/** Pairs each zone's color (districts.json) with its shapes (geometry file), and fails loudly on a mismatch. */
function zonesFor(key: DistrictKey, colors: ZoneColor[] | undefined): Zone[] {
  const shapes = geometry.zones?.[key] ?? [];
  const list = colors ?? [];
  if (shapes.length !== list.length) {
    throw new Error(`District "${key}": ${list.length} zone colors in districts.json but ${shapes.length} zone shapes in the geometry file`);
  }
  return list.map((z) => {
    const shape = shapes.find((s) => s.key === z.key);
    if (!shape) throw new Error(`District "${key}": zone "${z.key}" has no shapes in the geometry file`);
    return { ...z, polys: shape.polys };
  });
}

/**
 * Each `glanceFacts` line must match a `publicFacts` line word for word, so a figure has one
 * source: change it in both places or the build fails here.
 */
function glanceFor(key: DistrictKey, publicFacts: string[], glance: string[]): string[] {
  for (const line of glance) {
    if (!publicFacts.includes(line)) {
      throw new Error(`District "${key}": glanceFacts line "${line}" is not one of its publicFacts in districts.json`);
    }
  }
  return glance;
}

/**
 * Home counts (`homeCounts` in districts.json, Dec 17, 2026; Orchard Grove, Apple Blossom Residence and Harvest Crossing): each count is
 * stored once, with its source, and filled into `{homes.<type>}` in the district's publicFacts,
 * glanceFacts and places. A placeholder with no count, or one left over, fails the build.
 */
type HomeCounts = Record<string, number | string>;

function fillHomes(key: DistrictKey, text: string, counts: HomeCounts | undefined): string {
  const filled = text.replace(/\{homes\.([a-z]+)\}/g, (_, type: string) => {
    const n = counts?.[type];
    if (typeof n !== "number") throw new Error(`District "${key}": "{homes.${type}}" has no number in its homeCounts in districts.json`);
    return String(n);
  });
  if (/[{}]/.test(filled)) throw new Error(`District "${key}": unfilled placeholder in "${text}"`);
  return filled;
}

function homes(d: unknown): HomeCounts | undefined {
  return (d as { homeCounts?: HomeCounts }).homeCounts;
}

/** `heroPlaces` must each name one of the district's places, so a typo fails the build. */
function heroPlacesFor(key: DistrictKey, places: Place[], names: string[]): string[] {
  for (const name of names) {
    if (!places.some((p) => p.name === name)) {
      throw new Error(`District "${key}": heroPlaces "${name}" is not one of its places in districts.json`);
    }
  }
  return names;
}

export const PLAN_SIZE = geometry.size;
export const PLAN_VIEWBOX = `${-PLAN_SIZE[0] / 2} ${-PLAN_SIZE[1] / 2} ${PLAN_SIZE[0]} ${PLAN_SIZE[1]}`;

export const districts: District[] = districtData.districts.map((d) => {
  const key = d.key as DistrictKey;
  const family = d.family as DistrictFamily;
  return {
    key,
    n: d.n,
    slug: d.slug,
    code: d.code,
    name: d.name,
    family,
    familyLabel: families[family].label,
    color: d.color,
    summary: d.summary,
    sheetDescription: d.sheetDescription,
    publicFacts: d.publicFacts.map((f) => fillHomes(key, f, homes(d))),
    glanceFacts: glanceFor(key, d.publicFacts, d.glanceFacts).map((f) => fillHomes(key, f, homes(d))),
    places: d.places.map((p) => ({ ...p, text: fillHomes(key, p.text, homes(d)) })),
    heroPlaces: heroPlacesFor(key, d.places, (d as { heroPlaces?: string[] }).heroPlaces ?? []),
    masterplanMaps: (d as { masterplanMaps?: MasterplanMap[] }).masterplanMaps ?? [],
    feature: (d as { feature?: DistrictFeature }).feature,
    status: d.status,
    polys: geometry.polys[key],
    labels: geometry.labels[key],
    zones: zonesFor(key, (d as { zones?: ZoneColor[] }).zones),
  };
});

export function getDistrict(slug: string) {
  return districts.find((d) => d.slug === slug);
}

export function getDistrictByKey(key: DistrictKey) {
  const district = districts.find((d) => d.key === key);
  if (!district) throw new Error(`No district with key "${key}" in data/districts.json`);
  return district;
}

/**
 * Splits a trailing "(concept)" off a place's text, so it can be shown in the muted style
 * instead of in brackets (docs/11, section 2.1).
 */
export function splitConcept(text: string): { text: string; concept: boolean } {
  const match = text.match(/^([\s\S]*?)\s*\(concept\)\s*$/);
  return match ? { text: match[1], concept: true } : { text, concept: false };
}

/** Note under every section that names masterplan places (docs/11, section 1.9). */
export const CONCEPT_NOTE =
  "Names and places are ideas from the July 2026 masterplan. They're planning concepts and will change as the plan is refined.";

export const familyOrder: DistrictFamily[] = ["residential", "senior", "commercial", "civic", "parks"];

/**
 * SVG path for one stored polygon. The geometry's y points up and SVG's y points down,
 * so every point [x, y] is drawn at (x, −y) (fix brief, Fix 1). Never flip the group instead.
 */
export function polyToPath(poly: Point[]) {
  return "M" + poly.map(([x, y]) => `${x},${-y}`).join("L") + "Z";
}

export type Source = {
  label: string;
  shortLabel: string;
  /** Date as written on the chip; null means the date is not confirmed and the chip leaves it out. */
  dateLabel: string | null;
  title: string;
  date: string | null;
  geography: string;
  method: string;
  tier: string;
  access: string;
  url: string | null;
};

export const sources = sourceData.sources as Record<string, Source>;
export type SourceId = keyof typeof sourceData.sources;

export const PLAN_DISCLAIMER =
  "Illustrative interpretation of the July 2026 masterplan. Not a survey or final design.";

/** Label for the 3D model (approved homepage mockup; fix brief, Fix 3). */
export const PLAN_DISCLAIMER_3D =
  "Illustrative 3D interpretation of the July 2026 masterplan. Not a survey or final design.";

/** What the header's Districts menu needs: number, slug, name and color, in legend order. */
export type DistrictNavItem = Pick<District, "n" | "slug" | "name" | "color">;

export function districtNavItems(): DistrictNavItem[] {
  return districts.map(({ n, slug, name, color }) => ({ n, slug, name, color }));
}
