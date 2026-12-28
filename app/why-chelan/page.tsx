import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ChapterDetails } from "@/components/home/ChapterDetails";
import { nearbyPlaces } from "@/components/home/CloseToWhatMatters";
import { VisitorEconomy } from "@/components/evidence/VisitorEconomy";
import { MigrationEvidence } from "@/components/home/MigrationEvidence";
import type { NearbyPlace } from "@/components/home/NearbyPhotos";
import { Reveal } from "@/components/motion/Reveal";
import { buttonClass } from "@/components/site/buttons";
import { chapterEyebrow } from "@/components/site/layout";
import { partnerLink, whyChelanLink } from "@/components/site/nav";
import { visionSection } from "@/lib/developer-vision";
import { chapterPart, narrativePart, VISION_PAGE } from "@/lib/home-chapters";
import valley from "@/public/images/home/hero-still.jpg";
import lakeView from "@/public/images/home/lake-chelan-view.jpg";

/**
 * Why Chelan? (owner approval, Dec 22, 2026): introduces Chelan to potential partners. Andy's
 * paragraphs are whole and word for word, read from the data files (docs/17, section 11); the words
 * around the visitor and migration figures are ours. Order (owner, Dec 27, 2026): the place, what is
 * nearby, who visits, who moves here, the vision, then the partner link. Shortened the same day
 * (owner): each point is made once, and the full Narrative chapter sits behind a disclosure.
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
const plan = paragraph("beauty-of-chelan", chapter.paragraphs, "Apple Blossom Commons is an approximately");
const status = paragraph("beauty-of-chelan", chapter.paragraphs, "This is a vision in the making,");

const notPartners = fromNarrative("healthcare-close-to-home", "Apple Blossom Commons benefits from the presence of");
const yearRound = fromVision("rooted-in-chelan", "At the same time, we welcome new permanent residents");

// Vision Book, p. 33.
const visionHeading = "The future we imagine together";

const pad = "px-[clamp(16px,4vw,56px)] lg:px-(--frame-gutter)";
const room = "py-[clamp(56px,7vw,96px)]";

/** Vision Book p. 22's whole sentence, with the place's name in bold. */
function PlaceLine({ place }: { place: NearbyPlace }) {
  const line = place.line ?? place.name;
  return (
    <p className="text-[1.0625rem] leading-lead sm:text-lg">
      <strong>{place.name}</strong>
      {line.slice(place.name.length)}
    </p>
  );
}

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

      {/* The hook, straight after the lake (owner, Dec 27, 2026): all three places in view at once. */}
      <section aria-labelledby="nearby-title" className={`bg-sand ${room} ${pad}`}>
        <Reveal as="h2" kind="head" id="nearby-title" className="text-section leading-none">
          Close to what matters most
        </Reveal>
        <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 lg:mt-10 lg:grid-cols-[minmax(0,1.9fr)_minmax(0,1fr)] lg:gap-x-8">
          {nearbyPlaces.map((place, i) => (
            <li key={place.name} className={`flex flex-col gap-3 ${i === 0 ? "col-span-2 lg:col-span-1 lg:row-span-2" : ""}`}>
              <div className={`relative overflow-hidden rounded-card ${i === 0 ? "aspect-[4/3] sm:aspect-[16/9] lg:aspect-auto lg:flex-1" : "aspect-square sm:aspect-[16/9]"}`}>
                <Image
                  src={place.photo}
                  alt={place.alt}
                  fill
                  placeholder="blur"
                  sizes={i === 0 ? "(min-width: 1024px) 62vw, 100vw" : "(min-width: 1024px) 32vw, 50vw"}
                  className={`object-cover ${place.focus ?? "object-center"}`}
                />
              </div>
              <PlaceLine place={place} />
            </li>
          ))}
        </ul>
        <p className="mt-9 max-w-[760px] text-lg leading-lead sm:text-xl lg:mt-12">{notPartners}</p>
      </section>

      <VisitorEconomy closing={yearRound} />

      <MigrationEvidence />

      {/* Ends on "inspire collaboration", right above the partner button. The rest of the chapter is
          one click away. The heading is Vision Book p. 33. */}
      <section aria-labelledby="vision-title" className={`pt-[clamp(56px,7vw,96px)] ${pad}`}>
        <div className="grid items-start gap-x-16 gap-y-9 lg:grid-cols-2">
          <div className="relative aspect-[3/2] overflow-hidden rounded-card lg:aspect-[5/4]">
            <Image
              src={valley}
              alt="Aerial view over the open, golden land of Apple Blossom Commons in autumn, with the hospital campus and the town beyond and Lake Chelan between the mountains."
              fill
              placeholder="blur"
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover object-[36%_50%]"
            />
          </div>
          <div className="flex max-w-[640px] flex-col gap-5 text-lg leading-lead sm:text-xl">
            <Reveal as="h2" kind="head" id="vision-title" className="max-w-[14ch] text-section leading-none">
              {visionHeading}
            </Reveal>
            <p>{plan}</p>
            <p className="font-semibold">{status}</p>
            <div className="mt-2 flex flex-col gap-3 sm:flex-row">
              <Link href={partnerLink.href} className={buttonClass("primary", "lg")}>
                {partnerLink.label}
              </Link>
              <Link href={VISION_PAGE} className={buttonClass("secondary", "lg")}>
                Read our vision
              </Link>
            </div>
          </div>
        </div>
        <ChapterDetails chapters={[chapter]} className="mt-[clamp(40px,5vw,64px)]" />
      </section>
    </>
  );
}
