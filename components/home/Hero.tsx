"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { FilmPhotos, useFilmPhotos } from "@/components/home/FilmPhotos";
import { HeroVideo } from "@/components/home/HeroVideo";
import { VisionFilm } from "@/components/home/VisionFilm";
import { buttonClass } from "@/components/site/buttons";
import { homeVideoSrc } from "@/lib/home-video";
import heroStill from "@/public/images/home/hero-still.jpg";

/**
 * Home hero: an inset card with the drone film of Chelan and the site (scripts/home-video), and
 * over it the film's words, "The vision in one minute" (VisionFilm, data/vision-film.json): lines
 * from Andy's Complete Developer Vision, word for word, one at a time, with a bar of its sections
 * (owner, Dec 23, 2026; Vision Book lines before that). White text on a soft dark-brown fade (docs/04-design-direction.md, rule 3).
 * HomeIntro animates the parts marked data-intro-el (image, headline words, buttons, the film's
 * label and bar). HeroVideo plays the film once (slowed to 80% in the file itself) and holds on its
 * last frame; the words follow its clock.
 *
 * EXPERIMENT (Dec 14–15, 2026): photos for some lines, beside the dimmed film
 * (components/home/FilmPhotos.tsx), and its keywords are yellow (FilmText). "Continue" goes to "The vision in brief".
 */
export function Hero() {
  const [video, setVideo] = useState<HTMLVideoElement | null>(null);
  // The photo experiment (FilmPhotos) follows the line on screen.
  const [line, setLine] = useState(0);
  const photos = useFilmPhotos();
  return (
    // The card fills the screen below the sticky 64px header, less a band of 80–120px at the
    // bottom where the top of the next section shows (owner decision, Dec 14, 2026: Andy took the
    // full-screen hero for the whole page, so the next section has to be visible above the fold).
    // The 540px floor keeps the text from crowding on short screens (landscape phones), where the
    // card simply scrolls. A minimum, not a fixed height: on the smallest phones the words and
    // buttons need more, and the card grows instead of cutting off its label.
    <section aria-labelledby="home-title" className="px-[clamp(8px,1.2vw,16px)] pb-[clamp(8px,1.2vw,16px)]">
      <div
        className="relative isolate flex min-h-[max(540px,calc(100svh-64px-clamp(8px,1.2vw,16px)-clamp(80px,11svh,120px)))] flex-col justify-end overflow-hidden rounded-[clamp(24px,2.4vw,32px)] px-[clamp(20px,4.5vw,64px)] pt-8 pb-[clamp(28px,4.5vw,64px)]"
      >
        <HeroVideo
          src={homeVideoSrc}
          button={false}
          onVideo={setVideo}
          // Plays at normal speed: since Dec 14, 2026 the film (67.5 s, scripts/home-video) has
          // the 80% slow-down baked in, so its clock matches what visitors see.
          // Decorative: the film's words carry the message, so the image has empty alt text.
          still={
            <Image src={heroStill} alt="" fill preload sizes="100vw" placeholder="blur" className="object-cover" />
          }
        />
        {photos && <FilmPhotos line={line} />}
        {/* The dark fade keeps the white text at 4.5:1 or better (3:1 for the headline), even over the
            white rooftops. Narrow screens stack the text higher, so the fade there is taller and darker, and measured
            in pixels: the words are about as tall on a short phone as on a long one. On the smallest
            phones they fill the card, so it covers all of it. Wide screens
            add a soft pool of the same brown behind the words only, so the view stays bright beside them. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgb(59_47_42/0.8)_0px,rgb(59_47_42/0.74)_240px,rgb(59_47_42/0.72)_500px,rgb(59_47_42/0)_max(95%,680px))] max-[359px]:bg-[linear-gradient(to_top,rgb(59_47_42/0.8),rgb(59_47_42/0.76))] lg:bg-[radial-gradient(ellipse_52%_62%_at_12%_62%,rgb(59_47_42/0.66)_0%,rgb(59_47_42/0.58)_50%,rgb(59_47_42/0)_100%),linear-gradient(to_top,rgb(59_47_42/0.74)_0%,rgb(59_47_42/0.66)_30%,rgb(59_47_42/0.5)_55%,rgb(59_47_42/0)_85%)]"
        />

        <VisionFilm
          video={video}
          onLine={setLine}
          continueTo="vision-in-brief"
          actions={
            <>
              <Link href="/plan" data-intro-el="btn" className={buttonClass("primary", "lg")}>
                Explore the plan
              </Link>
              <Link href="/tour" data-intro-el="btn" className={buttonClass("onPhoto", "lg")}>
                Take the site tour
              </Link>
            </>
          }
        />
      </div>
    </section>
  );
}
