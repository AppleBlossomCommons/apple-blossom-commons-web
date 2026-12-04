"use client";

import Image from "next/image";
import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import type { CompareSide } from "@/lib/place-images";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

/** Corner caption on each picture, the same chip as the locator map's disclaimer. */
const chip = "pointer-events-none absolute bottom-3.5 rounded-[14px] bg-label px-2.5 py-1 text-[13px] font-medium leading-[1.35] text-hearth sm:px-3 sm:py-1.5";
const toolBtn = "h-11 rounded-full px-[18px] text-base text-hearth transition-colors duration-300";

/**
 * Two pictures of one place, compared with a slider: `before` on the left, `after` on the right.
 * The handle starts at 50%. Drag anywhere on the picture, tap to jump the handle there, or focus
 * the handle and use the arrow keys (Shift for bigger steps, Home and End for the ends).
 *
 * With reduced motion there is no sliding: two toggle buttons show one whole picture at a time.
 * The box keeps the 3:2 ratio of the other place cards; it fills its parent.
 */
export function CompareSlider({
  before,
  after,
  dir,
  sizes,
  label,
}: {
  before: CompareSide;
  after: CompareSide;
  /** Folder both files live in. */
  dir: string;
  sizes: string;
  /** What is being compared, for the slider's accessible name, e.g. "Seasonal rink". */
  label: string;
}) {
  const reduce = usePrefersReducedMotion();
  const [pos, setPos] = useState(50);
  const [showAfter, setShowAfter] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const handle = useRef<HTMLDivElement>(null);

  const moveTo = (clientX: number) => {
    const r = box.current?.getBoundingClientRect();
    if (!r || r.width === 0) return;
    setPos(Math.round(Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100))));
  };

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    moveTo(e.clientX);
  };
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) moveTo(e.clientX);
  };
  const onPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
    moveTo(e.clientX);
    // Focus after the press, so the browser's own focus handling doesn't undo it. Arrow keys then
    // carry on from where the visitor let go.
    handle.current?.focus({ preventScroll: true });
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = e.shiftKey ? 10 : 2;
    const next =
      e.key === "ArrowLeft" || e.key === "ArrowDown" ? pos - step
      : e.key === "ArrowRight" || e.key === "ArrowUp" ? pos + step
      : e.key === "PageDown" ? pos - 10
      : e.key === "PageUp" ? pos + 10
      : e.key === "Home" ? 0
      : e.key === "End" ? 100
      : null;
    if (next === null) return;
    e.preventDefault();
    setPos(Math.min(100, Math.max(0, next)));
  };

  // draggable={false}: the browser's own image drag would cancel the pointer mid-drag.
  const img = (side: CompareSide) => (
    <Image src={`${dir}/${side.file}`} alt={side.alt} fill sizes={sizes} draggable={false} className="object-cover" />
  );

  if (reduce) {
    const shown = showAfter ? after : before;
    return (
      <div className="absolute inset-0">
        {/* key: swap the picture outright, no crossfade. */}
        <Image key={shown.file} src={`${dir}/${shown.file}`} alt={shown.alt} fill sizes={sizes} className="object-cover" />
        <div role="group" aria-label={`${label}: choose a season`} className="absolute left-2.5 top-2.5 flex gap-1 rounded-full bg-linen p-1 sm:left-3.5 sm:top-3.5">
          {[before, after].map((side, i) => {
            const on = showAfter === (i === 1);
            return (
              <button
                key={side.file}
                type="button"
                aria-pressed={on}
                onClick={() => setShowAfter(i === 1)}
                className={`${toolBtn} ${on ? "bg-gold font-bold" : "font-medium hover:bg-sand"}`}
              >
                {side.label}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div
      ref={box}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onDragStart={(e) => e.preventDefault()}
      // Vertical swipes still scroll the page on phones; horizontal ones move the handle.
      className="absolute inset-0 cursor-ew-resize touch-pan-y select-none"
    >
      {img(after)}
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        {img(before)}
      </div>
      <span aria-hidden="true" className={`${chip} left-3.5`}>
        {before.label}
      </span>
      <span aria-hidden="true" className={`${chip} right-3.5`}>
        {after.label}
      </span>

      {/* The handle: a thin line with a round grip. The grip is the focusable slider. */}
      <div className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-linen shadow-[0_0_0_1px_rgb(0_0_0/0.12)]" style={{ left: `${pos}%` }} />
      <div
        ref={handle}
        role="slider"
        tabIndex={0}
        aria-label={`${label}: ${before.label} or ${after.label}`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={pos}
        aria-valuetext={`${pos}% ${before.label}, ${100 - pos}% ${after.label}`}
        aria-orientation="horizontal"
        onKeyDown={onKeyDown}
        className="absolute top-1/2 flex size-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-linen text-hearth shadow-[0_1px_6px_rgb(0_0_0/0.25)]"
        style={{ left: `${pos}%` }}
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 7l-5 5 5 5M15 7l5 5-5 5" />
        </svg>
      </div>
    </div>
  );
}
