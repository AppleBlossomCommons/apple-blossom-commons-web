import type { StaticImageData } from "next/image";
import wineCore from "@/public/images/districts/wine-village-map-core.webp";
import wineOverview from "@/public/images/districts/wine-village-map-overview.webp";
import wellnessMap from "@/public/images/districts/wellness-district-map.webp";
import orchardGroveMap from "@/public/images/districts/orchard-grove-map.webp";
import heritageOverview from "@/public/images/districts/heritage-grove-map-overview.webp";
import heritageCore from "@/public/images/districts/heritage-grove-map-core.webp";
import residenceMap from "@/public/images/districts/apple-blossom-residence-map.webp";
import harvestMap from "@/public/images/districts/harvest-crossing-map.webp";
import summitMap from "@/public/images/districts/summit-recreation-park-map.webp";
import discoveryMap from "@/public/images/districts/discovery-commons-map.webp";
import preserveMap from "@/public/images/districts/orchard-preserve-map.webp";
import hotelMap from "@/public/images/districts/grand-orchard-hotel-map.webp";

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
  "apple-blossom-residence/overview": residenceMap,
  "harvest-crossing/overview": harvestMap,
  "summit-recreation-park/overview": summitMap,
  "discovery-commons/overview": discoveryMap,
  "orchard-preserve/overview": preserveMap,
  "grand-orchard-hotel/overview": hotelMap,
};

export function masterplanMapImage(slug: string, id: string): StaticImageData | undefined {
  return images[`${slug}/${id}`];
}
