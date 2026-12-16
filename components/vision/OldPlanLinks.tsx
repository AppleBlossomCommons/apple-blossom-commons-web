"use client";

import { useEffect } from "react";

/**
 * Sections of the retired Plan story pages (/plan/neighborhoods, /plan/village-and-chelan) and of
 * the old Plan overview whose place on Our Vision has a different id, and Our Vision's own renamed
 * chapters. next.config.ts and
 * components/plan/MovedSections.tsx send them here, and this moves the #part to the matching
 * chapter. Ids that stayed the same (#life-plan, #village, #why-chelan) need nothing.
 */
const renamed: Record<string, string> = {
  "care-close-by": "nearby",
  technology: "a-day-in-the-life",
  "why-life-plan": "who-is-it-for",
  vision: "the-vision",
  fits: "what-is-planned",
  "guiding-ideas": "how-will-it-grow",
  // The chapter's address until Dec 15, 2026, when "What comes first?" became "How will it grow?".
  "what-comes-first": "how-will-it-grow",
  // Sections taken off Our Vision on Dec 15, 2026: send them to their chapter.
  walking: "what-is-planned",
  outdoors: "what-is-planned",
  map: "what-is-planned",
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
