"use client";

import { motion, type Variants } from "motion/react";
import NextImage from "next/image";
import { useEffect } from "react";
import type { LocatorDistrict } from "@/components/district/DistrictLocator";
import { HeroMiniCarousel, type HeroPhoto } from "@/components/district/HeroMiniCarousel";
import { HeroVideo } from "@/components/home/HeroVideo";
import { useParallax } from "@/components/motion/useParallax";
import { PlaceholderLabel } from "@/components/site/ImagePlaceholder";
import { BackToMapLink } from "@/components/transitions/TransitionLinks";
import { useSiteTransition } from "@/components/transitions/SiteTransition";
import { districtImage, PLAN_SHEET } from "@/lib/district-image";
import { districtVideo } from "@/lib/district-video";
import { ease, TEXT_PACE } from "@/lib/motion";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

/** Delay before the hero text starts, in seconds (handoff: the sequence begins at 150ms). */
const START = 0.15;

// Hero text entrance (handoff, "Map → district page", step 6): headline, eyebrow, summary, then
// the pills at the top, 120ms apart. Each rises 16px and un-blurs. Reduced motion: no movement.
// "leave": the text fades (220ms) before the return to the map.
const enter: Variants = {
  hidden: (c: { k: number }) => ({ opacity: 0, filter: c.k === 0 ? "blur(16px)" : "blur(6px)", y: 16 }),
  shown: ({ k, reduce }: { k: number; reduce: boolean }) => ({
    opacity: 1,
    filter: "blur(0px)",
    y: 0,
    transition: reduce ? { duration: 0 } : { delay: (START + k * 0.12) * TEXT_PACE, duration: (k === 0 ? 1 : 0.8) * TEXT_PACE, ease: ease.out },
  }),
  leave: { opacity: 0, transition: { duration: 0.22, ease: ease.css } },
};

export type DistrictHeroProps = {
  slug: string;
  districtKey: string;
  n: number;
  name: string;
  familyLabel: string;
  color: string;
  summary: string;
  /** Every district's shapes, for the mini-map (only shapes and colors). */
  districts: LocatorDistrict[];
  viewBox: string;
  /** Photos that follow the mini-map in the hero's slideshow; may be empty. */
  photos: HeroPhoto[];
};

/**
 * District page hero: full width under the header, image layer = the district's "Illustrative
 * concept" render (a placeholder for now), with eyebrow, name and summary over a soft fade.
 * The transition overlay shows the same image in the same place (lib/district-image.ts), so the
 * swap between them is invisible.
 *
 * Districts with a drone clip (lib/district-video.ts) show it instead, played once like the Home
 * hero, with white text on a dark fade and the illustrative-interpretation note in HTML (the
 * note burned into the clip sits under the hero text).
 *
 * Bottom right, on laptops and up: a mini-map of the masterplan with this district highlighted
 * (owner request, Dec 15, 2026), linking to the full map, then photos of its `heroPlaces` as a
 * slideshow (Dec 16, 2026; components/district/HeroMiniCarousel.tsx). Phones and tablets skip it: the text
 * takes the width there, and "At a glance" has the same map further down. Its width, --mini-w,
 * is about a quarter of the screen, 280px to 480px (owner, Dec 16, 2026: up from 360px, so the
 * photos read on 1440p desktops; laptops up to about 1500px wide are unchanged).
 */
export function DistrictHero({ slug, districtKey, n, name, familyLabel, color, summary, districts, viewBox, photos }: DistrictHeroProps) {
  const { ref, y } = useParallax<HTMLElement>("top");
  const reduce = usePrefersReducedMotion();
  const transition = useSiteTransition();
  const leaving = transition?.leaving ?? false;

  // Tell the transitions which district is on screen (and that its hero has mounted).
  const register = transition?.registerDistrict;
  useEffect(() => register?.({ slug, color }), [register, slug, color]);

  // Warm the Home map's 3D model and plan sheet, so a return to the map doesn't wait on them.
  useEffect(() => {
    void import("@/components/plan/DistrictModel3D");
    new Image().src = PLAN_SHEET;
  }, []);

  const video = districtVideo(slug);

  const part = (k: number) =>
    ({ "data-enter": "", custom: { k, reduce }, variants: enter, initial: "hidden", animate: leaving ? "leave" : "shown" }) as const;

  return (
    <section
      ref={ref}
      aria-labelledby="district-title"
      className={`relative isolate flex h-(--district-hero-h) [--mini-w:clamp(280px,24vw,480px)] flex-col justify-end overflow-hidden px-[clamp(20px,4.5vw,64px)] pb-[clamp(28px,4.5vw,64px)] ${video ? "text-white" : "text-hearth"}`}
    >
      {video ? (
        <>
          <HeroVideo
            src={video.src}
            frameStyle={{ y, background: districtImage(color) }}
            frameClassName="absolute inset-x-0 -bottom-[10%] -top-[10%] -z-10"
            // Decorative: the headline carries the message, so the image has empty alt text.
            still={<NextImage src={video.still} alt="" fill preload sizes="100vw" placeholder="blur" className="object-cover" />}
          />
          {/* The same dark fade as the Home hero: white text at 4.5:1 or better over the bright sky and fields.
              On wide screens it eases off to the right of the text block (which ends by 64px + 760px), so the
              district painted on the land keeps its color there (owner, Dec 15, 2026: overlay too subtle). */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgb(59_47_42/0.8)_0%,rgb(59_47_42/0.74)_40%,rgb(59_47_42/0.62)_65%,rgb(59_47_42/0)_95%)] lg:bg-[linear-gradient(to_top,rgb(59_47_42/0.74)_0%,rgb(59_47_42/0.66)_30%,rgb(59_47_42/0.5)_55%,rgb(59_47_42/0)_85%)] lg:[mask-image:linear-gradient(to_right,black_0,black_860px,rgb(0_0_0/0.3)_1240px)]"
          />
        </>
      ) : (
        <motion.div style={{ y, background: districtImage(color) }} aria-hidden="true" className="absolute inset-x-0 -bottom-[10%] -top-[10%] -z-10" />
      )}

      <motion.div {...part(3)} className="absolute left-4 top-4">
        <BackToMapLink className="inline-flex h-12 items-center gap-2 rounded-full bg-linen px-5 text-base font-bold text-hearth no-underline transition-colors duration-150 hover:bg-white hover:text-hearth">
          <span aria-hidden="true">←</span> Back to the map
        </BackToMapLink>
      </motion.div>
      {/* Fills the hero: the wrapper's transform makes it the label's positioning box. */}
      {!video && (
        <motion.div {...part(3)} aria-hidden="true" className="pointer-events-none absolute inset-0">
          <PlaceholderLabel style={{ top: 76 }}>Image slot · Illustrative concept: {name}, eye-level render from the 3D model</PlaceholderLabel>
        </motion.div>
      )}

      {/* lg: the text stops short of the mini-map (its width, --mini-w, plus a 40px gap). */}
      <div className="flex max-w-[760px] flex-col gap-4 lg:max-w-[min(760px,calc(100%-var(--mini-w)-40px))]">
        <motion.p {...part(1)} className="flex items-center gap-2.5 text-[17px] font-bold">
          <span
            aria-hidden="true"
            className={`size-3 rounded-[3px] ${video ? "shadow-[0_0_0_1.5px_white]" : "shadow-[0_0_0_1.5px_var(--hearth)]"}`}
            style={{ background: color }}
          />
          District {n} · {familyLabel}
        </motion.p>
        <motion.h1 {...part(0)} id="district-title" className="text-hero leading-[0.95] tracking-[-0.03em]">
          {name}
        </motion.h1>
        <motion.p {...part(2)} className="max-w-[600px] text-[clamp(19px,1.6vw,22px)] leading-lead">
          {summary}
        </motion.p>
        {video && (
          <motion.p {...part(3)} className="text-[15px] leading-snug text-white/90">
            Illustrative interpretation of the July 2026 masterplan. Not a survey or final design.
          </motion.p>
        )}
      </div>

      <motion.div
        {...part(3)}
        className="absolute bottom-[clamp(28px,4.5vw,64px)] right-[clamp(20px,4.5vw,64px)] hidden w-(--mini-w) lg:block"
      >
        <HeroMiniCarousel name={name} districtKey={districtKey} districts={districts} viewBox={viewBox} photos={photos} />
      </motion.div>
    </section>
  );
}
