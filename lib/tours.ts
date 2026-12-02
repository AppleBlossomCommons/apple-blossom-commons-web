import tourData from "@/data/tours.json";
import type { Anchor, LatLng } from "@/lib/tour-core";

/*
 * Site Tour data (docs/13-site-tour.md). data/tours.json is the one source for titles, routes,
 * pins and landmarks. Import this file from server components only: it reads the whole JSON,
 * and pages pass the public fields below to the client.
 */

/** "flight" is a drone clip (the "From above" mode); "drive" and "walk" are "On the ground". */
export type TourKind = "drive" | "walk" | "flight";

/** The two modes of the tour page. */
export type TourMode = "above" | "ground";
export const modeOf = (kind: TourKind): TourMode => (kind === "flight" ? "above" : "ground");

/** A named moment in a clip, t seconds in. */
export type Landmark = { t: number; label: string };

/** Public fields only. `sourceFile`, `status` and `posterTime` are provenance and never reach a page. */
export type Tour = {
  id: string;
  order: number;
  title: string;
  subtitle: string;
  kind: TourKind;
  /** Seconds, after any trim. The player uses the file's own duration once it loads. */
  duration: number;
  orientation: "portrait" | "landscape";
  /** File name under NEXT_PUBLIC_TOUR_VIDEO_BASE. */
  video: string;
  /** File name of the same clip with the districts painted on (aerial clips only). */
  districtsVideo?: string;
  /** Path under public/. */
  poster: string;
  route?: LatLng[];
  point?: LatLng;
  anchors: Anchor[];
  landmarks: Landmark[];
};

const ll = (p: number[]): LatLng => [p[0], p[1]];

export const tours: Tour[] = tourData.tours
  .map((t) => ({
    id: t.id,
    order: t.order,
    title: t.title,
    subtitle: t.subtitle,
    kind: t.kind === "walk" ? ("walk" as const) : t.kind === "flight" ? ("flight" as const) : ("drive" as const),
    duration: t.duration,
    orientation: t.orientation === "portrait" ? ("portrait" as const) : ("landscape" as const),
    video: t.video,
    ...("districtsVideo" in t && t.districtsVideo ? { districtsVideo: t.districtsVideo } : {}),
    poster: t.poster,
    ...(t.route ? { route: t.route.map(ll) } : {}),
    ...(t.point ? { point: ll(t.point) } : {}),
    anchors: (t.anchors ?? []).map((a) => ({ t: a.t, ll: ll(a.ll), ...("look" in a && typeof a.look === "number" ? { look: a.look } : {}) })),
    landmarks: (t.landmarks ?? []).map((l) => ({ t: l.t, label: l.label })),
  }))
  // Aerial clips first (the page opens on "From above"), each mode in its own order.
  .sort((a, b) => (a.kind === "flight" ? 0 : 1) - (b.kind === "flight" ? 0 : 1) || a.order - b.order);

/** Starting map view before a route is fitted. */
export const tourMapStart = { center: ll(tourData.config.siteCenter), zoom: tourData.config.siteZoom };

/**
 * Where the clips live (Vercel Blob, ends with "/"). In development, with the variable unset, the
 * dev server serves prepared local copies from public/local-video/tour/ (git-ignored). Empty
 * otherwise, and the player shows its "Video unavailable" panel.
 */
export const tourVideoBase =
  process.env.NEXT_PUBLIC_TOUR_VIDEO_BASE || (process.env.NODE_ENV === "development" ? "/local-video/tour/" : "");
