import type { Metadata } from "next";
import { preload } from "react-dom";
import { ChapterDetails } from "@/components/home/ChapterDetails";
import { OurLegacy, WhatComesFirst, WhatIsPlanned, WhoIsItFor, WhyChelan } from "@/components/home/Chapters";
import { CloseToWhatMatters } from "@/components/home/CloseToWhatMatters";
import { DayInTheLife } from "@/components/home/DayInTheLife";
import { HomeMap } from "@/components/home/HomeMap";
import { PhotoSteps } from "@/components/home/PhotoSteps";
import { PlanNotPromise } from "@/components/home/PlanNotPromise";
import { TourTeaser } from "@/components/home/TourTeaser";
import { StackSection } from "@/components/motion/StackSection";
import { LifePlan } from "@/components/plan/LivingSections";
import { Outdoors, Village, Walking } from "@/components/plan/PlanPlaceSections";
import { DoorwayCards } from "@/components/site/DoorwayCards";
import { ChapterNav } from "@/components/vision/ChapterNav";
import { OldPlanLinks } from "@/components/vision/OldPlanLinks";
import { VisionHeader } from "@/components/vision/VisionHeader";
import { PLAN_SHEET } from "@/lib/district-image";
import { PLAN_DISCLAIMER, PLAN_VIEWBOX } from "@/lib/districts";
import { chapterPart, HOME_CHAPTERS } from "@/lib/home-chapters";
import { planDistricts } from "@/lib/plan-props";

export const metadata: Metadata = {
  title: "Our Vision",
  description:
    "The vision for Apple Blossom Commons in seven chapters: why Chelan, what is planned, who it is for, a day in the life, what comes first and the legacy it hopes to leave.",
};

/**
 * Our Vision (Andy's feedback, Dec 14, 2026): everything that was on Home below the hero, so Home
 * can be a short summary (components/home/VisionBrief.tsx). The seven chapters are the hero film's
 * (data/home-chapters.json), with a sticky chapter list under the page header (ChapterNav).
 *
 * The Plan's story pages (Neighborhoods for a lifetime, The Village and Chelan) were folded in the
 * same day, keeping only what the Vision Book and Narrative don't already say: the four levels of
 * support (LifePlan) in "Who is it for?", and the village, walking, and parks and trails in "What
 * is planned?". The rest of their copy repeated the Vision Book or predated it. /plan is now the
 * district map, under "The Plan" in the header (docs/02-sitemap.md).
 *
 * The district dive starts from the map here, and "Back to the map" on a district page returns
 * here (components/transitions/SiteTransition.tsx, MAP_PAGE). Sections go through StackSection as
 * they did on Home, so the map and the photo cards keep their rounded "sheet" tops.
 */
export default function VisionPage() {
  // The plan sheet sits inside an SVG <image>, which the browser can't discover early.
  preload(PLAN_SHEET, { as: "image" });

  const dayPart = (id: string) => chapterPart("a-day-in-the-life", id).chapter;
  const chapters = HOME_CHAPTERS.map((c) => ({ id: c.id, number: String(c.number).padStart(2, "0"), label: c.label }));

  return (
    <>
      <OldPlanLinks />
      {/* 1. The vision */}
      <VisionHeader />
      <ChapterNav items={chapters} />

      {/* 2. Why Chelan? */}
      <StackSection>
        <WhyChelan />
      </StackSection>

      {/* 3. What is planned? The plan, the map, the village and the land kept open, then the tour. */}
      <StackSection>
        <WhatIsPlanned />
      </StackSection>
      <StackSection sheet>
        <HomeMap districts={planDistricts()} viewBox={PLAN_VIEWBOX} imageHref={PLAN_SHEET} disclaimer={PLAN_DISCLAIMER} />
      </StackSection>
      <StackSection className="bg-linen">
        <Village />
      </StackSection>
      <StackSection>
        <Walking />
      </StackSection>
      <StackSection className="bg-linen">
        <Outdoors />
      </StackSection>
      {/* A background, so nothing shows through before the tour photo loads. */}
      <StackSection className="bg-linen">
        <TourTeaser />
      </StackSection>

      {/* 4. Who is it for? Then more support, next door (from Neighborhoods for a lifetime). */}
      <StackSection>
        <WhoIsItFor />
      </StackSection>
      <StackSection className="bg-linen">
        <LifePlan />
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
