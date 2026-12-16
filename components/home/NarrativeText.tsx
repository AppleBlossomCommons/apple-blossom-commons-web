"use client";

import { type ReactNode, useId, useRef, useState } from "react";
import { buttonClass } from "@/components/site/buttons";
import { ChevronDown } from "@/components/site/icons";
import type { ChapterPart } from "@/lib/home-chapters";

type Props = {
  part: ChapterPart;
  /** The heading level: h2 for a chapter's first part, h3 for a part under it. */
  as?: "h2" | "h3";
  headingId?: string;
  headingClass?: string;
  /**
   * "split": on wide screens the heading sits in a left column (under `label`, the chapter
   * eyebrow) and the text in a right one, for a chapter with no photo. "stack" (default): one column.
   */
  layout?: "stack" | "split";
  label?: ReactNode;
  /** A link under the text, after "Read the full chapter" (the invitation's "Partner with Us"). */
  action?: ReactNode;
};

/**
 * One Vision Narrative chapter on Home, at two depths (owner approval, Dec 14, 2026): its lead
 * paragraphs, then "Read the full chapter" shows every paragraph, in the Narrative's order, so the
 * lead paragraphs stay where they are and the rest appear around them. The Vision Book line that
 * closes the chapter sits under the text, set off by a sage rule as on the photo cards.
 *
 * Paragraphs not yet shown are `hidden`, so screen readers skip them too; the button says which
 * chapter it opens (the chapter's name is visually hidden, since the heading shows it).
 */
export function NarrativeText({ part, as: Heading = "h2", headingId, headingClass = "text-section leading-none", layout = "stack", label, action }: Props) {
  const [open, setOpen] = useState(false);
  const textId = useId();
  const button = useRef<HTMLButtonElement>(null);
  const { chapter, lead, closing } = part;
  const more = chapter.paragraphs.length > lead.length;

  const toggle = () => {
    const next = !open;
    setOpen(next);
    // Closing a long chapter pulls the button up out of view; bring it back where the reader is.
    if (!next) requestAnimationFrame(() => button.current?.scrollIntoView({ block: "nearest" }));
  };

  const heading = (
    <Heading id={headingId} className={`max-w-[18ch] ${headingClass}`}>
      {chapter.title}
    </Heading>
  );
  const split = layout === "split";

  return (
    <div className={split ? "grid items-start gap-x-16 gap-y-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]" : "flex flex-col gap-6 sm:gap-7"}>
      {split ? (
        <div className="flex flex-col gap-5 lg:sticky lg:top-[calc(96px+var(--page-sticky))]">
          {label}
          {heading}
        </div>
      ) : (
        <>
          {label}
          {heading}
        </>
      )}
      {/* In the stacked layout this wrapper is `contents`, so its children join the column above. */}
      <div className={split ? "flex flex-col gap-6 sm:gap-7" : "contents"}>
        <div id={textId} className="flex max-w-[640px] flex-col gap-[0.85em] text-xl leading-lead">
          {chapter.paragraphs.map((p, i) => (
            <p key={p.slice(0, 40)} hidden={!open && !lead.includes(i)}>
              {p}
            </p>
          ))}
        </div>
        {closing && (
          <p className="max-w-[640px] border-l-[3px] border-sage-deep pl-4 font-display text-[20px] font-semibold leading-snug xl:text-[22px]">
            {closing}
          </p>
        )}
        {more && (
          <button
            ref={button}
            type="button"
            aria-expanded={open}
            aria-controls={textId}
            onClick={toggle}
            className={`self-start ${buttonClass("secondary", "md")}`}
          >
            {open ? "Show less" : "Read the full chapter"}
            <span className="sr-only">: {chapter.title}</span>
            <ChevronDown className={`size-3.5 transition-transform duration-200 motion-reduce:transition-none ${open ? "rotate-180" : ""}`} />
          </button>
        )}
        {action}
      </div>
    </div>
  );
}
