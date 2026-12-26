import Link from "next/link";
import { eyebrow } from "@/components/site/layout";
import visitors from "@/data/visitor-economy.json";
import { sources } from "@/lib/districts";

const source = sources[visitors.source];

/**
 * "Who visits Chelan" on Why Chelan? (owner approval, Dec 26, 2026): four figures from the county's
 * 2026 tourism study, read from data/visitor-economy.json. The words are ours; `closing` is Andy's
 * paragraph on year-round residents, whole. The source and how visitors are counted sit in a footnote.
 */
export function VisitorEconomy({ closing }: { closing: string }) {
  return (
    <section
      aria-labelledby="visitors-title"
      className="bg-sand px-[clamp(16px,4vw,56px)] py-[clamp(56px,7vw,96px)] lg:px-(--frame-gutter)"
    >
      <div className="grid items-start gap-x-16 gap-y-9 lg:grid-cols-2">
        <div className="flex flex-col gap-5">
          <p className={eyebrow}>Who visits Chelan</p>
          <h2 id="visitors-title" className="max-w-[14ch] text-[34px] leading-[1.05] sm:text-[clamp(38px,3.4vw,48px)]">
            A place people already love to visit
          </h2>
          <p className="max-w-[54ch] text-xl leading-lead">
            {visitors.intro.text}
            <sup className="text-[0.7em] leading-none">
              <a href="#visitors-source" aria-label="Footnote 1: source" className="pl-0.5 pr-1 font-semibold text-lake-deep hover:text-hearth">
                1
              </a>
            </sup>
          </p>
          <p className="max-w-[54ch] text-lg leading-lead">{visitors.care.text}</p>
          <Link
            href="/research/chelan-today"
            className="inline-flex min-h-11 items-center self-start font-semibold text-lake-deep underline hover:text-hearth"
          >
            Read the research: Chelan Today
          </Link>
        </div>
        <ul className="flex flex-col">
          {visitors.figures.map((f) => (
            <li key={f.stat} className="flex flex-col gap-1.5 border-t border-hearth/20 py-5 first:border-t-0 first:pt-0 sm:py-6">
              <span className="font-display text-[34px] font-bold leading-none tracking-[-0.02em] text-lake-deep sm:text-[44px]">{f.stat}</span>{" "}
              <span className="max-w-[34ch] text-lg leading-lead">{f.text}</span>
            </li>
          ))}
        </ul>
      </div>
      <p className="mt-10 max-w-[760px] border-l-[3px] border-sage-deep pl-4 text-xl leading-lead lg:mt-12">{closing}</p>
      <p id="visitors-source" className="mt-9 max-w-[80ch] text-[0.9375rem] leading-normal text-muted">
        1. Source: {source.title}. {visitors.method}
      </p>
    </section>
  );
}
