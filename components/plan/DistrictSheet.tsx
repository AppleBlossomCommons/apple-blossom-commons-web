"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useId, useState } from "react";
import { buttonClass } from "@/components/site/buttons";
import { DistrictLink } from "@/components/transitions/TransitionLinks";
import type { PlanDistrict } from "./types";

type Bounds = { x: number; y: number; width: number; height: number };

/**
 * The Plan's opening section: page 3 ("Districts") of the July 2026 masterplan PDF, rebuilt as a
 * page (owner decision, Dec 12, 2026, option B). Andy's legend is real text on the left (on phones,
 * under the map) and his map is on the right. Pointing at or choosing a district in either place
 * outlines it on the map and fades the rest; a chosen district shows a link to its page.
 *
 * The list is the keyboard and screen-reader path. The map image has alt text, and the shapes and
 * roundels drawn over it are aria-hidden.
 *
 * It replaced the 3D explorer (PlanExplorer), which is archived: the owner took the 3D model off
 * The Plan on Dec 12, 2026. The Home map still uses the 3D model.
 */
export function DistrictSheet({
  districts,
  image,
  bounds,
  disclaimer,
  hero,
}: {
  districts: PlanDistrict[];
  /** The page 3 map image (imported, so it gets a blurred placeholder), and where it sits in plan-sheet coordinates. */
  image: StaticImageData;
  bounds: Bounds;
  disclaimer: string;
  hero: { id: string; title: string; lede: string };
}) {
  const [selected, setSelected] = useState<string | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const active = hovered ?? selected;
  const maskId = `sheet-mask-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;

  const choose = (key: string) => setSelected((s) => (s === key ? null : key));

  // Esc clears the choice, as clicking the empty map does.
  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || e.defaultPrevented || document.querySelector("dialog[open], :popover-open")) return;
      setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected]);

  const { x: bx, y: by, width: bw, height: bh } = bounds;
  const pos = (x: number, y: number) => ({ left: `${((x - bx) / bw) * 100}%`, top: `${((y - by) / bh) * 100}%` });
  const activeDistrict = districts.find((d) => d.key === active);

  return (
    <section aria-labelledby={hero.id} className="px-2 sm:px-4 lg:px-(--frame-gutter)">
      <div className="rounded-hero-sm bg-sand px-[clamp(12px,4vw,56px)] pb-[clamp(32px,5vw,64px)] pt-24 sm:rounded-hero sm:pt-28">
        {/* Title, then the lede under it, as in the hero of the two other Plan pages (PlanSubHero). */}
        <div className="mb-6 flex flex-col gap-3 px-2 sm:mb-10 sm:gap-5 sm:px-0">
          <h1 id={hero.id} className="text-[46px] leading-[0.95] tracking-[-0.03em] sm:text-page">
            {hero.title}
          </h1>
          <p className="max-w-[640px] text-xl leading-normal sm:text-[23px]">{hero.lede}</p>
        </div>

        <div className="grid items-start gap-6 min-[1000px]:grid-cols-[minmax(320px,380px)_minmax(0,1fr)] min-[1000px]:gap-10">
          {/* The map: first on phones, on the right from 1000px. Sticky there, since the list is taller. */}
          <figure className="flex min-w-0 flex-col gap-3.5 min-[1000px]:sticky min-[1000px]:top-24 min-[1000px]:col-start-2 min-[1000px]:row-start-1">
            <div
              className="relative isolate w-full overflow-hidden rounded-card bg-linen [container-type:inline-size]"
              style={{ aspectRatio: `${bw} / ${bh}` }}
            >
              <Image
                src={image}
                placeholder="blur"
                alt="The July 2026 masterplan's district map: the ten districts, numbered as in the list, with dashed rings marking a five, ten and fifteen minute walk."
                fill
                priority
                sizes="(min-width: 1440px) 900px, (min-width: 1000px) 62vw, 100vw"
                className="object-cover"
              />
              <svg
                viewBox={`${bx} ${by} ${bw} ${bh}`}
                aria-hidden="true"
                className="absolute inset-0 size-full"
                onPointerLeave={() => setHovered(null)}
              >
                <defs>
                  <mask id={maskId}>
                    <rect x={bx} y={by} width={bw} height={bh} fill="white" />
                    {activeDistrict?.polys.map((p, i) => <path key={i} d={p} fill="black" />)}
                  </mask>
                </defs>
                {/* Clicking the map outside any district clears the choice. */}
                <rect x={bx} y={by} width={bw} height={bh} fill="transparent" onClick={() => setSelected(null)} />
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
                  <g
                    key={d.key}
                    className="cursor-pointer"
                    onClick={() => choose(d.key)}
                    onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(d.key)}
                  >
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
                        onClick={() => choose(d.key)}
                        onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(d.key)}
                        onPointerLeave={() => setHovered(null)}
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

          {/* Andy's legend, word for word (data/districts.json, sheetDescription). */}
          <ol aria-label="Districts" className="flex flex-col gap-1 min-[1000px]:col-start-1 min-[1000px]:row-start-1">
            {districts.map((d) => {
              const on = d.key === selected;
              const lit = d.key === active;
              return (
                <li
                  key={d.key}
                  className={`rounded-chip transition-[background-color,box-shadow] duration-200 motion-reduce:transition-none ${
                    on ? "bg-linen shadow-[inset_0_0_0_2px_var(--gold)]" : lit ? "bg-linen/70" : ""
                  }`}
                  onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(d.key)}
                  onPointerLeave={() => setHovered(null)}
                >
                  <button
                    type="button"
                    aria-pressed={on}
                    onClick={() => choose(d.key)}
                    onFocus={() => setHovered(d.key)}
                    onBlur={() => setHovered(null)}
                    className="flex w-full items-start gap-3 rounded-chip px-3 py-2.5 text-left"
                  >
                    <Roundel district={d} />
                    <span className="flex flex-col gap-0.5 pt-px">
                      <span className="text-[17px] font-bold leading-snug">{d.name}</span>
                      <span className="text-base leading-[1.45]">{d.sheetDescription}</span>
                    </span>
                  </button>
                  {on && (
                    <div className="px-3 pb-3.5 pl-[52px]">
                      <DistrictLink district={{ slug: d.slug, color: d.color }} className={buttonClass("primary", "sm")}>
                        Learn more<span className="sr-only"> about {d.name}</span>
                      </DistrictLink>
                    </div>
                  )}
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}

/**
 * A district's number on its color, matching the Home map's list, so a row is never told apart by
 * color alone (DESIGN.md, the Number-and-Name Rule). The name beside it is the accessible label.
 */
function Roundel({ district: d }: { district: PlanDistrict }) {
  return (
    <span
      aria-hidden="true"
      className="tabular inline-flex size-7 shrink-0 items-center justify-center rounded-full border-[1.5px] border-hearth text-[0.8125rem] font-bold text-hearth"
      style={{ background: d.color }}
    >
      {d.n}
    </span>
  );
}
