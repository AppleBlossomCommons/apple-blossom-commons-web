"use client";

import { ease } from "./motion";
import { glideTo, headerClearance } from "./smooth-scroll";

/** How long a section takes to slide open or closed, in ms. */
const DURATION = 420;
/** In-out, since things move across the screen: ease.out covers a third of the way in its first frames. */
const EASE = `cubic-bezier(${ease.inOut.join(",")})`;

/** Stops a section that is still sliding, so a second press starts from where things are on screen. */
const sliding = new WeakMap<HTMLElement, () => void>();

/** The blocks of a section that stay when it opens or closes, and so may move: everything but the previews and the full text. */
function stayingBlocks(el: Element): HTMLElement[] {
  return [...el.children].flatMap((child) => {
    if (!(child instanceof HTMLElement) || child.matches("[data-preview], [data-slide-ghost], [data-full-text]")) return [];
    return child.querySelector("[data-preview], details") || child.matches("details") ? stayingBlocks(child) : [child];
  });
}

/** A copy of something about to be hidden, left where it was so it can fade out. Nobody can reach it. */
function ghostOf(el: HTMLElement, scope: DOMRect) {
  const box = el.getBoundingClientRect();
  const ghost = el.cloneNode(true) as HTMLElement;
  for (const node of [ghost, ...ghost.querySelectorAll("[id]")]) node.removeAttribute("id");
  ghost.removeAttribute("data-preview");
  ghost.setAttribute("data-slide-ghost", "");
  ghost.setAttribute("aria-hidden", "true");
  ghost.inert = true;
  Object.assign(ghost.style, {
    position: "absolute",
    top: `${box.top - scope.top}px`,
    left: `${box.left - scope.left}px`,
    width: `${box.width}px`,
    height: `${box.height}px`,
    maxWidth: "none",
    margin: "0",
    pointerEvents: "none",
  });
  return ghost;
}

/**
 * Open or close "Read the full section" on Our Vision with a slide (owner, Dec 22, 2026). The final
 * layout is set at once, then everything glides from where it was: the button and photos move to
 * their new places, the text that leaves fades, the text that arrives fades in, and the rest of the
 * page follows the section's bottom edge. If the button would end up off screen, the page glides
 * along with it. With reduced motion it switches at once.
 */
export function toggleSection(details: HTMLDetailsElement, summary: HTMLElement) {
  const scope = details.closest<HTMLElement>("[data-vision-section]") ?? details.closest<HTMLElement>("section");
  const text = details.querySelector<HTMLElement>("[data-full-text]");
  if (!scope || !text || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    details.open = !details.open;
    summary.scrollIntoView({ block: "nearest" });
    return;
  }

  // Before: where everything is now, mid-slide or not.
  const opening = !details.open;
  const blocks = stayingBlocks(scope);
  const before = blocks.map((b) => b.getBoundingClientRect());
  const scopeBefore = scope.getBoundingClientRect();
  // Mid-opening, the part still covered is a negative margin.
  const heightBefore = scopeBefore.height + Math.min(0, parseFloat(getComputedStyle(scope).marginBottom) || 0);
  const previews = [...scope.querySelectorAll<HTMLElement>("[data-preview]")];
  const ghosts = (opening ? previews : [text]).filter((el) => el.offsetHeight).map((el) => ghostOf(el, scopeBefore));
  sliding.get(scope)?.();

  // After: the final layout. Scroll anchoring moves the page at once as the previews come and go,
  // even with overflow-anchor off, so the scroll position is put back before anything is drawn.
  const root = document.documentElement;
  const scrolled = window.scrollY;
  root.style.overflowAnchor = "none";
  details.open = opening;
  void root.offsetHeight;
  window.scrollTo({ top: scrolled, behavior: "instant" });
  const after = blocks.map((b) => b.getBoundingClientRect());
  const grown = scope.getBoundingClientRect().height - heightBefore;
  const style = getComputedStyle(scope);
  const padding = parseFloat(style.paddingBottom);
  // A wrapper has no color of its own; the space it gives up while closing takes its last part's.
  const lastPart = scope.lastElementChild;
  const ground = scope.hasAttribute("data-vision-section") && lastPart ? getComputedStyle(lastPart).backgroundColor : "";

  if (style.position === "static") scope.style.position = "relative";
  if (ground) scope.style.backgroundColor = ground;
  scope.append(...ghosts);

  const timing: KeyframeAnimationOptions = { duration: DURATION, easing: EASE };
  const running: Animation[] = [];
  // The section's bottom edge. Opening, the new text is uncovered from the top; closing, the space left behind closes up.
  running.push(
    grown > 0
      ? scope.animate(
          { marginBottom: [`${-grown}px`, "0px"], clipPath: [`inset(-8px -8px ${grown}px -8px)`, "inset(-8px -8px 0px -8px)"] },
          timing,
        )
      : scope.animate({ paddingBottom: [`${padding - grown}px`, `${padding}px`] }, timing),
  );
  let shift = 0;
  blocks.forEach((b, i) => {
    const dx = before[i].left - after[i].left;
    const dy = before[i].top - after[i].top;
    if (b === summary) {
      shift = dy;
      // "Read the full section" and "Show less" differ in length, so the button's width eases too.
      running.push(b.animate({ width: [`${before[i].width}px`, `${after[i].width}px`], overflow: ["hidden", "hidden"] }, timing));
    }
    if (Math.abs(dx) > 0.5 || Math.abs(dy) > 0.5) running.push(b.animate({ translate: [`${dx}px ${dy}px`, "0px 0px"] }, timing));
  });
  for (const g of ghosts) running.push(g.animate({ opacity: [1, 0] }, { duration: 140, easing: "ease-out", fill: "forwards" }));
  const arriving: KeyframeAnimationOptions = { duration: DURATION - 80, delay: 80, easing: "ease-out", fill: "backwards" };
  if (opening) {
    running.push(text.animate({ translate: [`0px ${shift}px`, "0px 0px"] }, timing), text.animate({ opacity: [0, 1] }, arriving));
  } else {
    for (const p of previews) running.push(p.animate({ opacity: [0, 1] }, arriving));
  }

  // Keep the button on screen, clear of the header and the chapter list.
  const button = after[blocks.indexOf(summary)];
  const low = window.innerHeight - 24;
  const move = button.top < headerClearance() ? button.top - headerClearance() : button.bottom > low ? button.bottom - low : 0;
  if (move) void glideTo(window.scrollY + move, DURATION / 1000, ease.inOut);

  const finish = () => {
    if (sliding.get(scope) !== finish) return;
    sliding.delete(scope);
    running.forEach((a) => a.cancel());
    ghosts.forEach((g) => g.remove());
    scope.style.position = "";
    scope.style.backgroundColor = "";
    root.style.overflowAnchor = "";
  };
  sliding.set(scope, finish);
  Promise.all(running.map((a) => a.finished)).then(finish, () => {});
}
