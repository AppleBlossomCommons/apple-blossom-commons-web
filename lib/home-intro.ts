/**
 * The Home hero entrance. Shared by the inline script in app/layout.tsx (first page load) and
 * HomeIntro (client-side navigation to Home).
 *
 * The first-visit loading screen (logo, wordmark and a staircase reveal) was removed on Dec 13,
 * 2026 (owner request, after Andy found the animations too fast). Every visit now gets the same
 * hero entrance; with reduced motion there is none.
 */
export type IntroMode = "hero" | "none";

export function introMode(reduce: boolean): IntroMode {
  return reduce ? "none" : "hero";
}

/**
 * Runs in <head> before the first paint, on the Home page only, so the hero's start state never
 * flashes. Same rule as introMode().
 */
export const introScript = `(function(){try{if(location.pathname!=="/")return;if(!matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.setAttribute("data-intro","hero")}catch(e){}})()`;
