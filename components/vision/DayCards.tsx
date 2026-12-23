"use client";

import Image, { type StaticImageData } from "next/image";
import { type CSSProperties, Fragment, useEffect, useRef, useState } from "react";

export type DayCard = {
  /** The moment's opening words, for the progress list ("After breakfast"). */
  when: string;
  /** The paragraph's first sentence, set over the photo as the card's heading. */
  opening: string;
  /** The rest of the paragraph. */
  rest: string;
  photo: StaticImageData;
  alt: string;
  /** The document's caption for this picture. */
  caption?: string;
  /** A paragraph that closes the day, on the last card. */
  closing?: string;
  /** Which part of the photo stays in view when the card crops it (Tailwind object-position class). */
  focus?: string;
};

/** The least height of a stacked card's photo above the words over it; below it, the cards don't stack (see `fits`). */
const MIN_PHOTO = 200;

/**
 * "Imagine a day at Apple Blossom Commons" from Andy's Complete Developer Vision, whole: one card per
 * paragraph, its first sentence over the photo and the rest under it (Dec 22, 2026). The words come
 * from data/developer-vision.json through VisionChapters. Before that these cards told the day in the
 * Vision Book's words (PhotoSteps, Dec 13 to 22, 2026; docs/17, sections 3 and 5).
 *
 * Left: the heading and the day's moments as a progress list; it stays put on wide screens and the
 * current moment darkens. Right: the cards. As you scroll, each card sticks 12px lower than the one
 * before and slides up over it, so the edges of earlier cards peek above the current one. A 35svh
 * spacer after each card holds it in view before the next arrives. Spacers, not margins: a sticky
 * box's own margin counts against how far it may stick.
 *
 * Cards stack only where the `stack:` variant applies (app/globals.css): wide screens at least
 * 720px tall, with motion allowed, where every card fits. Elsewhere they follow one another with a
 * 3:2 photo, and the list is hidden. The cards hold no links: a covered card's link would take
 * keyboard focus where it can't be seen.
 */
export function DayCards({ id, title, cards: steps }: { id: string; title: string; cards: DayCard[] }) {
  const cards = useRef<(HTMLElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const section = useRef<HTMLElement>(null);
  const texts = useRef<(HTMLDivElement | null)[]>([]);
  const heads = useRef<(HTMLDivElement | null)[]>([]);
  // Whether every card fits on the screen below the header and chapter list with at least a
  // MIN_PHOTO photo. If not (on short screens), the cards don't stack: they follow one another, so none slides under the header.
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
          <h2 id="day-title" className="text-section leading-none">
            {title}
          </h2>
          {/* Progress list. Hidden from screen readers: each card's own heading says the same. */}
          <ol
            aria-hidden="true"
            className="mt-4 hidden flex-col gap-3.5 lg:flex"
          >
            {steps.map((s, i) => (
              <li
                key={s.when}
                className={`flex items-center gap-3 text-[17px] leading-snug transition-colors xl:text-[19px] duration-200 ${i === active ? "text-hearth" : "text-muted"}`}
              >
                <span
                  className={`h-[3px] w-5 shrink-0 rounded-full transition-colors duration-200 ${i === active ? "bg-sage-deep" : "bg-line"}`}
                />
                {s.when}
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div className="flex flex-col gap-6 stack:block">
        {steps.map((s, i) => (
          <Fragment key={s.when}>
            <article
              ref={(el) => {
                cards.current[i] = el;
              }}
              aria-labelledby={`step-${i}-title`}
              style={{ "--i": i } as CSSProperties}
              className="flex flex-col overflow-hidden rounded-[clamp(16px,1.6vw,24px)] bg-linen stack:sticky stack:top-[calc(88px+var(--page-sticky)+var(--i)*12px)] stack:h-[min(calc(100svh-160px-var(--page-sticky)),860px)] stack:shadow-[0_-1px_0_rgb(59_47_42/0.08)]"
            >
              {/* The photo, with the paragraph's first sentence over its lower part, white on a hearth gradient as on the district heroes. */}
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
                  <h3
                    id={`step-${i}-title`}
                    className="max-w-[24em] text-[24px] leading-[1.15] lg:text-[clamp(24px,2vw,30px)]"
                  >
                    {s.opening}
                  </h3>
                </div>
              </div>
              <div
                ref={(el) => {
                  texts.current[i] = el;
                }}
                className="flex shrink-0 flex-col gap-5 px-6 pb-7 pt-6 sm:px-10 sm:pb-9 sm:pt-7 stack:gap-4 stack:px-9 stack:pb-8 stack:pt-6">
                <p className="max-w-[720px] text-lg xl:text-xl xl:leading-lead">{s.rest}</p>
                {s.caption && <p className="text-base text-muted">{s.caption}</p>}
                {s.closing && (
                  <p className="max-w-[720px] border-l-[3px] border-sage-deep pl-4 font-display text-[19px] font-semibold leading-snug xl:text-[20px]">
                    {s.closing}
                  </p>
                )}
              </div>
            </article>
            {/* After every card, the last included, so each holds before moving on. */}
            <div
              aria-hidden="true"
              className="hidden h-[35svh] stack:block"
            />
          </Fragment>
        ))}
      </div>
    </section>
  );
}
