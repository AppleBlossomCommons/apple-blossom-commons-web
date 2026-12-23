import type { Metadata } from "next";
import { MovedSections } from "@/components/plan/MovedSections";
import { HomeMap } from "@/components/home/HomeMap";
import { DistrictSheet } from "@/components/plan/DistrictSheet";
import { DoorwayCards, type Doorway } from "@/components/site/DoorwayCards";
import { talkDoorways } from "@/lib/doorways";
import { PLAN_ANDY_BOUNDS, PLAN_SHEET } from "@/lib/district-image";
import andyMap from "@/public/plan/districts-sheet-andy.webp";
import { PLAN_DISCLAIMER, PLAN_DISCLAIMER_3D, PLAN_VIEWBOX } from "@/lib/districts";
import { VISION_OPENING } from "@/lib/developer-vision";
import { planDistricts } from "@/lib/plan-props";

export const metadata: Metadata = {
  title: "The Plan",
  description:
    "The ten districts of Apple Blossom Commons on the masterplan map, a long-range plan near Lake Chelan meant to grow slowly, one neighborhood at a time.",
};

const readTheVision: Doorway = {
  href: "/vision",
  title: "Read our vision.",
  // The subhead of Andy's Complete Developer Vision, word for word.
  text: VISION_OPENING.subhead,
  cta: "Our Vision",
  fill: "#FFF2B3",
};

/**
 * The Plan: the ten districts on Andy's district map (page 3 of the masterplan PDF), with the
 * legend beside it; each district opens its page.
 *
 * Dec 14, 2026 (Andy's feedback): "The Plan" in the header is now the district menu (it was
 * "Districts"), and this page is its overview. The story sections that followed the map (the
 * overview line, A different kind of retirement, How it fits together, What guides the plan) were
 * removed: the Our Vision page tells that story in the Vision Book's words. The two story pages
 * (/plan/neighborhoods, /plan/village-and-chelan) were folded into Our Vision and redirect there
 * (next.config.ts); MovedSections forwards old /plan#… links.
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
          // One framing line above the map: growth is phased (CLAUDE.md, Tone).
          lede: "A long-range plan near Lake Chelan, meant to grow slowly, one neighborhood at a time.",
        }}
      />
      {/* "Ten neighborhoods, one plan", the 3D map from the old Home page, under Andy's district map
          (owner request, Dec 16, 2026). The sheet above stays the map "Back to the map" returns to. */}
      <HomeMap
        districts={planDistricts()}
        viewBox={PLAN_VIEWBOX}
        imageHref={PLAN_SHEET}
        disclaimer={PLAN_DISCLAIMER_3D}
        id="neighborhoods"
        card
        handlesReturn={false}
      />
      <DoorwayCards doorways={[readTheVision, ...talkDoorways]} heading={{ id: "more-title", title: "Where to go next" }} />
    </>
  );
}
