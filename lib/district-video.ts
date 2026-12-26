import type { StaticImageData } from "next/image";
import summitStill from "@/public/images/districts/summit-recreation-park-still.jpg";
import residenceStill from "@/public/images/districts/apple-blossom-residence-still.jpg";
import hotelStill from "@/public/images/districts/grand-orchard-hotel-still.jpg";
import wineStill from "@/public/images/districts/wine-village-still.jpg";
import wellnessStill from "@/public/images/districts/wellness-district-still.jpg";
import preserveStill from "@/public/images/districts/orchard-preserve-still.jpg";
import discoveryStill from "@/public/images/districts/discovery-commons-still.jpg";
import harvestStill from "@/public/images/districts/harvest-crossing-still.jpg";
import orchardGroveCottages from "@/public/images/plan/orchard-cottage-homes.webp";
import heritageStill from "@/public/images/districts/heritage-grove-still.jpg";

/**
 * District hero drone clips. The clips are never committed: scripts/district-videos/prepare.mjs
 * makes them (and the committed first-frame stills), and scripts/district-videos/upload.mjs puts
 * them on Vercel Blob and prints the address for NEXT_PUBLIC_DISTRICT_VIDEO_BASE_URL.
 *
 * In development, with the variable unset, the dev server serves the prepared local copies.
 * With no address at all, the hero shows the still image only.
 */
const stills: Record<string, StaticImageData> = {
  "summit-recreation-park": summitStill,
  "apple-blossom-residence": residenceStill,
  "grand-orchard-hotel": hotelStill,
  "wine-village": wineStill,
  "wellness-district": wellnessStill,
  "orchard-preserve": preserveStill,
  "discovery-commons": discoveryStill,
  "harvest-crossing": harvestStill,
  "heritage-grove": heritageStill,
};

/**
 * Districts with no clip yet whose hero cycles through photos (components/district/HeroSlideshow.tsx):
 * the photo it opens on, the first of the district's `heroPlaces`. Remove the entry once the clip's
 * still is in `stills`; the clip then takes the hero over by itself.
 */
const photoStills: Record<string, StaticImageData> = {
  "orchard-grove": orchardGroveCottages, // owner, Dec 23, 2026: temporary, until there is a good drone clip
};

/** The picture a district hero opens on, for the page transition; undefined when it is a flat color. */
export function districtHeroStill(slug: string): StaticImageData | undefined {
  return stills[slug] ?? photoStills[slug];
}

/**
 * Bump a clip's version after re-uploading it: upload.mjs keeps the same address and browsers may
 * keep a copy for 30 days, so the version changes the address they ask for.
 */
const versions: Record<string, number> = {
  "summit-recreation-park": 4, // Dec 18, 2026: brighter fill, no floating name label (v3, Dec 7: thin borders, fade out to show the ball fields)
  "wine-village": 2, // Dec 15, 2026: brighter fill, no floating name label
  "grand-orchard-hotel": 2, // Dec 18, 2026: brighter fill, no floating name label
  "apple-blossom-residence": 3, // Dec 19, 2026: green edge and lawns painted on (v2, Dec 18: brighter fill, no floating name label, color fades out at the end)
};

/**
 * Second of the clip at which the hero's photos start to take over (components/district/HeroPhotos.tsx):
 * a little before the district's color fades off the land, so the 2.4s hand-over finishes as it
 * goes (owner, Dec 16, 2026: "slightly earlier" than the fade itself). Check it again after
 * re-cutting a clip. Without one, the photos stay in the mini-map card.
 */
const photosAt: Record<string, number> = {
  "wine-village": 12, // v2: the pink fades out from 13.5s to 14.6s; the clip ends at 15.1s
  "wellness-district": 8, // the pink fades out from 9.5s to 10.4s; the clip ends at 15.1s
  "summit-recreation-park": 8, // v4: the color fades out from 9.3s to 9.9s; the clip ends at 15.0s
  "grand-orchard-hotel": 10, // v2: the green fades out from 13.1s and is gone by about 14.3s; the clip ends at 15.1s. Owner, Dec 18: earlier than 12
  "orchard-preserve": 10, // the green fades out from 13.1s and is gone by 15.1s, the clip's end; same timing as the Hotel
  "discovery-commons": 10, // the feature's picture (one, so it stays); the color fades out from 13.1s and is gone by the clip's end at 15.05s, as on the Hotel
  "harvest-crossing": 10, // the color fades out from 13.1s and is gone by the clip's end at 15.05s, as on the Hotel
  "heritage-grove": 10, // the color fades out from 13.1s and is gone by the clip's end at 15.05s, as on the Hotel
  "apple-blossom-residence": 14.5, // v2: the color fades out from 18s to 20s; the clip ends at 20.05s. Owner, Dec 18: earlier than 16.5
};

/**
 * Second of the clip at which the hero's mini-map card fades in, for a clip whose district is painted
 * where the card sits. Before then the card is hidden so the district shows. Without one, the card
 * shows from the start.
 */
const cardAt: Record<string, number> = {
  "discovery-commons": 4, // owner, Dec 19, 2026: the district sits low on the right, under the card
  "heritage-grove": 4, // Dec 21, 2026: same, the district runs under the card
};

/**
 * Districts whose clip has the color painted right beside the hero text: the dark fade behind the text
 * ends just past it (on wide screens), so the color stays bright there. Check the text's contrast
 * before adding one: its longest line must end within 720px.
 */
const shortFade = new Set([
  "heritage-grove", // owner, Dec 21, 2026: overlay "bright and obvious"
]);

/** Districts whose hero photos keep cycling after the last one, instead of it staying (HeroPhotos.tsx). */
const photosLoop = new Set([
  "orchard-preserve", // owner, Dec 19, 2026: "they should cycle"
  // Owner, Dec 19, 2026: every "What's planned here" photo cycles, as on the Preserve.
  "wine-village",
  "wellness-district",
  "apple-blossom-residence",
  "summit-recreation-park",
  "grand-orchard-hotel",
  "harvest-crossing", // Dec 20, 2026: cycles, as on the others
  "heritage-grove", // Dec 21, 2026: cycles, as on the others
]);

const base =
  process.env.NEXT_PUBLIC_DISTRICT_VIDEO_BASE_URL ||
  (process.env.NODE_ENV === "development" ? "/local-video/districts" : "");

export type DistrictVideo = { src: string; still: StaticImageData; photosAt?: number; photosLoop?: boolean; cardAt?: number; shortFade?: boolean };

/** The district's hero clip and still, or undefined when the district has none yet. */
export function districtVideo(slug: string): DistrictVideo | undefined {
  const still = stills[slug];
  if (!still) return undefined;
  const v = versions[slug];
  return { src: base ? `${base}/${slug}.mp4${v ? `?v=${v}` : ""}` : "", still, photosAt: photosAt[slug], photosLoop: photosLoop.has(slug), cardAt: cardAt[slug], shortFade: shortFade.has(slug) };
}
