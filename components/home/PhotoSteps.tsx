"use client";

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import {
  type CSSProperties,
  Fragment,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";
import { buttonClass } from "@/components/site/buttons";
import stepNeighborhood from "@/public/images/home/step-neighborhood.jpg";
import stepHealthcare from "@/public/images/home/step-healthcare.jpg";
import stepMobility from "@/public/images/home/step-mobility.jpg";
import stepSavored from "@/public/images/home/step-savored.jpg";
import technology from "@/public/images/plan/technology-human-touch.jpg";

type Step = {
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
    // p. 13. Names the hospital and clinic only as nearby (CLAUDE.md, Dec 13, 2026 update); the
    // "partnerships" sentence is the book's own, followed by "No provider participation is assumed".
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
    // p. 18 (owner chose it over p. 19, "Innovation with a human touch", Dec 13, 2026).
    title: "A smarter home. A fuller life.",
    body: [
      "The most meaningful technology is often the technology that quietly makes life easier. Imagine lighting that gently illuminates a pathway at night, simple voice controls, reminders and convenient communication with family.",
      "We hope to explore intelligent home design, optional ambient sensors, appliance safety alerts, assistive robotics and telehealth access. Technologies should be evaluated for usability, reliability, cost and compatibility with residents' needs. They are not substitutes for clinical judgment, emergency response or personal care.",
    ],
    closing:
      "Technology should give people more freedom to enjoy the things that matter.",
    photo: technology,
    alt: "In a bright cottage living room, an older woman raises her hand toward the windows as the shades rise, while her daughter smiles beside her holding a tablet.",
    focus: "object-[50%_75%]",
  },
  {
    // p. 23, in full (owner request, Dec 13, 2026).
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
 * "The future of independent living": five stacked chapter cards (owner decision, Dec 13, 2026,
 * replacing the title rows with text on the photos, so each step can carry a whole Vision Book page).
 *
 * Left: the heading, the "How it works" button and the five titles as a progress list; it stays put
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
 * chapter" rows (ChapterDetails, rendered on the server in app/page.tsx). They sit in their own row
 * under the cards, outside the column the cards stick in, so the last card lets go before them.
 */
export function PhotoSteps({ more }: { more?: ReactNode }) {
  const cards = useRef<(HTMLElement | null)[]>([]);
  const [active, setActive] = useState(0);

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
      aria-labelledby="steps-title"
      className="grid grid-cols-1 gap-x-[clamp(24px,4vw,64px)] bg-linen px-[clamp(16px,2.4vw,32px)] pb-[clamp(48px,6vw,96px)] pt-[clamp(40px,5vw,72px)] lg:grid-cols-[minmax(0,3fr)_minmax(0,9fr)] lg:px-(--frame-gutter) xl:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]"
    >
      <div>
        <div className="mb-8 flex max-w-[420px] flex-col items-start gap-6 lg:sticky lg:top-[100px] lg:mb-0">
          <h2 id="steps-title" className="text-section leading-none">
            The future of independent living
          </h2>
          <Link
            href="/plan/neighborhoods"
            className={buttonClass("secondary", "md")}
          >
            How it works
          </Link>
          {/* Progress list. Hidden from screen readers: each card's own heading says the same. */}
          <ol
            aria-hidden="true"
            className="mt-4 hidden flex-col gap-3.5 stack:flex"
          >
            {steps.map((s, i) => (
              <li
                key={s.title}
                className={`flex items-center gap-3 text-[17px] leading-snug transition-colors xl:text-[19px] duration-200 ${i === active ? "text-hearth" : "text-muted"}`}
              >
                <span
                  className={`h-[3px] w-5 shrink-0 rounded-full transition-colors duration-200 ${i === active ? "bg-sage-deep" : "bg-line"}`}
                />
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
              className="flex flex-col overflow-hidden rounded-[clamp(16px,1.6vw,24px)] bg-sand stack:sticky stack:top-[calc(88px+var(--i)*12px)] stack:h-[min(calc(100svh-160px),860px)] stack:shadow-[0_-1px_0_rgb(59_47_42/0.08)]"
            >
              <div className="relative aspect-[3/2] shrink-0 stack:aspect-auto stack:min-h-0 stack:flex-1">
                <Image
                  src={s.photo}
                  alt={s.alt}
                  fill
                  placeholder="blur"
                  sizes="(min-width: 1024px) 60vw, 100vw"
                  className={`object-cover ${s.focus ?? "object-center"}`}
                />
              </div>
              {/* Type hierarchy (owner request, Dec 13, 2026: headings and body read too alike, and
                  paragraph breaks were lost). Title large; lead bold; body at the site's 1.45 line
                  height with 0.85em between paragraphs, clearly more than the ~10px between lines;
                  the closing line set off by a sage rule rather than competing with the title. */}
              <div className="flex shrink-0 flex-col gap-5 px-6 pb-7 pt-6 sm:px-10 sm:pb-9 sm:pt-8 stack:gap-4 stack:px-9 stack:pb-8 stack:pt-7">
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
                <div className="flex max-w-[720px] flex-col gap-[0.85em] text-[17px] leading-[1.45] xl:text-[18px]">
                  {s.body.map((para) => (
                    <p key={para.slice(0, 24)}>{para}</p>
                  ))}
                </div>
                <p className="max-w-[720px] border-l-[3px] border-sage-deep pl-4 font-display text-[19px] font-semibold leading-snug xl:text-[20px]">
                  {s.closing}
                </p>
              </div>
            </article>
            {i < steps.length - 1 && (
              <div
                aria-hidden="true"
                className="hidden h-[35svh] stack:block"
              />
            )}
          </Fragment>
        ))}
      </div>

      {more && <div className="mt-12 sm:mt-16 lg:col-start-2">{more}</div>}
    </section>
  );
}
