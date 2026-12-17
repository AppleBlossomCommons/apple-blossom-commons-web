import { PLAN_SHEET } from "@/lib/district-image";

/** `zones`: painted areas in other colors, drawn over `color` (lib/districts.ts, Zone). */
export type LocatorDistrict = {
  key: string;
  n: number;
  color: string;
  polys: string[];
  labels: [number, number][];
  zones: { color: string; polys: string[] }[];
};

/**
 * The locator map: the masterplan sheet with every district drawn on it, this one (`current`) in
 * full color with a dark outline and the others faint. Only shapes and colors, never internal notes.
 * Used by "At a glance" and, `compact`, by the mini-map in the district hero (thinner outline, no
 * number badge, which would be too small to read there).
 *
 * Decorative on its own: the caller gives it an accessible name or a text equivalent.
 */
export function DistrictLocator({
  districts,
  current,
  viewBox,
  compact = false,
  className,
}: {
  districts: LocatorDistrict[];
  current: string;
  viewBox: string;
  compact?: boolean;
  className?: string;
}) {
  const [minX, minY, w, h] = viewBox.split(" ").map(Number);
  const here = districts.find((d) => d.key === current);
  const others = districts.filter((d) => d.key !== current);

  return (
    <svg viewBox={viewBox} preserveAspectRatio="xMidYMid meet" aria-hidden="true" className={className}>
      <image href={PLAN_SHEET} x={minX} y={minY} width={w} height={h} preserveAspectRatio="none" />
      {others.map((d) => (
        <g key={d.key}>
          {d.polys.map((p, i) => (
            <path
              key={i}
              d={p}
              fill={d.color}
              fillOpacity={compact ? 0.22 : 0.35}
              stroke="var(--hearth)"
              strokeOpacity={0.2}
              strokeWidth={compact ? 0.5 : 1}
              vectorEffect="non-scaling-stroke"
            />
          ))}
          {d.zones.map((z, zi) => z.polys.map((p, i) => <path key={`z${zi}-${i}`} d={p} fill={z.color} fillOpacity={compact ? 0.22 : 0.35} />))}
        </g>
      ))}
      {here?.polys.map((p, i) => <path key={`here-${i}`} d={p} fill={here.color} fillOpacity={0.95} />)}
      {here?.zones.map((z, zi) => z.polys.map((p, i) => <path key={`here-z${zi}-${i}`} d={p} fill={z.color} fillOpacity={0.95} />))}
      {here?.polys.map((p, i) => (
        <g key={`here-line-${i}`}>
          {/* One thin hearth outline, as on the Plan map (Andy, Dec 16, 2026: no gold border, then thinner). */}
          <path d={p} fill="none" stroke="var(--hearth)" strokeWidth={compact ? 1 : 1.5} strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
        </g>
      ))}
      {!compact &&
        here?.labels.map(([x, y], i) => (
          <g key={`n-${i}`} transform={`translate(${x} ${y})`}>
            <circle r={17} fill="var(--gold)" stroke="var(--hearth)" strokeWidth={2.5} />
            <text textAnchor="middle" dominantBaseline="central" className="fill-hearth font-sans text-[17px] font-semibold">
              {here.n}
            </text>
          </g>
        ))}
    </svg>
  );
}
