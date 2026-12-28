"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "@/components/site/icons";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

export type NearbyPlace = {
  /** The whole sentence for this place, word for word, read by screen readers. Without one, they get the name. */
  line?: string;
  /** The place's name, as in the sentence. Shown large over the photo. */
  name: string;
  /** The rest of the sentence after its verb, as the owner set it out (Dec 15, 2026). Our Vision shows the name only. */
  detail?: string;
  photo: StaticImageData;
  alt: string;
  /** Which part of the photo stays in view when a narrow screen crops it (Tailwind object-position class). */
  focus?: string;
};

/** How long each photo shows, in ms. The bar under the current place fills over this time. */
const DURATION = 6000;

/**
 * The "Close to what matters most" card (owner, Dec 15, 2026): one photo per place, filling the
 * card, cycling in the order of Vision Book p. 22's three sentences. Over the lower left of each
 * photo, white on a hearth gradient as in the district page heroes: the place's name, large, and the
 * rest of its sentence under it. Under them, one bar per place: the current one fills until the next
 * photo, and choosing one shows its place. The motion ties each photo to its place.
 *
 * Screen readers get Vision Book p. 22's three sentences whole, as a list, instead of the shortened
 * lines over the photos, and the bars are buttons named after the places.
 *
 * It pauses while the pointer or keyboard focus is in the card and while the card is off screen,
 * and the Pause button stops it for good (WCAG 2.2.2, content that moves on its own). With reduced
 * motion it never cycles and the photos change without a fade; the bars still switch them. The
 * current bar's animation ending is what moves to the next photo, so pausing it pauses everything.
 */
export function NearbyPhotos({ places }: { places: NearbyPlace[] }) {
  const reduce = usePrefersReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [held, setHeld] = useState(false);
  const [visible, setVisible] = useState(false);
  const card = useRef<HTMLDivElement>(null);

  const cycling = !reduce && !paused;
  const many = places.length > 4;
  const running = cycling && !held && visible;

  useEffect(() => {
    const el = card.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={card}
      className="relative isolate flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-card text-white sm:aspect-[3/2] lg:aspect-[16/9]"
      onPointerEnter={(e) => e.pointerType === "mouse" && setHeld(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setHeld(false);
      }}
    >
      {places.map((p, i) => (
        <Image
          key={p.name}
          src={p.photo}
          alt={i === index ? p.alt : ""}
          aria-hidden={i === index ? undefined : true}
          fill
          placeholder="blur"
          sizes="(min-width: 1440px) 1320px, 100vw"
          className={`-z-20 object-cover transition-opacity duration-700 ease-out motion-reduce:transition-none ${p.focus ?? "object-center"} ${
            i === index ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
      {/* The district heroes' dark fade: white text at 4.5:1 or better over the fields and sky. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgb(59_47_42/0.82)_0%,rgb(59_47_42/0.74)_30%,rgb(59_47_42/0.55)_50%,rgb(59_47_42/0)_75%)] lg:bg-[linear-gradient(to_top,rgb(59_47_42/0.78)_0%,rgb(59_47_42/0.66)_25%,rgb(59_47_42/0.45)_42%,rgb(59_47_42/0)_65%)]"
      />

      {/* Vision Book p. 22, whole, for screen readers. */}
      <ul className="sr-only">
        {places.map((p) => (
          <li key={p.name}>{p.line ?? p.name}</li>
        ))}
      </ul>

      <div className="flex flex-col gap-6 px-[clamp(20px,4vw,56px)] pb-[clamp(24px,4vw,48px)] lg:flex-row lg:items-end lg:justify-between">
        {/* The current place's name and line. All three share one grid cell, so the block keeps the
            height of the tallest and nothing below it jumps as they change. */}
        <div aria-hidden="true" className="grid max-w-[760px]">
          {places.map((p, i) => (
            <div
              key={p.name}
              // The old line fades out before the new one fades in, so the two never show through each other.
              className={`col-start-1 row-start-1 flex flex-col justify-end gap-3 transition-opacity ease-out motion-reduce:transition-none motion-reduce:delay-0 ${
                i === index ? "opacity-100 delay-200 duration-400" : "opacity-0 duration-200"
              }`}
            >
              <p className="text-[clamp(32px,4vw,60px)] font-bold leading-[1] tracking-[-0.02em]">{p.name}</p>
              {p.detail && <p className="max-w-[600px] text-[clamp(19px,1.6vw,22px)] leading-lead">{p.detail}</p>}
            </div>
          ))}
        </div>

        {/* Seven places (Why Chelan?) have to fit on one line, on phones too, and leave room for the name. */}
        <div className={`flex shrink-0 items-center ${many ? "gap-1 sm:gap-2" : "gap-3"}`}>
          {places.map((p, i) => {
            const on = i === index;
            return (
              <button
                key={p.name}
                type="button"
                aria-label={p.name}
                aria-pressed={on}
                onClick={() => setIndex(i)}
                // A 44px-tall target around a thin bar.
                className={`group grid h-11 w-12 place-items-center ${many ? "sm:w-10" : "sm:w-16"}`}
              >
                <span className="relative block h-[3px] w-full overflow-hidden rounded-full bg-white/40 transition-colors group-hover:bg-white/60">
                  {on && (
                    <span
                      // Keyed, so the fill restarts whenever this bar becomes the current one.
                      key={index}
                      className="absolute inset-0 origin-left rounded-full bg-white"
                      // Paused, it holds where it is; with reduced motion it is simply full.
                      style={
                        !reduce
                          ? { animation: `nearby-fill ${DURATION}ms linear forwards`, animationPlayState: running ? "running" : "paused" }
                          : undefined
                      }
                      onAnimationEnd={() => setIndex((k) => (k + 1) % places.length)}
                    />
                  )}
                </span>
              </button>
            );
          })}
          {!reduce && (
            <button
              type="button"
              onClick={() => setPaused((v) => !v)}
              aria-label={paused ? "Play the photos" : "Pause the photos"}
              className="ml-1 grid size-11 shrink-0 place-items-center rounded-full bg-linen/90 text-hearth transition-colors hover:bg-linen"
            >
              {paused ? <Play className="ml-0.5 size-4" /> : <Pause className="size-4" />}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
