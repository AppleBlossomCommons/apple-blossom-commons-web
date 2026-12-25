// Research Library content, from data/research.json (docs/15-research-library-content.md).
// All report copy and chart data live in that file; components never type report text.
import researchData from "@/data/research.json";

export type ReportStatus = "draft" | "published";

export type Finding = {
  stat: string | null;
  statLabel: string | null;
  title: string;
  text: string;
  /** The closing finding, shown full width on a photo. */
  highlight?: boolean;
  /** Report 0 only: slugs of the reports behind this finding, as listed in its PDF (page 2). */
  reports?: string[];
  /** Report 0 only: positions in `responds.rows` of the plans that answer this finding. */
  responds?: number[];
};

type ChartBase = {
  id: string;
  title: string;
  subtitle: string;
  caption: string;
  source: string;
  /** Read out by screen readers in place of the drawing. */
  a11ySummary: string;
  note?: string;
  /** Column headings for the "Show the numbers" table; each chart type has a default. */
  tableHead?: string[];
};

/**
 * How a chart writes its values. Percent values are stored as percentages (11.9 means 11.9%):
 * "percent" rounds to a whole number, "percent1" keeps one decimal place.
 */
export type ValueFormat = "usd" | "usdMillions" | "count" | "percent" | "percent1";

export type ColumnsChart = ChartBase & {
  type: "columns";
  valueLabel: string;
  /** Counts when omitted. */
  valueFormat?: "count" | "percent1";
  highlight: (number | string)[];
  /** The first projected column, or null for no "Projected" divider. */
  projectedFrom: number | string | null;
  data: { x: number | string; value: number; basis: string }[];
};
export type BarsWithReferenceChart = ChartBase & {
  type: "barsWithReference";
  valueFormat: "usd";
  data: { label: string; value: number }[];
  reference: { label: string; value: number; display: string };
};
export type RangeBarsChart = ChartBase & {
  type: "rangeBars";
  unit: string;
  data: { label: string; min: number; max: number; display: string }[];
};
export type StatTilesChart = ChartBase & {
  type: "statTiles";
  data: { value: string; label: string }[];
};
export type TimelineChart = ChartBase & {
  type: "timeline";
  axis: { from: number; to: number };
  data: { label: string; kind: string; start: number; startLabel: string; end: number; endLabel: string }[];
};
export type StackedShareChart = ChartBase & {
  type: "stackedShare";
  data: { label: string; parts: { name: string; value: number; share: number }[] }[];
};
export type GroupedBarsChart = ChartBase & {
  type: "groupedBars";
  valueFormat: "usdMillions";
  series: string[];
  data: { label: string; values: number[] }[];
};
export type BarsChart = ChartBase & {
  type: "bars";
  valueFormat: "usdMillions" | "count" | "percent";
  data: { label: string; value: number; share: number }[];
  highlight: string[];
};

/** R2: one column per age group above or below a zero line, with brackets naming runs of groups. */
export type DivergingColumnsChart = ChartBase & {
  type: "divergingColumns";
  valueFormat: "percent1";
  data: { label: string; value: number }[];
  groups: { label: string; from: string; to: string }[];
  highlight: string[];
};
/** R2: two series per row, each a bar left (negative) or right (positive) of a center line. */
export type PairedDivergingChart = ChartBase & {
  type: "pairedDiverging";
  valueFormat: "percent1";
  series: string[];
  data: { label: string; values: number[] }[];
  highlight: string[];
};
/** R2: one bar per row, positive to the right of the center line and negative to the left. */
export type DivergingBarsChart = ChartBase & {
  type: "divergingBars";
  valueFormat: "count";
  data: { label: string; value: number }[];
  highlight: string[];
};

export type Chart =
  | ColumnsChart
  | BarsWithReferenceChart
  | RangeBarsChart
  | StatTilesChart
  | TimelineChart
  | StackedShareChart
  | GroupedBarsChart
  | BarsChart
  | DivergingColumnsChart
  | PairedDivergingChart
  | DivergingBarsChart;

export type ExtraSection = {
  id: string;
  heading: string;
  intro: string;
  items: { title: string; text: string }[];
  concept?: boolean;
};

export type RespondsRow = { found: string; planned: string; district?: string; concept?: boolean };

export type Report = {
  number: number;
  slug: string;
  status: ReportStatus;
  title: string;
  subtitle: string;
  updated: string;
  updatedLabel: string;
  pages: number;
  pdf: { href: string; sourceFile: string };
  cover: { thumb: string; photo: string; alt: string };
  card: string;
  metaDescription: string;
  lead: string;
  findings: Finding[];
  /** The photo behind the closing finding. `textSide` keeps the words off the people on wide screens. */
  closing: { photo: string; alt: string; textSide: "left" | "right" };
  charts: Chart[];
  extraSections: ExtraSection[];
  responds: { intro: string; rows: RespondsRow[]; note: string };
  forYou: { audience: string; text: string }[];
  next: string[];
  aboutTheData: string;
  sources: { name: string; use: string; date: string; url?: string }[];
  related: string[];
};

export type PlannedReport = { number: number; title: string; subtitle: string; showOnSite: boolean };

const data = researchData as unknown as { reports: Report[]; planned: PlannedReport[] };

/**
 * The draft rule (docs/15, section 0.4). Production lists and builds only published reports;
 * preview deployments and local dev show drafts too, labeled and kept out of search.
 * VERCEL_ENV is set by Vercel at build time ("production", "preview" or "development").
 */
export const showDrafts = process.env.VERCEL_ENV !== "production";

export function isVisible(report: Pick<Report, "status">) {
  return report.status === "published" || showDrafts;
}

/** Every report the current deployment may show, in report order (the Report 0 overview first). */
export function visibleReports(): Report[] {
  return data.reports.filter(isVisible).sort((a, b) => a.number - b.number);
}

/** Report 0 is the overview of the others, not a topic of its own (docs/16, section 1). */
export function isOverview(report: Pick<Report, "number">) {
  return report.number === 0;
}

/** The eyebrow name for a report: "Overview" for Report 0, otherwise "Report 3". */
export function reportLabel(report: Pick<Report, "number">) {
  return isOverview(report) ? "Overview" : `Report ${report.number}`;
}

/** One report by slug, or undefined if it doesn't exist or is a draft on production. */
export function getReport(slug: string): Report | undefined {
  const report = data.reports.find((r) => r.slug === slug);
  return report && isVisible(report) ? report : undefined;
}

/** Every report's slug, drafts included: only for prebuilding routes, never for listing. */
export function allReportSlugs(): string[] {
  return data.reports.map((r) => r.slug);
}

/** Reports in the pipeline that may be named on the library page. */
export function plannedReports(): PlannedReport[] {
  return data.planned.filter((p) => p.showOnSite).sort((a, b) => a.number - b.number);
}

/** Accessible name for a download link, e.g. "Download Growing Older by the Lake (PDF, 11 pages)". */
export function downloadLabel(report: Report) {
  return `Download ${report.title} (PDF, ${report.pages} pages)`;
}

/** "Related research" on district pages (docs/15, section 7): district slug → report slug. */
export const districtResearch: Record<string, string> = {
  "orchard-grove": "growing-older-by-the-lake",
  "heritage-grove": "growing-older-by-the-lake",
  "wellness-district": "care-close-by",
  "wine-village": "village-economy",
};
