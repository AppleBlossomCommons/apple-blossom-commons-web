import Image, { type StaticImageData } from "next/image";
import { ChapterDetails } from "@/components/home/ChapterDetails";
import { chapterEyebrow } from "@/components/site/layout";
import { chapterLabel, chapterPart, homeChapter } from "@/lib/home-chapters";
import morningBlinds from "@/public/images/home/day-0800-morning-blinds.jpg";
import videoVisit from "@/public/images/home/day-0900-video-visit.jpg";
import marketHall from "@/public/images/plan/village-market-hall.webp";
import visionTechnology from "@/public/images/plan/vision-technology.webp";
import { visionImages } from "@/lib/place-images";

type Moment = { time: string; text: string; photo: StaticImageData; alt: string; focus?: string };

// Vision Book p. 11 ("A day in the life"), word for word (owner decision, Dec 13, 2026). The time
// labels replace the book's "At 8 a.m.," openings. The two sentences about the neighborhood cart are
// left out: it's a phase 3 idea (p. 17) and would read as a promise on Home.
//
// One picture per moment (owner request, Dec 13, 2026), all AI renderings. 8 a.m. and 9 a.m. were
// made for these lines (prompts #1 and #2 in Claude outputs/image-prompts-2026-12-13.md). 10 a.m.
// shares the Neighborhoods "Technology that supports people" picture (owner request, Dec 13, 2026):
// the shuttle waits outside the window. It shows a robot with a face, still waiting on Andy's sign-off.
const moments: Moment[] = [
  {
    time: "8 a.m.",
    text: "Your cottage opens the blinds and reminds you of a routine appointment.",
    photo: morningBlinds,
    alt: "An older man stretches on the edge of his bed in a bright cottage bedroom, beside a window with its linen shade half raised over pines and the lake, and a small display on the bedside table.",
  },
  {
    time: "9 a.m.",
    text: "You speak with your clinician by video.",
    photo: videoVisit,
    alt: "An older woman in an armchair smiles at her clinician on a tablet beside a cup of tea, in a cottage living room with tall windows onto pines and the lake.",
    // Keeps both the tablet and the woman in the tall desktop crop.
    focus: "object-[65%_50%]",
  },
  {
    time: "10 a.m.",
    text: "You ask your assistant to arrange a ride to the café and confirm your usual coffee order.",
    photo: visionTechnology,
    alt: visionImages.technology.alt,
    // Keeps the woman, the shuttle outside and the robot in the tall desktop crop.
    focus: "object-[60%_50%]",
  },
  {
    time: "Later",
    text: "You shop for groceries, meet friends, attend a painting class or visit the garden. You decide when to return home.",
    photo: marketHall,
    alt: "Illustrative concept of Market Hall: an open timber hall with tables of fruit, vegetables, bread and flowers, where a vendor helps a shopper, doors rolled up to a terrace.",
  },
];

/**
 * "A day in the life": four moments, each a picture with its time and Andy's words (p. 11).
 * Four columns on wide screens, two on tablets, one on phones. Static: no scroll-in motion
 * (owner request, Dec 13, 2026). No Vision Book picture, because its café image shows a crowd.
 *
 * Since Dec 14, 2026 it opens Home's chapter 5 (data/home-chapters.json), so it carries the
 * chapter's id and label, and the whole of the Vision Narrative's "Imagine a day in the life"
 * sits under the moments, behind "Read the full chapter". That chapter includes the cart that
 * greets you by name and its own "not a promise" line; the staffed-shuttle card follows right after
 * (PhotoSteps), as the proposal asked.
 */
export function DayInTheLife() {
  const chapter = homeChapter("a-day-in-the-life");
  return (
    <section
      id={chapter.id}
      tabIndex={-1}
      aria-labelledby="day-title"
      className="bg-linen px-[clamp(16px,4vw,56px)] pb-[clamp(64px,7vw,96px)] pt-[clamp(56px,7vw,96px)] outline-none lg:px-(--frame-gutter)"
    >
      <div className="mb-10 flex flex-col gap-3 sm:mb-14">
        <p className={`${chapterEyebrow} mb-2`}>{chapterLabel(chapter)}</p>
        <h2 id="day-title" className="text-section leading-none">
          A day in the life
        </h2>
        {/* Vision Book p. 11's closing line, moved up beside the heading (owner asked for an audit,
            Dec 13, 2026): at the bottom it echoed "You decide when to return home." and sat alone
            above a gap. The book's subtitle, "From morning coffee to sunset.", was dropped: the time
            labels on the photos already walk through the day. Later the same day (owner: still awkward
            beside the heading, in bold display type) it became a quiet subtitle directly under it. */}
        <p className="text-xl leading-lead text-muted sm:text-[23px]">Your day belongs to you.</p>
      </div>

      <ol className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {moments.map((m) => (
          <li key={m.time} className="flex flex-col gap-4">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[clamp(16px,1.6vw,24px)] lg:aspect-[4/5]">
              <Image
                src={m.photo}
                alt={m.alt}
                fill
                placeholder="blur"
                sizes="(min-width: 1024px) 23vw, (min-width: 640px) 46vw, 100vw"
                className={`object-cover ${m.focus ?? "object-center"}`}
              />
            </div>
            <div className="flex flex-col gap-2">
              <p className="text-[0.9375rem] font-bold text-muted">{m.time}</p>
              <p className="text-xl leading-snug">{m.text}</p>
            </div>
          </li>
        ))}
      </ol>

      <ChapterDetails chapters={[chapterPart("a-day-in-the-life", "day-in-the-life").chapter]} className="mt-12 sm:mt-16" />
    </section>
  );
}
