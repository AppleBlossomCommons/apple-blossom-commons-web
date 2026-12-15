import { preload } from "react-dom";
import { ChapterDetails } from "@/components/home/ChapterDetails";
import { OurLegacy, WhatComesFirst, WhatIsPlanned, WhoIsItFor, WhyChelan } from "@/components/home/Chapters";
import { CloseToWhatMatters } from "@/components/home/CloseToWhatMatters";
import { DayInTheLife } from "@/components/home/DayInTheLife";
import { Hero } from "@/components/home/Hero";
import { HomeIntro } from "@/components/home/HomeIntro";
import { HomeMap } from "@/components/home/HomeMap";
import { PhotoSteps } from "@/components/home/PhotoSteps";
import { PlanNotPromise } from "@/components/home/PlanNotPromise";
import { TourTeaser } from "@/components/home/TourTeaser";
import { StackSection } from "@/components/motion/StackSection";
import { DoorwayCards } from "@/components/site/DoorwayCards";
import { PLAN_SHEET } from "@/lib/district-image";
import { PLAN_DISCLAIMER, PLAN_VIEWBOX } from "@/lib/districts";
import { chapterPart } from "@/lib/home-chapters";
import { planDistricts } from "@/lib/plan-props";

/**
 * Home (docs/17-vision-book-content.md). Since Dec 14, 2026 (owner approval) it runs in seven
 * chapters, the same seven as the hero film and in the same order (data/home-chapters.json), so the
 * film works as the page's table of contents: The vision (the hero) · Why Chelan? · What is
 * planned? · Who is it for? · A day in the life · What comes first? · Our legacy. Each chapter's
 * first section carries its id (#why-chelan). The words are the Vision Book's and Andy's Vision
 * Narrative's (data/vision-narrative.json), each Narrative chapter shown short, with "Read the full
 * chapter" for the rest. Proposal: Claude outputs/home-vision-narrative-proposal-2026-12-14.md.
 *
 * Every section goes through StackSection, none pinned: a positioned box paints over earlier ones,
 * and the map and the photo steps keep their rounded "sheet" tops (stacked sheets, Nov 20, 2026;
 * pinning removed Nov 21 and Dec 13, 2026). The map isn't pinned, because the district dive
 * measures it on screen and the 3D model shouldn't keep drawing under other sections.
 */
export default function Home() {
  // The plan sheet sits inside an SVG <image>, which the browser can't discover early.
  preload(PLAN_SHEET, { as: "image" });

  const dayPart = (id: string) => chapterPart("a-day-in-the-life", id).chapter;

  return (
    <>
      <HomeIntro />
      {/* 1. The vision */}
      <StackSection>
        <Hero />
      </StackSection>

      {/* 2. Why Chelan? */}
      <StackSection>
        <WhyChelan />
      </StackSection>

      {/* 3. What is planned? */}
      <StackSection>
        <WhatIsPlanned />
      </StackSection>
      <StackSection sheet>
        <HomeMap districts={planDistricts()} viewBox={PLAN_VIEWBOX} imageHref={PLAN_SHEET} disclaimer={PLAN_DISCLAIMER} />
      </StackSection>
      {/* A background, so nothing shows through before the tour photo loads. */}
      <StackSection className="bg-linen">
        <TourTeaser />
      </StackSection>

      {/* 4. Who is it for? */}
      <StackSection>
        <WhoIsItFor />
      </StackSection>

      {/* 5. A day in the life: the day, the five photo cards, then nearby care. */}
      <StackSection>
        <DayInTheLife />
      </StackSection>
      <StackSection sheet>
        <PhotoSteps
          more={<ChapterDetails chapters={["intelligent-cottage", "freedom-of-movement", "ai-companion", "village"].map(dayPart)} />}
        />
      </StackSection>
      <StackSection className="bg-linen">
        <CloseToWhatMatters />
      </StackSection>

      {/* 6. What comes first? */}
      <StackSection>
        <WhatComesFirst />
      </StackSection>
      <StackSection className="bg-linen pb-14 sm:pb-[96px]">
        <PlanNotPromise />
      </StackSection>

      {/* 7. Our legacy, then the ways in. */}
      <StackSection>
        <OurLegacy />
      </StackSection>
      <StackSection className="bg-linen">
        <DoorwayCards />
      </StackSection>
    </>
  );
}
