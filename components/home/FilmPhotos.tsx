"use client";

import { motion } from "motion/react";
import Image, { type StaticImageData } from "next/image";
import { useState } from "react";
import { ease, photoHandover } from "@/lib/motion";
import { useQueryParam } from "@/lib/use-query-param";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import { FILM } from "@/lib/vision-film";
import stepHealthcare from "@/public/images/home/step-healthcare.jpg";
import stepMobility from "@/public/images/home/step-mobility.jpg";
import stepNeighborhood from "@/public/images/home/step-neighborhood.jpg";
import stepSavored from "@/public/images/home/step-savored.jpg";
import visionTechnology from "@/public/images/plan/vision-technology.webp";

/**
 * EXPERIMENT (Andy's feedback, Dec 14, 2026): pictures beside the hero film's words, to tell the
 * story better than the words alone ("photo" in data/vision-film.json).
 *
 * How it got here: a small framed photo over the playing film was too busy; then the film gave
 * way to photos, full frame or on part of the hero. Andy chose part of the hero, with the film still
 * running, and a slower hand-over (Dec 14). The owner then chose which lines get a photo (Dec 15):
 * the three Independence lines after the first, the friends line and the closing line.
 * - The photo takes the right half of the hero, its inner edge fading out. The drone film keeps
 *   playing beside it under a see-through dark layer. On phones and tablets the photo fills the card,
 *   under the hero's light brown fade only (owner, Dec 31, 2026).
 * - From the first photo on, the film stays dimmed, even on a line without a photo: only the
 *   photo comes and goes, so the hero doesn't keep switching between the bright film and photos
 *   (Andy found going back from photos to the film odd). The last photo stays when the film ends.
 * - The first hand-over is slow (2.4s); any later photo change is a 1.8s cross-fade.
 *
 * `?hero-photos=off` shows the film without photos. Every photo is mounted from the start and only
 * fades, so it has loaded by the time its line comes. With reduced motion they only cross-fade.
 * Decorative: the film's words carry the message (screen readers get the script). Goes before the
 * hero's dark fade, which keeps the words legible.
 */

/**
 * The pictures a film line can name. On phones and tablets, where the words lie over the photo, `lift` draws
 * it taller and cuts its top so the faces sit above the words, and some are cropped further to the right.
 * All are already published on the site. */
const PHOTOS: Record<string, { src: StaticImageData; focus?: string; lift?: string }> = {
  // "We envision intelligent homes…" Neighborhoods' technology picture (a robot with a
  // face), also in "A day in the life"; still waiting on Andy's sign-off (docs/17).
  technology: { src: visionTechnology, focus: "object-[40%_50%]", lift: "max-lg:-top-[18%]" },
  // "…its proximity to established healthcare facilities." A check-up at home.
  care: { src: stepHealthcare, focus: "max-lg:object-[56%_50%]", lift: "max-lg:-top-[32%]" },
  // "Growing older should not necessarily mean losing the freedom to go places." The neighborhood shuttle.
  mobility: { src: stepMobility, focus: "max-lg:object-[88%_50%]", lift: "max-lg:-top-[18%]" },
  // "A place where everyday activities naturally create opportunities for human connection." Friends on a terrace.
  friends: { src: stepSavored },
  // "Embracing the Beauty of Chelan…" The cottage lane, also the first photo on Our Vision.
  legacy: { src: stepNeighborhood, focus: "max-lg:object-[82%_50%]" },
};

/** The first line with a photo: from there on the film stays dimmed. */
const FIRST_PHOTO_LINE = FILM.lines.findIndex((l) => l.photo !== null);

/** Whether to show the film's photos (`?hero-photos=off` turns them off). */
export function useFilmPhotos() {
  return useQueryParam("hero-photos") !== "off";
}

/** Seconds: the film first handing over to a photo, any later photo change, and going back to the
 * bright film (only on Replay or a jump back). Shared with the district heroes (lib/motion.ts). */
const { first: HANDOVER, crossfade: CROSSFADE, back: BACK } = photoHandover;

export function FilmPhotos({ line }: { line: number }) {
  const reduce = usePrefersReducedMotion();
  const photo = FILM.lines[line].photo;
  const dim = FIRST_PHOTO_LINE >= 0 && line >= FIRST_PHOTO_LINE;
  // Whether the last change dimmed the film, as opposed to a change among the photos. Kept from
  // the previous render (React's "storing information from previous renders" pattern).
  const [prev, setPrev] = useState({ dim, photo });
  const [handover, setHandover] = useState(true);
  if (prev.dim !== dim || prev.photo !== photo) {
    setHandover(dim && !prev.dim);
    setPrev({ dim, photo });
  }
  const duration = (show: boolean) => (!dim ? BACK : handover && show ? HANDOVER : CROSSFADE);
  const t = (show: boolean) =>
    reduce ? { duration: 0.3, ease: ease.out } : { duration: duration(show), ease: ease.inOut };

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
      {/* Dims the film from the first photo on; the film keeps moving underneath. */}
      <motion.div
        className="absolute inset-0 bg-[rgb(38_30_26/0.62)]"
        initial={false}
        animate={{ opacity: dim ? 1 : 0 }}
        transition={t(dim)}
      />

      {/* The right half on wide screens, its inner edge fading out; the whole card below that (32px
          wider on the left, so the drift never uncovers an edge). */}
      <div className="absolute inset-y-0 right-0 max-lg:-left-8 lg:w-[56%] lg:[mask-image:linear-gradient(to_right,transparent,black_28%)]">
        {Object.entries(PHOTOS).map(([key, p]) => {
          const show = key === photo;
          return (
            <motion.div
              key={key}
              className={`absolute inset-0 ${p.lift ?? ""}`}
              initial={false}
              // It drifts in a little from the right edge as it fades in.
              animate={reduce ? { opacity: show ? 1 : 0 } : { opacity: show ? 1 : 0, x: show ? 0 : 32 }}
              transition={t(show)}
            >
              <Image src={p.src} alt="" fill sizes="(min-width: 1024px) 56vw, (max-aspect-ratio: 3/2) 130vh, 100vw" placeholder="blur" className={`object-cover ${p.focus ?? ""}`} />
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
