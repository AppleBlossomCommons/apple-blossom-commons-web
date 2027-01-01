"use client";

import { motion, type Variants } from "motion/react";
import NextImage from "next/image";
import { useEffect, useState } from "react";
import type { LocatorDistrict } from "@/components/district/DistrictLocator";
import { HeroMiniCarousel, type HeroPhoto } from "@/components/district/HeroMiniCarousel";
import { HeroPhotos, useHeroPhotoStage } from "@/components/district/HeroPhotos";
import { HeroSlideshow } from "@/components/district/HeroSlideshow";
import { HeroVideo } from "@/components/home/HeroVideo";
import { useParallax } from "@/components/motion/useParallax";
import { PlaceholderLabel } from "@/components/site/ImagePlaceholder";
import { BackToMapLink } from "@/components/transitions/TransitionLinks";
import { useSiteTransition } from "@/components/transitions/SiteTransition";
import { districtImage, PLAN_SHEET } from "@/lib/district-image";
import { districtVideo } from "@/lib/district-video";
import { ease, TEXT_PACE } from "@/lib/motion";
import { useQueryParam } from "@/lib/use-query-param";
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
  /** Photos of the district's places, after the mini-map; may be empty. */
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
 * Districts with photos but no clip yet (Orchard Grove, Dec 23, 2026) cycle through the photos across
 * the whole hero instead (HeroSlideshow.tsx), with the same white text and dark fade. The card then
 * holds only the mini-map.
 *
 * Bottom right, on laptops and up: a mini-map of the masterplan with this district highlighted
 * (owner request, Dec 15, 2026), linking to the full map. Phones and tablets skip it: the text
 * takes the width there, and "At a glance" has the same map further down.
 *
 * Photos of its `heroPlaces` (Dec 16, 2026): where the clip has a hand-over time, they take the
 * right half of the hero once the district's color fades off the land, and the card fades away
 * (components/district/HeroPhotos.tsx). With reduced motion, with `?hero-photos=off`, or with no
 * clip, they follow the map in the card as a slideshow instead (HeroMiniCarousel.tsx). Its width, --mini-w,
 * is about a quarter of the screen, 280px to 480px (owner, Dec 16, 2026: up from 360px, so the
 * photos read on 1440p desktops; laptops up to about 1500px wide are unchanged).
 *
 * A clip with a `cardAt` time (Discovery Commons, Dec 19, 2026) holds the card back until then, so the
 * district painted under it shows first. It shows at once with reduced motion, when the clip is
 * paused, and when keyboard focus reaches it.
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
  // No clip yet, but photos: they fill the hero.
  const slideshow = !video && photos.length > 0;
  const onPicture = !!video || slideshow;
  // The photos leave the card for the hero's right half (HeroPhotos), unless motion is reduced.
  const offParam = useQueryParam("hero-photos") === "off";
  const handover = !!video?.photosAt && photos.length > 0 && !reduce && !offParam;
  const [videoEl, setVideoEl] = useState<HTMLVideoElement | null>(null);
  const stage = useHeroPhotoStage(handover ? videoEl : null, video?.photosAt, photos.length, video?.photosLoop);
  // The card stays while focus is inside it, so a keyboard user's place isn't hidden.
  const [cardFocused, setCardFocused] = useState(false);
  const cardWaiting = useCardWaiting(reduce ? null : videoEl, video?.cardAt) && !cardFocused;
  const cardHidden = handover && stage > 0 && !cardFocused;

  const part = (k: number) =>
    ({ "data-enter": "", custom: { k, reduce }, variants: enter, initial: "hidden", animate: leaving ? "leave" : "shown" }) as const;

  return (
    <section
      ref={ref}
      aria-labelledby="district-title"
      className={`relative isolate flex h-(--district-hero-h) [--mini-w:clamp(280px,24vw,480px)] flex-col justify-end overflow-hidden px-[clamp(20px,4.5vw,64px)] pb-[clamp(28px,4.5vw,64px)] ${onPicture ? "text-white" : "text-hearth"}`}
    >
      {video ? (
        <>
          <HeroVideo
            src={video.src}
            frameStyle={{ y, background: districtImage(color) }}
            frameClassName="absolute inset-x-0 -bottom-[10%] -top-[10%] -z-10"
            onVideo={setVideoEl}
            // Decorative: the headline carries the message, so the image has empty alt text.
            still={<NextImage src={video.still} alt="" fill preload sizes="100vw" placeholder="blur" className="object-cover" />}
          />
          {handover && <HeroPhotos photos={photos} stage={stage} />}
        </>
      ) : slideshow ? (
        <HeroSlideshow photos={photos} frameStyle={{ y, background: districtImage(color) }} />
      ) : (
        <motion.div style={{ y, background: districtImage(color) }} aria-hidden="true" className="absolute inset-x-0 -bottom-[10%] -top-[10%] -z-10" />
      )}
      {/* Laptops and up: the same dark fade as the Home hero, white text at 4.5:1 or better over the bright sky and fields.
          It eases off to the right of the text block (which ends by 64px + 760px), so the
          district painted on the land keeps its color there (owner, Dec 15, 2026: overlay too subtle).
          With `shortFade` it eases off sooner, just past the text's longest line. Phones and tablets have
          Home's lighter fade (--phone-fade), and the letters carry a soft shadow (.on-picture). */}
      {onPicture && (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 -z-10 bg-(image:--phone-fade) lg:bg-[linear-gradient(to_top,rgb(59_47_42/0.74)_0%,rgb(59_47_42/0.66)_30%,rgb(59_47_42/0.5)_55%,rgb(59_47_42/0)_85%)] ${video?.shortFade ? "lg:[mask-image:linear-gradient(to_right,black_0,black_720px,rgb(0_0_0/0.1)_920px)]" : "lg:[mask-image:linear-gradient(to_right,black_0,black_860px,rgb(0_0_0/0.3)_1240px)]"}`}
        />
      )}

      <motion.div {...part(3)} className="absolute left-4 top-4">
        <BackToMapLink className="inline-flex h-12 items-center gap-2 rounded-full bg-linen px-5 text-base font-bold text-hearth no-underline transition-colors duration-150 hover:bg-white hover:text-hearth">
          <span aria-hidden="true">←</span> Back to the map
        </BackToMapLink>
      </motion.div>
      {/* Fills the hero: the wrapper's transform makes it the label's positioning box. */}
      {!onPicture && (
        <motion.div {...part(3)} aria-hidden="true" className="pointer-events-none absolute inset-0">
          <PlaceholderLabel style={{ top: 76 }}>Image slot · Illustrative concept: {name}, eye-level render from the 3D model</PlaceholderLabel>
        </motion.div>
      )}

      {/* lg: the text stops short of the mini-map (its width, --mini-w, plus a 40px gap). */}
      <div className={`${onPicture ? "on-picture" : ""} flex max-w-[760px] flex-col gap-4 lg:max-w-[min(760px,calc(100%-var(--mini-w)-40px))]`}>
        <motion.p {...part(1)} className="flex items-center gap-2.5 text-[17px] font-bold">
          <span
            aria-hidden="true"
            className={`size-3 rounded-[3px] ${onPicture ? "shadow-[0_0_0_1.5px_white]" : "shadow-[0_0_0_1.5px_var(--hearth)]"}`}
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
        {onPicture && (
          <motion.p {...part(3)} className="text-[15px] leading-snug text-white/90">
            Illustrative interpretation of the July 2026 masterplan. Not a survey or final design.
            {/* Owner request, Dec 18, 2026: on every district drone clip. */}
            {video && (
              <>
                <br />
                Some land shown in the drone video and on the masterplan is not owned by Chelan Village, LP.
              </>
            )}
          </motion.p>
        )}
      </div>

      <motion.div
        {...part(3)}
        className="absolute bottom-[clamp(28px,4.5vw,64px)] right-[clamp(20px,4.5vw,64px)] hidden w-(--mini-w) lg:block"
      >
        <motion.div
          initial={false}
          animate={{ opacity: cardHidden || cardWaiting ? 0 : 1, y: cardHidden || cardWaiting ? 8 : 0 }}
          transition={{ duration: cardHidden ? 1.2 : cardWaiting ? 0 : 0.9, ease: ease.inOut }}
          inert={cardHidden}
          onFocus={() => setCardFocused(true)}
          onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setCardFocused(false)}
        >
          <HeroMiniCarousel
            name={name}
            districtKey={districtKey}
            districts={districts}
            viewBox={viewBox}
            photos={handover || slideshow ? [] : photos}
          />
        </motion.div>
      </motion.div>
    </section>
  );
}

/**
 * True until the clip reaches `at` seconds (or is paused or ends) while the card waits to fade in.
 * False with no clip element or no time, so the card shows as usual.
 */
function useCardWaiting(video: HTMLVideoElement | null, at: number | undefined) {
  const [waiting, setWaiting] = useState(true);

  useEffect(() => {
    if (!video || at === undefined) return;
    // Before the clip first plays it counts as waiting (no flash of the card); a pause after that shows it.
    let started = !video.paused || video.currentTime > 0;
    const check = () => {
      if (!video.paused) started = true;
      setWaiting(!video.ended && video.currentTime < at && !(started && video.paused));
    };
    // If the clip never starts (autoplay blocked), show the card once its time has passed anyway.
    const fallback = setTimeout(() => !started && setWaiting(false), (at + 2) * 1000);
    const events = ["timeupdate", "seeked", "play", "pause", "ended"] as const;
    for (const e of events) video.addEventListener(e, check);
    return () => {
      clearTimeout(fallback);
      for (const e of events) video.removeEventListener(e, check);
    };
  }, [video, at]);

  // No clip to wait for (reduced motion, or no address) or no time: the card shows as usual.
  return !!video && at !== undefined && waiting;
}
