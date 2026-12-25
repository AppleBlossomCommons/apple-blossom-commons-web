"use client";

import type { StaticImageData } from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { buttonClass } from "@/components/site/buttons";
import type { DistrictRef } from "@/components/transitions/SiteTransition";
import { DistrictLink } from "@/components/transitions/TransitionLinks";
import { useMapReturn } from "@/components/transitions/useMapReturn";
import { type Bounds, DistrictMap, DistrictRoundel } from "./DistrictMap";
import type { PlanDistrict } from "./types";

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
 * The Plan on Dec 12, 2026. The 3D map that followed it on Home and then Our Vision (HomeMap) was
 * archived on Dec 15, 2026 (owner), so this is now the map a district page's "Back to the map"
 * returns to (MAP_PAGE): the circle closes onto it with the district left chosen.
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
  const mapRef = useRef<HTMLElement>(null);

  const choose = (key: string) => setSelected((s) => (s === key ? null : key));

  // Back from a district page: show the district just left as chosen.
  const onReturn = useCallback((r: DistrictRef) => setSelected(districts.find((d) => d.slug === r.slug)?.key ?? null), [districts]);
  useMapReturn(mapRef, onReturn);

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

  return (
    <section id="map" aria-labelledby={hero.id} className="scroll-mt-16 px-2 sm:px-4 lg:px-(--frame-gutter)">
      <div className="rounded-hero-sm bg-sand px-[clamp(12px,4vw,56px)] pb-[clamp(32px,5vw,64px)] pt-24 sm:rounded-hero sm:pt-28">
        {/* Title, then the lede under it, as in the hero of the two other Plan pages (PlanSubHero). */}
        <div className="mb-6 flex flex-col gap-3 px-2 sm:mb-10 sm:gap-5 sm:px-0">
          <h1 id={hero.id} className="text-[46px] leading-[0.95] tracking-[-0.03em] sm:text-page">
            {hero.title}
          </h1>
          <p className="max-w-[640px] text-xl leading-lead sm:text-[23px]">{hero.lede}</p>
        </div>

        <div className="grid items-start gap-6 min-[1000px]:grid-cols-[minmax(320px,380px)_minmax(0,1fr)] min-[1000px]:gap-10">
          {/* The map: first on phones, on the right from 1000px. Sticky there, since the list is taller. */}
          <DistrictMap
            districts={districts}
            image={image}
            bounds={bounds}
            disclaimer={disclaimer}
            active={active}
            onHover={setHovered}
            onChoose={choose}
            onClear={() => setSelected(null)}
            priority
            sizes="(min-width: 1440px) 900px, (min-width: 1000px) 62vw, 100vw"
            figureRef={mapRef}
            className="min-[1000px]:sticky min-[1000px]:top-24 min-[1000px]:col-start-2 min-[1000px]:row-start-1"
          />

          {/* Andy's legend, word for word (data/districts.json, sheetDescription). */}
          <ol aria-label="Districts" className="flex flex-col gap-1 min-[1000px]:col-start-1 min-[1000px]:row-start-1">
            {districts.map((d) => {
              const on = d.key === selected;
              const lit = d.key === active;
              return (
                <li
                  key={d.key}
                  className={`rounded-chip transition-[background-color,box-shadow] duration-200 motion-reduce:transition-none ${
                    on ? "bg-linen shadow-[inset_0_0_0_1.5px_var(--hearth)]" : lit ? "bg-linen/70" : ""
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
                    <DistrictRoundel district={d} />
                    <span className="flex flex-col gap-0.5 pt-px">
                      <span className="text-[17px] font-bold leading-snug">{d.name}</span>
                      <span className="text-base leading-normal">{d.sheetDescription}</span>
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
