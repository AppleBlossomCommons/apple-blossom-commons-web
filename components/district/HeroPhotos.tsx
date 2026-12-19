"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { useEffect, useState } from "react";
import type { HeroPhoto } from "@/components/district/HeroMiniCarousel";
import { ease, photoHandover } from "@/lib/motion";

/** Seconds each photo stays before the next (the same as the mini-map card's slides). */
const PHOTO_SECONDS = 5;

/**
 * Which photo is on screen: 0 while the drone film shows the district (the mini-map card is up),
 * then 1, 2… from `at` seconds into the clip, one every 5 seconds; the last one stays. With `loop`
 * (lib/district-video.ts), they keep cycling, 1, 2, 3, 1… instead (owner, Dec 19, 2026: every district with a hero clip).
 *
 * It follows the clip's own time, so Pause holds it and Replay goes back to the map. The clip ends
 * before the last photo is due, holding its last frame: from there a timer brings the remaining
 * photos in (and, with `loop`, keeps them cycling), the only change after the clip has stopped.
 */
export function useHeroPhotoStage(video: HTMLVideoElement | null, at: number | undefined, count: number, loop = false) {
  const [stage, setStage] = useState(0);

  useEffect(() => {
    if (!video || at === undefined || count === 0) return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const stageAt = (t: number) => {
      if (t < at) return 0;
      const k = Math.floor((t - at) / PHOTO_SECONDS);
      return loop ? 1 + (k % count) : Math.min(count, 1 + k);
    };

    const onTime = () => {
      if (video.ended) return; // the timer below takes over
      clearTimeout(timer);
      setStage(stageAt(video.currentTime));
    };
    const step = (t: number) => {
      setStage(stageAt(t));
      const k = t < at ? -1 : Math.floor((t - at) / PHOTO_SECONDS);
      if (!loop && k + 1 >= count) return;
      const next = at + (k + 1) * PHOTO_SECONDS; // when the next photo is due
      timer = setTimeout(() => step(next), (next - t) * 1000);
    };
    const onEnded = () => {
      clearTimeout(timer);
      step(video.duration);
    };
    const onPlay = () => clearTimeout(timer); // Replay: the clip's time leads again

    video.addEventListener("timeupdate", onTime);
    video.addEventListener("seeked", onTime);
    video.addEventListener("ended", onEnded);
    video.addEventListener("play", onPlay);
    return () => {
      clearTimeout(timer);
      video.removeEventListener("timeupdate", onTime);
      video.removeEventListener("seeked", onTime);
      video.removeEventListener("ended", onEnded);
      video.removeEventListener("play", onPlay);
    };
  }, [video, at, count, loop]);

  return stage;
}

/**
 * The district hero's photos, Home's way (owner, Dec 16, 2026, after Andy found them too small in
 * the mini-map card; components/home/FilmPhotos.tsx): once the district's color fades off the land
 * in the drone film, the film dims and the photos take the right half of the hero, their inner
 * edge fading out, one after the other. Laptops and up only, like the card; phones and tablets
 * have the same pictures under "What's planned here".
 *
 * Decorative: the same pictures, with their names and alt text, are under "What's planned here".
 * No name tag (owner, Dec 16, 2026: distracting; Home's photos have none either) and no
 * "Illustrative concept" label (owner decision, Nov 22, 2026, as in components/site/Places.tsx). Goes before the hero's dark
 * fade, which keeps the headline legible. Every photo is mounted from the start and only fades,
 * so it has loaded by the time it is due.
 */
export function HeroPhotos({ photos, stage }: { photos: HeroPhoto[]; stage: number }) {
  const [prev, setPrev] = useState(stage);
  const [first, setFirst] = useState(true);
  if (prev !== stage) {
    setFirst(prev === 0); // the film handing over, as opposed to one photo following another
    setPrev(stage);
  }
  const dim = stage > 0;
  const t = (show: boolean) => ({
    duration: !dim ? photoHandover.back : first && show ? photoHandover.first : photoHandover.crossfade,
    ease: ease.inOut,
  });

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 hidden lg:block">
      {/* Dims the film once the photos come in; the film keeps moving underneath. */}
      <motion.div
        className="absolute inset-0 bg-[rgb(38_30_26/0.62)]"
        initial={false}
        animate={{ opacity: dim ? 1 : 0 }}
        transition={t(dim)}
      />
      <div className="absolute inset-y-0 right-0 w-[56%] [mask-image:linear-gradient(to_right,transparent,black_28%)]">
        {photos.map((p, i) => {
          const show = stage === i + 1;
          return (
            <motion.div
              key={p.src}
              className="absolute inset-0"
              initial={false}
              // It drifts in a little from the right edge as it fades in.
              animate={{ opacity: show ? 1 : 0, x: show ? 0 : 32 }}
              transition={t(show)}
            >
              <Image src={p.src} alt="" fill sizes="56vw" className="object-cover" />
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
