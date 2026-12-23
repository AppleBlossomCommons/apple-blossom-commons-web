import { ShowAllText } from "@/components/vision/ShowAllText";
import { VisionText } from "@/components/vision/VisionText";
import { VISION_OPENING } from "@/lib/developer-vision";

/**
 * The rest of Our Vision's first chapter: the slogan and the two aspirations from the cover of
 * Andy's Complete Developer Vision, with his whole opening section behind "Read the full section".
 * The aspirations stay in view when it opens: they come from the cover, so the full text doesn't repeat them.
 * "Show the full text" opens this and every later section at once.
 */
export function VisionOpening() {
  const { aspirations, blocks, slogan } = VISION_OPENING;
  const lines = slogan.match(/[^.]+\./g) ?? [slogan];
  return (
    <section
      aria-labelledby="opening-title"
      className="grid items-start gap-x-16 gap-y-7 bg-linen px-[clamp(16px,4vw,56px)] py-[clamp(56px,7vw,96px)] lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:px-(--frame-gutter)"
    >
      <div className="flex flex-col items-start gap-7">
        <h2 id="opening-title" className="text-section leading-[1.08]">
          {lines.map((l) => (
            <span key={l} className="block">
              {l.trim()}{" "}
            </span>
          ))}
        </h2>
        <ShowAllText />
      </div>
      <div className="flex flex-col gap-7">
        <div className="flex max-w-[680px] flex-col gap-[0.85em] text-xl leading-lead sm:text-[23px]">
          {aspirations.map((a) => (
            <p key={a}>{a}</p>
          ))}
        </div>
        <VisionText title={slogan} blocks={blocks} />
      </div>
    </section>
  );
}
