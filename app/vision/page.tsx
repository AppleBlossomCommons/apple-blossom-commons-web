import type { Metadata } from "next";
import { DoorwayCards } from "@/components/site/DoorwayCards";
import { ChapterNav } from "@/components/vision/ChapterNav";
import { OldPlanLinks } from "@/components/vision/OldPlanLinks";
import {
  AgingInPlace,
  CompleteCommunity,
  ImagineADay,
  LegacyForGenerations,
  MasterPlanning,
  PossibilitiesOfChelan,
  ResponsibleDevelopment,
} from "@/components/vision/VisionChapters";
import { VisionFramework } from "@/components/vision/VisionFramework";
import { VisionHeader } from "@/components/vision/VisionHeader";
import { VisionOpening } from "@/components/vision/VisionOpening";
import { VISION_CHAPTERS, VISION_OPENING } from "@/lib/developer-vision";

export const metadata: Metadata = {
  title: "Our Vision",
  description: VISION_OPENING.subhead,
};

/**
 * Our Vision, in the exact words of Andy's "Complete Developer Vision" (owner, Dec 22, 2026;
 * data/developer-vision.json; docs/17, section 9). All of the document is on the page, at three
 * depths: the first screen and the framework (the whole vision in about 30 seconds), then each
 * section's heading, a line or two and a picture, then its full text behind "Read the full section".
 *
 * Only the document's words: the exceptions are button labels, the district map's names and
 * disclaimer, photo descriptions, and the doorway cards that end every page. The Vision Book and
 * Narrative chapters this page showed from Dec 14 to 22, 2026 moved to district pages
 * (components/district/DistrictStories.tsx) or wait for the "Why Chelan?" page (docs/17, section 9).
 */
export default function VisionPage() {
  return (
    <>
      <OldPlanLinks />
      {/* Keep these sections unwrapped: a `contents` wrapper has no position, so Next.js would scroll to
          the doorway cards on arrival, and a boxed one would change where the chapter list sticks. */}
      {/* 1. The first screen, the same vision in one picture, then the opening section. */}
      <VisionHeader />
      <ChapterNav items={VISION_CHAPTERS} />
      <VisionFramework />
      <VisionOpening />
      {/* 2 to 8, in the document's order */}
      <PossibilitiesOfChelan />
      <MasterPlanning />
      <AgingInPlace />
      <ImagineADay />
      <CompleteCommunity />
      <ResponsibleDevelopment />
      <LegacyForGenerations />
      <DoorwayCards />
    </>
  );
}
