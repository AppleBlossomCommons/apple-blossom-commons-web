import { Fragment, type CSSProperties } from "react";
import type {
  BarsChart,
  BarsWithReferenceChart,
  Chart,
  ColumnsChart,
  DivergingBarsChart,
  DivergingColumnsChart,
  GroupedBarsChart,
  PairedDivergingChart,
  RangeBarsChart,
  StackedShareChart,
  StatTilesChart,
  TimelineChart,
  ValueFormat,
} from "@/lib/research";
import { ChartFrame, Legend } from "./ChartFrame";

// The Research Library charts (docs/15, section 6; docs/16, section 3). Marks are drawn with plain HTML boxes
// rather than a scaled SVG, so the labels keep their real size on phones (never below 13px) and can
// move above the bars at narrow widths. One accent (lake-deep) for highlighted marks, a warm neutral
// for the rest, hearth text, no gridlines, values written on or beside the marks.

const ACCENT = "bg-lake-deep";
const NEUTRAL = "bg-chart-neutral";
/** Neutral marks too small to see on linen get a darker edge. */
const NEUTRAL_SMALL = "bg-chart-neutral ring-[1.5px] ring-inset ring-chart-neutral-edge";
/**
 * The longest bar fills this share of its track, leaving room for its value label: less on phones,
 * where the track is narrow. Set on a chart's wrapper; bar widths are calc(fraction × --fill).
 */
const FILL = "[--fill:0.6] sm:[--fill:0.78]";
/** A width or offset along a bar track: `share` of the longest bar's length. */
const along = (share: number) => `calc(${share} * var(--fill) * 100%)`;

/** Label left of the track on desktop, above it on phones. */
const ROW = "grid gap-1.5 sm:grid-cols-[minmax(0,220px)_minmax(0,1fr)] sm:items-center sm:gap-5";

const usd = (v: number) => `$${v.toLocaleString("en-US")}`;
const usdM = (v: number) => `$${v}M`;
const pct = (fraction: number) => `${fraction * 100}%`;

/** A value as the chart's format writes it. Percent values are stored as percentages (11.9 = 11.9%). */
function fmt(v: number, format: ValueFormat) {
  switch (format) {
    case "usd":
      return usd(v);
    case "usdMillions":
      return usdM(v);
    case "count":
      return v.toLocaleString("en-US");
    case "percent":
      return `${Math.round(v)}%`;
    case "percent1":
      return `${v.toFixed(1)}%`;
  }
}

/** A gain or loss, with a plus sign and a true minus sign (−), e.g. "+11.9%", "−10.5%". */
function signed(v: number, format: ValueFormat) {
  const body = fmt(Math.abs(v), format);
  return v > 0 ? `+${body}` : v < 0 ? `\u2212${body}` : body;
}

/** "20-24" → "20–24" (en dash for ranges). */
const range = (label: string) => label.replace(/(\d)-(\d)/, "$1\u2013$2");

export function ReportChart({ chart }: { chart: Chart }) {
  switch (chart.type) {
    case "columns":
      return <Columns chart={chart} />;
    case "barsWithReference":
      return <BarsWithReference chart={chart} />;
    case "rangeBars":
      return <RangeBars chart={chart} />;
    case "statTiles":
      return <StatTiles chart={chart} />;
    case "timeline":
      return <Timeline chart={chart} />;
    case "stackedShare":
      return <StackedShare chart={chart} />;
    case "groupedBars":
      return <GroupedBars chart={chart} />;
    case "bars":
      return <Bars chart={chart} />;
    case "divergingColumns":
      return <DivergingColumns chart={chart} />;
    case "pairedDiverging":
      return <PairedDiverging chart={chart} />;
    case "divergingBars":
      return <DivergingBars chart={chart} />;
  }
}

/**
 * R3: residents 65+ by year, with a "Projected →" divider. R1: unemployment by month (no divider);
 * month names shorten to their first letter on phones so twelve columns fit.
 */
function Columns({ chart }: { chart: ColumnsChart }) {
  const max = Math.max(...chart.data.map((d) => d.value));
  const format = chart.valueFormat ?? "count";
  const percent = format === "percent1";
  return (
    <ChartFrame
      chart={chart}
      table={{
        head: chart.tableHead ?? ["Year", chart.valueLabel, "Basis"],
        rows: chart.data.map((d) => [String(d.x), fmt(d.value, format), d.basis]),
      }}
    >
      <div className="flex h-[250px] items-end gap-1 pt-8 sm:h-[320px] sm:gap-4">
        {chart.data.map((d) => (
          <Fragment key={d.x}>
            {d.x === chart.projectedFrom && (
              <div className="relative w-0 self-stretch border-l-[1.5px] border-dashed border-muted">
                <span className="absolute -top-7 left-1.5 whitespace-nowrap text-[13px] text-muted sm:left-2.5 sm:text-[15px]">
                  Projected →
                </span>
              </div>
            )}
            <div className="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-1.5">
              <span className="text-[13px] font-bold tabular-nums sm:text-[15px]">
                {percent ? (
                  <>
                    {d.value.toFixed(1)}
                    <span className="hidden md:inline">%</span>
                  </>
                ) : (
                  fmt(d.value, format)
                )}
              </span>
              <div
                className={`w-full max-w-[76px] rounded-t-[4px] ${chart.highlight.includes(d.x) ? ACCENT : NEUTRAL}`}
                style={{ height: `calc((100% - 56px) * ${d.value / max})` }}
              />
              {typeof d.x === "string" && d.x.length > 1 ? (
                <span className="text-[13px] sm:text-[15px]">
                  {d.x.slice(0, 1)}
                  <span className="hidden sm:inline">{d.x.slice(1)}</span>
                </span>
              ) : (
                <span className="text-[13px] tabular-nums sm:text-[15px]">{d.x}</span>
              )}
            </div>
          </Fragment>
        ))}
      </div>
    </ChartFrame>
  );
}

/** R3: monthly cost of care against a typical household's monthly income. */
function BarsWithReference({ chart }: { chart: BarsWithReferenceChart }) {
  const max = Math.max(...chart.data.map((d) => d.value));
  const at = (v: number) => v / max;
  const ref = at(chart.reference.value);
  return (
    <ChartFrame
      chart={chart}
      table={{
        head: chart.tableHead ?? ["Type of care", "Monthly cost"],
        rows: chart.data.map((d) => [d.label, usd(d.value)]),
        foot: [chart.reference.label, chart.reference.display],
      }}
    >
      <div className={`flex flex-col gap-3 ${FILL}`}>
        <div className={ROW}>
          <span className="hidden sm:block" />
          <p className="border-l-[1.5px] border-dashed border-hearth pb-2 pl-2.5" style={{ marginLeft: along(ref) }}>
            <span className="font-bold">{chart.reference.label}</span>
            <br />
            {chart.reference.display}
          </p>
        </div>
        {chart.data.map((d) => {
          const end = at(d.value);
          const split = Math.min(end, ref);
          return (
            <div key={d.label} className={ROW}>
              <span>{d.label}</span>
              <div className="relative h-8">
                <div className={`absolute inset-y-0 left-0 ${NEUTRAL} ${end <= ref ? "rounded-r-[4px]" : ""}`} style={{ width: along(split) }} />
                {end > ref && (
                  <div className={`absolute inset-y-0 rounded-r-[4px] ${ACCENT}`} style={{ left: along(ref), width: along(end - ref) }} />
                )}
                <div className="absolute -inset-y-2.5 border-l-[1.5px] border-dashed border-hearth" style={{ left: along(ref) }} />
                <span className="absolute top-1/2 -translate-y-1/2 whitespace-nowrap pl-2 font-bold tabular-nums" style={{ left: along(end) }}>
                  {usd(d.value)}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </ChartFrame>
  );
}

/** R4: miles to care. A dot for one distance, a short bar for a range. */
function RangeBars({ chart }: { chart: RangeBarsChart }) {
  const top = Math.max(...chart.data.map((d) => d.max));
  const axisMax = Math.ceil(top / 50) * 50;
  const ticks = Array.from({ length: axisMax / 50 + 1 }, (_, i) => i * 50);
  const at = (v: number) => v / axisMax;
  return (
    <ChartFrame chart={chart} table={{ head: chart.tableHead ?? ["Place", "Distance"], rows: chart.data.map((d) => [d.label, d.display]) }}>
      <div className="flex flex-col gap-4 sm:gap-3">
        {chart.data.map((d) => {
          const lo = at(d.min);
          const hi = at(d.max);
          // Labels sit right of the mark, or left of it when the mark is near the far end.
          const labelLeft = hi > 0.6;
          const color = d.max === 0 ? ACCENT : NEUTRAL_SMALL;
          return (
            <div key={d.label} className={ROW}>
              <span>{d.label}</span>
              <div className="relative h-8">
                <div className="absolute inset-x-0 top-1/2 h-px bg-line" />
                {d.min === d.max ? (
                  <div className={`absolute top-1/2 size-4 -translate-y-1/2 rounded-full ${color}`} style={{ left: `calc(${pct(lo)} - ${lo === 0 ? 0 : 8}px)` }} />
                ) : (
                  <div className={`absolute top-1/2 h-4 -translate-y-1/2 rounded-full ${color}`} style={{ left: `calc(${pct(lo)} - 8px)`, width: `calc(${pct(hi - lo)} + 16px)` }} />
                )}
                <span
                  className="absolute top-1/2 -translate-y-1/2 whitespace-nowrap font-bold"
                  style={labelLeft ? { right: `calc(${pct(1 - lo)} + 16px)` } : { left: `calc(${pct(hi)} + 24px)` }}
                >
                  {d.display}
                </span>
              </div>
            </div>
          );
        })}
        <div className={ROW} aria-hidden="true">
          <span className="hidden sm:block" />
          <div className="relative h-6 text-[13px] text-muted sm:text-[14px]">
            {ticks.map((t) => (
              <span key={t} className={`absolute top-0 whitespace-nowrap ${t === 0 ? "" : t === axisMax ? "-translate-x-full" : "-translate-x-1/2"}`} style={{ left: pct(at(t)) }}>
                {t === axisMax ? `${t} ${chart.unit}` : t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </ChartFrame>
  );
}

/** R4, R1, R0: big numbers. Not a chart, but framed like one. */
function StatTiles({ chart }: { chart: StatTilesChart }) {
  // Report 0's twelve tiles sit four across, so their numbers are a size smaller.
  const dense = chart.data.length > 6;
  return (
    <ChartFrame chart={chart} table={{ head: chart.tableHead ?? ["Workers", "Number"], rows: chart.data.map((d) => [d.label, d.value]) }}>
      <ul className={`grid gap-4 sm:grid-cols-2 sm:gap-6 ${dense ? "lg:grid-cols-3 xl:grid-cols-4" : "lg:grid-cols-3"}`}>
        {chart.data.map((d) => (
          <li key={d.label} className="flex flex-col gap-1.5 rounded-card bg-tint-sky px-6 py-6 sm:px-7 sm:py-8">
            <span
              className={`font-display font-bold leading-none tracking-[-0.02em] tabular-nums ${dense ? "text-[40px] sm:text-[44px]" : "text-[48px] sm:text-[60px]"}`}
            >
              {d.value}
            </span>
            <span className="text-lg">{d.label}</span>
          </li>
        ))}
      </ul>
    </ChartFrame>
  );
}

/** R5: when each community opened and its latest size. Sizes are labels only (mixed units). */
function Timeline({ chart }: { chart: TimelineChart }) {
  const { from, to } = chart.axis;
  const kinds = [...new Set(chart.data.map((d) => d.kind))];
  const tone = (kind: string) => (kind === kinds[0] ? ACCENT : "bg-chart-neutral-edge");
  const at = (year: number) => (year - from) / (to - from);
  const ticks = [];
  for (let y = Math.ceil(from / 20) * 20; y <= to; y += 20) ticks.push(y);
  // On desktop the axis uses 66% of the track so each end label fits after its line; on phones the
  // axis uses the full width and the labels move to a line of text under it.
  const pos = (f: number) => ({ "--p": f }) as CSSProperties;
  const POS = "left-[calc(var(--p)*100%)] sm:left-[calc(var(--p)*66%)]";
  return (
    <ChartFrame
      chart={chart}
      legend={<Legend items={kinds.map((k) => ({ name: k, swatch: tone(k) }))} />}
      table={{
        head: chart.tableHead ?? ["Community", "Type", "Opened", "Latest"],
        rows: chart.data.map((d) => [d.label, d.kind, `${d.start} (${d.startLabel})`, `${d.endLabel} (${d.end})`]),
      }}
    >
      <div className="flex flex-col gap-6 sm:gap-4">
        {chart.data.map((d) => {
          const style = { "--p": at(d.start), "--w": at(d.end) - at(d.start) } as CSSProperties;
          return (
            <div key={d.label} className={`${ROW} sm:grid-cols-[minmax(0,240px)_minmax(0,1fr)]`}>
              <span className="font-bold sm:font-normal">{d.label}</span>
              <div className="flex flex-col gap-1.5">
                <div className="relative h-5 sm:h-14" style={style}>
                  <span className={`absolute top-0 hidden whitespace-nowrap text-[15px] sm:block ${POS}`}>
                    {d.start} · {d.startLabel}
                  </span>
                  <div
                    className={`absolute bottom-1.5 h-2 w-[calc(var(--w)*100%)] rounded-full sm:w-[calc(var(--w)*66%)] ${POS} ${tone(d.kind)}`}
                  />
                  <span
                    className={`absolute bottom-0 size-5 -translate-x-1/2 rounded-full border-[3px] border-linen ${tone(d.kind)} ${POS}`}
                  />
                  <span
                    className="absolute bottom-0 hidden whitespace-nowrap pl-3 font-bold sm:block sm:left-[calc((var(--p)+var(--w))*66%)]"
                  >
                    {d.endLabel}
                  </span>
                </div>
                <span className="text-[15px] sm:hidden">
                  {d.start} · {d.startLabel} → <span className="font-bold">{d.endLabel}</span>
                </span>
              </div>
            </div>
          );
        })}
        <div className={`${ROW} sm:grid-cols-[minmax(0,240px)_minmax(0,1fr)]`} aria-hidden="true">
          <span className="hidden sm:block" />
          <div className="relative h-6 border-t border-line text-[13px] text-muted sm:text-[14px]">
            {ticks.map((t) => (
              <span key={t} className={`absolute top-1.5 -translate-x-1/2 ${POS}`} style={pos(at(t))}>
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </ChartFrame>
  );
}

/** R5: cottages and apartments as shares of one 100% bar per community. */
function StackedShare({ chart }: { chart: StackedShareChart }) {
  const names = chart.data[0]?.parts.map((p) => p.name) ?? [];
  const tones = [ACCENT, NEUTRAL];
  return (
    <ChartFrame
      chart={chart}
      legend={<Legend items={names.map((n, i) => ({ name: n, swatch: tones[i] ?? NEUTRAL }))} />}
      table={{
        head: chart.tableHead ?? ["Community", ...names],
        rows: chart.data.map((d) => [d.label, ...d.parts.map((p) => `${p.value} (${p.share}%)`)]),
      }}
    >
      <div className="flex flex-col gap-5 sm:gap-4">
        {chart.data.map((d) => (
          <div key={d.label} className={ROW}>
            <span>{d.label}</span>
            <div className="flex h-11 gap-[2px]">
              {d.parts.map((p, i) => (
                <div
                  key={p.name}
                  className={`flex min-w-0 items-center px-3 font-bold tabular-nums first:rounded-l-[4px] last:rounded-r-[4px] ${tones[i] ?? NEUTRAL} ${i === 0 ? "text-white" : "text-hearth"}`}
                  style={{ width: `${p.share}%` }}
                >
                  <span className="truncate">
                    {p.value} ({p.share}%)
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </ChartFrame>
  );
}

/** R6: two series per category, side by side. */
function GroupedBars({ chart }: { chart: GroupedBarsChart }) {
  const max = Math.max(...chart.data.flatMap((d) => d.values));
  const tones = [NEUTRAL, ACCENT];
  return (
    <ChartFrame
      chart={chart}
      legend={<Legend items={chart.series.map((s, i) => ({ name: s, swatch: tones[i] ?? NEUTRAL }))} />}
      table={{ head: chart.tableHead ?? ["Category", ...chart.series], rows: chart.data.map((d) => [d.label, ...d.values.map(usdM)]) }}
    >
      <div className={`flex flex-col gap-5 ${FILL}`}>
        {chart.data.map((d) => (
          <div key={d.label} className={ROW}>
            <span>{d.label}</span>
            <div className="flex flex-col gap-[3px]">
              {d.values.map((v, i) => (
                <div key={i} className="relative h-6">
                  <div className={`absolute inset-y-0 left-0 rounded-r-[4px] ${tones[i] ?? NEUTRAL}`} style={{ width: along(v / max) }} />
                  <span className="absolute top-1/2 -translate-y-1/2 whitespace-nowrap pl-2 text-[15px] font-bold tabular-nums" style={{ left: along(v / max) }}>
                    {usdM(v)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </ChartFrame>
  );
}

/** R6, R1, R2: one value per category, the highlighted rows in the accent. A percent value is its own share. */
function Bars({ chart }: { chart: BarsChart }) {
  const max = Math.max(...chart.data.map((d) => d.value));
  const label = (d: BarsChart["data"][number]) =>
    chart.valueFormat === "percent" ? fmt(d.value, "percent") : `${fmt(d.value, chart.valueFormat)} (${d.share}%)`;
  return (
    <ChartFrame chart={chart} table={{ head: chart.tableHead ?? ["Category", "Spending"], rows: chart.data.map((d) => [d.label, label(d)]) }}>
      <div className={`flex flex-col gap-4 sm:gap-3 ${FILL}`}>
        {chart.data.map((d) => (
          <div key={d.label} className={ROW}>
            <span>{d.label}</span>
            <div className="relative h-8">
              <div
                className={`absolute inset-y-0 left-0 rounded-r-[4px] ${chart.highlight.includes(d.label) ? ACCENT : NEUTRAL}`}
                style={{ width: along(d.value / max) }}
              />
              <span className="absolute top-1/2 -translate-y-1/2 whitespace-nowrap pl-2 font-bold tabular-nums" style={{ left: along(d.value / max) }}>
                {label(d)}
              </span>
            </div>
          </div>
        ))}
      </div>
    </ChartFrame>
  );
}

/**
 * Where zero sits on a diverging track: the share of the track given to the negative side, so the
 * longest bar on each side reaches its end. `span` is the whole range (largest loss + largest gain).
 */
function divergingScale(values: number[]) {
  const pos = Math.max(0, ...values);
  const neg = Math.max(0, ...values.map((v) => -v));
  const span = pos + neg || 1;
  return { zero: neg / span, span, hasNeg: neg > 0, hasPos: pos > 0 };
}

/**
 * One horizontal bar from a center line: right for a gain, left for a loss, its signed value just
 * beyond its end. The track leaves room for those labels on whichever sides have bars.
 */
function DivergingTrack({
  value,
  scale,
  tone,
  text,
  height = "h-8",
  textSize = "",
}: {
  value: number;
  scale: ReturnType<typeof divergingScale>;
  tone: string;
  text: string;
  height?: string;
  textSize?: string;
}) {
  const w = Math.abs(value) / scale.span;
  const inset = `${scale.hasNeg ? "left-[64px]" : "left-0"} ${scale.hasPos ? "right-[64px]" : "right-0"}`;
  return (
    <div className={`relative ${height}`}>
      <div className={`absolute inset-y-0 ${inset}`}>
        <div className="absolute -inset-y-1.5 border-l-[1.5px] border-hearth" style={{ left: pct(scale.zero) }} />
        {value >= 0 ? (
          <>
            <div className={`absolute inset-y-0 min-w-[3px] rounded-r-[4px] ${tone}`} style={{ left: pct(scale.zero), width: pct(w) }} />
            <span className={`absolute top-1/2 -translate-y-1/2 whitespace-nowrap pl-2 font-bold tabular-nums ${textSize}`} style={{ left: pct(scale.zero + w) }}>
              {text}
            </span>
          </>
        ) : (
          <>
            <div className={`absolute inset-y-0 min-w-[3px] rounded-l-[4px] ${tone}`} style={{ right: pct(1 - scale.zero), width: pct(w) }} />
            <span className={`absolute top-1/2 -translate-y-1/2 whitespace-nowrap pr-2 font-bold tabular-nums ${textSize}`} style={{ right: pct(1 - scale.zero + w) }}>
              {text}
            </span>
          </>
        )}
      </div>
    </div>
  );
}

/** Two labels over a diverging track: which way is a loss and which a gain. */
function DirectionLabels({ scale, labelColumn }: { scale: ReturnType<typeof divergingScale>; labelColumn: string }) {
  const inset = `${scale.hasNeg ? "left-[64px]" : "left-0"} ${scale.hasPos ? "right-[64px]" : "right-0"}`;
  return (
    <div className={labelColumn} aria-hidden="true">
      <span className="hidden sm:block" />
      <div className="relative h-6 text-[13px] text-muted sm:text-[14px]">
        <div className={`absolute inset-y-0 ${inset}`}>
          <span className="absolute whitespace-nowrap pr-3" style={{ right: pct(1 - scale.zero) }}>
            ← More moving away
          </span>
          <span className="absolute whitespace-nowrap pl-3" style={{ left: pct(scale.zero) }}>
            More moving in →
          </span>
        </div>
      </div>
    </div>
  );
}

/**
 * R2: net migration by age group. On tablets and up, one column per group above or below a zero
 * line, with brackets naming the life stages under the axis. On phones the same values become
 * horizontal bars, grouped under each stage's name, so the labels keep their size.
 */
function DivergingColumns({ chart }: { chart: DivergingColumnsChart }) {
  const values = chart.data.map((d) => d.value);
  const scale = divergingScale(values);
  const index = (label: string) => chart.data.findIndex((d) => d.label === label);
  const groups = chart.groups.map((g) => ({ ...g, start: index(g.from), end: index(g.to) }));
  const tone = (label: string) => (chart.highlight.includes(label) ? ACCENT : NEUTRAL);
  // Column area: values sit just past each bar's end, so the bars use the height less two label rows.
  const LABEL = 24;
  const columns = { gridTemplateColumns: `repeat(${chart.data.length}, minmax(0, 1fr))` };
  return (
    <ChartFrame
      chart={chart}
      table={{
        head: chart.tableHead ?? ["Age group", "Net migration rate"],
        rows: chart.data.map((d) => [range(d.label), signed(d.value, chart.valueFormat)]),
      }}
    >
      {/* Tablets and up: columns */}
      <div className="hidden md:block">
        <div className="relative h-[340px]" style={{ "--label": `${LABEL}px` } as CSSProperties}>
          <div
            className="absolute inset-x-0 border-t-[1.5px] border-hearth"
            style={{ bottom: `calc(var(--label) + (100% - 2 * var(--label)) * ${scale.zero})` }}
          />
          <div className="absolute inset-0 grid gap-1 lg:gap-2" style={columns}>
            {chart.data.map((d) => {
              const h = Math.abs(d.value) / scale.span;
              const zero = `calc(var(--label) + (100% - 2 * var(--label)) * ${scale.zero})`;
              const size = `calc((100% - 2 * var(--label)) * ${h})`;
              return (
                <div key={d.label} className="relative">
                  {d.value >= 0 ? (
                    <>
                      <div className={`absolute inset-x-0 mx-auto max-w-[48px] rounded-t-[4px] ${tone(d.label)}`} style={{ bottom: zero, height: size }} />
                      <span className="absolute inset-x-0 text-center text-[13px] font-bold tabular-nums lg:text-[14px]" style={{ bottom: `calc(${zero} + ${size} + 4px)` }}>
                        {signed(d.value, chart.valueFormat).replace("%", "")}
                        <span className="hidden xl:inline">%</span>
                      </span>
                    </>
                  ) : (
                    <>
                      <div className={`absolute inset-x-0 mx-auto max-w-[48px] rounded-b-[4px] ${tone(d.label)}`} style={{ top: `calc(100% - ${zero})`, height: size }} />
                      <span className="absolute inset-x-0 text-center text-[13px] font-bold tabular-nums lg:text-[14px]" style={{ top: `calc(100% - ${zero} + ${size} + 4px)` }}>
                        {signed(d.value, chart.valueFormat).replace("%", "")}
                        <span className="hidden xl:inline">%</span>
                      </span>
                    </>
                  )}
                </div>
              );
            })}
          </div>
        </div>
        <div className="mt-2 grid gap-1 border-t border-line pt-2 lg:gap-2" style={columns}>
          {chart.data.map((d) => (
            <span key={d.label} className="text-center text-[13px] tabular-nums lg:text-[14px]">
              {range(d.label)}
            </span>
          ))}
        </div>
        <div className="mt-3 grid gap-1 lg:gap-2" style={columns}>
          {groups.map((g) => (
            <div key={g.label} className="flex flex-col gap-1.5" style={{ gridColumn: `${g.start + 1} / ${g.end + 2}` }}>
              <span className="h-2 rounded-b-[3px] border-x-[1.5px] border-b-[1.5px] border-muted" />
              <span className="text-center text-[13px] leading-tight text-muted lg:text-[14px]">{g.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Phones: grouped horizontal bars */}
      <div className="flex flex-col gap-5 md:hidden">
        {groups.map((g) => (
          <div key={g.label} className="flex flex-col gap-2">
            <p className="text-[14px] font-bold text-muted">{g.label}</p>
            {chart.data.slice(g.start, g.end + 1).map((d) => (
              <div key={d.label} className="grid grid-cols-[52px_minmax(0,1fr)] items-center gap-3">
                <span className="tabular-nums">{range(d.label)}</span>
                <DivergingTrack value={d.value} scale={scale} tone={tone(d.label)} text={signed(d.value, chart.valueFormat)} height="h-6" textSize="text-[14px]" />
              </div>
            ))}
          </div>
        ))}
      </div>
    </ChartFrame>
  );
}

/** R2: King County and Chelan County side by side for each age group, around one center line. */
function PairedDiverging({ chart }: { chart: PairedDivergingChart }) {
  const scale = divergingScale(chart.data.flatMap((d) => d.values));
  // Both sides get the same length, so a loss and a gain of the same size look the same.
  const reach = Math.max(scale.zero, 1 - scale.zero) * scale.span;
  const even = { zero: 0.5, span: reach * 2, hasNeg: true, hasPos: true };
  const tones = ["bg-chart-neutral-edge", ACCENT];
  const labelColumn = "grid gap-1.5 grid-cols-[52px_minmax(0,1fr)] items-center gap-3 sm:grid-cols-[minmax(0,120px)_minmax(0,1fr)] sm:gap-5";
  return (
    <ChartFrame
      chart={chart}
      legend={<Legend items={chart.series.map((s, i) => ({ name: s, swatch: tones[i] ?? NEUTRAL }))} />}
      table={{
        head: chart.tableHead ?? ["Age group", ...chart.series],
        rows: chart.data.map((d) => [range(d.label), ...d.values.map((v) => signed(v, chart.valueFormat))]),
      }}
    >
      <div className="flex flex-col gap-4">
        <DirectionLabels scale={even} labelColumn={labelColumn} />
        {chart.data.map((d) => (
          <div key={d.label} className={labelColumn}>
            <span className={`tabular-nums ${chart.highlight.includes(d.label) ? "font-bold" : ""}`}>{range(d.label)}</span>
            <div className="flex flex-col gap-[3px]">
              {d.values.map((v, i) => (
                <DivergingTrack key={i} value={v} scale={even} tone={tones[i] ?? NEUTRAL} text={signed(v, chart.valueFormat)} height="h-6" textSize="text-[14px] sm:text-[15px]" />
              ))}
            </div>
          </div>
        ))}
      </div>
    </ChartFrame>
  );
}

/** R2: net households gained or lost through moves, one county per row. */
function DivergingBars({ chart }: { chart: DivergingBarsChart }) {
  const scale = divergingScale(chart.data.map((d) => d.value));
  return (
    <ChartFrame
      chart={chart}
      table={{
        head: chart.tableHead ?? ["Place", "Net"],
        rows: chart.data.map((d) => [d.label, signed(d.value, chart.valueFormat)]),
      }}
    >
      <div className="flex flex-col gap-4 sm:gap-3">
        <DirectionLabels scale={scale} labelColumn={ROW} />
        {chart.data.map((d) => {
          const small = Math.abs(d.value) / scale.span < 0.02;
          const tone = chart.highlight.includes(d.label) ? ACCENT : small ? NEUTRAL_SMALL : NEUTRAL;
          return (
            <div key={d.label} className={ROW}>
              <span>{d.label}</span>
              <DivergingTrack value={d.value} scale={scale} tone={tone} text={signed(d.value, chart.valueFormat)} />
            </div>
          );
        })}
      </div>
    </ChartFrame>
  );
}
