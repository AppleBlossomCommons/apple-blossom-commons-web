import Image from "next/image";
import { eyebrow } from "@/components/site/layout";
import keyFactData from "@/data/key-facts.json";
import heritageGarden from "@/public/images/home/heritage-garden-raised-beds.jpg";

// The figure is read from the data, never typed here (CLAUDE.md rule 4).
const acres = keyFactData.siteAcres.value;

/**
 * "Why Apple Blossom Commons" (Vision Book rebuild, docs/17-vision-book-content.md, section 3).
 * Andy's exact wording (owner decision, Dec 13, 2026): the heading and first paragraph are Vision
 * Book p. 8, the second paragraph p. 2. A photo sits beside the words.
 *
 * Owner decision, Dec 13, 2026: the section scrolls normally (no longer pinned), and the three key
 * facts under it were removed because the row looked awkward.
 */
export function WhyItExists() {
  return (
    <section
      id="why"
      // The hero film's "Continue" glides here and moves focus here, so keyboard users carry on
      // from this section. A container, so it shows no focus ring.
      tabIndex={-1}
      aria-labelledby="why-title"
      // A shallower top than other sections (Dec 14, 2026), so the photo's top edge shows in the
      // band the hero leaves free at the bottom of the first screen: the cue that the page goes on.
      className="bg-sand px-[clamp(16px,4vw,56px)] pb-[clamp(56px,7vw,104px)] pt-[clamp(24px,3vw,44px)] outline-none lg:px-(--frame-gutter)"
    >
      <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16">
        <div className="relative aspect-[4/3] overflow-hidden rounded-[clamp(16px,1.6vw,24px)] lg:aspect-[4/5]">
          <Image
            src={heritageGarden}
            alt="An older woman in a wheelchair plants herbs in a raised garden bed with a smiling care aide, outside a single-storey building with a timber porch."
            fill
            placeholder="blur"
            sizes="(min-width: 1024px) 42vw, 100vw"
            className="object-cover object-[45%_50%]"
          />
        </div>
        <div className="flex flex-col gap-6 sm:gap-8">
          <p className={eyebrow}>Why Apple Blossom Commons</p>
          <h2 id="why-title" className="max-w-[16ch] text-[40px] leading-[1.02] sm:text-[clamp(48px,4.6vw,68px)]">
            Growing older without growing apart
          </h2>
          <div className="flex max-w-[620px] flex-col gap-5 text-xl leading-lead">
            <p>
              Home is where memories live and friendships grow. Yet changing mobility, housing costs and the demands of maintaining a home can
              make remaining in a familiar community difficult. We believe there should be more possibilities.
            </p>
            <p>
              Our approximately {acres}-acre master-planned vision asks how people can continue to live independently and meaningfully as they
              grow older, without losing their connections to the people and places they love.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
