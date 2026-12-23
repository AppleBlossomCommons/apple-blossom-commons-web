import Image, { type StaticImageData } from "next/image";
import { CloseToWhatMatters } from "@/components/home/CloseToWhatMatters";
import { NarrativeText } from "@/components/home/NarrativeText";
import { Reveal } from "@/components/motion/Reveal";
import type { DistrictKey } from "@/lib/districts";
import { narrativePart } from "@/lib/home-chapters";
import savored from "@/public/images/home/step-savored.jpg";
import kitchen from "@/public/images/home/orchard-grove-kitchen.jpg";
import technology from "@/public/images/plan/technology-human-touch.jpg";
import visionCare from "@/public/images/plan/vision-care.webp";

/**
 * The parts of the earlier Our Vision page that are about one district, moved here on Dec 22, 2026
 * when Andy's Complete Developer Vision replaced that page's text (owner; docs/17, section 9). They
 * sit after "What's planned here". The words are unchanged: whole Vision Narrative chapters
 * (data/vision-narrative.json), Vision Book p. 22 on Wellness District, and on Heritage Grove the
 * opening of "Move in once, stay as your needs change" (its four levels are already listed above it).
 */
type Photo = { src: StaticImageData; alt: string; focus?: string };
type Story = { narrative: string; lead: number[]; photo: Photo };

const stories: Partial<Record<DistrictKey, Story[]>> = {
  wine: [
    {
      narrative: "village",
      lead: [0, 1],
      photo: {
        src: savored,
        alt: "Two old friends laugh and hold hands over glasses of wine and a plate of bread and cheese on a stone terrace under a vine-covered pergola, with the lake beyond.",
      },
    },
  ],
  orchardgrove: [
    {
      narrative: "growing-older",
      lead: [0],
      photo: {
        src: kitchen,
        alt: "An older couple laughs while cooking together in a bright kitchen with timber beams and tall windows onto pines and lavender.",
      },
    },
    {
      narrative: "intelligent-cottage",
      lead: [0],
      photo: {
        src: technology,
        alt: "In a bright cottage living room, an older woman raises her hand toward the windows as the shades rise, while her daughter smiles beside her holding a tablet.",
        focus: "object-[50%_70%]",
      },
    },
  ],
};

const pad = "px-[clamp(16px,4vw,56px)] pt-[clamp(56px,7vw,96px)] lg:px-(--frame-gutter)";

function StoryPhoto({ photo, right }: { photo: Photo; right: boolean }) {
  return (
    <div className={`lg:sticky lg:top-[96px] ${right ? "lg:order-last" : ""}`}>
      <div className="relative aspect-[3/2] overflow-hidden rounded-card bg-sand lg:aspect-[5/4]">
        <Image src={photo.src} alt={photo.alt} fill placeholder="blur" sizes="(min-width: 1024px) 45vw, 100vw" className={`object-cover ${photo.focus ?? ""}`} />
      </div>
    </div>
  );
}

export function DistrictStories({ districtKey }: { districtKey: DistrictKey }) {
  if (districtKey === "wellness") return <CloseToWhatMatters />;

  if (districtKey === "heritage") {
    return (
      <section aria-labelledby="life-plan-title" className={pad}>
        <div className="grid items-center gap-x-16 gap-y-8 lg:grid-cols-2">
          <StoryPhoto photo={{ src: visionCare, alt: "Illustrative concept of an older couple walking hand in hand along a level gravel path past benches toward a low timber-and-stone building, with pines and golden hills." }} right={false} />
          <div className="flex flex-col gap-6">
            <Reveal as="h2" kind="head" id="life-plan-title" className="text-section leading-none">
              Move in once, stay as your needs change
            </Reveal>
            <p className="max-w-[640px] text-xl leading-lead">
              Homes for active years and every level of care are planned together in one community. You move in while you&apos;re active and
              independent. If your needs change, more support is available close to your home, your friends and your routines.
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (stories[districtKey] ?? []).map(({ narrative, lead, photo }, i) => (
    <section key={narrative} aria-labelledby={`story-${narrative}`} className={pad}>
      <div className="grid items-start gap-x-16 gap-y-8 lg:grid-cols-2">
        <StoryPhoto photo={photo} right={i % 2 === 1} />
        <NarrativeText part={narrativePart(narrative, lead)} headingId={`story-${narrative}`} />
      </div>
    </section>
  ));
}
