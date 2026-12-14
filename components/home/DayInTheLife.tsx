import Image, { type StaticImageData } from "next/image";
import orchardKitchen from "@/public/images/home/orchard-grove-kitchen.jpg";
import marketHall from "@/public/images/plan/village-market-hall.webp";
import vintnersWalk from "@/public/images/plan/village-vintners-walk.webp";
import visionHome from "@/public/images/plan/vision-home.webp";

type Moment = { time: string; text: string; photo: StaticImageData; alt: string; focus?: string };

// Vision Book p. 11 ("A day in the life"), word for word (owner decision, Dec 13, 2026). The time
// labels replace the book's "At 8 a.m.," openings. The two sentences about the neighborhood cart are
// left out: it's a phase 3 idea (p. 17) and would read as a promise on Home.
//
// One picture per moment (owner request, Dec 13, 2026), all AI renderings already on the site.
// 9 a.m. is a stand-in: no picture of a video visit exists yet (docs/17, section 4).
const moments: Moment[] = [
  {
    time: "8 a.m.",
    text: "Your cottage opens the blinds and reminds you of a routine appointment.",
    photo: orchardKitchen,
    alt: "An older couple laughs while cooking together in a bright kitchen with timber beams and tall windows onto pines and lavender.",
  },
  {
    time: "9 a.m.",
    text: "You speak with your clinician by video.",
    photo: visionHome,
    alt: "Illustrative concept of a single-storey cottage: an older couple laughs over coffee at a small table on the covered porch, with lavender and golden hills beyond.",
  },
  {
    time: "10 a.m.",
    text: "You ask your assistant to arrange a ride to the café and confirm your usual coffee order.",
    photo: vintnersWalk,
    alt: "Illustrative concept of Vintner's Walk: an older couple with coffee cups strolls a quiet lane of timber and stone shopfronts with café tables, planters and string lights.",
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
 */
export function DayInTheLife() {
  return (
    <section
      aria-labelledby="day-title"
      className="bg-linen px-[clamp(16px,4vw,56px)] pb-[clamp(64px,7vw,96px)] pt-[clamp(56px,7vw,96px)] lg:px-(--frame-gutter)"
    >
      <div className="mb-10 grid grid-cols-[repeat(auto-fit,minmax(min(100%,380px),1fr))] items-end gap-x-16 gap-y-4 sm:mb-14">
        <h2 id="day-title" className="text-section leading-none">
          A day in the life
        </h2>
        <p className="max-w-[520px] text-xl text-muted">From morning coffee to sunset.</p>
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
      <p className="mt-12 font-display text-[clamp(24px,2.2vw,30px)] font-semibold leading-snug sm:mt-16">Your day belongs to you.</p>
    </section>
  );
}
