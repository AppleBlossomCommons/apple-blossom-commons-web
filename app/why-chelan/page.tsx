import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { nearbyPlaces } from "@/components/home/CloseToWhatMatters";
import { VisitorEconomy } from "@/components/evidence/VisitorEconomy";
import { MigrationEvidence } from "@/components/home/MigrationEvidence";
import { NearbyPhotos } from "@/components/home/NearbyPhotos";
import { Reveal } from "@/components/motion/Reveal";
import { buttonClass } from "@/components/site/buttons";
import { chapterEyebrow } from "@/components/site/layout";
import { partnerLink, whyChelanLink } from "@/components/site/nav";
import { visionSection } from "@/lib/developer-vision";
import { chapterPart, narrativePart, VISION_PAGE } from "@/lib/home-chapters";
import valley from "@/public/images/home/hero-still.jpg";
import lakeView from "@/public/images/home/lake-chelan-view.jpg";

/**
 * Why Chelan? (owner approval, Dec 22, 2026): introduces Chelan to potential partners. Every
 * paragraph is Andy's, whole and word for word, read from the data files (docs/17, section 11):
 * the Vision Narrative's first chapter, Vision Book pp. 4, 22 and 33, and one paragraph each from
 * sections 2, 15 and 16 of his Complete Developer Vision. The words around the visitor and
 * migration figures are ours. Order (owner, Dec 27, 2026): the place, what is nearby, who visits,
 * who moves here, the vision, then the partner link.
 */
export const metadata: Metadata = {
  title: whyChelanLink.label,
  description: "An introduction to Chelan for potential partners of Apple Blossom Commons: the valley, what is nearby and who is moving here.",
};

/** The one paragraph that starts with these words; the build fails if there isn't exactly one. */
function paragraph(from: string, paragraphs: string[], start: string): string {
  const found = paragraphs.filter((p) => p.startsWith(start));
  if (found.length !== 1) throw new Error(`why-chelan: ${found.length} paragraphs of "${from}" start with "${start}"`);
  return found[0];
}
const fromVision = (id: string, start: string) => paragraph(id, visionSection(id).blocks.map((b) => b.text), start);
const fromNarrative = (id: string, start: string) => paragraph(id, narrativePart(id, []).chapter.paragraphs, start);

// Narrative ch. 1; its closing line is Vision Book p. 4 (data/home-chapters.json).
const { chapter, closing } = chapterPart("why-chelan", "beauty-of-chelan");
const [opening, ...rest] = chapter.paragraphs;
const status = rest.pop();

const foundation = fromVision("discovering-chelan", "Beyond its natural beauty,");
// Kept beside `foundation`, which lists "regional infrastructure": capacity isn't assessed (CLAUDE.md).
const capacity = fromVision("regional-infrastructure", "The region's hydropower resources,");
const notPartners = fromNarrative("healthcare-close-to-home", "Apple Blossom Commons benefits from the presence of");
const yearRound = fromVision("rooted-in-chelan", "At the same time, we welcome new permanent residents");

// Vision Book, p. 33.
const visionHeading = "The future we imagine together";

const pad = "px-[clamp(16px,4vw,56px)] lg:px-(--frame-gutter)";
const room = "py-[clamp(56px,7vw,96px)]";

export default function WhyChelanPage() {
  return (
    <>
      <section aria-labelledby="why-chelan-title" className={`pb-[clamp(56px,7vw,96px)] pt-[clamp(28px,3.4vw,48px)] ${pad}`}>
        <p className={chapterEyebrow}>{whyChelanLink.label}</p>
        <div className="mt-4 grid items-end gap-x-16 gap-y-5 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <h1 id="why-chelan-title" className="text-[40px] leading-[1] tracking-[-0.03em] sm:text-[clamp(46px,4.6vw,64px)]">
            {chapter.title}
          </h1>
          <p className="max-w-[640px] font-display text-[20px] font-semibold leading-snug sm:text-[24px]">{closing}</p>
        </div>
        <div className="relative mt-8 aspect-[4/3] overflow-hidden rounded-card sm:aspect-[2/1] lg:mt-10 lg:aspect-[21/9]">
          <Image
            src={lakeView}
            alt="Lake Chelan on a clear summer evening, seen from a garden terrace, with vineyards on the near shore and golden hills and mountains beyond."
            fill
            preload
            placeholder="blur"
            sizes="(min-width: 1440px) 1240px, 100vw"
            className="object-cover object-[50%_48%]"
          />
        </div>
      </section>

      {/* The hook, straight after the lake (owner, Dec 27, 2026): photos first, then the text. */}
      <section aria-labelledby="nearby-title" className={`bg-sand ${room} ${pad}`}>
        <Reveal as="h2" kind="head" id="nearby-title" className="text-section leading-none">
          Close to what matters most
        </Reveal>
        <div className="mt-8 lg:mt-10">
          <NearbyPhotos places={nearbyPlaces} />
        </div>
        <div className="mt-8 grid items-start gap-x-16 gap-y-[0.9em] text-lg leading-lead lg:mt-10 lg:grid-cols-2">
          <p className="max-w-[640px] sm:text-xl">{foundation}</p>
          <div className="flex max-w-[640px] flex-col gap-[0.9em]">
            <p>{capacity}</p>
            <p>{notPartners}</p>
          </div>
        </div>
      </section>

      <VisitorEconomy closing={yearRound} />

      <MigrationEvidence />

      {/* The Narrative's first chapter, whole and in order. It ends on "inspire collaboration", just
          before the partner button. The heading is Vision Book p. 33. */}
      <section aria-labelledby="vision-title" className={`${room} ${pad}`}>
        <div className="grid items-start gap-x-16 gap-y-9 lg:grid-cols-2">
          <div className="relative aspect-[3/2] overflow-hidden rounded-card lg:sticky lg:top-[96px] lg:aspect-[5/4]">
            <Image
              src={valley}
              alt="Aerial view over the open, golden land of Apple Blossom Commons in autumn, with the hospital campus and the town beyond and Lake Chelan between the mountains."
              fill
              placeholder="blur"
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover object-[36%_50%]"
            />
          </div>
          <div className="flex max-w-[640px] flex-col gap-[0.9em] text-lg leading-lead sm:text-xl">
            <Reveal as="h2" kind="head" id="vision-title" className="mb-3 max-w-[14ch] text-section leading-none">
              {visionHeading}
            </Reveal>
            <p className="text-[21px] sm:text-[25px]">{opening}</p>
            {rest.map((p) => (
              <p key={p.slice(0, 40)}>{p}</p>
            ))}
            <p className="mt-2 border-l-[3px] border-sage-deep pl-4 font-semibold">{status}</p>
          </div>
        </div>
      </section>

      <nav aria-label="Next step" className={`flex flex-col gap-3 sm:flex-row ${pad}`}>
        <Link href={partnerLink.href} className={buttonClass("primary", "lg")}>
          {partnerLink.label}
        </Link>
        <Link href={VISION_PAGE} className={buttonClass("secondary", "lg")}>
          Read our vision
        </Link>
      </nav>
    </>
  );
}
