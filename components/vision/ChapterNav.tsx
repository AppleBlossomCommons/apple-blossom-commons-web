"use client";

import { useEffect, useRef, useState } from "react";
import { jumpTo } from "@/lib/smooth-scroll";

type Item = { id: string; label: string };

/** How far below the top of the screen a chapter has to reach to count as the one being read. */
const READING_LINE = 0.35;

/**
 * The Our Vision page's table of contents (Andy's feedback, Dec 14, 2026): the chapters in a
 * row that sticks under the site header. The chapter being read is marked, and pressing a chapter
 * glides there (lib/smooth-scroll.ts) and moves focus to it. On phones the row scrolls sideways
 * and keeps the current chapter in view.
 *
 * Kept quieter than the site header it sits under (owner, Dec 22, 2026): one 44px row of plain
 * text, with a sage underline on the current chapter instead of the header's filled pill. The
 * weight never changes, so the names don't shift as you scroll. Its height is --page-sticky.
 *
 * While it is on the page, html gets a taller scroll-padding-top (app/globals.css, html:has(...)),
 * so a chapter lands below the row, not under it, for jumps from here and for plain #links.
 */
export function ChapterNav({ items }: { items: Item[] }) {
  const [active, setActive] = useState(items[0]?.id ?? "");
  const list = useRef<HTMLUListElement>(null);

  // The current chapter: the last one whose top has passed the reading line. Read on scroll, one
  // frame at a time; the chapters are tall and few, so this is cheap.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * READING_LINE;
      let current = items[0]?.id ?? "";
      for (const item of items) {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= line) current = item.id;
      }
      // At the very bottom, the last chapter may never reach the line.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = items[items.length - 1].id;
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [items]);

  // Keep the current chapter in view in the row (phones), without moving the page. Again when the
  // screen changes size, as when a phone is turned.
  useEffect(() => {
    const center = () => {
      const ul = list.current;
      const link = ul?.querySelector<HTMLElement>(`[data-id="${active}"]`);
      if (!ul || !link || ul.scrollWidth <= ul.clientWidth) return;
      const left = link.offsetLeft - (ul.clientWidth - link.offsetWidth) / 2;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      ul.scrollTo({ left, behavior: reduce ? "auto" : "smooth" });
    };
    center();
    window.addEventListener("resize", center);
    return () => window.removeEventListener("resize", center);
  }, [active]);

  return (
    <nav
      id="chapter-nav"
      aria-label="Chapters"
      className="sticky top-16 z-20 bg-linen/95 shadow-[0_1px_0_var(--line)] backdrop-blur-sm supports-[not(backdrop-filter:blur(0))]:bg-linen"
    >
      <ul
        ref={list}
        className="flex gap-1 overflow-x-auto px-[clamp(8px,3vw,40px)] lg:gap-6 [scrollbar-width:none] lg:justify-between lg:px-(--frame-gutter) [&::-webkit-scrollbar]:hidden"
      >
        {items.map((item) => (
          <li key={item.id} className="shrink-0">
            <a
              href={`#${item.id}`}
              data-id={item.id}
              aria-current={active === item.id ? "location" : undefined}
              onClick={(e) => {
                if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                e.preventDefault();
                setActive(item.id);
                void jumpTo(`#${item.id}`);
              }}
              className="relative flex h-11 items-center whitespace-nowrap px-3 text-[0.9375rem] text-muted no-underline transition-colors duration-150 after:absolute after:inset-x-3 after:bottom-0 after:h-[3px] after:rounded-full after:bg-transparent after:transition-colors after:duration-150 hover:text-hearth focus-visible:-outline-offset-2 aria-[current=location]:text-hearth aria-[current=location]:after:bg-sage-deep lg:-mx-2 lg:px-2 lg:after:inset-x-2"
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
