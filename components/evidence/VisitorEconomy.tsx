import Link from "next/link";
import visitors from "@/data/visitor-economy.json";
import { sources } from "@/lib/districts";

const source = sources[visitors.source];

/**
 * "A place people already love to visit" on Why Chelan? (owner approval, Dec 26, 2026; shortened
 * Dec 27): three figures from the county's 2026 tourism study, read from data/visitor-economy.json.
 * The words are ours; `closing` is Andy's paragraph on year-round residents, whole.
 */
export function VisitorEconomy({ closing }: { closing: string }) {
  return (
    <section
      aria-labelledby="visitors-title"
      className="px-[clamp(16px,4vw,56px)] py-[clamp(56px,7vw,96px)] lg:px-(--frame-gutter)"
    >
      <div className="grid items-start gap-x-16 gap-y-10 lg:grid-cols-2">
        <div className="flex max-w-[640px] flex-col gap-5">
          <h2 id="visitors-title" className="max-w-[14ch] text-section leading-none">
            A place people already love to visit
          </h2>
          <p className="text-lg leading-lead sm:text-xl">
            {visitors.intro.text}
            <sup className="text-[0.7em] leading-none">
              <a href="#visitors-source" aria-label="Footnote 1: source" className="pl-0.5 pr-1 font-semibold text-lake-deep hover:text-hearth">
                1
              </a>
            </sup>{" "}
            {visitors.care.text}
          </p>
          <p className="text-lg leading-lead sm:text-xl">{closing}</p>
        </div>
        <ul className="flex flex-col">
          {visitors.figures.map((f) => (
            <li key={f.stat} className="flex flex-col gap-1.5 border-t border-hearth/20 py-6 first:border-t-0 first:pt-0 sm:py-8">
              <span className="font-display text-[36px] font-bold leading-none tracking-[-0.02em] text-lake-deep sm:text-[52px]">{f.stat}</span>{" "}
              <span className="max-w-[34ch] text-lg leading-lead">{f.text}</span>
            </li>
          ))}
        </ul>
      </div>
      <p id="visitors-source" className="mt-8 max-w-[80ch] text-[0.9375rem] leading-normal text-muted">
        1. Source: {source.title}. {visitors.method} Read more in{" "}
        <Link href="/research/chelan-today" className="font-semibold text-lake-deep underline hover:text-hearth">
          Chelan Today
        </Link>
        .
      </p>
    </section>
  );
}
