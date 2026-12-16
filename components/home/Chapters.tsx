import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { NarrativeText } from "@/components/home/NarrativeText";
import { buttonClass } from "@/components/site/buttons";
import { chapterEyebrow } from "@/components/site/layout";
import { VisionDistrictMap } from "@/components/vision/VisionDistrictMap";
import { PLAN_ANDY_BOUNDS } from "@/lib/district-image";
import { PLAN_DISCLAIMER } from "@/lib/districts";
import { type ChapterPart, type HomeChapter, homeChapter } from "@/lib/home-chapters";
import { planDistricts } from "@/lib/plan-props";
import andyMap from "@/public/plan/districts-sheet-andy.webp";
import coupleWalking from "@/public/images/home/couple-walking-path.jpg";
import heritageGarden from "@/public/images/home/heritage-garden-raised-beds.jpg";
import lakeView from "@/public/images/home/lake-chelan-view.jpg";

/**
 * The text sections of the vision's seven chapters (owner approval, Dec 14, 2026; docs/17, section 5).
 * Built for Home; since Dec 14, 2026 (Andy's feedback) they are on the Our Vision page (app/vision),
 * and Home shows a card per chapter instead (VisionBrief).
 * Each chapter is one of the hero film's chapters, in the same order, and its first section carries
 * the chapter's id (#why-chelan), so the film can link straight to it. The words are Andy's Vision
 * Narrative (data/vision-narrative.json), shown at two depths by NarrativeText, each closed by a
 * Vision Book line (data/home-chapters.json). Sections Home already had (the map, the tour, A day in
 * the life, the photo cards, Close to what matters most, A vision not a finished development, the
 * doorways) sit inside their chapters in app/page.tsx.
 *
 * Every photo here was already published on the site (The Plan, Neighborhoods, the old Home "Why"
 * section). Static: no scroll-in motion, as on the rest of Home since Dec 13, 2026.
 */

type Photo = { src: StaticImageData; alt: string; focus?: string };

const pad = "px-[clamp(16px,4vw,56px)] lg:px-(--frame-gutter)";

/** The chapter's name ("Why Chelan?"), in blue. No numbers (owner decision, Dec 15, 2026). */
export function ChapterEyebrow({ chapter }: { chapter: HomeChapter }) {
  return <p className={chapterEyebrow}>{chapter.label}</p>;
}

/** A photo beside a Narrative chapter. The photo keeps its place while the text opens below. */
function PhotoPart({
  part,
  photo,
  flip = false,
  as = "h2",
  headingClass,
  label,
}: {
  part: ChapterPart;
  photo: Photo;
  /** Photo on the right on wide screens. */
  flip?: boolean;
  as?: "h2" | "h3";
  headingClass?: string;
  /** The chapter eyebrow, for a chapter's first part. */
  label?: HomeChapter;
}) {
  return (
    <div
      className={`grid items-start gap-10 lg:gap-16 ${flip ? "lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)]" : "lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]"}`}
    >
      {/* On narrow screens the photo comes first, so the chapter label goes above it there, to
          start the chapter; on wide screens it sits over the heading. Only one shows at a time. */}
      {label && (
        <div className="-mb-4 lg:hidden">
          <ChapterEyebrow chapter={label} />
        </div>
      )}
      <div
        className={`relative aspect-[4/3] overflow-hidden rounded-[clamp(16px,1.6vw,24px)] lg:sticky lg:top-[calc(96px+var(--page-sticky))] lg:aspect-[4/5] ${flip ? "lg:order-last" : ""}`}
      >
        <Image src={photo.src} alt={photo.alt} fill placeholder="blur" sizes="(min-width: 1024px) 42vw, 100vw" className={`object-cover ${photo.focus ?? "object-center"}`} />
      </div>
      <div className="flex flex-col gap-5 lg:pt-4">
        {label && (
          <div className="hidden lg:block">
            <ChapterEyebrow chapter={label} />
          </div>
        )}
        <NarrativeText part={part} as={as} headingId={`${part.chapter.id}-title`} headingClass={headingClass} />
      </div>
    </div>
  );
}

/** Sub-part heading size (h3 under a chapter's h2). */
const partHeading = "text-[30px] leading-[1.05] sm:text-[clamp(32px,2.7vw,40px)]";

/** Chapter 2, "Why Chelan?": Narrative ch. 1, the first chapter under the Our Vision page's header. */
export function WhyChelan() {
  const c = homeChapter("why-chelan");
  return (
    <section
      id={c.id}
      // The chapter list glides here and moves focus here. A container: no focus ring.
      tabIndex={-1}
      aria-labelledby={`${c.parts[0].chapter.id}-title`}
      className={`bg-sand py-[clamp(56px,7vw,104px)] outline-none ${pad}`}
    >
      <PhotoPart
        part={c.parts[0]}
        label={c}
        headingClass="text-[38px] leading-[1.02] sm:text-[clamp(44px,3.8vw,56px)]"
        photo={{
          src: lakeView,
          alt: "A garden terrace with a lawn and flowering shrubs looking out over the lake and hills.",
          focus: "object-[50%_55%]",
        }}
      />
    </section>
  );
}

/**
 * Chapter 3, "What is planned?": Narrative ch. 2 under its heading, with Andy's district map beside
 * it (owner, Dec 15, 2026; it replaced the 3D map that followed this section). Then the village
 * (app/vision/page.tsx).
 */
export function WhatIsPlanned() {
  const c = homeChapter("what-is-planned");
  const part = c.parts[0];
  return (
    <section id={c.id} tabIndex={-1} aria-labelledby={`${part.chapter.id}-title`} className={`bg-linen py-[clamp(56px,7vw,96px)] outline-none ${pad}`}>
      <div className="grid items-start gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
        <NarrativeText part={part} label={<ChapterEyebrow chapter={c} />} headingId={`${part.chapter.id}-title`} />
        <div className="lg:sticky lg:top-[calc(96px+var(--page-sticky))]">
          <VisionDistrictMap districts={planDistricts()} image={andyMap} bounds={PLAN_ANDY_BOUNDS} disclaimer={PLAN_DISCLAIMER} />
        </div>
      </div>
    </section>
  );
}

/**
 * Chapter 4, "Who is it for?": Narrative ch. 3 beside a photo, then the four levels of support
 * (LifePlan, app/vision/page.tsx). Narrative ch. 9, "Beautiful homes for different circumstances",
 * followed it until Dec 15, 2026, when the owner archived it so the chapter reads straight through;
 * it stays the chapter's second part in data/home-chapters.json and isn't shown.
 */
export function WhoIsItFor() {
  const c = homeChapter("who-is-it-for");
  const [aging] = c.parts;
  return (
    <section id={c.id} tabIndex={-1} aria-labelledby={`${aging.chapter.id}-title`} className={`bg-sand py-[clamp(56px,7vw,104px)] outline-none ${pad}`}>
      <PhotoPart
        part={aging}
        label={c}
        photo={{
          src: heritageGarden,
          alt: "An older woman in a wheelchair plants herbs in a raised garden bed with a smiling care aide, outside a single-storey building with a timber porch.",
          focus: "object-[45%_50%]",
        }}
      />
    </section>
  );
}

/**
 * Chapter 6, "How will it grow?" (was "What comes first?" until Dec 15, 2026): Narrative ch. 12 and
 * ch. 11 side by side. "A vision, not a finished development" (PlanNotPromise) followed it until
 * Dec 15, 2026, when the owner took it off Our Vision (the headline read as confusing).
 */
export function HowWillItGrow() {
  const c = homeChapter("how-will-it-grow");
  const [reality, resilience] = c.parts;
  return (
    <section id={c.id} tabIndex={-1} aria-labelledby={`${reality.chapter.id}-title`} className={`bg-sand py-[clamp(56px,7vw,104px)] outline-none ${pad}`}>
      <div className="mb-6 sm:mb-8">
        <ChapterEyebrow chapter={c} />
      </div>
      <div className="grid items-start gap-x-16 gap-y-16 lg:grid-cols-2">
        <NarrativeText part={reality} headingId={`${reality.chapter.id}-title`} />
        <NarrativeText part={resilience} as="h3" headingId={`${resilience.chapter.id}-title`} headingClass={partHeading} />
      </div>
    </section>
  );
}

/**
 * Chapter 7, "Our legacy": Narrative ch. 14 beside a photo, then ch. 13, "An invitation to
 * collaborate", which ends with a link to Partner with Us (owner, Dec 15, 2026; the label is ours).
 */
export function OurLegacy() {
  const c = homeChapter("our-legacy");
  const [legacy, invitation] = c.parts;
  return (
    <section id={c.id} tabIndex={-1} aria-labelledby={`${legacy.chapter.id}-title`} className={`flex flex-col gap-[clamp(64px,8vw,120px)] bg-sand py-[clamp(56px,7vw,104px)] outline-none ${pad}`}>
      <PhotoPart
        part={legacy}
        label={c}
        photo={{ src: coupleWalking, alt: "An older couple walks arm in arm along a quiet paved path between young trees and golden hills." }}
      />
      <NarrativeText
        part={invitation}
        as="h3"
        layout="split"
        headingId={`${invitation.chapter.id}-title`}
        headingClass={partHeading}
        action={
          <Link href="/partners" className={`self-start ${buttonClass("primary", "lg")}`}>
            Partner with Us
          </Link>
        }
      />
    </section>
  );
}
