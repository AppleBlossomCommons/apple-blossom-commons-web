"use client";

import { buttonClass } from "@/components/site/buttons";
import { ChevronDown } from "@/components/site/icons";
import { Unbroken } from "@/components/vision/Unbroken";
import type { VisionBlock } from "@/lib/developer-vision";
import { toggleSection } from "@/lib/section-slide";

/**
 * A whole section of Andy's Complete Developer Vision behind "Read the full section" (the label is
 * ours), every paragraph in his order. A native <details>, so it works with the keyboard and
 * without JavaScript, and most browsers' page search opens it. While it's open, the section's preview
 * is hidden (app/globals.css). Pressing the button slides one into the other (lib/section-slide.ts).
 */
export function VisionText({ title, blocks }: { title: string; blocks: VisionBlock[] }) {
  return (
    <details data-vision-text className="group/text">
      <summary
        onClick={(e) => {
          e.preventDefault();
          toggleSection(e.currentTarget.parentElement as HTMLDetailsElement, e.currentTarget);
        }}
        className={`${buttonClass("secondary", "md")} cursor-pointer list-none [&::-webkit-details-marker]:hidden`}
      >
        <span className="group-open/text:hidden">Read the full section</span>
        <span className="hidden group-open/text:inline">Show less</span>
        <span className="sr-only">: {title}</span>
        <ChevronDown className="size-3.5 transition-transform duration-200 group-open/text:rotate-180 motion-reduce:transition-none" />
      </summary>
      <div data-full-text className="mt-6 flex max-w-[680px] flex-col gap-[0.85em] text-lg sm:text-xl sm:leading-lead">
        {blocks.map((b) =>
          b.kind === "subhead" ? (
            <h3 key={b.text} className="mt-2 text-2xl">
              <Unbroken>{b.text}</Unbroken>
            </h3>
          ) : (
            <p key={b.text.slice(0, 40)} className={b.kind === "caption" ? "text-base leading-lead text-muted" : undefined}>
              <Unbroken>{b.text}</Unbroken>
            </p>
          ),
        )}
      </div>
    </details>
  );
}
