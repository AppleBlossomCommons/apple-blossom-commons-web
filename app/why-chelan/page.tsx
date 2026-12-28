import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ChapterDetails } from "@/components/home/ChapterDetails";
import { nearbyPlaces } from "@/components/home/CloseToWhatMatters";
import { VisitorEconomy } from "@/components/evidence/VisitorEconomy";
import { MigrationEvidence } from "@/components/home/MigrationEvidence";
import { type NearbyPlace, NearbyPhotos } from "@/components/home/NearbyPhotos";
import { Reveal } from "@/components/motion/Reveal";
import { buttonClass } from "@/components/site/buttons";
import { partnerLink, whyChelanLink } from "@/components/site/nav";
import { visionSection } from "@/lib/developer-vision";
import { chapterPart, narrativePart, VISION_PAGE } from "@/lib/home-chapters";
import valley from "@/public/images/home/hero-still.jpg";
import lakeView from "@/public/images/home/lake-chelan-view.jpg";
import nearbyBallFields from "@/public/images/home/nearby-ball-fields.jpg";
import nearbyDowntown from "@/public/images/home/nearby-downtown.jpg";
import nearbyAutoParts from "@/public/images/home/nearby-oreilly.jpg";
import nearbyRiverwalk from "@/public/images/home/nearby-riverwalk.jpg";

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

// Added by the owner on Dec 28, 2026. The words are ours: Vision Book p. 22 names only the other three.
// A nearby resource, never a partner. Photo: Andy's drone, DJI_0186 at 0:53, cropped.
const autoParts: NearbyPlace = {
  line: "O’Reilly Auto Parts offers everyday car parts and supplies.",
  name: "O’Reilly Auto Parts",
  detail: "Everyday car parts and supplies",
  photo: nearbyAutoParts,
  alt: "Aerial view of the O’Reilly Auto Parts store in Chelan, a low white building with a red front, with red autumn trees and golden hills behind it.",
  focus: "object-[80%_50%]",
};

// Added by the owner on Dec 28, 2026; the words are ours. No proper name until the owner or Andy confirms
// it, and nothing about public use. Photo: Andy's drone, DJI_0171 at 0:45.
const ballFields: NearbyPlace = {
  line: "Nearby ball fields offer a baseball field and open green space.",
  name: "Nearby ball fields",
  detail: "A baseball field and open green space",
  photo: nearbyBallFields,
  alt: "Aerial view of a baseball field with green lawns and red autumn trees, with the town of Chelan and the mountains beyond.",
  focus: "object-[22%_50%]",
};

// Added by the owner on Dec 28, 2026; the words are ours. Joe Mabel's photos of Sept 7, 2008, from Wikimedia
// Commons, cropped. Their license (CC BY-SA 3.0) requires the credit line under the slideshow.
const riverwalk: NearbyPlace = {
  line: "Riverwalk Park offers a waterfront boardwalk and walking paths.",
  name: "Riverwalk Park",
  detail: "A waterfront boardwalk and walking paths",
  photo: nearbyRiverwalk,
  alt: "A wooden boardwalk beside clear blue water at Riverwalk Park in Chelan, with a low bridge, trees and mountains beyond.",
  focus: "object-[62%_50%]",
};
// The building is a hotel. It isn't named in the caption: the slide is about downtown.
const downtown: NearbyPlace = {
  line: "Downtown Chelan offers local shops, restaurants and places to stay.",
  name: "Downtown Chelan",
  detail: "Local shops, restaurants and places to stay",
  photo: nearbyDowntown,
  alt: "A tall gray hotel building with a gabled roof and an American flag in downtown Chelan, with flower baskets along its restaurant terrace.",
  focus: "object-[42%_50%]",
};
const photoCredits = [
  { title: "Chelan, WA - Riverwalk 02", href: "https://commons.wikimedia.org/wiki/File:Chelan,_WA_-_Riverwalk_02.jpg" },
  { title: "Chelan, WA - Campbell’s", href: "https://commons.wikimedia.org/wiki/File:Chelan,_WA_-_Campbell%27s.jpg" },
];
const creditLink = "font-semibold text-lake-deep underline hover:text-hearth";

export default function WhyChelanPage() {
  return (
    <>
      {/* The lake fills the hero, with white text over the district heroes' dark fade (owner, Dec 28, 2026).
          The heading is the page's name; the Narrative chapter's title was too abstract (owner, same day).
          On phones the fade is as tall as the text (in px), so the lake above it stays bright. */}
      <section
        aria-labelledby="why-chelan-title"
        className="relative isolate flex h-(--district-hero-h) flex-col justify-end overflow-hidden px-[clamp(20px,4.5vw,64px)] pb-[clamp(28px,4.5vw,64px)] text-white"
      >
        <Image
          src={lakeView}
          alt="Lake Chelan on a clear summer evening, seen from a garden terrace, with vineyards on the near shore and golden hills and mountains beyond."
          fill
          preload
          placeholder="blur"
          sizes="100vw"
          className="-z-20 object-cover object-[50%_48%]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgb(59_47_42/0.76)_0,rgb(59_47_42/0.7)_140px,rgb(59_47_42/0.62)_250px,rgb(59_47_42/0)_420px)] lg:bg-[linear-gradient(to_top,rgb(59_47_42/0.74)_0%,rgb(59_47_42/0.66)_30%,rgb(59_47_42/0.5)_55%,rgb(59_47_42/0)_85%)] lg:[mask-image:linear-gradient(to_right,black_0,black_860px,rgb(0_0_0/0.3)_1240px)]"
        />
        <div className="flex max-w-[820px] flex-col gap-4">
          <h1 id="why-chelan-title" className="text-hero leading-[0.95] tracking-[-0.03em]">
            {whyChelanLink.label}
          </h1>
          <p className="max-w-[600px] text-[clamp(19px,1.6vw,22px)] leading-lead">{closing}</p>
        </div>
      </section>

      {/* The hook, straight after the lake (owner, Dec 27, 2026). One large photo at a time: the drone
          photos lose their detail when they are small (owner, Dec 28, 2026). */}
      <section aria-labelledby="nearby-title" className={`bg-sand ${room} ${pad}`}>
        <Reveal as="h2" kind="head" id="nearby-title" className="text-section leading-none">
          Close to what matters most
        </Reveal>
        <div className="mt-8 lg:mt-10">
          <NearbyPhotos places={[...nearbyPlaces, riverwalk, downtown, ballFields, autoParts]} />
          <p className="mt-3 text-[0.9375rem] leading-normal text-muted">
            Riverwalk Park and Downtown Chelan photos:{" "}
            <a href={photoCredits[0].href} className={creditLink}>
              {photoCredits[0].title}
            </a>{" "}
            and{" "}
            <a href={photoCredits[1].href} className={creditLink}>
              {photoCredits[1].title}
            </a>{" "}
            by Joe Mabel, 2008, cropped,{" "}
            <a href="https://creativecommons.org/licenses/by-sa/3.0/" className={creditLink}>
              CC BY-SA 3.0
            </a>
          </p>
        </div>
        <p className="mt-8 max-w-[760px] text-lg leading-lead sm:text-xl lg:mt-10">{notPartners}</p>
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
