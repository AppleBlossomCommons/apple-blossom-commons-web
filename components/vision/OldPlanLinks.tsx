"use client";

import { useEffect } from "react";

/**
 * Old addresses inside Our Vision, sent to the section that covers the same ground now: sections of
 * the retired Plan story pages, and Our Vision's own sections before Dec 22, 2026, when the page was
 * rebuilt in the words of Andy's Complete Developer Vision. next.config.ts and
 * components/plan/MovedSections.tsx send the old pages here. Chapter ids (#why-chelan,
 * #a-day-in-the-life…) stayed the same and need nothing.
 */
const renamed: Record<string, string> = {
  nearby: "healthcare",
  "care-close-by": "healthcare",
  technology: "technology-assisted-living",
  "life-plan": "aging-in-place",
  "why-life-plan": "aging-in-place",
  vision: "the-vision",
  fits: "what-is-planned",
  map: "what-is-planned",
  village: "chelan-wine-village",
  walking: "walkable-green",
  outdoors: "healthy-living",
  "guiding-ideas": "how-will-it-grow",
  "what-comes-first": "how-will-it-grow",
};

export function OldPlanLinks() {
  useEffect(() => {
    const to = renamed[window.location.hash.slice(1)];
    const el = to && document.getElementById(to);
    if (!el) return;
    history.replaceState(null, "", `#${to}`);
    el.scrollIntoView({ block: "start" });
  }, []);
  return null;
}
