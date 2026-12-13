import { KeyFacts } from "@/components/home/KeyFacts";
import { eyebrow } from "@/components/site/layout";
import keyFactData from "@/data/key-facts.json";

// The figure is read from the data, never typed here (CLAUDE.md rule 4).
const acres = keyFactData.siteAcres.value;

/**
 * "Why Apple Blossom Commons" (Vision Book rebuild, docs/17-vision-book-content.md, section 3).
 * Andy's exact wording (owner decision, Dec 13, 2026): the heading and first paragraph are Vision
 * Book p. 8, the second paragraph p. 2. On Home it's a pinned sheet that slides over the hero, so it
 * fills the screen below the header: the words at the top, the key facts at the bottom.
 */
export function WhyItExists() {
  return (
    <section
      aria-labelledby="why-title"
      className="flex min-h-[calc(100svh-64px)] flex-col justify-between gap-12 bg-sand px-[clamp(16px,4vw,56px)] pb-[clamp(40px,5vw,72px)] pt-[clamp(48px,6vw,96px)] lg:px-(--frame-gutter)"
    >
      {/* Wide screens: the heading on the left, the two paragraphs beside it, aligned to its last line. */}
      <div className="grid gap-6 sm:gap-8 lg:grid-cols-[minmax(0,6fr)_minmax(0,6fr)] lg:items-end lg:gap-x-16">
        <div className="flex flex-col gap-6 sm:gap-8">
          <p className={eyebrow}>Why Apple Blossom Commons</p>
          <h2 id="why-title" className="max-w-[16ch] text-[40px] leading-[1.02] sm:text-[clamp(48px,5vw,72px)]">
            Growing older without growing apart
          </h2>
        </div>
        <div className="flex max-w-[640px] flex-col gap-5 text-xl leading-normal">
          <p>
            Home is where memories live and friendships grow. Yet changing mobility, housing costs and the demands of maintaining a home can make
            remaining in a familiar community difficult. We believe there should be more possibilities.
          </p>
          <p>
            Our approximately {acres}-acre master-planned vision asks how people can continue to live independently and meaningfully as they
            grow older, without losing their connections to the people and places they love.
          </p>
        </div>
      </div>
      <KeyFacts className="max-w-[1040px]" />
    </section>
  );
}
