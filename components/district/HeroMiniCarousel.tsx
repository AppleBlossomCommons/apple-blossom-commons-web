"use client";

import Image from "next/image";
import { useEffect, useState, type ReactNode } from "react";
import { DistrictLocator, type LocatorDistrict } from "@/components/district/DistrictLocator";
import { BackToMapLink } from "@/components/transitions/TransitionLinks";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

/** One photo slide: a place from "What's planned here" and its image. */
export type HeroPhoto = { name: string; src: string; alt: string };

/** Time each slide stays up while the slideshow plays. */
const SLIDE_MS = 5000;
/** The cream sheet's paper color, behind the map (as in "At a glance"). */
const BOARD = "#EBE5D8";

/**
 * The card at the bottom right of a district hero (owner request, Dec 15–16, 2026): the masterplan
 * mini-map first, then up to two photos of the district's places, one after another with a crossfade.
 * With no photos it is the mini-map alone, with no controls.
 *
 * It moves on its own for more than 5 seconds, so it has a pause button (WCAG 2.2.2), and it holds
 * still while the pointer is over it or focus is inside it. With reduced motion it starts paused on
 * the map (play still works), and slides change without a fade. Hidden slides are inert, so only the slide in view can
 * be reached by keyboard or screen reader.
 */
export function HeroMiniCarousel({
  name,
  districtKey,
  districts,
  viewBox,
  photos,
}: {
  name: string;
  districtKey: string;
  districts: LocatorDistrict[];
  viewBox: string;
  photos: HeroPhoto[];
}) {
  const reduce = usePrefersReducedMotion();
  const count = 1 + photos.length;
  const [index, setIndex] = useState(0);
  // Unset until the visitor presses pause or play: then it starts paused only with reduced motion.
  const [pausedByVisitor, setPaused] = useState<boolean | null>(null);
  const paused = pausedByVisitor ?? reduce;
  const [held, setHeld] = useState(false); // pointer over the card, or focus inside it
  const playing = count > 1 && !paused && !held;

  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => setIndex((i) => (i + 1) % count), SLIDE_MS);
    return () => clearTimeout(t);
  }, [playing, index, count]);

  const caption = index === 0 ? null : photos[index - 1].name;

  return (
    <div
      role="group"
      aria-roledescription="slideshow"
      aria-label={`${name}: map and pictures`}
      onPointerEnter={(e) => e.pointerType === "mouse" && setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setHeld(false)}
      className="flex flex-col gap-2 rounded-[20px] bg-linen p-2 pb-2.5 text-hearth shadow-[0_8px_28px_rgb(59_47_42/0.28)]"
    >
      <div className="relative aspect-[3/2] overflow-hidden rounded-[14px]" style={{ background: BOARD }}>
        {/* Slide 1: the mini-map. The picture is a mouse shortcut; keyboard users have the link below it. */}
        <Slide on={index === 0} reduce={reduce} label={`1 of ${count}`}>
          <BackToMapLink tabIndex={-1} aria-hidden="true" className="absolute inset-0 block">
            <DistrictLocator
              districts={districts}
              current={districtKey}
              viewBox={viewBox}
              compact
              className="absolute inset-0 size-full"
            />
          </BackToMapLink>
        </Slide>
        {photos.map((p, i) => (
          <Slide key={p.src} on={index === i + 1} reduce={reduce} label={`${i + 2} of ${count}`}>
            <Image src={p.src} alt={p.alt} fill sizes="(min-width: 2000px) 480px, (min-width: 1167px) 24vw, 280px" className="object-cover" />
          </Slide>
        ))}
      </div>

      <div className="flex min-h-11 items-center justify-between gap-3 px-1.5">
        {caption ? (
          <p className="min-w-0 truncate text-[15px] font-bold leading-tight">{caption}</p>
        ) : (
          <BackToMapLink className="inline-flex min-h-11 items-center text-[15px] font-bold leading-tight text-hearth no-underline hover:text-hearth hover:underline hover:decoration-2 hover:underline-offset-4">
            See it on the map&nbsp;<span aria-hidden="true">→</span>
            <span className="sr-only"> ({name})</span>
          </BackToMapLink>
        )}
        {count > 1 && (
          <div className="flex shrink-0 items-center">
            {Array.from({ length: count }, (_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={i === 0 ? "Show the map" : `Show ${photos[i - 1].name}`}
                aria-current={index === i ? "true" : undefined}
                className="grid size-7 place-items-center rounded-full"
              >
                <span
                  aria-hidden="true"
                  className={`block size-2 rounded-full transition-colors duration-150 ${index === i ? "bg-hearth" : "bg-hearth/30 hover:bg-hearth/60"}`}
                />
              </button>
            ))}
            <button
              type="button"
              onClick={() => setPaused(!paused)}
              aria-label={paused ? "Play slideshow" : "Pause slideshow"}
              title={paused ? "Play slideshow" : "Pause slideshow"}
              className="ml-1 grid size-9 place-items-center rounded-full text-hearth transition-colors duration-150 hover:bg-sand"
            >
              <svg aria-hidden="true" viewBox="0 0 20 20" className="size-4" fill="currentColor">
                {paused ? <path d="M6 3.5v13l10.5-6.5z" /> : <path d="M5.5 3.5h3v13h-3zM11.5 3.5h3v13h-3z" />}
              </svg>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

/** One slide, stacked over the others; only the one `on` shows and can take focus. */
function Slide({ on, reduce, label, children }: { on: boolean; reduce: boolean; label: string; children: ReactNode }) {
  return (
    <div
      role="group"
      aria-roledescription="slide"
      aria-label={label}
      aria-hidden={!on}
      inert={!on}
      className={`absolute inset-0 ${reduce ? "" : "transition-opacity duration-700 ease-out"} ${on ? "opacity-100" : "opacity-0"}`}
    >
      {children}
    </div>
  );
}
