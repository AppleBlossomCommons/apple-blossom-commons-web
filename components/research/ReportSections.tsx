import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { ReportChart } from "@/components/research/charts/ReportChart";
import { DownloadLink, DraftLabel } from "@/components/research/ReportCard";
import { buttonClass } from "@/components/site/buttons";
import { eyebrow } from "@/components/site/layout";
import { whyChelanLink } from "@/components/site/nav";
import { ConceptNote } from "@/components/site/Places";
import { RuleList } from "@/components/site/RuleList";
import { getDistrict } from "@/lib/districts";
import { getReport, isOverview, reportLabel, type Report } from "@/lib/research";

// The sections of a report page (docs/15, section 4, as simplified on Dec 24, 2026). Section headings
// are fixed copy; everything else comes from data/research.json.

const sectionPad = "px-5 py-14 sm:px-[clamp(16px,4vw,56px)] lg:px-(--frame-gutter) sm:py-[84px]";
const sectionTitle = "text-4xl leading-none sm:text-section";
const pageLink =
  "font-bold text-hearth underline decoration-sage-deep decoration-2 underline-offset-4 transition-colors duration-150 hover:text-hearth hover:decoration-hearth";
/** Small links under a paragraph; the padding makes each at least 28px tall to tap. */
const smallLink = `inline-block py-1 text-[0.9375rem] ${pageLink}`;
/** Figure, finding, detail. "About the data" sits on the same columns, so the page keeps one left edge. */
const columns = "lg:grid-cols-[minmax(0,3fr)_minmax(0,5fr)_minmax(0,4fr)] lg:gap-x-14";
const itemTitle = "text-[23px] leading-[1.15] tracking-[-0.015em] sm:text-[26px]";

function Section({ id, title, className = "", children }: { id: string; title: string; className?: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`${sectionPad} ${className}`}>
      <Reveal as="h2" kind="head" id={`${id}-title`} className={`mb-8 sm:mb-12 ${sectionTitle}`}>
        {title}
      </Reveal>
      {children}
    </section>
  );
}

/** 1 · Header: soft photo band beside the title, no dark background or fades. */
export function ReportHeader({ report }: { report: Report }) {
  return (
    <section aria-labelledby="report-title" className="px-2 sm:px-4 lg:px-(--frame-gutter)">
      <div className="grid items-stretch overflow-hidden rounded-hero-sm bg-sand sm:rounded-hero min-[1000px]:grid-cols-[minmax(0,6fr)_minmax(0,5fr)]">
        <div className="flex flex-col justify-end gap-4 px-5 pb-8 pt-10 sm:gap-5 sm:px-12 sm:pb-14 sm:pt-16 min-[1000px]:px-16">
          {report.status === "draft" && <DraftLabel />}
          <p className={eyebrow}>
            <Link href="/research" className="-my-1.5 inline-block py-1.5 text-muted underline decoration-line decoration-2 underline-offset-4 hover:text-hearth">
              Research Library
            </Link>{" "}
            · {reportLabel(report)}
          </p>
          <Reveal as="h1" kind="head" id="report-title" className="text-[44px] leading-[0.98] sm:text-page sm:tracking-[-0.03em]">
            {report.title}
          </Reveal>
          <Reveal as="p" kind="fade" className="text-xl text-muted sm:text-2xl">
            {report.subtitle}
          </Reveal>
          <p className="text-[0.9375rem] text-muted">
            {report.updatedLabel} · {report.pages}-page PDF
          </p>
          <div className="mt-2 flex flex-wrap gap-3">
            <DownloadLink report={report} label="Download the full report (PDF)" className={buttonClass("primary", "lg")} />
          </div>
        </div>
        <div className="relative aspect-[3/2] min-[1000px]:aspect-auto min-[1000px]:min-h-[520px]">
          <Image src={report.cover.photo} alt={report.cover.alt} fill priority sizes="(min-width: 1000px) 45vw, 100vw" className="object-cover" />
        </div>
      </div>
    </section>
  );
}

/** 2 · Lead. */
export function ReportLead({ report }: { report: Report }) {
  return (
    <div className={`${sectionPad} pb-0 sm:pb-0`}>
      <Reveal as="p" kind="fade" className="max-w-[720px] text-xl sm:text-[22px]">
        {report.lead}
      </Reveal>
    </div>
  );
}

/**
 * 3 · Findings: one ruled list, a figure beside each. On Report 0 each finding also links the
 * reports behind it and shows what's planned in answer.
 */
export function Findings({ report }: { report: Report }) {
  return (
    <div id="key-findings" className={sectionPad}>
      <ol aria-label="Key findings" className="border-b border-line">
        {report.findings
          .filter((f) => !f.highlight)
          .map((f) => {
            const reports = (f.reports ?? []).map(getReport).filter((r): r is Report => Boolean(r));
            const plans = (f.responds ?? []).map((i) => report.responds.rows[i]);
            const title = <h2 className={itemTitle}>{f.title}</h2>;
            return (
              <li
                key={f.title}
                className={`grid border-t border-line md:grid-cols-2 md:items-baseline md:gap-x-10 ${plans.length ? `gap-6 py-9 sm:py-12 ${columns}` : "gap-3 py-8 sm:py-10 lg:grid-cols-[minmax(0,3fr)_minmax(0,4fr)_minmax(0,5fr)] lg:gap-x-14"}`}
              >
                {f.stat ? (
                  <p className="flex flex-col gap-2 md:col-span-2 lg:col-span-1">
                    <span className="font-display text-4xl font-semibold leading-none tracking-[-0.02em] sm:text-section">{f.stat}</span>
                    {f.statLabel && <span className="max-w-[28ch] text-muted">{f.statLabel}</span>}
                  </p>
                ) : (
                  <span aria-hidden="true" className="hidden lg:block" />
                )}
                {plans.length === 0 ? (
                  <>
                    {title}
                    <p className="max-w-[60ch]">{f.text}</p>
                  </>
                ) : (
                  <>
                    <div className="flex flex-col gap-3">
                      {title}
                      <p className="max-w-[60ch]">{f.text}</p>
                      <ul className="flex flex-col gap-1">
                        {reports.map((r) => (
                          <li key={r.slug}>
                            <Link href={`/research/${r.slug}`} className={smallLink}>
                              {reportLabel(r)}: {r.title}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="flex flex-col gap-3">
                      <h3 className="font-sans text-lg font-bold tracking-normal">What’s planned</h3>
                      {plans.map((row) => (
                        <div key={row.planned} className="flex flex-col gap-3 not-last:mb-3">
                          <p>{row.planned}</p>
                          <DistrictLink slug={row.district} />
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </li>
            );
          })}
      </ol>
    </div>
  );
}

function DistrictLink({ slug }: { slug?: string }) {
  const district = slug ? getDistrict(slug) : undefined;
  if (!district) return null;
  return (
    <Link href={`/districts/${district.slug}`} className={`self-start ${smallLink}`}>
      Learn about {district.name}
    </Link>
  );
}

/** 4 · A closer look: the report's charts. */
export function CloserLook({ report }: { report: Report }) {
  if (report.charts.length === 0) return null;
  return (
    <Section id="closer-look" title="A closer look" className="pt-0 sm:pt-0">
      <div className="flex flex-col gap-16 sm:gap-24">
        {report.charts.map((c) => (
          <ReportChart key={c.id} chart={c} />
        ))}
      </div>
    </Section>
  );
}

/** 5 · Extra sections (Reports 1, 2, 4 and 6). */
export function ExtraSections({ report }: { report: Report }) {
  return report.extraSections.map((s) => (
    <section key={s.id} id={s.id} aria-labelledby={`${s.id}-title`} className={`bg-sand ${sectionPad}`}>
      <div className="mb-10 flex max-w-[760px] flex-col gap-5 sm:mb-14">
        <Reveal as="h2" kind="head" id={`${s.id}-title`} className={sectionTitle}>
          {s.heading}
        </Reveal>
        <Reveal as="p" kind="fade" className="sm:text-xl">
          {s.intro}
        </Reveal>
      </div>
      <RuleList
        items={s.items}
        layout={s.items.length > 3 ? "three" : "auto"}
      />
      {s.concept && <ConceptNote className="mt-10 sm:mt-12" />}
    </section>
  ));
}

const fades = {
  left: "lg:bg-[linear-gradient(to_right,rgb(59_47_42/0.88)_0%,rgb(59_47_42/0.8)_44%,rgb(59_47_42/0)_74%)]",
  right: "lg:bg-[linear-gradient(to_left,rgb(59_47_42/0.88)_0%,rgb(59_47_42/0.8)_44%,rgb(59_47_42/0)_74%)]",
};

/**
 * 6 · The closing finding on a photo that fills the card, white text on the site's soft brown fade
 * (docs/04). On wide screens the fade comes from the text's side; on phones and tablets the photo keeps
 * the top of the card and fades into brown under the text, so it isn't hidden.
 */
function ClosingCard({ report }: { report: Report }) {
  const finding = report.findings.find((f) => f.highlight);
  if (!finding) return null;
  const { photo, alt, textSide } = report.closing;
  return (
    <Reveal
      kind="fade"
      className="relative isolate flex flex-col justify-end overflow-hidden rounded-card bg-hearth p-6 pt-[250px] text-white sm:p-12 sm:pt-[400px] lg:min-h-[520px] lg:pt-12"
    >
      <div className="absolute inset-x-0 top-0 -z-10 h-[290px] sm:h-[460px] lg:h-full">
        <Image src={photo} alt={alt} fill sizes="(min-width: 1360px) 1240px, 100vw" className="object-cover" />
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,var(--hearth)_0%,rgb(59_47_42/0.8)_16%,rgb(59_47_42/0)_42%)] ${fades[textSide]}`}
        />
      </div>
      <div className={`flex max-w-[60ch] flex-col gap-4 lg:w-[42%] ${textSide === "right" ? "lg:self-end" : ""}`}>
        <h2 className="text-[30px] leading-[1.1] tracking-[-0.02em] sm:text-section">{finding.title}</h2>
        <p className="sm:text-xl">{finding.text}</p>
        {isOverview(report) && <p>{report.responds.note}</p>}
      </div>
    </Reveal>
  );
}

/** 6 · The closing card, then what we found beside what's planned (Report 0 pairs them in its list). */
export function Planned({ report }: { report: Report }) {
  const { rows, note } = report.responds;
  const overview = isOverview(report);
  return (
    <div id="responds" className={`${sectionPad} ${overview ? "pt-0 sm:pt-0" : ""}`}>
      <ClosingCard report={report} />
      {!overview && (
        <>
          <div aria-hidden="true" className="mt-12 hidden grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-10 border-b border-line pb-3 font-bold md:grid">
            <span>What we found</span>
            <span>What’s planned</span>
          </div>
          <ul className="mt-6 md:mt-0">
            {rows.map((row) => (
              <li key={row.found} className="grid gap-2 border-b border-line py-5 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-10 md:py-6">
                <p className="text-muted md:text-hearth">
                  <span className="sr-only">What we found: </span>
                  {row.found}
                </p>
                <div className="flex flex-col gap-2">
                  <p>
                    <span className="mb-1 block font-bold md:sr-only">What’s planned</span>
                    {row.planned}
                    {row.concept && <em className="text-muted"> (concept)</em>}
                  </p>
                  <DistrictLink slug={row.district} />
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-8 max-w-[65ch]">{note}</p>
        </>
      )}
      <ConceptNote className="mt-4" />
    </div>
  );
}

/** 7 · Where the figures come from, then the next steps. Report 0's sources are the reports it links. */
export function AboutTheData({ report }: { report: Report }) {
  const overview = isOverview(report);
  const related = overview ? [] : report.related.map(getReport).filter((r): r is Report => Boolean(r));
  return (
    <section
      id="about-the-data"
      aria-labelledby="about-the-data-title"
      className={`${sectionPad} grid gap-4 pt-0 sm:pt-0 lg:items-baseline ${columns}`}
    >
      <h2 id="about-the-data-title" className={itemTitle}>
        About the data
      </h2>
      <div className="min-w-0 lg:col-span-2">
        <p className="max-w-[65ch]">{report.aboutTheData}</p>
        {!overview && <Sources report={report} />}
        {related.length > 0 && (
          <div className="mt-8">
            <h3 className="mb-1 font-sans text-lg font-bold tracking-normal">Read next</h3>
            <ul className="flex flex-col gap-1">
              {related.map((r) => (
                <li key={r.slug}>
                  <Link href={`/research/${r.slug}`} className={smallLink}>
                    {reportLabel(r)}: {r.title}
                  </Link>
                </li>
              ))}
              {/* The two reports whose figures are on Why Chelan? (owner, Dec 28, 2026). */}
              {(report.slug === "chelan-today" || report.slug === "who-chooses-chelan") && (
                <li>
                  <Link href={whyChelanLink.href} className={smallLink}>
                    {whyChelanLink.label}
                  </Link>
                </li>
              )}
            </ul>
          </div>
        )}
        <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
          <Link href="/contact#update-list" className={buttonClass("primary", "lg")}>
            Join the update list
          </Link>
          <Link href="/research" className={`py-1 ${pageLink}`}>
            See all reports
          </Link>
        </div>
      </div>
    </section>
  );
}

/** The sources table, closed until asked for, like each chart's "Show the numbers". */
function Sources({ report }: { report: Report }) {
  return (
    <details className="group mt-6 rounded-chip border border-line">
      <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 px-4 font-bold [&::-webkit-details-marker]:hidden">
        <span aria-hidden="true" className="inline-block transition-transform duration-150 group-open:rotate-90">
          ›
        </span>
        Show the {report.sources.length} sources
      </summary>
      <div className="overflow-x-auto px-4 pb-4">
        <table className="w-full min-w-[560px] border-collapse text-left text-[0.9375rem]">
          <caption className="sr-only">Sources for {report.title}</caption>
          <thead>
            <tr className="border-b border-line">
              <th scope="col" className="py-3 pr-6 font-bold">Source</th>
              <th scope="col" className="py-3 pr-6 font-bold">What we used it for</th>
              <th scope="col" className="py-3 font-bold">Date</th>
            </tr>
          </thead>
          <tbody>
            {report.sources.map((s) => (
              <tr key={s.name} className="border-b border-line align-top last:border-0">
                <th scope="row" className="py-3 pr-6 font-normal">
                  {s.url ? (
                    <a href={s.url} target="_blank" rel="noopener" className="underline decoration-sage-deep decoration-2 underline-offset-4 transition-colors duration-150 hover:text-hearth hover:decoration-hearth">
                      {s.name}
                    </a>
                  ) : (
                    s.name
                  )}
                </th>
                <td className="py-3 pr-6">{s.use}</td>
                <td className="py-3 text-muted">{s.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </details>
  );
}
