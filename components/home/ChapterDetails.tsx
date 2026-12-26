import type { NarrativeChapter } from "@/lib/home-chapters";

/**
 * Whole Vision Narrative chapters behind a disclosure, for Home sections that already show the
 * short version in the Vision Book's words (A day in the life, the photo cards, Close to what
 * matters most). Each is a native <details>, so it works with the keyboard and without
 * JavaScript, styled like the site's FAQ rows (components/site/FaqItem.tsx). The summary names the
 * chapter, after a quiet "Read the full chapter" label.
 */
export function ChapterDetails({ chapters, className = "" }: { chapters: NarrativeChapter[]; className?: string }) {
  return (
    <div className={`border-t border-line ${className}`}>
      {chapters.map((c) => (
        <details key={c.id} className="group border-b border-line">
          <summary className="flex min-h-[64px] cursor-pointer list-none items-center gap-3.5 py-3 sm:min-h-[72px] sm:gap-5 [&::-webkit-details-marker]:hidden">
            <span className="flex flex-col gap-0.5">
              <span className="text-[0.9375rem] font-bold text-muted">Read the full chapter</span>
              <span className="text-lg font-bold leading-[1.3] sm:text-xl">{c.title}</span>
            </span>
            <span
              aria-hidden="true"
              className="ml-auto flex size-9 shrink-0 items-center justify-center rounded-full bg-sand text-2xl font-normal transition-transform duration-200 ease-out group-open:rotate-45 motion-reduce:transition-none"
            >
              +
            </span>
          </summary>
          <div className="flex max-w-[760px] flex-col gap-[0.85em] pb-7 text-lg leading-normal sm:pr-16 sm:text-xl sm:leading-lead">
            {c.paragraphs.map((p) => (
              <p key={p.slice(0, 40)}>{p}</p>
            ))}
          </div>
        </details>
      ))}
    </div>
  );
}
