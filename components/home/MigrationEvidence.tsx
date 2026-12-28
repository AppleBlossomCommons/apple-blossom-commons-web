import Link from "next/link";
import { MigrationChart } from "@/components/evidence/MigrationChart";
import { eyebrow } from "@/components/site/layout";
import migration from "@/data/migration-65-69.json";
import { sources } from "@/lib/districts";

const source = sources[migration.source];

/**
 * "Who is moving to Chelan" (approved homepage mockup; docs/03), on Why Chelan? since Dec 22, 2026.
 * The words are ours. The caveat is required wherever these figures appear, so it shows at every
 * size, and the source sits in a footnote (public copy rules, CLAUDE.md).
 */
export function MigrationEvidence() {
  return (
    <section
      aria-labelledby="evidence-title"
      className="bg-sand px-[clamp(16px,4vw,56px)] py-[clamp(56px,7vw,96px)] lg:px-(--frame-gutter)"
    >
      <div className="grid items-center gap-x-16 gap-y-9 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
        <div className="flex min-w-0 flex-col gap-5">
          <p className={eyebrow}>Who is moving to Chelan</p>
          <h2 id="evidence-title" className="text-[34px] leading-[1.05] sm:text-[clamp(38px,3.4vw,48px)]">
            Chelan County gained adults aged 65 to 69 while King County lost them.
          </h2>
          <p className="max-w-[54ch] text-xl leading-lead">
            Net migration rates for the same age band over 2010 to 2020 run in opposite directions. No public dataset
            links a mover’s age to the county they left, so this shows a pattern, not a proven flow.
            <sup className="text-[0.7em] leading-none">
              <a href="#evidence-source" aria-label="Footnote 2: source" className="pl-0.5 pr-1 font-semibold text-lake-deep hover:text-hearth">
                2
              </a>
            </sup>
          </p>
          <Link
            href="/research/who-chooses-chelan"
            className="inline-flex min-h-11 items-center self-start font-semibold text-lake-deep underline hover:text-hearth"
          >
            Read the research: Who Chooses Chelan
          </Link>
        </div>
        <MigrationChart />
      </div>
      <p id="evidence-source" className="mt-9 max-w-[80ch] text-[0.9375rem] leading-normal text-muted">
        2. Source: {source.title}.
      </p>
    </section>
  );
}
