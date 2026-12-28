import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { buttonClass } from "@/components/site/buttons";
import { whyChelanLink } from "@/components/site/nav";
import { Unbroken } from "@/components/vision/Unbroken";
import { quoteFrom, VISION_FRAMEWORK, VISION_OPENING } from "@/lib/developer-vision";
import { chapterHref, HOME_CHAPTERS, VISION_PAGE } from "@/lib/home-chapters";
import coupleWalking from "@/public/images/home/couple-walking-path.jpg";
import heritageGarden from "@/public/images/home/heritage-garden-raised-beds.jpg";
import hospitalAerial from "@/public/images/home/brief-hospital-aerial.jpg";
import lakeView from "@/public/images/home/lake-chelan-view.jpg";
import stepMobility from "@/public/images/home/step-mobility.jpg";
import landToday from "@/public/images/home/vision-land-today.jpg";

/**
 * "The vision in brief": Home's summary of the Our Vision page, right under the hero (Andy's
 * feedback, Dec 14, 2026). Since Dec 15, 2026 (owner) a list of questions and answers: each
 * chapter's question (its blue label) answered with a concrete detail, not a tagline, which read
 * as an abstract punchline ("answer" in data/home-chapters.json). Since Dec 23, 2026 (owner) every
 * answer is from Andy's Complete Developer Vision, the text of Our Vision, word for word. Above the
 * list is his one sentence that says what the project is, and below it his note that the plans are
 * conceptual, both as on Our Vision. The answer sits right under its question, with a large photo beside them (below them on phones), so its details can be seen. Each whole
 * row links to its chapter on Our Vision.
 *
 * Rows are split by hairlines, like the FAQ (docs/04 rule 9 allows dividers between questions).
 * Photos are decorative (empty alt): the question and answer are the row's text. Static.
 */
/**
 * The question: the chapter label's blue and capitals, but bigger and extra bold (owner request,
 * Dec 15, 2026), since here it heads its row. Our Vision keeps the smaller label (chapterEyebrow),
 * which sits above a large heading there.
 */
const question = "text-[1.375rem] font-extrabold uppercase leading-tight tracking-[0.04em] text-lake-deep sm:text-[1.75rem]";

/** What the project is, in one sentence: the same one that opens Our Vision (VisionHeader). */
const statement = quoteFrom(
  VISION_OPENING.blocks,
  "Our vision for Apple Blossom Commons is to establish a technology-assisted, senior-friendly, age-in-place community that embraces the natural beauty of Chelan, the convenience of modern living, the reassurance of nearby healthcare and the possibilities of emerging technologies.",
);

const photos: Record<string, { src: StaticImageData; focus?: string }> = {
  "why-chelan": { src: lakeView, focus: "object-[50%_55%]" },
  // A frame of Andy's drone footage (DJI_0152 at 0:15, Dec 15, 2026): the hospital campus next to
  // the site, rather than open land alone (owner request).
  "what-is-planned": { src: hospitalAerial, focus: "object-[40%_60%]" },
  "who-is-it-for": { src: heritageGarden, focus: "object-[45%_50%]" },
  // The neighborhood shuttle, as in the hero film (owner request, Dec 15, 2026).
  "a-day-in-the-life": { src: stepMobility },
  "how-will-it-grow": { src: landToday },
  "our-legacy": { src: coupleWalking },
};

export function VisionBrief() {
  const chapters = HOME_CHAPTERS.filter((c) => c.answer && photos[c.id]);
  return (
    <section
      id="vision-in-brief"
      // The hero film's "Continue" glides here and moves focus here. A container: no focus ring.
      tabIndex={-1}
      aria-labelledby="brief-title"
      className="bg-sand px-[clamp(16px,4vw,56px)] pb-[clamp(56px,7vw,104px)] pt-[clamp(24px,3vw,44px)] outline-none lg:px-(--frame-gutter)"
    >
      {/* Its top shows in the band the hero leaves free, so the heading comes first and stays short. */}
      {/* On phones the button follows the sentence it leads on from; on wider screens it sits beside the heading. */}
      <div className="mb-10 grid justify-items-start gap-x-10 gap-y-6 sm:mb-12 sm:grid-cols-[1fr_auto] sm:items-end sm:gap-y-8">
        <h2 id="brief-title" className="text-section leading-none">
          The vision in brief
        </h2>
        <p className="max-w-[60ch] text-[21px] leading-lead text-pretty sm:col-span-2 sm:row-start-2 sm:text-[27px]">
          <Unbroken>{statement}</Unbroken>
        </p>
        <Link href={VISION_PAGE} className={`${buttonClass("secondary", "md")} sm:col-start-2 sm:row-start-1`}>
          Read our vision
        </Link>
      </div>

      <ul className="divide-y divide-line border-y border-line">
        {chapters.map((c) => {
          const photo = photos[c.id];
          return (
            <li
              key={c.id}
              className="group relative grid items-center gap-x-[clamp(32px,5vw,80px)] gap-y-5 py-8 sm:grid-cols-2 sm:py-10"
            >
              <div className="flex max-w-[46ch] flex-col gap-3">
                <h3 className={question}>
                  {/* The whole row is the link (its ::after covers the row); the question names it. */}
                  <Link
                    // "Why Chelan?" has its own page since Dec 22, 2026 (link: owner, Dec 28, 2026).
                    href={c.id === "why-chelan" ? whyChelanLink.href : chapterHref(c.id)}
                    className="text-lake-deep no-underline outline-none after:absolute after:-inset-x-3 after:inset-y-3 after:rounded-[18px] after:content-[''] focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-lake-deep hover:text-lake-deep"
                  >
                    {c.label}
                  </Link>
                </h3>
                <p className="text-[1.125rem] leading-normal text-pretty sm:text-[1.25rem]">{c.answer && <Unbroken>{c.answer}</Unbroken>}</p>
                <p aria-hidden="true" className="mt-1 font-bold text-hearth underline decoration-sage-deep decoration-2 underline-offset-4 group-hover:decoration-hearth">
                  {c.id === "why-chelan" ? "More about Chelan" : "Read the chapter"}&nbsp;→
                </p>
              </div>
              <div className="relative aspect-[3/2] overflow-hidden rounded-[clamp(14px,1.6vw,22px)]">
                <Image
                  src={photo.src}
                  alt=""
                  fill
                  placeholder="blur"
                  sizes="(min-width: 640px) 45vw, 100vw"
                  className={`object-cover transition-transform duration-[900ms] ease-(--ease-out) motion-safe:group-hover:scale-[1.04] ${photo.focus ?? "object-center"}`}
                />
              </div>
            </li>
          );
        })}
      </ul>
      <p className="mt-6 max-w-[72ch] text-base leading-lead text-muted">{VISION_FRAMEWORK.disclaimer}</p>
    </section>
  );
}
