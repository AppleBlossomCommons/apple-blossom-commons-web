"use client";

import Image from "next/image";
import { memo } from "react";
import { fmt } from "@/lib/tour-core";
import type { Tour } from "@/lib/tours";

export const kindLabel = (kind: Tour["kind"]) => (kind === "walk" ? "On foot" : kind === "flight" ? "Aerial" : "Drive");

const kindFill = { drive: "bg-sky", walk: "bg-lime", flight: "bg-pink" } as const;

/** "Drive" on sky, "On foot" on lime, "Aerial" on pink: small accent tags (hearth text, as on every accent fill). */
export function KindTag({ kind }: { kind: Tour["kind"] }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[0.8125rem] font-bold leading-normal text-hearth ${kindFill[kind]}`}
    >
      {kindLabel(kind)}
    </span>
  );
}

/** Marks an aerial clip that has a Show districts version (the masterplan painted on the ground). */
export function DistrictsTag() {
  return (
    <span className="inline-flex items-center rounded-full bg-gold px-2.5 py-0.5 text-[0.8125rem] font-bold leading-normal text-hearth">
      Districts
    </span>
  );
}

/**
 * The list of all clips (docs/13 §7, §10): an <ol> of buttons in the side column, each with its
 * poster and running time, like the list beside a video. The
 * selected row has a gold tint and aria-current. Memoized so it doesn't redraw as the video plays.
 */
export const TourList = memo(function TourList({
  tours,
  current,
  onSelect,
}: {
  tours: Tour[];
  current: number;
  onSelect: (index: number) => void;
}) {
  return (
    <ol className="flex flex-col gap-1">
      {tours.map((t, i) => (
        <li key={t.id}>
          <button
            type="button"
            onClick={() => onSelect(i)}
            aria-current={i === current ? "true" : undefined}
            className="group flex w-full items-start gap-3 rounded-[12px] p-2 text-left transition-colors duration-150 ease-out hover:bg-sand aria-[current=true]:bg-gold/40"
          >
            <span className="relative aspect-video w-[136px] shrink-0 overflow-hidden rounded-[8px] bg-map-frame">
              {/* Decorative: the title beside it names the clip. */}
              <Image src={t.poster} alt="" fill sizes="136px" className="object-cover" />
            </span>
            <span className="flex min-w-0 flex-col gap-1.5">
              <span className="text-[0.9375rem] font-bold leading-snug">{t.title}</span>
              <span className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.875rem] tabular text-muted group-aria-[current=true]:text-hearth">
                <KindTag kind={t.kind} />
                {t.districtsVideo && <DistrictsTag />}
                {fmt(t.duration)}
              </span>
            </span>
          </button>
        </li>
      ))}
    </ol>
  );
});
