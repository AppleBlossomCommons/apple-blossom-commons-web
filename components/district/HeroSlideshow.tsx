"use client";

import { motion, type MotionStyle } from "motion/react";
import Image from "next/image";
import { useEffect, useState } from "react";
import type { HeroPhoto } from "@/components/district/HeroMiniCarousel";
import { photoHandover } from "@/lib/motion";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

/** Time each photo stays up, as in the other district heroes (HeroPhotos.tsx). */
const PHOTO_MS = 5000;

/**
 * A district hero with photos and no drone clip yet (Orchard Grove; owner, Dec 23, 2026: temporary,
 * until there is a good clip): the "What's planned here" photos fill the hero on every screen size,
 * crossfading one after the other and cycling.
 *
 * Decorative: the same pictures, with their names and alt text, are under "What's planned here".
 * It keeps moving, so it has a pause button (WCAG 2.2.2). With reduced motion it stays on the first
 * photo until someone presses Play, and photos then change without a fade.
 */
export function HeroSlideshow({ photos, frameStyle }: { photos: HeroPhoto[]; frameStyle?: MotionStyle }) {
  const reduce = usePrefersReducedMotion();
  const count = photos.length;
  // Counts up without wrapping, so it also says which photos have been needed so far.
  const [step, setStep] = useState(0);
  // Unset until the visitor presses the button: then it is paused only with reduced motion.
  const [pausedByVisitor, setPaused] = useState<boolean | null>(null);
  const paused = pausedByVisitor ?? reduce;

  useEffect(() => {
    if (paused || count < 2) return;
    const t = setTimeout(() => setStep((s) => s + 1), PHOTO_MS);
    return () => clearTimeout(t);
  }, [paused, step, count]);

  const current = step % count;
  const previous = step > 0 ? (step - 1) % count : -1;
  const label = paused ? "Play slideshow" : "Pause slideshow";

  return (
    <>
      <motion.div style={frameStyle} aria-hidden="true" className="absolute inset-x-0 -bottom-[10%] -top-[10%] -z-10">
        {photos.map((p, i) => {
          // Each photo is added one turn early, so it has loaded by the time it is due.
          if (i > step + 1) return null;
          const on = i === current;
          // The new photo fades in over the last one, which stays solid underneath until it is covered.
          return (
            <div
              key={p.src}
              className={`absolute inset-0 ${on ? "z-[2] opacity-100" : i === previous ? "z-[1] opacity-100" : "opacity-0"}`}
              style={{ transition: on && !reduce ? `opacity ${photoHandover.crossfade}s ease-in-out` : "none" }}
            >
              {/* On tall screens the 3:2 photo is sized by the hero's height, not its width. */}
              <Image src={p.src} alt="" fill preload={i === 0} sizes="(max-aspect-ratio: 3/2) 150vh, 100vw" className="object-cover" />
            </div>
          );
        })}
      </motion.div>
      {count > 1 && (
        <button
          type="button"
          onClick={() => setPaused(!paused)}
          aria-label={label}
          title={label}
          className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-full bg-hearth/65 text-white backdrop-blur-sm transition-[background-color,scale] duration-150 ease-out hover:bg-hearth/80 active:scale-[0.97] focus-visible:outline-white"
        >
          <svg aria-hidden="true" viewBox="0 0 20 20" className="size-5" fill="currentColor">
            {paused ? <path d="M6 3.5v13l10.5-6.5z" /> : <path d="M5.5 3.5h3v13h-3zM11.5 3.5h3v13h-3z" />}
          </svg>
        </button>
      )}
    </>
  );
}
