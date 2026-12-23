import { Hero } from "@/components/home/Hero";
import { HomeIntro } from "@/components/home/HomeIntro";
import { VisionBrief } from "@/components/home/VisionBrief";
import { StackSection } from "@/components/motion/StackSection";
import { DoorwayCards } from "@/components/site/DoorwayCards";
import { checkFilmWords } from "@/lib/vision-film-check";

// Every line of the hero film must be in Andy's document word for word, or the build stops here.
checkFilmWords();

/**
 * Home (docs/17-vision-book-content.md). Since Dec 14, 2026 (Andy's feedback: too much to scroll
 * through) it is a short version of the vision: the hero film ("The vision in one minute"), then
 * one card per chapter ("The vision in brief", each linking to its chapter on Our Vision), then the
 * ways in. Since Dec 23, 2026 both quote Andy's Complete Developer Vision, like Our Vision. Everything that was below the hero (the seven chapters, the map, the tour, the photo
 * cards) moved to the Our Vision page (app/vision/page.tsx), in the same order.
 *
 * Sections still go through StackSection, none pinned: a positioned box paints over earlier ones.
 */
export default function Home() {
  return (
    <>
      <HomeIntro />
      {/* 1. The vision */}
      <StackSection>
        <Hero />
      </StackSection>

      {/* 2 to 7, in brief */}
      <StackSection>
        <VisionBrief />
      </StackSection>

      <StackSection className="bg-linen">
        <DoorwayCards />
      </StackSection>
    </>
  );
}
