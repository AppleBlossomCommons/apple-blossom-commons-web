import type { StaticImageData } from "next/image";
import discoveryEducationCenter from "@/public/images/plan/discovery-education-center.webp";

/**
 * Pictures for `feature` in data/districts.json, by its `image` name. Originals are kept in
 * reference/plan-image-originals/.
 */
const images: Record<string, StaticImageData> = {
  "discovery-education-center": discoveryEducationCenter,
};

export function featureImage(name: string): StaticImageData | undefined {
  return images[name];
}
