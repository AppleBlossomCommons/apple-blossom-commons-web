"use client";

import Image, { type StaticImageData } from "next/image";
import { type Ref, useId } from "react";
import type { PlanDistrict } from "./types";

export type Bounds = { x: number; y: number; width: number; height: number };

/**
 * Andy's district map (page 3 of the July 2026 masterplan PDF) with the districts drawn over it.
 * The active district is outlined in gold and the rest fade. Used by The Plan (DistrictSheet,
 * beside the full legend) and by Our Vision ("A master plan with a purpose", VisionDistrictMap).
 *
 * The map image has alt text; the shapes and roundels over it are aria-hidden. Each page that
 * uses it gives the keyboard and screen-reader path in HTML beside it (a list of the districts).
 */
export function DistrictMap({
  districts,
  image,
  bounds,
  disclaimer,
  active,
  onHover,
  onChoose,
  onClear,
  priority = false,
  sizes,
  figureRef,
  className = "",
}: {
  districts: PlanDistrict[];
  /** The page 3 map image (imported, so it gets a blurred placeholder), and where it sits in plan-sheet coordinates. */
  image: StaticImageData;
  bounds: Bounds;
  disclaimer: string;
  /** The district outlined on the map (pointed at or chosen). */
  active: string | null;
  onHover: (key: string | null) => void;
  /** A district clicked on the map. `point` is where, for the circle transition. */
  onChoose: (key: string, point: { x: number; y: number }) => void;
  /** A click on the map outside any district. */
  onClear?: () => void;
  priority?: boolean;
  sizes: string;
  figureRef?: Ref<HTMLElement>;
  className?: string;
}) {
  const maskId = `sheet-mask-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const { x: bx, y: by, width: bw, height: bh } = bounds;
  const pos = (x: number, y: number) => ({ left: `${((x - bx) / bw) * 100}%`, top: `${((y - by) / bh) * 100}%` });
  const activeDistrict = districts.find((d) => d.key === active);
  const at = (e: React.MouseEvent) => ({ x: e.clientX, y: e.clientY });

  return (
    <figure ref={figureRef} className={`flex min-w-0 flex-col gap-3.5 ${className}`}>
      <div className="relative isolate w-full overflow-hidden rounded-card bg-linen [container-type:inline-size]" style={{ aspectRatio: `${bw} / ${bh}` }}>
        <Image
          src={image}
          placeholder="blur"
          alt="The July 2026 masterplan's district map: the ten districts, numbered as in the list, with dashed rings marking a five, ten and fifteen minute walk."
          fill
          priority={priority}
          sizes={sizes}
          className="object-cover"
        />
        <svg viewBox={`${bx} ${by} ${bw} ${bh}`} aria-hidden="true" className="absolute inset-0 size-full" onPointerLeave={() => onHover(null)}>
          <defs>
            <mask id={maskId}>
              <rect x={bx} y={by} width={bw} height={bh} fill="white" />
              {activeDistrict?.polys.map((p, i) => <path key={i} d={p} fill="black" />)}
            </mask>
          </defs>
          {/* Clicking the map outside any district clears the choice. */}
          <rect x={bx} y={by} width={bw} height={bh} fill="transparent" onClick={onClear} />
          {/* Fades everything but the active district. */}
          <rect
            x={bx}
            y={by}
            width={bw}
            height={bh}
            fill="var(--linen)"
            fillOpacity={activeDistrict ? 0.62 : 0}
            mask={`url(#${maskId})`}
            pointerEvents="none"
            className="transition-[fill-opacity] duration-200 ease-out motion-reduce:transition-none"
          />
          {districts.map((d) => (
            <g key={d.key} className="cursor-pointer" onClick={(e) => onChoose(d.key, at(e))} onPointerEnter={(e) => e.pointerType === "mouse" && onHover(d.key)}>
              {d.polys.map((p, i) => (
                <path key={i} d={p} fill="transparent" />
              ))}
            </g>
          ))}
          {activeDistrict?.polys.map((p, i) => (
            <g key={`line-${i}`} pointerEvents="none">
              {/* Hearth keyline under the gold outline so it reads on the yellow districts too. */}
              <path d={p} fill="none" stroke="var(--hearth)" strokeWidth={4.5} strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
              <path d={p} fill="none" stroke="var(--gold)" strokeWidth={2.5} strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
            </g>
          ))}
        </svg>
        {/* Roundels over the sheet's printed numbers, so the active one can turn gold. */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          {districts.map((d) =>
            d.labels.map(([x, y], i) => {
              const on = d.key === active;
              return (
                <button
                  key={`${d.key}-${i}`}
                  type="button"
                  tabIndex={-1}
                  onClick={(e) => onChoose(d.key, at(e))}
                  onPointerEnter={(e) => e.pointerType === "mouse" && onHover(d.key)}
                  onPointerLeave={() => onHover(null)}
                  className={`pointer-events-auto absolute grid size-[max(20px,2.5cqw)] -translate-x-1/2 -translate-y-1/2 cursor-pointer place-items-center rounded-full border-[1.5px] border-hearth font-sans text-[max(10px,1.2cqw)] font-bold leading-none text-hearth transition-[background-color,scale] duration-200 ease-out motion-reduce:transition-none ${
                    on ? "scale-[1.15] bg-gold" : "bg-white"
                  }`}
                  style={pos(x, y)}
                >
                  {d.n}
                </button>
              );
            }),
          )}
        </div>
      </div>
      <figcaption className="px-2 text-[15px] leading-[1.45] text-muted sm:px-0 sm:text-base">{disclaimer}</figcaption>
    </figure>
  );
}

/**
 * A district's number on its color, matching the map's roundels, so a row is never told apart by
 * color alone (DESIGN.md, the Number-and-Name Rule). The name beside it is the accessible label.
 */
export function DistrictRoundel({ district: d, size = "md" }: { district: PlanDistrict; size?: "sm" | "md" }) {
  return (
    <span
      aria-hidden="true"
      className={`tabular inline-flex shrink-0 items-center justify-center rounded-full border-[1.5px] border-hearth font-bold text-hearth ${
        size === "sm" ? "size-6 text-[0.75rem]" : "size-7 text-[0.8125rem]"
      }`}
      style={{ background: d.color }}
    >
      {d.n}
    </span>
  );
}
