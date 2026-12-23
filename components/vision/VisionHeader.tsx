import Image from "next/image";
import { chapterEyebrow } from "@/components/site/layout";
import { Unbroken } from "@/components/vision/Unbroken";
import { quoteFrom, VISION_OPENING } from "@/lib/developer-vision";
import cottageLane from "@/public/images/home/step-neighborhood.jpg";

/**
 * The first screen of Our Vision (owner, Dec 22, 2026): the whole vision in under 75 words, so a
 * visitor has it before scrolling. Every word is Andy's, from his Complete Developer Vision
 * (lib/developer-vision.ts): the cover's label, headline and subhead, then the sentence that says
 * what the vision is and the one that says what it means for a person. The framework
 * (VisionFramework) follows as the same vision in one picture. On phones the photo comes right
 * under the headline, so the first screen isn't all text (owner, Dec 22, 2026).
 */
const { blocks, headline, label, subhead } = VISION_OPENING;

const statement = quoteFrom(
  blocks,
  "Our vision for Apple Blossom Commons is to establish a technology-assisted, senior-friendly, age-in-place community that embraces the natural beauty of Chelan, the convenience of modern living, the reassurance of nearby healthcare and the possibilities of emerging technologies.",
);
const meaning = quoteFrom(
  blocks,
  "A community where people can continue to live independently, actively and meaningfully throughout the different seasons of their lives.",
);

export function VisionHeader() {
  // The headline's three short sentences wrap whole, never mid-sentence on wide screens.
  const sentences = headline.match(/[^.]+\./g) ?? [headline];
  return (
    <section
      id="the-vision"
      tabIndex={-1}
      aria-labelledby="vision-title"
      className="bg-linen px-[clamp(16px,4vw,56px)] pb-[clamp(32px,3.4vw,48px)] pt-[clamp(28px,3.4vw,48px)] outline-none lg:px-(--frame-gutter)"
    >
      <p className={chapterEyebrow}>{label}</p>
      <h1 id="vision-title" className="mt-4 text-[38px] leading-[1.02] tracking-[-0.03em] sm:text-[clamp(46px,4.6vw,64px)]">
        {sentences.map((s) => (
          <span key={s} className="sm:inline-block">
            {s.trim()}&nbsp;{" "}
          </span>
        ))}
      </h1>
      <div className="mt-7 grid items-center gap-x-14 gap-y-7 lg:mt-9 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)]">
        <div className="relative aspect-[3/2] overflow-hidden rounded-[clamp(16px,1.6vw,24px)] lg:order-last lg:aspect-[16/11]">
          <Image
            src={cottageLane}
            alt="On a flower-lined lane between single-storey cottages, two older friends walk with coffee, a care aide pushes a smiling resident in a wheelchair, and neighbors tend raised garden beds, with a café, the lake and golden hills beyond."
            fill
            preload
            placeholder="blur"
            sizes="(min-width: 1024px) 44vw, 100vw"
            className="object-cover object-[40%_62%]"
          />
        </div>
        <div className="flex flex-col gap-5">
          <p className="font-display text-[20px] font-semibold leading-snug text-muted sm:text-[22px]">{subhead}</p>
          <p className="text-[21px] leading-lead sm:text-[25px]">
            <Unbroken>{statement}</Unbroken>
          </p>
          <p className="text-xl leading-lead">{meaning}</p>
        </div>
      </div>
    </section>
  );
}
