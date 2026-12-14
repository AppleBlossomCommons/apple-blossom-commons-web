import { preload } from "react-dom";
import { CloseToWhatMatters } from "@/components/home/CloseToWhatMatters";
import { DayInTheLife } from "@/components/home/DayInTheLife";
import { Hero } from "@/components/home/Hero";
import { HomeIntro } from "@/components/home/HomeIntro";
import { HomeMap } from "@/components/home/HomeMap";
import { PhotoSteps } from "@/components/home/PhotoSteps";
import { PlanNotPromise } from "@/components/home/PlanNotPromise";
import { TourTeaser } from "@/components/home/TourTeaser";
import { WhyItExists } from "@/components/home/WhyItExists";
import { StackSection } from "@/components/motion/StackSection";
import { DoorwayCards } from "@/components/site/DoorwayCards";
import { PLAN_SHEET } from "@/lib/district-image";
import { PLAN_DISCLAIMER, PLAN_VIEWBOX } from "@/lib/districts";
import { planDistricts } from "@/lib/plan-props";

/**
 * Home (docs/10-content-v2.md, "Home"; Phase 1 handoff, Home). The hospital-campus section,
 * migration evidence, key facts and partner band moved off Home in the content pack; their
 * components stay in components/home for The Plan and Partner with Us.
 *
 * Stacked sheets (owner request, Nov 20, 2026, after villiers.ai): pinned sections hold still once
 * fully in view, and the next one slides up over them. The map isn't pinned, because the district
 * dive measures it on screen and the 3D model shouldn't keep drawing under other sections.
 * From the map on, sections scroll normally (owner request, Nov 21, 2026, to avoid visual fatigue).
 * The tour and doorways still go through StackSection, unpinned, so they paint over the pinned
 * photo steps. "What makes it different" was removed the same day: it repeated the hero and photos.
 *
 * Vision Book rebuild (owner decision, Dec 13, 2026; docs/17-vision-book-content.md): "Why Apple
 * Blossom Commons" is a new sheet over the hero (later the same day it, the photo steps and the hero
 * were unpinned, owner request: the only motion left is the photo steps' own stacking rows); the photo steps became "What makes it
 * different" with specifics on each photo; "A day in the life" follows them; "Close to what matters most"
 * (p. 22) follows the map as its own section; "A vision, not a finished development" sits above the doorways.
 */
export default function Home() {
  // The plan sheet sits inside an SVG <image>, which the browser can't discover early.
  preload(PLAN_SHEET, { as: "image" });

  return (
    <>
      <HomeIntro />
      {/* Not pinned (owner request, Dec 13, 2026): "Why Apple Blossom Commons" follows the hero
          without sliding over it, so nothing moves on its own as you scroll past. */}
      <StackSection>
        <Hero />
      </StackSection>
      <StackSection>
        <WhyItExists />
      </StackSection>
      {/* Not pinned (owner request, Dec 13, 2026): "A day in the life" follows it without sliding over. */}
      <StackSection sheet>
        <PhotoSteps />
      </StackSection>
      <StackSection>
        <DayInTheLife />
      </StackSection>
      <StackSection sheet>
        <HomeMap districts={planDistricts()} viewBox={PLAN_VIEWBOX} imageHref={PLAN_SHEET} disclaimer={PLAN_DISCLAIMER} />
      </StackSection>
      {/* Its own section since Dec 13, 2026 (owner request): it was a few lines under the map. */}
      <StackSection className="bg-linen">
        <CloseToWhatMatters />
      </StackSection>
      {/* A background, so the pinned photo steps don't show through before the tour photo loads. */}
      <StackSection className="bg-linen">
        <TourTeaser />
      </StackSection>
      <StackSection className="bg-linen">
        <PlanNotPromise />
        <DoorwayCards />
      </StackSection>
    </>
  );
}
