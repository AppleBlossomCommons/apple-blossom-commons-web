import type { StaticImageData } from "next/image";
import summitStill from "@/public/images/districts/summit-recreation-park-still.jpg";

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
};

const base =
  process.env.NEXT_PUBLIC_DISTRICT_VIDEO_BASE_URL ||
  (process.env.NODE_ENV === "development" ? "/local-video/districts" : "");

export type DistrictVideo = { src: string; still: StaticImageData };

/** The district's hero clip and still, or undefined when the district has none yet. */
export function districtVideo(slug: string): DistrictVideo | undefined {
  const still = stills[slug];
  if (!still) return undefined;
  return { src: base ? `${base}/${slug}.mp4` : "", still };
}
