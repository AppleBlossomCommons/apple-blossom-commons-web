import type { Metadata } from "next";
import { ChapterDetails } from "@/components/home/ChapterDetails";
import { HowWillItGrow, OurLegacy, WhatIsPlanned, WhoIsItFor, WhyChelan } from "@/components/home/Chapters";
import { CloseToWhatMatters } from "@/components/home/CloseToWhatMatters";
import { PhotoSteps } from "@/components/home/PhotoSteps";
import { TourTeaser } from "@/components/home/TourTeaser";
import { StackSection } from "@/components/motion/StackSection";
import { LifePlan } from "@/components/plan/LivingSections";
import { Village } from "@/components/plan/PlanPlaceSections";
import { DoorwayCards } from "@/components/site/DoorwayCards";
import { ChapterNav } from "@/components/vision/ChapterNav";
import { OldPlanLinks } from "@/components/vision/OldPlanLinks";
import { VisionHeader } from "@/components/vision/VisionHeader";
import { chapterPart, HOME_CHAPTERS, homeChapter } from "@/lib/home-chapters";

export const metadata: Metadata = {
  title: "Our Vision",
  description:
    "The vision for Apple Blossom Commons in seven chapters: why Chelan, what is planned, who it is for, a day in the life, how it will grow and the legacy it hopes to leave.",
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
 * Shortened on Dec 15, 2026 (owner: "far too long"). Taken off, and kept on file unused: the 3D map
 * "Ten neighborhoods, one plan" (HomeMap; Andy's district map now sits beside "A master plan with
 * a purpose" instead, and "Back to the map" on a district page returns to The Plan), "A
 * neighborhood designed for walking" and "Parks, trails and open space" (PlanPlaceSections),
 * "Beautiful homes for different circumstances" (WhoIsItFor) and "A vision, not a finished
 * development" (PlanNotPromise). "See the land for yourself" (TourTeaser) moved to the end, after
 * the vision is told.
 *
 * Sections go through StackSection as they did on Home, so the photo cards keep their rounded
 * "sheet" tops.
 */
export default function VisionPage() {
  const dayChapter = homeChapter("a-day-in-the-life");
  const dayPart = (id: string) => chapterPart("a-day-in-the-life", id).chapter;
  const chapters = HOME_CHAPTERS.map((c) => ({ id: c.id, label: c.label }));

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

      {/* 3. What is planned? The plan beside Andy's district map, then the village. */}
      <StackSection>
        <WhatIsPlanned />
      </StackSection>
      {/* Linen, like the section above: the village continues the same chapter. */}
      <StackSection className="bg-linen">
        <Village />
      </StackSection>

      {/* 4. Who is it for? Then more support, next door (from Neighborhoods for a lifetime). */}
      <StackSection>
        <WhoIsItFor />
      </StackSection>
      <StackSection className="bg-linen">
        <LifePlan />
      </StackSection>

      {/* 5. A day in the life: the day told through the five photo cards, then nearby care. */}
      <StackSection sheet>
        <PhotoSteps
          id={dayChapter.id}
          label={dayChapter.label}
          cottageOpening={dayPart("intelligent-cottage").paragraphs[0]}
          more={<ChapterDetails chapters={["day-in-the-life", "intelligent-cottage", "freedom-of-movement", "ai-companion", "village"].map(dayPart)} />}
        />
      </StackSection>
      <StackSection className="bg-linen">
        <CloseToWhatMatters />
      </StackSection>

      {/* 6. How will it grow? */}
      <StackSection>
        <HowWillItGrow />
      </StackSection>

      {/* 7. Our legacy, then the ways in, then the site tour once the vision is told. */}
      <StackSection>
        <OurLegacy />
      </StackSection>
      <StackSection className="bg-linen">
        <DoorwayCards />
      </StackSection>
      {/* A background, so nothing shows through before the tour photo loads. */}
      <StackSection className="bg-linen">
        <TourTeaser />
      </StackSection>
    </>
  );
}
