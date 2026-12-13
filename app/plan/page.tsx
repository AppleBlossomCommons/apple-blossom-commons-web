import type { Metadata } from "next";
import { MovedSections } from "@/components/plan/MovedSections";
import { DistrictSheet } from "@/components/plan/DistrictSheet";
import { GuidingIdeas } from "@/components/plan/PlanPlaceSections";
import { Vision } from "@/components/plan/PlanVisionSections";
import { FitsTogether, PlanIntro } from "@/components/plan/PlanSections";
import { DoorwayCards, type Doorway } from "@/components/site/DoorwayCards";
import { talkDoorways } from "@/lib/doorways";
import { PLAN_ANDY_BOUNDS } from "@/lib/district-image";
import andyMap from "@/public/plan/districts-sheet-andy.webp";
import { PLAN_DISCLAIMER } from "@/lib/districts";
import { planDistricts } from "@/lib/plan-props";

export const metadata: Metadata = {
  title: "The Plan",
  description:
    "A long-range plan near Lake Chelan for a different kind of retirement: homes for every stage of life, care a short walk away, technology that supports people, and a small village at the center.",
};

const morePlan: Doorway[] = [
  {
    href: "/plan/neighborhoods",
    title: "Neighborhoods for a lifetime.",
    text: "Homes for every stage of life, Heritage Grove, and how care and technology are planned close to home.",
    cta: "See the homes",
    fill: "#ECE7FC",
  },
  {
    href: "/plan/village-and-chelan",
    title: "The Village and Chelan.",
    text: "The village at the center, a neighborhood designed for walking, parks and trails, and why Chelan.",
    cta: "See the village",
    fill: "#EAF6CF",
  },
];

/**
 * The Plan: overview (split Nov 19, 2026; see docs/02-sitemap.md). It keeps the opening of the
 * docs/14 order (hero, intro, A different kind of retirement, the map, How it fits together) and What
 * guides the plan. Since Dec 12, 2026 the hero is Andy's district map and legend (page 3 of the
 * masterplan PDF); the 3D explorer that opened the page before is archived
 * (components/plan/PlanExplorer.tsx). Life Plan, Heritage Grove and Care moved to
 * /plan/neighborhoods; the village, walking, parks and Why Chelan moved to /plan/village-and-chelan.
 */
export default function PlanPage() {
  return (
    <>
      <MovedSections />
      {/* Page 3 of the masterplan PDF, rebuilt as the page's opening (owner decision, Dec 12, 2026:
          option B). It replaced the 3D explorer, which is archived (owner decision, same day). */}
      <DistrictSheet
        districts={planDistricts()}
        image={andyMap}
        bounds={PLAN_ANDY_BOUNDS}
        disclaimer={PLAN_DISCLAIMER}
        hero={{
          id: "plan-title",
          title: "The plan",
          // One framing line above the map: growth is phased (CLAUDE.md, Tone). The old "Choose a district"
          // instruction was dropped with the 3D explorer (owner decision, Dec 12, 2026).
          lede: "A long-range plan near Lake Chelan, meant to grow slowly, one neighborhood at a time.",
        }}
      />
      <PlanIntro />
      <Vision />
      <FitsTogether />
      <GuidingIdeas />
      <DoorwayCards doorways={[...morePlan, ...talkDoorways]} heading={{ id: "more-title", title: "Where to go next" }} />
    </>
  );
}
