"use client";

import Image, { type StaticImageData } from "next/image";
import { type CSSProperties, Fragment, useEffect, useRef, useState } from "react";
import { Unbroken } from "@/components/vision/Unbroken";

export type DayCard = {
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

/**
 * "Imagine a day at Apple Blossom Commons" from Andy's Complete Developer Vision, whole: one card per
 * paragraph, its first sentence over the photo and the rest beside it (under it on phones and
 * tablets). The words come from data/developer-vision.json through VisionChapters.
 *
 * The heading sits on top and the cards use the full width (owner, Dec 22, 2026). Until then a list
 * of each card's opening words ran down the left and only repeated the cards. It wasn't replaced
 * with clock times, because the document gives none.
 *
 * As you scroll, each card sticks 12px lower than the one before and slides up over it, so the edges
 * of earlier cards peek above the current one. A short spacer after each card holds it in view
 * before the next arrives. Spacers, not margins: a sticky box's own margin counts against how far it
 * may stick.
 *
 * Cards stack only where the `stack:` variant applies (app/globals.css): wide screens at least
 * 720px tall, with motion allowed, where every card fits. Elsewhere they follow one another. The
 * cards hold no links: a covered card's link would take keyboard focus where it can't be seen.
 */
export function DayCards({ id, title, cards }: { id: string; title: string; cards: DayCard[] }) {
  const section = useRef<HTMLElement>(null);
  const texts = useRef<(HTMLDivElement | null)[]>([]);
  // Whether every card's text fits a stacked card. If not (short screens, enlarged text), the cards
  // follow one another, so no text is cut off. On by default, so tall screens don't shift when this
  // is first measured.
  const [fits, setFits] = useState(true);

  useEffect(() => {
    const measure = () => {
      const el = section.current;
      if (!el) return;
      const sticky = parseFloat(getComputedStyle(el).getPropertyValue("--page-sticky")) || 0;
      // The stacked card height, as in the cards' stack:h-[…] class.
      const card = Math.min(window.innerHeight - 160 - sticky, 600);
      setFits(Math.max(0, ...texts.current.map((t) => t?.offsetHeight ?? 0)) <= card);
    };
    measure();
    const ro = new ResizeObserver(measure);
    texts.current.forEach((t) => t && ro.observe(t));
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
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
      className="bg-sand px-[clamp(16px,4vw,56px)] py-[clamp(56px,7vw,96px)] outline-none lg:px-(--frame-gutter)"
    >
      <h2 id="day-title" className="mb-8 text-section leading-[1.03] lg:mb-10">
        {title}
      </h2>

      <div className="flex flex-col gap-6 stack:block">
        {cards.map((c, i) => (
          <Fragment key={c.opening}>
            <article
              aria-labelledby={`step-${i}-title`}
              style={{ "--i": i } as CSSProperties}
              className="overflow-hidden rounded-[clamp(16px,1.6vw,24px)] bg-linen lg:grid lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] stack:sticky stack:top-[calc(88px+var(--page-sticky)+var(--i)*12px)] stack:h-[min(calc(100svh-160px-var(--page-sticky)),600px)] stack:shadow-[0_-1px_0_rgb(59_47_42/0.16)]"
            >
              {/* The photo, with the paragraph's first sentence over its lower part, white on a hearth gradient as on the district heroes. */}
              <div className="relative isolate flex aspect-[4/5] flex-col justify-end text-white sm:aspect-[3/2] lg:aspect-auto lg:min-h-[480px] stack:min-h-0">
                <Image
                  src={c.photo}
                  alt={c.alt}
                  fill
                  placeholder="blur"
                  sizes="(min-width: 1024px) 52vw, 100vw"
                  className={`-z-10 object-cover ${c.focus ?? "object-center"}`}
                />
                <div className="relative px-6 pb-6 pt-20 sm:px-10 sm:pb-8">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgb(59_47_42/0.86)_0%,rgb(59_47_42/0.8)_55%,rgb(59_47_42/0.62)_78%,rgb(59_47_42/0)_100%)]"
                  />
                  <h3 id={`step-${i}-title`} className="max-w-[24em] text-[24px] leading-[1.15] lg:text-[clamp(24px,2vw,30px)]">
                    {c.opening}
                  </h3>
                </div>
              </div>
              <div className="lg:flex lg:items-center">
                <div
                  ref={(el) => {
                    texts.current[i] = el;
                  }}
                  className="flex flex-col gap-5 px-6 pb-7 pt-6 sm:px-10 sm:pb-9 sm:pt-7 lg:p-9"
                >
                  <p className="max-w-[680px] text-lg xl:text-[22px] xl:leading-lead">
                    <Unbroken>{c.rest}</Unbroken>
                  </p>
                  {c.caption && <p className="text-base leading-lead text-muted">{c.caption}</p>}
                  {c.closing && <p className="max-w-[680px] font-display text-[19px] font-semibold leading-snug xl:text-[20px]">{c.closing}</p>}
                </div>
              </div>
            </article>
            {/* Between cards, so each holds for a moment before the next slides over it. */}
            {i < cards.length - 1 && <div aria-hidden="true" className="hidden h-[14svh] stack:block" />}
          </Fragment>
        ))}
      </div>
    </section>
  );
}
