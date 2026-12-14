"use client";

import Image from "next/image";
import Link from "next/link";
import { HeroVideo } from "@/components/home/HeroVideo";
import { buttonClass } from "@/components/site/buttons";
import keyFactData from "@/data/key-facts.json";
import { homeVideoSrc } from "@/lib/home-video";
import heroStill from "@/public/images/home/hero-still.jpg";

// Headline and subline: the Vision Book's cover, p. 1, word for word (docs/17-vision-book-content.md,
// section 3). The headline replaced "Home for every generation of Chelan." on Dec 13, 2026; the
// subline replaced the p. 2 line "We envision elegant residences…" on Dec 14, 2026 (Andy's request;
// the owner ruled that the Vision Book's acreage may appear in the hero). The figure is read from
// the data, never typed here (CLAUDE.md rule 4).
const HEADLINE = "Embracing the beauty of Chelan. Envisioning a future for generations.";
const SUBLINE = `A ${keyFactData.siteAcres.value}-acre master-planned vision for healthy living, active aging, technology-assisted independence and lasting connections.`;

/**
 * Home hero: an inset card with Andy's drone clip of the site (scripts/home-video), white text on
 * a soft dark-brown fade (docs/04-design-direction.md, rule 3). HomeIntro animates the parts
 * marked data-intro-el (image, headline words, subline, buttons, video button). HeroVideo plays
 * the film once (slowed to 80% in the file itself) and holds on its last frame.
 */
export function Hero() {
  return (
    // The card fills the screen below the sticky 64px header, less a band of 80–120px at the
    // bottom where the top of the next section shows (owner decision, Dec 14, 2026: Andy took the
    // full-screen hero for the whole page, so the next section has to be visible above the fold).
    // The 540px floor keeps the text from crowding on short screens (landscape phones), where the
    // card simply scrolls.
    <section aria-labelledby="home-title" className="px-[clamp(8px,1.2vw,16px)] pb-[clamp(8px,1.2vw,16px)]">
      <div
        className="relative isolate flex h-[max(540px,calc(100svh-64px-clamp(8px,1.2vw,16px)-clamp(80px,11svh,120px)))] flex-col justify-end overflow-hidden rounded-[clamp(24px,2.4vw,32px)] px-[clamp(20px,4.5vw,64px)] pb-[clamp(28px,4.5vw,64px)]"
      >
        <HeroVideo
          src={homeVideoSrc}
          // Plays at normal speed: since Dec 14, 2026 the film (about 68 s, scripts/home-video) has
          // the 80% slow-down baked in, so its clock matches what visitors see.
          // Decorative: the headline carries the message, so the image has empty alt text.
          still={
            <Image src={heroStill} alt="" fill preload sizes="100vw" placeholder="blur" className="object-cover" />
          }
        />
        {/* The dark fade keeps the white text at 4.5:1 or better (3:1 for the headline), even over the
            white rooftops. Narrow screens stack the text higher, so the fade there is taller and darker. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgb(59_47_42/0.8)_0%,rgb(59_47_42/0.74)_40%,rgb(59_47_42/0.62)_65%,rgb(59_47_42/0)_95%)] lg:bg-[linear-gradient(to_top,rgb(59_47_42/0.74)_0%,rgb(59_47_42/0.66)_30%,rgb(59_47_42/0.5)_55%,rgb(59_47_42/0)_85%)]"
        />

        {/* The headline gets the wider column (the Vision Book's two-sentence cover line, since Dec 13, 2026). */}
        <div className="grid items-end gap-[clamp(20px,4vw,64px)] text-white lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
          <h1 id="home-title" className="min-w-0 text-hero leading-[0.98]">
            {/* Screen readers get the sentence whole; the per-word spans are only for the blur-in. */}
            <span className="sr-only">{HEADLINE}</span>
            {HEADLINE.split(" ").map((word, i) => (
              <span key={i} aria-hidden="true">
                {i > 0 && " "}
                <span data-intro-el="word" className="inline-block">
                  {word}
                </span>
              </span>
            ))}
          </h1>
          <div className="flex max-w-[520px] flex-col gap-6 pb-2">
            <p data-intro-el="sub" className="text-[clamp(19px,1.5vw,21px)] leading-lead">
              {SUBLINE}
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/plan" data-intro-el="btn" className={buttonClass("primary", "lg")}>
                Explore the plan
              </Link>
              <Link href="/tour" data-intro-el="btn" className={buttonClass("onPhoto", "lg")}>
                Take the site tour
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
