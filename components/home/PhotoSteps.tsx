"use client";

import Image, { type StaticImageData } from "next/image";
import {
  type CSSProperties,
  Fragment,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";
import stepNeighborhood from "@/public/images/home/step-neighborhood.jpg";
import stepHealthcare from "@/public/images/home/step-healthcare.jpg";
import stepMobility from "@/public/images/home/step-mobility.jpg";
import stepSavored from "@/public/images/home/step-savored.jpg";
import technology from "@/public/images/plan/technology-human-touch.jpg";
import { chapterEyebrow } from "@/components/site/layout";

type Step = {
  /** The time of day this card stands for, from Vision Book p. 11 (none on the opening card). */
  time?: string;
  /** Vision Book p. 11's line for that time, word for word, opening the card. */
  moment?: string;
  title: string;
  /** The page's bold lead line, when it has one under its title. */
  lead?: string;
  /** The page's body, one string per paragraph. */
  body: string[];
  /** The page's italic closing line. */
  closing: string;
  photo: StaticImageData;
  alt: string;
  /** Which part of the photo stays in view when the card crops it (Tailwind object-position class). */
  focus?: string;
};

/** The least height of a stacked card's photo above the words over it; below it, the cards don't stack (see `fits`). */
const MIN_PHOTO = 200;

/** Stands in the cottage card's body for the Narrative paragraph PhotoSteps receives as a prop. */
const COTTAGE_OPENING = "{cottage-opening}";

// Since Dec 15, 2026 (owner) the cards follow the day of Vision Book p. 11: each but the first opens
// with that page's line for its time (8 a.m. … Later; the time labels replace the book's "At 8 a.m.,"
// openings, ours), and the cottage card moved up to 8 a.m. The two p. 11 sentences about the
// neighborhood cart stay out (a phase 3 idea, p. 17); they are in the full Narrative chapter below.
// The four moment photos that ran above the cards (DayInTheLife, removed) are no longer used.
//
// One Vision Book page per card, word for word (owner decision, Dec 13, 2026: use Andy's exact
// wording; docs/17-vision-book-content.md, section 3). The book's small labels and image captions
// are left out. All five photos are AI images with people, published under the owner's decision and
// still waiting on Andy's sign-off.
const steps: Step[] = [
  {
    // p. 10.
    title: "A neighborhood that grows with you",
    lead: "Imagine growing older without growing limited.",
    body: [
      "Imagine a beautiful cottage in Chelan, where your home understands your preferences, your neighborhood makes daily journeys easier, and technology quietly supports your independence. Routine healthcare can take place at home when clinically appropriate, with physical healthcare nearby when needed.",
      "Our aspiration is a neighborhood where people can continue to discover, contribute and belong, regardless of whether they can drive. The future is not an institutional setting: it is an ordinary, beautiful life with extraordinary support.",
    ],
    closing: "Because growing older should never mean living less.",
    // Made for this card after the Vision Book's p. 10 illustration (prompt #11, Dec 13, 2026).
    photo: stepNeighborhood,
    alt: "On a flower-lined lane between single-storey cottages, two older friends walk with coffee, a care aide pushes a smiling resident in a wheelchair, and neighbors tend raised garden beds, with a café, the lake and golden hills beyond.",
    focus: "object-[40%_62%]",
  },
  {
    // p. 18 (owner chose it over p. 19, "Innovation with a human touch", Dec 13, 2026). Since Dec 15,
    // 2026 (owner) the title is the Vision Narrative's chapter title, "The intelligent cottage", and
    // p. 18's own title is the bold lead line. The body opens with the Narrative chapter's first
    // paragraph (passed in from data/vision-narrative.json, see PhotoSteps' `cottageOpening`), then
    // p. 18's second paragraph. Each paragraph is whole and word for word; none is merged. p. 18's
    // first paragraph ("The most meaningful technology…") was dropped the same day so the photo keeps
    // its height (owner's permission to shorten); the Narrative paragraph covers lighting and controls.
    time: "8 a.m.",
    moment: "Your cottage opens the blinds and reminds you of a routine appointment.",
    title: "The intelligent cottage",
    lead: "A smarter home. A fuller life.",
    body: [
      COTTAGE_OPENING,
      "We hope to explore intelligent home design, optional ambient sensors, appliance safety alerts, assistive robotics and telehealth access. Technologies should be evaluated for usability, reliability, cost and compatibility with residents' needs. They are not substitutes for clinical judgment, emergency response or personal care.",
    ],
    closing:
      "Technology should give people more freedom to enjoy the things that matter.",
    photo: technology,
    alt: "In a bright cottage living room, an older woman raises her hand toward the windows as the shades rise, while her daughter smiles beside her holding a tablet.",
    focus: "object-[50%_75%]",
  },
  {
    // p. 13. Names the hospital and clinic only as nearby (CLAUDE.md, Dec 13, 2026 update); the
    // "partnerships" sentence is the book's own, followed by "No provider participation is assumed".
    time: "9 a.m.",
    moment: "You speak with your clinician by video.",
    title: "Healthcare close to home",
    lead: "Virtual when appropriate. Physical when needed.",
    body: [
      "Routine follow-ups, chronic condition management and preventive consultations could be conducted remotely when appropriate. Connected devices could share selected readings with clinicians with consent. Nearby Lake Chelan Health Hospital and Columbia Valley Community Health offer important locational advantages.",
      "Future partnerships could explore home health, rehabilitation, transportation and care navigation. No provider participation is assumed; clinical decisions, emergency protocols and licensing requirements must govern implementation.",
    ],
    closing:
      "Care that fits into life, rather than life revolving around care.",
    photo: stepHealthcare,
    alt: "A visiting nurse checks an older man's blood pressure at his kitchen table while his wife pours tea, in a bright cottage kitchen with views of the hills.",
    focus: "object-[50%_70%]",
  },
  {
    // p. 14. The title is the page's lead line without its period (owner asked to keep it), so the
    // card has no separate lead; the book's own title, "Intelligent neighborhood mobility", is unused.
    time: "10 a.m.",
    moment: "You ask your assistant to arrange a ride to the café and confirm your usual coffee order.",
    title: "Freedom without needing to drive",
    body: [
      "Imagine requesting a low-speed electric cart by voice, phone or a simple call button. With permission, it recognizes your preferences, coordinates a café order and takes you to participating shops, gardens or community activities.",
      "Start with staffed electric shuttles and accessible boarding. Explore autonomous operation only on validated routes, with remote or on-site human support, safe stopping, weather protocols and regulatory review. Public-road travel and grocery connections require separate assessment.",
    ],
    closing: "The freedom to go somewhere should not depend on owning a car.",
    photo: stepMobility,
    alt: "Two older women walk a landscaped path between cottages as an attendant helps a resident onto a small electric shuttle.",
    focus: "object-[60%_70%]",
  },
  {
    // p. 23, in full (owner request, Dec 13, 2026).
    time: "Later",
    moment: "You shop for groceries, meet friends, attend a painting class or visit the garden. You decide when to return home.",
    title: "Life is meant to be savored",
    body: [
      "Chelan Wine Village is envisioned as a complementary lifestyle district within Apple Blossom Commons, celebrating the region's wine heritage, culinary creativity and local entrepreneurship.",
      "Potential wineries, breweries, cafés, restaurants, artisan businesses and gathering places could offer experiences throughout the year. The district should complement rather than dominate permanent residential life. Future operators would need to address compatibility, parking, noise, licensing and market demand.",
    ],
    closing: "A place to meet an old friend or make a new one.",
    photo: stepSavored,
    alt: "Two old friends laugh and hold hands over glasses of wine and a plate of bread and cheese on a stone terrace under a vine-covered pergola, with the lake beyond.",
    focus: "object-[50%_55%]",
  },
];

/**
 * Chapter 5, "A day in the life" (since Dec 15, 2026, owner): the chapter's label and Vision Book
 * p. 11's closing line, "Your day belongs to you.", as its heading (the heading had repeated the
 * label), then the day told through the five cards: the opening card, then 8 a.m. to Later. It
 * replaced a row of four timed photos (DayInTheLife) above the cards, which read like the photo
 * cards in "Who is it for?" just before it, and the heading "The future of independent living"
 * (the book's title for pp. 10–17). Sand, so the chapter stands apart from the linen sections
 * either side; the cards are linen on it.
 *
 * Before Dec 15, 2026: "The future of independent living": five stacked chapter cards (owner decision, Dec 13, 2026,
 * replacing the title rows with text on the photos, so each step can carry a whole Vision Book page).
 *
 * Left: the heading and the five titles as a progress list; it stays put
 * on wide screens and the current step darkens. Right: one card per step, a photo on top and the
 * page's words below, dark on sand. As you scroll, each card sticks 12px lower than the one before
 * and slides up over it, so the edges of earlier cards peek above the current one. A 35svh spacer
 * after each card holds it fully in view for a while before the next arrives: the words sit at the
 * bottom of the card, which the next card covers first. Spacers, not margins: a sticky box's own
 * margin counts against how far it may stick, and would release the earlier cards too soon.
 *
 * Cards stack only where the `stack:` variant applies (app/globals.css): wide screens at least
 * 720px tall, with motion allowed. There each card is exactly as tall as the screen leaves room for,
 * and the photo takes whatever height the words don't need. Elsewhere (phones, short laptops,
 * reduced motion) the cards follow one another with a 3:2 photo, and the list is hidden.
 *
 * The cards hold no links: a covered card's link would take keyboard focus where it can't be seen.
 *
 * `more` (Dec 14, 2026): the Vision Narrative chapters behind these cards, as "Read the full
 * chapter" rows (ChapterDetails, rendered on the server in app/vision/page.tsx). They sit in their own row
 * under the cards, outside the column the cards stick in, so the last card lets go before them.
 */
export function PhotoSteps({
  id,
  label,
  cottageOpening,
  more,
}: {
  /** The chapter's id (#a-day-in-the-life), for the chapter list and the hero film. */
  id: string;
  /** The chapter's label ("A day in the life"). */
  label: string;
  /** The first paragraph of the Vision Narrative's "The intelligent cottage", for the 8 a.m. card. */
  cottageOpening: string;
  more?: ReactNode;
}) {
  const cards = useRef<(HTMLElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const section = useRef<HTMLElement>(null);
  const texts = useRef<(HTMLDivElement | null)[]>([]);
  const heads = useRef<(HTMLDivElement | null)[]>([]);
  // Whether every card fits on the screen below the header and chapter list with at least a
  // MIN_PHOTO photo. If not (the 8 a.m. card's words are the longest; on most screens under about
  // 1000px tall), the cards don't stack: they follow one another, so none slides under the header.
  // On by default, so tall screens don't shift when this is first measured.
  const [fits, setFits] = useState(true);

  useEffect(() => {
    const measure = () => {
      const el = section.current;
      if (!el) return;
      const sticky = parseFloat(getComputedStyle(el).getPropertyValue("--page-sticky")) || 0;
      // The stacked card height, as in the cards' stack:h-[…] class.
      const card = Math.min(window.innerHeight - 160 - sticky, 860);
      // A card's words: the body under the photo, plus the time line, title and lead over it (not
      // the space above them where the gradient fades in: that is still photo).
      const over = (h: HTMLDivElement | null) => (h ? h.offsetHeight - parseFloat(getComputedStyle(h).paddingTop) : 0);
      const tallest = Math.max(0, ...texts.current.map((t, k) => (t?.offsetHeight ?? 0) + over(heads.current[k])));
      setFits(card - tallest >= MIN_PHOTO);
    };
    measure();
    const ro = new ResizeObserver(measure);
    [...texts.current, ...heads.current].forEach((t) => t && ro.observe(t));
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  // The current step is the last card whose top has passed 60% of the screen height.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.6;
      let i = 0;
      cards.current.forEach((el, k) => {
        if (el && el.getBoundingClientRect().top < line) i = k;
      });
      setActive(i);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section
      ref={section}
      id={id}
      // Read by the `stack:` variant (app/globals.css): "off" when a card wouldn't fit.
      data-stack={fits ? "on" : "off"}
      // The chapter list glides here and moves focus here. A container: no focus ring.
      tabIndex={-1}
      aria-labelledby="day-title"
      className="grid grid-cols-1 gap-x-[clamp(24px,4vw,64px)] bg-sand px-[clamp(16px,2.4vw,32px)] pb-[clamp(48px,6vw,96px)] pt-[clamp(56px,7vw,96px)] outline-none lg:grid-cols-[minmax(0,3fr)_minmax(0,9fr)] lg:px-(--frame-gutter) xl:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]"
    >
      <div>
        <div className="mb-8 flex max-w-[420px] flex-col items-start gap-6 lg:sticky lg:top-[calc(100px+var(--page-sticky))] lg:mb-0">
          <div className="flex flex-col gap-5">
            <p className={chapterEyebrow}>{label}</p>
            <h2 id="day-title" className="text-section leading-none">
              Your day belongs to you.
            </h2>
          </div>
          {/* Progress list. Hidden from screen readers: each card's own heading says the same. */}
          <ol
            aria-hidden="true"
            className="mt-4 hidden flex-col gap-3.5 lg:flex"
          >
            {steps.map((s, i) => (
              <li
                key={s.title}
                className={`flex items-center gap-3 text-[17px] leading-snug transition-colors xl:text-[19px] duration-200 ${i === active ? "text-hearth" : "text-muted"}`}
              >
                <span
                  className={`h-[3px] w-5 shrink-0 rounded-full transition-colors duration-200 ${i === active ? "bg-sage-deep" : "bg-line"}`}
                />
                {/* The time, in a column of its own so the titles line up. */}
                <span className="w-[4.2em] shrink-0 font-bold">{s.time}</span>
                {s.title}
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div className="flex flex-col gap-6 stack:block">
        {steps.map((s, i) => (
          <Fragment key={s.title}>
            <article
              ref={(el) => {
                cards.current[i] = el;
              }}
              aria-labelledby={`step-${i}-title`}
              style={{ "--i": i } as CSSProperties}
              className="flex flex-col overflow-hidden rounded-[clamp(16px,1.6vw,24px)] bg-linen stack:sticky stack:top-[calc(88px+var(--page-sticky)+var(--i)*12px)] stack:h-[min(calc(100svh-160px-var(--page-sticky)),860px)] stack:shadow-[0_-1px_0_rgb(59_47_42/0.08)]"
            >
              {/* The photo, with the card's time line, title and lead over its lower part (owner,
                  Dec 15, 2026: as in the district page heroes), so the photo keeps its height
                  however long the words are. A hearth gradient rises behind the words only, as on
                  the district heroes, so they read in white over any photo. */}
              <div className="relative isolate flex aspect-[4/5] shrink-0 flex-col justify-end text-white sm:aspect-[3/2] stack:aspect-auto stack:min-h-0 stack:flex-1">
                <Image
                  src={s.photo}
                  alt={s.alt}
                  fill
                  placeholder="blur"
                  sizes="(min-width: 1024px) 60vw, 100vw"
                  className={`-z-10 object-cover ${s.focus ?? "object-center"}`}
                />
                <div
                  ref={(el) => {
                    heads.current[i] = el;
                  }}
                  className="relative flex flex-col gap-4 px-6 pb-6 pt-20 sm:px-10 sm:pb-7 stack:px-9 stack:pb-6"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgb(59_47_42/0.86)_0%,rgb(59_47_42/0.8)_55%,rgb(59_47_42/0.62)_78%,rgb(59_47_42/0)_100%)]"
                  />
                  {/* The time and p. 11's line for it, above the title: the day is the thread. */}
                  {s.moment && (
                    <p className="max-w-[720px] text-[17px] leading-snug xl:text-[18px]">
                      <span className="mr-2 font-bold">{s.time}</span>
                      <span className="text-white/90">{s.moment}</span>
                    </p>
                  )}
                  <div className="flex flex-col gap-2">
                    <h3
                      id={`step-${i}-title`}
                      className="text-[28px] leading-[1.05] lg:text-[clamp(28px,2.4vw,34px)]"
                    >
                      {s.title}
                    </h3>
                    {s.lead && (
                      <p className="text-[19px] font-bold leading-snug xl:text-[20px]">
                        {s.lead}
                      </p>
                    )}
                  </div>
                </div>
              </div>
              {/* Type hierarchy (owner request, Dec 13, 2026: headings and body read too alike, and
                  paragraph breaks were lost). Title large; lead bold; body at the site's 1.45 line
                  height with 0.85em between paragraphs, clearly more than the ~10px between lines;
                  the closing line set off by a sage rule rather than competing with the title. */}
              <div
                ref={(el) => {
                  texts.current[i] = el;
                }}
                className="flex shrink-0 flex-col gap-5 px-6 pb-7 pt-6 sm:px-10 sm:pb-9 sm:pt-7 stack:gap-4 stack:px-9 stack:pb-8 stack:pt-6">
                <div className="flex max-w-[720px] flex-col gap-[0.85em] text-[17px] leading-[1.45] xl:text-[18px]">
                  {s.body.map((p) => (p === COTTAGE_OPENING ? cottageOpening : p)).map((para) => (
                    <p key={para.slice(0, 24)}>{para}</p>
                  ))}
                </div>
                <p className="max-w-[720px] border-l-[3px] border-sage-deep pl-4 font-display text-[19px] font-semibold leading-snug xl:text-[20px]">
                  {s.closing}
                </p>
              </div>
            </article>
            {/* After every card, the last included (owner, Dec 15, 2026: "Life is meant to be
                savored" scrolled away at once), so each holds before moving on. */}
            <div
              aria-hidden="true"
              className="hidden h-[35svh] stack:block"
            />
          </Fragment>
        ))}
      </div>

      {more && <div className="mt-12 sm:mt-16 lg:col-start-2">{more}</div>}
    </section>
  );
}
