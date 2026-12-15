import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { buttonClass } from "@/components/site/buttons";
import { chapterEyebrow } from "@/components/site/layout";
import { chapterHref, chapterLabel, HOME_CHAPTERS, VISION_PAGE } from "@/lib/home-chapters";
import coupleWalking from "@/public/images/home/couple-walking-path.jpg";
import heritageGarden from "@/public/images/home/heritage-garden-raised-beds.jpg";
import lakeView from "@/public/images/home/lake-chelan-view.jpg";
import stepNeighborhood from "@/public/images/home/step-neighborhood.jpg";
import tourAerial from "@/public/images/home/tour-teaser-aerial.jpg";
import landToday from "@/public/images/home/vision-land-today.jpg";

/**
 * "The vision in brief" (Andy's feedback, Dec 14, 2026): Home's summary of the Our Vision page,
 * right under the hero. One card per chapter (chapters 2 to 7; chapter 1 is the hero film), each
 * with its blue chapter label, a photo already published on the site and one Vision Book line,
 * word for word ("brief" in data/home-chapters.json). Each whole card links to its chapter.
 *
 * The photos are decorative (empty alt): the label and the line are the card's text. Static, as on
 * the rest of Home since Dec 13, 2026.
 */
const photos: Record<string, { src: StaticImageData; focus?: string }> = {
  "why-chelan": { src: lakeView, focus: "object-[50%_55%]" },
  "what-is-planned": { src: tourAerial },
  "who-is-it-for": { src: heritageGarden, focus: "object-[45%_50%]" },
  "a-day-in-the-life": { src: stepNeighborhood },
  "what-comes-first": { src: landToday },
  "our-legacy": { src: coupleWalking },
};

export function VisionBrief() {
  const chapters = HOME_CHAPTERS.filter((c) => c.brief && photos[c.id]);
  return (
    <section
      id="vision-in-brief"
      // The hero film's "Continue" glides here and moves focus here. A container: no focus ring.
      tabIndex={-1}
      aria-labelledby="brief-title"
      className="bg-sand px-[clamp(16px,4vw,56px)] pb-[clamp(56px,7vw,104px)] pt-[clamp(24px,3vw,44px)] outline-none lg:px-(--frame-gutter)"
    >
      {/* Its top shows in the band the hero leaves free, so the heading comes first and stays short. */}
      <div className="mb-8 flex flex-wrap items-end justify-between gap-x-10 gap-y-5 sm:mb-12">
        <h2 id="brief-title" className="text-section leading-none">
          The vision in brief
        </h2>
        <Link href={VISION_PAGE} className={buttonClass("secondary", "md")}>
          Read our vision
        </Link>
      </div>

      <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-y-14">
        {chapters.map((c) => {
          const photo = photos[c.id];
          return (
            <li key={c.id} className="group relative flex flex-col gap-4">
              <div className="relative aspect-[3/2] overflow-hidden rounded-[clamp(16px,1.6vw,24px)]">
                <Image
                  src={photo.src}
                  alt=""
                  fill
                  placeholder="blur"
                  sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 100vw"
                  className={`object-cover transition-transform duration-[900ms] ease-(--ease-out) motion-safe:group-hover:scale-[1.04] ${photo.focus ?? "object-center"}`}
                />
              </div>
              <h3 className={chapterEyebrow}>
                {/* The whole card is the link (its ::after covers the card); the label names it. */}
                <Link
                  href={chapterHref(c.id)}
                  className="text-lake-deep no-underline outline-none after:absolute after:inset-0 after:rounded-[clamp(16px,1.6vw,24px)] after:content-[''] focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-lake-deep hover:text-lake-deep"
                >
                  {chapterLabel(c)}
                </Link>
              </h3>
              <p className="max-w-[30ch] font-display text-[22px] font-semibold leading-[1.2] tracking-[-0.01em] text-balance sm:text-[24px]">
                {c.brief}
              </p>
              <p aria-hidden="true" className="mt-auto font-bold text-hearth underline decoration-sage-deep decoration-2 underline-offset-4 group-hover:decoration-hearth">
                Read the chapter&nbsp;→
              </p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
