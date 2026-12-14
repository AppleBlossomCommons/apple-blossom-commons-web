"use client";

import { animate, type AnimationPlaybackControls } from "motion/react";
import { useLayoutEffect } from "react";
import { useSiteTransition } from "@/components/transitions/SiteTransition";
import { ease, TEXT_PACE } from "@/lib/motion";
import { introMode, type IntroMode } from "@/lib/home-intro";

/**
 * How much slower than the handoff spec the hero entrance runs (image, headline, subline,
 * buttons, video button). It has always run a little slower than the site's other text (1.4
 * from Nov 7, 2026); since Dec 13, 2026 it follows the shared TEXT_PACE, times 1.3.
 */
const PACE = TEXT_PACE * 1.3;

/** When the entrance starts, and when it has finished, in seconds. */
const START = 0.1;
const END = START + 2 * PACE;

/**
 * The Home hero entrance. The hero marks its animated parts with data-intro-el; html[data-intro]
 * (set before the first paint, see lib/home-intro.ts) holds them at their start state until this
 * runs. The first-visit loading screen that used to play before it was removed on Dec 13, 2026.
 * Renders nothing itself.
 */
export function HomeIntro() {
  const transition = useSiteTransition();

  // A layout effect, so on client-side navigation to Home the start state applies before paint.
  useLayoutEffect(() => {
    const html = document.documentElement;
    // Returning from a district page: Home opens on the map, so no entrance.
    if (transition?.peekReturn()) {
      delete html.dataset.intro;
      return;
    }
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mode: IntroMode = (html.dataset.intro as IntroMode | undefined) ?? introMode(reduce);
    if (mode === "none") {
      delete html.dataset.intro;
      return;
    }
    html.dataset.intro = mode;

    const running: AnimationPlaybackControls[] = [];
    let timer = 0;
    let cancelled = false;
    const done = () => {
      delete html.dataset.intro;
      // A finished blur(0px) still costs a compositing layer; drop it.
      document.querySelectorAll<HTMLElement>("[data-intro-el]").forEach((el) => (el.style.filter = ""));
    };

    // Wait for the web fonts, so the headline doesn't blur in on a fallback font.
    document.fonts.ready.then(() => {
      if (cancelled) return;
      running.push(...play());
      timer = window.setTimeout(done, END * 1000 + 100);
    });

    // Leaving early (or React's development-only test remount) jumps every step to its end state.
    return () => {
      cancelled = true;
      running.forEach((a) => a.complete());
      clearTimeout(timer);
      done();
    };
    // Runs once per visit to Home; the transition API object changes identity during a return.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return null;
}

/** Starts every step of the entrance and returns the running animations (spec times × PACE). */
function play() {
  const a: AnimationPlaybackControls[] = [];
  const hero = (name: string) => Array.from(document.querySelectorAll<HTMLElement>(`[data-intro-el="${name}"]`));
  const t = START;

  // The image fades in as it sharpens (the CSS start state holds it at opacity 0).
  hero("media").forEach((el) =>
    a.push(animate(el, { opacity: [0, 1], scale: [1.06, 1], filter: ["blur(6px)", "blur(0px)"] }, { duration: 1.4 * PACE, ease: ease.out })),
  );
  // Headline word by word, then the subline, the buttons and the video button (on Home, the first
  // line of the film, its buttons, and the film's label and section bar).
  hero("word").forEach((el, i) => {
    const rise = parseFloat(getComputedStyle(el).fontSize) * 0.3;
    a.push(animate(el, { opacity: [0, 1], filter: ["blur(18px)", "blur(0px)"], y: [rise, 0] }, { delay: t + i * 0.08 * PACE, duration: 1.1 * PACE, ease: ease.out }));
  });
  hero("sub").forEach((el) =>
    a.push(animate(el, { opacity: [0, 1], filter: ["blur(8px)", "blur(0px)"], y: [14, 0] }, { delay: t + 0.9 * PACE, duration: 0.9 * PACE, ease: ease.out })),
  );
  hero("btn").forEach((el, i) => a.push(animate(el, { opacity: [0, 1], y: [14, 0] }, { delay: t + (1.1 + i * 0.1) * PACE, duration: 0.8 * PACE, ease: ease.out })));
  hero("tag").forEach((el) => a.push(animate(el, { opacity: [0, 1] }, { delay: t + 1.4 * PACE, duration: 0.6 * PACE, ease: ease.css })));
  return a;
}
