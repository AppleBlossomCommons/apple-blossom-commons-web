"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { buttonClass } from "@/components/site/buttons";
import type { MapDistrict } from "@/lib/tour-districts";
import type { TourMapProps } from "./TourMapLeaflet";

// Leaflet needs `window`, so the map only ever renders in the browser.
const TourMapLeaflet = dynamic(() => import("./TourMapLeaflet").then((m) => m.TourMapLeaflet), {
  ssr: false,
  loading: () => <div className="size-full bg-map-frame" />,
});

/** A browser key, locked by Esri to the site's addresses. It is set in .env.local and in Vercel, never in git. */
const ESRI_KEY = process.env.NEXT_PUBLIC_ESRI_API_KEY ?? "";

type Props = Omit<TourMapProps, "apiKey" | "onFail"> & {
  onToggleDistricts: () => void;
  /** Sizes the map's frame; the parent decides (a corner of the video, or full width below it). */
  frameClassName: string;
};

/** CLAUDE.md rule 3: the districts layer always carries this line. */
const ILLUSTRATIVE = "Illustrative interpretation of the July 2026 masterplan. Not a survey or final design.";

const toggle = `${buttonClass("secondary", "sm")} h-10 px-4 text-[0.9375rem] aria-pressed:bg-gold aria-pressed:hover:bg-gold/80`;

/**
 * The tour map (docs/13 §4) with its District map switch. It always follows the marker. Without a working
 * key it shows a calm linen panel instead; the video, list and landmarks keep working.
 */
export function TourMap({ onToggleDistricts, frameClassName, ...props }: Props) {
  const [failed, setFailed] = useState(false);

  if (!ESRI_KEY || failed) {
    return (
      <div className={`flex items-center justify-center rounded-[12px] bg-sand px-5 py-6 text-center text-[0.9375rem] text-muted ${frameClassName}`}>
        <p className="max-w-[28ch]">Map unavailable right now. The video and landmarks still work.</p>
      </div>
    );
  }

  return (
    <>
      {/* "isolate" keeps Leaflet's own z-indexes (400–1000) inside the map, so it scrolls under the sticky header (z-30). */}
      <div className={`relative isolate overflow-hidden rounded-[12px] bg-map-frame ${frameClassName}`}>
        <TourMapLeaflet {...props} apiKey={ESRI_KEY} onFail={() => setFailed(true)} />
      </div>
      <div className="mt-1.5 flex">
        <button
          type="button"
          aria-pressed={props.showDistricts}
          aria-controls="tour-map-districts"
          onClick={onToggleDistricts}
          className={toggle}
        >
          District map
        </button>
      </div>
    </>
  );
}

/** The districts layer's legend, which is also its text version for anyone not looking at the map. */
export function DistrictLegend({ districts, shown }: { districts: MapDistrict[]; shown: boolean }) {
  return (
    <div id="tour-map-districts" hidden={!shown}>
      <h3 className="mb-3 text-[1.0625rem] font-bold">Districts on the map</h3>
      <ol className="grid grid-cols-1 gap-x-4 gap-y-1.5 text-[0.875rem] leading-snug sm:grid-cols-2">
        {districts.map((d) => (
          <li key={d.n} className="flex items-center gap-2">
            <span aria-hidden="true" className="size-3.5 shrink-0 rounded-full border border-hearth/30" style={{ backgroundColor: d.color }} />
            <span>
              <span className="font-bold tabular">{d.n}</span> {d.name}
            </span>
          </li>
        ))}
      </ol>
      <p className="mt-3 text-[0.875rem] leading-snug text-muted">{ILLUSTRATIVE}</p>
    </div>
  );
}
