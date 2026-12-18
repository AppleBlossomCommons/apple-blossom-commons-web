import type { StaticImageData } from "next/image";
import wineCore from "@/public/images/districts/wine-village-map-core.webp";
import wineOverview from "@/public/images/districts/wine-village-map-overview.webp";
import wellnessMap from "@/public/images/districts/wellness-district-map.webp";
import orchardGroveMap from "@/public/images/districts/orchard-grove-map.webp";
import heritageOverview from "@/public/images/districts/heritage-grove-map-overview.webp";
import heritageCore from "@/public/images/districts/heritage-grove-map-core.webp";

/**
 * Images for `masterplanMaps` in data/districts.json, by district slug and map id. They are cut from
 * the masterplan PDF by scripts/plan/district-sheet/masterplan-maps.py (map panel only: no title,
 * legend or logo).
 */
const images: Record<string, StaticImageData> = {
  "wine-village/overview": wineOverview,
  "wine-village/core": wineCore,
  "wellness-district/overview": wellnessMap,
  "orchard-grove/overview": orchardGroveMap,
  "heritage-grove/overview": heritageOverview,
  "heritage-grove/core": heritageCore,
};

export function masterplanMapImage(slug: string, id: string): StaticImageData | undefined {
  return images[`${slug}/${id}`];
}
