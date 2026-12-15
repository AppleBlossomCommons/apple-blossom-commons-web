"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

/**
 * Sections that moved off /plan. The part after "#" never reaches the server, so next.config.ts
 * can't redirect old links like /plan#village; this does it in the browser. Since Dec 14, 2026 they
 * all live on Our Vision (/vision), where components/vision/OldPlanLinks.tsx maps any id that changed.
 * It also catches visitors whose browsers cached the old permanent redirects
 * (/connected-community → /plan#care-close-by, /chelan → /plan#why-chelan).
 */
const moved: Record<string, string> = {
  "life-plan": "/vision",
  "heritage-grove": "/districts/heritage-grove",
  "care-close-by": "/vision",
  village: "/vision",
  walking: "/vision",
  outdoors: "/vision",
  "why-chelan": "/vision",
  vision: "/vision",
  fits: "/vision",
  "guiding-ideas": "/vision",
};

export function MovedSections() {
  const router = useRouter();
  useEffect(() => {
    const id = window.location.hash.slice(1);
    const page = moved[id];
    if (page) router.replace(`${page}#${id}`);
  }, [router]);
  return null;
}
