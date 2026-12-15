import { ChapterEyebrow } from "@/components/home/Chapters";
import { homeChapter } from "@/lib/home-chapters";
import { FILM } from "@/lib/vision-film";

/**
 * The top of the Our Vision page: chapter 1, "The vision" (on Home that chapter is the hero film).
 * "Our vision" is ours; the two lines under it are the Vision Book's cover (p. 1), word for word,
 * read from the film's script (data/vision-film.json), where they are lines 2 and 3, so the acreage
 * comes from data/key-facts.json.
 */
export function VisionHeader() {
  const c = homeChapter("the-vision");
  const [, lede, slogans] = FILM.lines;
  return (
    <section
      id={c.id}
      tabIndex={-1}
      aria-labelledby="vision-title"
      className="flex flex-col gap-5 bg-linen px-[clamp(16px,4vw,56px)] pb-[clamp(40px,5vw,72px)] pt-[clamp(40px,6vw,88px)] outline-none sm:gap-6 lg:px-(--frame-gutter)"
    >
      <ChapterEyebrow chapter={c} />
      <h1 id="vision-title" className="text-[46px] leading-[0.95] tracking-[-0.03em] sm:text-page">
        Our vision
      </h1>
      <p className="max-w-[760px] text-xl leading-lead sm:text-[25px]">{lede.text}</p>
      <p className="font-display text-[20px] font-semibold leading-snug text-muted sm:text-[22px]">{slogans.text}</p>
    </section>
  );
}
