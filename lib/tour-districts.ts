import georef from "@/data/plan-georeference.json";
import { districts } from "@/lib/districts";
import type { LatLng } from "@/lib/tour-core";

/*
 * The ten districts placed on the Site Tour's satellite map. Shapes come from
 * data/district-geometry-v1.json and names and colors from data/districts.json (through
 * lib/districts), moved onto the map with the fit in data/plan-georeference.json (accurate to
 * about 5 m). Import from server components only: the page passes the result to the client.
 */

/** A painted area drawn over its district, as on the masterplan (Apple Blossom Residence's lawns, Summit's pond). */
export type MapZone = { color: string; polys: LatLng[][] };

export type MapDistrict = {
  n: number;
  name: string;
  color: string;
  polys: LatLng[][];
  zones: MapZone[];
  /** Where the district's number sits (Summit has two). */
  labels: LatLng[];
};

const [latA, latB, latC] = georef.affine.lat;
const [lngA, lngB, lngC] = georef.affine.lng;
const [frameW, frameH] = georef.sheet.planFrame;

/** Sheet pixels to map coordinates, rounded to about 10 cm. */
function sheetToLatLng(sx: number, sy: number): LatLng {
  const r = (v: number) => Math.round(v * 1e6) / 1e6;
  return [r(latA * sx + latB * sy + latC), r(lngA * sx + lngB * sy + lngC)];
}

/**
 * A polygon point as stored (origin at the center, y pointing up) to the map. The georeference
 * note gives the rule: plan frame px = [x + 511.5, 347 − y], and sheet px = 2 × plan frame px.
 */
const polyPoint = ([x, y]: [number, number]) => sheetToLatLng(2 * (x + frameW / 2), 2 * (frameH / 2 - y));

/** Label points are stored as [x, z] with z already pointing down the sheet (see lib/districts). */
const labelPoint = ([x, z]: [number, number]) => sheetToLatLng(2 * (x + frameW / 2), 2 * (z + frameH / 2));

export const mapDistricts: MapDistrict[] = districts.map((d) => ({
  n: d.n,
  name: d.name,
  color: d.color,
  polys: d.polys.map((p) => p.map(polyPoint)),
  zones: d.zones.map((z) => ({ color: z.color, polys: z.polys.map((p) => p.map(polyPoint)) })),
  labels: d.labels.map(labelPoint),
}));
