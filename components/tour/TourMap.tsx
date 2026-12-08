"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { buttonClass } from "@/components/site/buttons";
import type { TourMapProps } from "./TourMapLeaflet";

// Leaflet needs `window`, so the map only ever renders in the browser.
const TourMapLeaflet = dynamic(() => import("./TourMapLeaflet").then((m) => m.TourMapLeaflet), {
  ssr: false,
  loading: () => <div className="min-h-[320px] flex-1 rounded-card bg-map-frame" />,
});

/** A browser key, locked by Esri to the site's addresses. It is set in .env.local and in Vercel, never in git. */
const ESRI_KEY = process.env.NEXT_PUBLIC_ESRI_API_KEY ?? "";

type Props = Omit<TourMapProps, "apiKey" | "follow" | "fitRequest" | "onFail" | "showDistricts">;

/** CLAUDE.md rule 3: the districts layer always carries this line. */
const ILLUSTRATIVE = "Illustrative interpretation of the July 2026 masterplan. Not a survey or final design.";

/**
 * The map beside the video (docs/13 §4) with its Follow / Whole route buttons. Without a working
 * key it shows a calm linen panel instead; the video, list and landmarks keep working.
 */
export function TourMap(props: Props) {
  const [failed, setFailed] = useState(false);
  const [follow, setFollow] = useState(true);
  const [fitRequest, setFitRequest] = useState(0);
  // Stays on from clip to clip and across From above / On the ground: this map is never remounted.
  const [showDistricts, setShowDistricts] = useState(false);

  if (!ESRI_KEY || failed) {
    return (
      <div className="flex min-h-[320px] flex-1 items-center justify-center rounded-card bg-linen px-6 py-10 text-center text-muted">
        <p className="max-w-[32ch]">Map unavailable right now. The video and landmarks still work.</p>
      </div>
    );
  }

  return (
    <>
      {/* "isolate" keeps Leaflet's own z-indexes (400–1000) inside the map, so it scrolls under the sticky header (z-30). */}
      <div className="relative isolate flex min-h-[380px] flex-1 overflow-hidden rounded-card bg-map-frame lg:min-h-[320px]">
        <TourMapLeaflet
          {...props}
          apiKey={ESRI_KEY}
          follow={follow}
          fitRequest={fitRequest}
          showDistricts={showDistricts}
          onFail={() => setFailed(true)}
        />
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        <button
          type="button"
          aria-pressed={follow}
          onClick={() => setFollow((f) => !f)}
          className={`${buttonClass("secondary", "sm")} aria-pressed:bg-gold aria-pressed:hover:bg-gold/80`}
        >
          Follow
        </button>
        <button type="button" onClick={() => setFitRequest((n) => n + 1)} className={buttonClass("secondary", "sm")}>
          Whole route
        </button>
        <button
          type="button"
          aria-pressed={showDistricts}
          aria-controls="tour-map-districts"
          onClick={() => setShowDistricts((s) => !s)}
          className={`${buttonClass("secondary", "sm")} aria-pressed:bg-gold aria-pressed:hover:bg-gold/80`}
        >
          District map
        </button>
      </div>
      {/* The legend is also the text version of the layer, for anyone not looking at the map. */}
      <div id="tour-map-districts" hidden={!showDistricts} className="mt-4">
        <h3 className="sr-only">Districts on the map</h3>
        <ol className="grid grid-cols-1 gap-x-4 gap-y-1.5 text-[0.875rem] leading-snug sm:grid-cols-2">
          {props.districts.map((d) => (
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
    </>
  );
}
