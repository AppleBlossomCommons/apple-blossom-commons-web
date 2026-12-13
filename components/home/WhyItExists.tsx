import { KeyFacts } from "@/components/home/KeyFacts";
import { eyebrow } from "@/components/site/layout";
import keyFactData from "@/data/key-facts.json";

// The figure is read from the data, never typed here (CLAUDE.md rule 4): "About 150" → "about 150".
const acreage = keyFactData.facts.find((f) => f.id === "acreage")?.value?.toLowerCase();

/**
 * "Why Apple Blossom Commons" (Vision Book rebuild, docs/17-vision-book-content.md, section 3).
 * The question the plan is built around (Vision Book pp. 2 and 8), the problem behind it, and three
 * key facts. On Home it's a pinned sheet that slides over the hero, so it fills the screen below the
 * header: the question at the top, the facts at the bottom.
 */
export function WhyItExists() {
  return (
    <section
      aria-labelledby="why-title"
      className="flex min-h-[calc(100svh-64px)] flex-col justify-between gap-12 bg-sand px-[clamp(16px,4vw,56px)] pb-[clamp(40px,5vw,72px)] pt-[clamp(48px,6vw,96px)] lg:px-(--frame-gutter)"
    >
      {/* Wide screens: the question on the left, the paragraph beside it, aligned to its last line. */}
      <div className="grid gap-6 sm:gap-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:gap-x-16">
        <div className="flex flex-col gap-6 sm:gap-8">
          <p className={eyebrow}>Why Apple Blossom Commons</p>
          <h2 id="why-title" className="max-w-[22ch] text-[34px] leading-[1.04] sm:text-page">
            How can people keep living independently as they grow older, without losing the people and places they love?
          </h2>
        </div>
        <p className="max-w-[640px] text-xl leading-normal sm:text-[23px] lg:text-xl">
          Home is where memories live and friendships grow. Yet changing mobility, housing costs and the work of keeping up a home can make it
          hard to stay in a familiar community. Apple Blossom Commons is a master plan for {acreage} acres in Chelan, shaped around that question.
        </p>
      </div>
      <KeyFacts className="max-w-[1040px]" />
    </section>
  );
}
