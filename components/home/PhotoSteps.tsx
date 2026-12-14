"use client";

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { type CSSProperties, useEffect, useRef, useState } from "react";
import { buttonClass } from "@/components/site/buttons";
import porch from "@/public/images/home/porch-every-chapter.jpg";
import stepHealthcare from "@/public/images/home/step-healthcare.jpg";
import stepMobility from "@/public/images/home/step-mobility.jpg";
import stepSavored from "@/public/images/home/step-savored.jpg";
import technology from "@/public/images/plan/technology-human-touch.jpg";

type Step = {
  title: string;
  /** The step's lead line, on the photo above the detail. */
  line: string;
  /** The specifics, on the photo. */
  detail: string;
  photo: StaticImageData;
  /** Which part of the photo stays in view when the card crops it (Tailwind object-position class). */
  focus?: string;
};

// Andy's exact wording from the Vision Book (owner decision, Dec 13, 2026; docs/17-vision-book-content.md,
// section 3). Each title, line and detail is quoted word for word; the page is noted on each step.
const steps: Step[] = [
  {
    // p. 10 (title and line), p. 12 (detail).
    title: "A neighborhood that grows with you",
    line: "Imagine growing older without growing limited.",
    detail:
      "Single-level cottages could incorporate step-free entries, accessible bathrooms, adaptable kitchens, good lighting and comfortable porches.",
    // EXPERIMENT: this AI image shows people, which docs/10-content-v2.md doesn't allow yet.
    // Needs owner and Andy sign-off (and a docs update) before it goes public.
    // No "Illustrative concept" label (owner decision, Nov 10, 2026), although
    // docs/10-content-v2.md asks for one on images that show Apple Blossom Commons buildings.
    photo: porch,
    // Keeps the grandmother and child both in view on the wide card.
    focus: "object-[42%_50%]",
  },
  {
    // p. 13.
    title: "Healthcare close to home",
    line: "Virtual when appropriate. Physical when needed.",
    detail:
      "Routine follow-ups, chronic condition management and preventive consultations could be conducted remotely when appropriate.",
    // Made for this step (Dec 13, 2026, prompt #3 in Claude outputs/image-prompts-2026-12-13.md):
    // a nurse's home visit, the "physical when needed" side. AI image with people (needs Andy's sign-off).
    photo: stepHealthcare,
    // Shows the lower part of the photo, so the three faces sit above the caption.
    focus: "object-[50%_90%]",
  },
  {
    // p. 14 (title and line; the title drops the book's period), p. 15 (detail).
    title: "Freedom without needing to drive",
    line: "The freedom to go somewhere should not depend on owning a car.",
    detail: "Cottage clusters could prioritize landscaped walking routes, shaded seating, accessible crossings and low-speed mobility corridors.",
    // Made for this step (prompt #4): a walking lane and a small electric shuttle with an attendant
    // aboard, after the Vision Book cover. Staffed first, per p. 14. AI image with people.
    photo: stepMobility,
    // Lifts the two walkers above the caption; on phones, leans right to keep the shuttle in view.
    focus: "object-[65%_90%] lg:object-[50%_90%]",
  },
  {
    // p. 19 (title), p. 16 (line), p. 12 (detail).
    title: "Innovation with a human touch",
    line: "Make technology intuitive, personal and optional.",
    detail:
      "Residents could choose which services to activate, who receives alerts and how data is shared. Human assistance and ordinary manual controls should remain available.",
    // Made for this step (prompt #5): a smart home, beside an ordinary light switch. AI image with people.
    photo: technology,
    // Keeps mother and daughter above the caption.
    focus: "object-[50%_90%]",
  },
  {
    // p. 23.
    title: "Life is meant to be savored",
    line: "A place to meet an old friend or make a new one.",
    detail:
      "Potential wineries, breweries, cafés, restaurants, artisan businesses and gathering places could offer experiences throughout the year.",
    // Made for this step (prompt #6): two old friends on a tasting-room terrace. AI image with people.
    photo: stepSavored,
    focus: "object-[50%_60%]",
  },
];

/**
 * The Home photo steps (owner request, Nov 20–21, 2026, after villiers.ai's "How does it work?"),
 * replacing the five-tile collage. Each step is a text row (the title) followed by its photo, which
 * carries the step's line and detail. As you scroll, each row sticks a little below the one before,
 * so the earlier titles stay in view as a running list, and the next row and photo slide up over
 * the current photo. (Until Dec 13, 2026, wide screens showed the line in the row.)
 *
 * Rows and photos are siblings (each step's wrapper is display: contents) because sticky elements
 * only stick within their parent box, and all ten must share one. Sticking is plain CSS (native
 * scrolling); with reduced motion nothing sticks and the steps simply follow one another.
 *
 * Row heights are fixed (60px phones, 72px wide screens; phones were 52px until Dec 13, 2026, when some titles became two lines) so each sticks exactly one row lower.
 * The section has no bottom padding: the last photo and its margin end exactly at the bottom of
 * the screen (plus 2px of overlap, so rounding never leaves a gap above it), so the stack is complete when the section pins and the map slides over it. Padding
 * there would push the last photo up over the titles first.
 */
export function PhotoSteps() {
  const photos = useRef<(HTMLDivElement | null)[]>([]);
  const [active, setActive] = useState(0);
  // Photos before this index are fully covered by the next row and photo.
  const [covered, setCovered] = useState(0);

  // The current step is the last photo whose top has passed the middle of the screen. A photo
  // counts as covered once the next photo has stuck one row below it; covered photos are faded
  // out, or their antialiased edges show as hairlines around the rows and rounded corners on top.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const mid = window.innerHeight / 2;
      const tops = photos.current.map((el) => el?.getBoundingClientRect().top ?? Infinity);
      let i = 0;
      tops.forEach((top, k) => {
        if (top < mid) i = k;
      });
      setActive(i);
      let c = 0;
      for (let k = 0; k + 1 < tops.length; k++) {
        const row = photos.current[k + 1]?.previousElementSibling as HTMLElement | null;
        if (row && tops[k + 1] - tops[k] <= row.offsetHeight + 2) c = k + 1;
      }
      setCovered(c);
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
      className="grid grid-cols-1 gap-x-[clamp(24px,4vw,64px)] bg-linen px-[clamp(16px,2.4vw,32px)] lg:px-(--frame-gutter) pt-[clamp(40px,5vw,72px)] lg:grid-cols-[minmax(0,3fr)_minmax(0,9fr)] xl:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]"
    >
      {/* One link here rather than one per photo: covered photos are faded out, and a link inside
          one would take keyboard focus somewhere that can't be seen. */}
      <div>
        <div className="mb-8 flex max-w-[420px] flex-col items-start gap-6 lg:sticky lg:top-[100px] lg:mb-0">
          <h2 id="steps-title" className="text-section leading-none">
            The future of independent living
          </h2>
          <Link href="/plan/neighborhoods" className={buttonClass("secondary", "md")}>
            How it works
          </Link>
        </div>
      </div>

      <div>
        {steps.map((s, i) => {
          const current = i === active;
          return (
            <div key={s.title} className="contents" style={{ "--i": i } as CSSProperties}>
              {/* The text row. Opaque, so it covers the photo before it as it slides up. */}
              <div
                className="relative flex h-[60px] items-center bg-linen motion-safe:sticky motion-safe:top-[calc(76px+var(--i)*60px)] lg:h-[72px] lg:motion-safe:top-[calc(88px+var(--i)*72px)]"
              >
                <h3
                  className={`flex items-center gap-3 text-[22px] leading-[1.15] transition-colors duration-200 lg:text-[24px] ${current ? "text-hearth" : "text-muted"}`}
                >
                  {/* Marks the step in view. */}
                  <span
                    aria-hidden="true"
                    className={`h-[3px] w-5 shrink-0 rounded-full transition-colors duration-200 ${current ? "bg-sage-deep" : "bg-line"}`}
                  />
                  {s.title}
                </h3>
              </div>

              {/* The photo sticks one row below its own row, so the next row covers its top and
                  the next photo the rest. The height leaves room for all five rows above it. */}
              <div
                ref={(el) => {
                  photos.current[i] = el;
                }}
                // Covered photos fade out with opacity, not visibility, so the line on them
                // (phones) stays readable to screen readers.
                className={`relative isolate mb-4 flex h-[clamp(240px,calc(100svh-76px-5*60px-14px),520px)] flex-col justify-end overflow-hidden rounded-[clamp(16px,1.6vw,24px)] p-6 text-white motion-safe:sticky motion-safe:top-[calc(76px+(var(--i)+1)*60px)] lg:mb-6 lg:h-[clamp(280px,calc(100svh-88px-5*72px-22px),560px)] lg:motion-safe:top-[calc(88px+(var(--i)+1)*72px)] ${i < covered ? "opacity-0" : ""}`}
              >
                {/* Decorative: the row's heading carries the message, so the photo has empty alt text. */}
                <Image
                  src={s.photo}
                  alt=""
                  fill
                  placeholder="blur"
                  sizes="(min-width: 1024px) 64vw, 100vw"
                  className={`-z-10 object-cover ${s.focus ?? "object-[50%_45%]"}`}
                />
                {/* The line and detail sit on the photo, white on a soft dark-brown fade
                    (docs/04-design-direction.md, rule 3). The rows hold the title only: Andy's lines are
                    longer than a 72px row allows (owner decision, Dec 13, 2026: his exact wording). */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgb(59_47_42/0.8)_0%,rgb(59_47_42/0.64)_40%,rgb(59_47_42/0)_75%)] lg:bg-[linear-gradient(to_top,rgb(59_47_42/0.8)_0%,rgb(59_47_42/0.64)_35%,rgb(59_47_42/0)_65%)]"
                />
                <p className="max-w-[560px] text-[20px] font-bold leading-snug lg:text-[23px]">{s.line}</p>
                <p className="mt-2 max-w-[560px] text-[17px] leading-normal lg:text-[19px]">{s.detail}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
