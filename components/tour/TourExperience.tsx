"use client";

import { type SyntheticEvent, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { buttonClass } from "@/components/site/buttons";
import { Collapse, Expand, Pause, Play } from "@/components/site/icons";
import { scrollToElement } from "@/lib/smooth-scroll";
import { fmt, type LatLng } from "@/lib/tour-core";
import type { MapDistrict } from "@/lib/tour-districts";
import { modeOf, type Tour, type TourMode } from "@/lib/tours";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import { DistrictsTag, KindTag, TourList } from "./TourList";
import { DistrictLegend, TourMap } from "./TourMap";
import { TourProgress } from "./TourProgress";

/*
 * The selected tour lives in the address (/tour#isenhart-edwin), so deep links, the list and
 * Previous/Next always agree. replaceState doesn't fire "hashchange", so writeHash tells the
 * subscribers itself.
 */
const hashListeners = new Set<() => void>();
function subscribeHash(onChange: () => void) {
  hashListeners.add(onChange);
  window.addEventListener("hashchange", onChange);
  return () => {
    hashListeners.delete(onChange);
    window.removeEventListener("hashchange", onChange);
  };
}
function readHash() {
  try {
    return decodeURIComponent(window.location.hash.slice(1));
  } catch {
    return "";
  }
}
function writeHash(id: string) {
  window.history.replaceState(null, "", `#${id}`);
  hashListeners.forEach((cb) => cb());
}

function subscribeFullscreen(onChange: () => void) {
  document.addEventListener("fullscreenchange", onChange);
  return () => document.removeEventListener("fullscreenchange", onChange);
}
const noSubscribe = () => () => {};

/** What we know about the clip on screen. It resets whenever a different tour is shown. */
type Clip = { id: string; time: number; duration: number | null; ended: boolean; failed: boolean };
const freshClip = (id: string): Clip => ({ id, time: 0, duration: null, ended: false, failed: false });

/** How a tour was chosen: from the list or Previous/Next (plays unless reduced motion), "Up next" (plays), or just shown. */
type SelectHow = "autoplay" | "play" | "show";

const modes: { id: TourMode; label: string }[] = [
  { id: "above", label: "From above" },
  { id: "ground", label: "On the ground" },
];

/** The landmark buttons take the soft tints in turn; the one playing now is gold. */
const chipTints = ["bg-tint-pink", "bg-tint-lime", "bg-tint-sky", "bg-tint-butter"];

/** How long the districts layer takes to fade in or out (none under reduced motion). */
const FADE_MS = 450;

/**
 * Resolves once `v` has the frame at time t ready to show, loading the file first if needed.
 * Used to line up the hidden layer before the districts crossfade, so nothing blank ever shows.
 */
function frameAt(v: HTMLVideoElement, t: number): Promise<void> {
  return new Promise((resolve, reject) => {
    // Give up after a few seconds (a stalled network), so the switch never gets stuck.
    const timer = window.setTimeout(() => reject(new Error("video too slow")), 6000);
    const settle = () => {
      window.clearTimeout(timer);
      resolve();
    };
    const seek = () => {
      if (Math.abs(v.currentTime - t) < 0.02 && v.readyState >= 2) return settle();
      v.addEventListener("seeked", settle, { once: true });
      v.currentTime = t;
    };
    if (v.readyState >= 1) return seek();
    v.addEventListener("loadedmetadata", seek, { once: true });
    v.addEventListener("error", () => reject(new Error("video failed")), { once: true });
    v.preload = "auto";
    v.load();
  });
}

/** The line every districts render carries (CLAUDE.md rule 3), repeated as text beside the switch. */
const ILLUSTRATIVE = "Illustrative interpretation of the July 2026 masterplan. Not a survey or final design.";

/**
 * The Site Tour stage (docs/13 §7, §8, §10), laid out like a video page (owner request, Dec 24,
 * 2026): on full-bleed sand, a large video with custom controls, then the clip's title, description
 * and "In this clip" moments under it. The side column holds the map, the From above / On the ground
 * switch and the mode's clips. Full screen shows the video with the map in its top-right corner.
 * Below 1100px everything stacks: video, title, moments, map, clips, notes. Only the selected clip
 * loads, and it plays muted. Aerial clips with a districts version get a Show districts switch.
 */
export function TourExperience({
  tours,
  videoBase,
  mapStart,
  mapDistricts,
}: {
  tours: Tour[];
  videoBase: string;
  mapStart: { center: LatLng; zoom: number };
  mapDistricts: MapDistrict[];
}) {
  const reduce = usePrefersReducedMotion();
  const hash = useSyncExternalStore(subscribeHash, readHash, () => "");
  // The clip in the address decides the mode; with none, the page opens on the first aerial clip.
  const current = tours[Math.max(0, tours.findIndex((t) => t.id === hash))];
  const mode = modeOf(current.kind);
  const modeTours = useMemo(() => tours.filter((t) => modeOf(t.kind) === mode), [tours, mode]);
  const index = modeTours.indexOf(current);
  const tour = current;

  // Two stacked players: the clean clip, and (for some aerial clips) the districts version on top.
  // videoRef is whichever one is showing; the controls, the progress bar and the map follow it.
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const cleanRef = useRef<HTMLVideoElement>(null);
  const paintedRef = useRef<HTMLVideoElement>(null);
  const swapping = useRef(false);
  const stageRef = useRef<HTMLDivElement>(null);
  const stageTopRef = useRef<HTMLDivElement>(null);
  const autoplay = useRef(false);
  const pendingSeek = useRef<number | null>(null);
  // Show districts stays on from clip to clip; it only applies to clips that have a districts version.
  const [districts, setDistricts] = useState(false);
  // Which layer is showing for this clip. It changes only once the crossfade has started.
  const [layer, setLayer] = useState<{ id: string; painted: boolean }>({ id: "", painted: false });
  // In full screen the map sits in the video's corner and can be folded away there. The District map
  // layer stays on from clip to clip.
  const [mapOpen, setMapOpen] = useState(true);
  const [mapDistrictsShown, setMapDistrictsShown] = useState(false);
  const clipBoxRef = useRef<HTMLDivElement>(null);
  // Hiding or showing the map moves keyboard focus to the button that takes its place.
  const mapToggleRef = useRef<HTMLButtonElement>(null);
  const moveFocus = useRef(false);
  useEffect(() => {
    if (!moveFocus.current) return;
    moveFocus.current = false;
    mapToggleRef.current?.focus();
  }, [mapOpen]);

  // Nothing downloads until the visitor chooses a tour or presses play (preload="none" before that).
  const [activated, setActivated] = useState(false);
  // The id of the clip that is playing, so a newly shown clip never inherits the last one's state.
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [clipState, setClip] = useState<Clip>(() => freshClip(""));
  const clip = clipState.id === tour.id ? clipState : freshClip(tour.id);
  const patchClip = useCallback((id: string, p: Partial<Clip>) => {
    setClip((c) => ({ ...(c.id === id ? c : freshClip(id)), ...p }));
  }, []);

  const playing = playingId === tour.id;
  const duration = clip.duration ?? tour.duration;
  const time = Math.min(clip.time, duration);
  const painted = !!tour.districtsVideo && (layer.id === tour.id ? layer.painted : districts);
  const src = videoBase ? videoBase + encodeURIComponent(tour.video) : undefined;
  const paintedSrc = videoBase && tour.districtsVideo ? videoBase + encodeURIComponent(tour.districtsVideo) : undefined;

  // Point the controls at the layer that is showing (before any effect below calls play()).
  const shownId = useRef(tour.id);
  useLayoutEffect(() => {
    videoRef.current = (painted ? paintedRef : cleanRef).current;
    shownId.current = tour.id;
  }, [painted, tour.id]);
  // Events from the hidden layer are ignored: only the showing one drives the player.
  const isShown = (e: { currentTarget: HTMLVideoElement }) => e.currentTarget === videoRef.current;

  const canFullscreen = useSyncExternalStore(
    noSubscribe,
    () => document.fullscreenEnabled || "webkitEnterFullscreen" in HTMLVideoElement.prototype,
    () => false,
  );
  const isFullscreen = useSyncExternalStore(subscribeFullscreen, () => document.fullscreenElement !== null, () => false);

  // A deep link (/tour#id) opens with the stage in view. It doesn't play: that waits for the visitor.
  useEffect(() => {
    if (tours.some((t) => t.id === readHash()) && stageTopRef.current) {
      window.scrollTo({ top: Math.max(0, stageTopRef.current.getBoundingClientRect().top + window.scrollY - 80), behavior: "instant" });
    }
  }, [tours]);

  // Keep the chosen clip in view inside the side column's scrolling list (without scrolling the page).
  useEffect(() => {
    const box = clipBoxRef.current;
    const row = box?.querySelector<HTMLElement>('[aria-current="true"]');
    if (!box || !row || box.scrollHeight <= box.clientHeight) return;
    const top = row.offsetTop - box.offsetTop;
    if (top < box.scrollTop) box.scrollTop = top;
    else if (top + row.offsetHeight > box.scrollTop + box.clientHeight) box.scrollTop = top + row.offsetHeight - box.clientHeight;
  }, [tour.id]);

  // After a tour change, play the new clip if that's how it was chosen.
  useEffect(() => {
    if (!autoplay.current) return;
    autoplay.current = false;
    videoRef.current?.play().catch(() => {});
  }, [tour.id]);

  // While playing, follow the video every frame so the bar (and, later, the map marker) move smoothly.
  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    const id = tour.id;
    const loop = () => {
      const v = videoRef.current;
      if (v) patchClip(id, { time: v.currentTime });
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [playing, tour.id, patchClip]);

  const select = useCallback(
    (i: number, how: SelectHow) => {
      const next = modeTours[i];
      if (!next) return;
      setActivated(true);
      const play = how === "play" || (how === "autoplay" && !reduce);
      if (next.id === tour.id) {
        if (play) videoRef.current?.play().catch(() => {});
        return;
      }
      autoplay.current = play;
      pendingSeek.current = null;
      writeHash(next.id);
    },
    [modeTours, tour.id, reduce],
  );

  // Switching modes shows that mode's first clip; nothing plays until the visitor asks.
  const chooseMode = (m: TourMode) => {
    if (m === mode) return;
    const first = tours.find((t) => modeOf(t.kind) === m);
    if (!first) return;
    autoplay.current = false;
    pendingSeek.current = null;
    writeHash(first.id);
  };

  /*
   * Show districts: line the hidden layer up at the same moment (and set it playing if the clip is
   * playing), then crossfade the districts layer in or out over the clean one. The clean clip sits
   * underneath, so the fade never reveals anything blank. Under reduced motion the swap is instant.
   */
  const toggleDistricts = async () => {
    if (swapping.current) return;
    const next = !painted;
    setDistricts(next);
    const from = videoRef.current;
    const to = (next ? paintedRef : cleanRef).current;
    if (!from || !to || from.readyState === 0) {
      // Nothing has loaded yet: just change which layer will show.
      setLayer({ id: tour.id, painted: next });
      return;
    }
    swapping.current = true;
    const id = tour.id;
    const wasPlaying = !from.paused;
    try {
      await frameAt(to, from.currentTime);
      if (wasPlaying) {
        await to.play();
        // It started a moment behind; line it up again while it is still hidden.
        if (Math.abs(to.currentTime - from.currentTime) > 0.06) await frameAt(to, from.currentTime);
      }
      // Commit only if the visitor is still on the same clip.
      if (id === shownId.current) {
        videoRef.current = to;
        setLayer({ id, painted: next });
        window.setTimeout(() => from.pause(), reduce ? 0 : FADE_MS + 50);
      }
    } catch {
      setDistricts(!next); // the other file couldn't load: stay on the layer that works
    } finally {
      swapping.current = false;
    }
  };

  const chooseFromList = useCallback(
    (i: number) => {
      select(i, "autoplay");
      // The list sits below the player: bring the player back into view if it has scrolled away.
      const top = stageTopRef.current;
      if (top && top.getBoundingClientRect().top < 0) void scrollToElement(top);
    },
    [select],
  );

  // Another tour's line on the map was clicked: the player is already in view.
  const chooseFromMap = useCallback((i: number) => select(i, "autoplay"), [select]);

  const seek = (t: number) => {
    const v = videoRef.current;
    if (!v) return;
    const to = Math.max(0, Math.min(duration, t));
    patchClip(tour.id, { time: to, ended: false });
    if (v.readyState === 0) {
      // Nothing loaded yet: load the clip's details, then jump (see onLoadedMetadata).
      pendingSeek.current = to;
      setActivated(true);
      v.preload = "metadata";
      v.load();
    } else {
      v.currentTime = to;
    }
  };

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    setActivated(true);
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };

  const toggleFullscreen = () => {
    const stage = stageRef.current;
    const v = videoRef.current as (HTMLVideoElement & { webkitEnterFullscreen?: () => void }) | null;
    if (document.fullscreenElement) void document.exitFullscreen();
    else if (document.fullscreenEnabled && stage) void stage.requestFullscreen();
    else v?.webkitEnterFullscreen?.(); // iPhone: the system player is the only full-screen option
  };

  const playerEvents = {
    onClick: togglePlay,
    onPlay: (e: SyntheticEvent<HTMLVideoElement>) => {
      if (!isShown(e)) return;
      setPlayingId(tour.id);
      patchClip(tour.id, { ended: false });
    },
    onPause: (e: SyntheticEvent<HTMLVideoElement>) => isShown(e) && setPlayingId(null),
    onLoadedMetadata: (e: SyntheticEvent<HTMLVideoElement>) => {
      if (!isShown(e)) return;
      const v = e.currentTarget;
      if (Number.isFinite(v.duration) && v.duration > 0) patchClip(tour.id, { duration: v.duration });
      if (pendingSeek.current !== null) {
        v.currentTime = pendingSeek.current;
        pendingSeek.current = null;
      }
    },
    onSeeked: (e: SyntheticEvent<HTMLVideoElement>) => isShown(e) && patchClip(tour.id, { time: e.currentTarget.currentTime }),
    onTimeUpdate: (e: SyntheticEvent<HTMLVideoElement>) =>
      isShown(e) && !playing && patchClip(tour.id, { time: e.currentTarget.currentTime }),
    onEnded: (e: SyntheticEvent<HTMLVideoElement>) => {
      if (!isShown(e)) return;
      setPlayingId(null);
      patchClip(tour.id, { ended: true });
    },
    onError: (e: SyntheticEvent<HTMLVideoElement>) => isShown(e) && patchClip(tour.id, { failed: true }),
  };

  const n = modeTours.length;
  const next = index < n - 1 ? index + 1 : null;
  const upNext = clip.ended && next !== null ? modeTours[next] : null;
  // The landmark whose moment is playing: the last one reached.
  const activeLandmark = tour.landmarks.reduce((found, l, i) => (l.t <= time + 0.05 ? i : found), -1);

  // Tall (portrait) clips keep their shape on narrow screens; on wide ones every clip plays in a
  // 16:9 stage, so the page doesn't jump between clips.
  const frameShape = tour.orientation === "portrait" ? "aspect-[3/4] min-[1100px]:aspect-video" : "aspect-video";
  const iconButton = "inline-flex size-11 shrink-0 items-center justify-center rounded-full transition-[background-color,scale] duration-150 ease-out active:scale-[0.97]";
  const columnHeading = "text-[1.0625rem] font-bold leading-snug";

  return (
    <section aria-label="Tour player" className="bg-sand px-4 py-4 sm:px-6 sm:py-6 lg:px-(--wide-gutter)">
      <div ref={stageTopRef}>
        <p className="sr-only" aria-live="polite">
          {hash ? `Showing clip ${index + 1} of ${n}: ${tour.title}` : ""}
        </p>

        <div
          ref={stageRef}
          data-fullscreen={isFullscreen || undefined}
          className="group/stage relative grid gap-8 data-fullscreen:flex data-fullscreen:flex-col data-fullscreen:bg-map-frame data-fullscreen:p-4 min-[1100px]:grid-cols-[minmax(0,1fr)_340px] min-[1100px]:grid-rows-[auto_1fr] min-[1100px]:gap-x-6 xl:grid-cols-[minmax(0,1fr)_400px]"
        >
          {/* Main: the player, then the title and moments under it */}
          <div className="min-w-0 group-data-fullscreen/stage:flex group-data-fullscreen/stage:min-h-0 group-data-fullscreen/stage:flex-1 group-data-fullscreen/stage:flex-col">
            <div className="flex min-w-0 flex-col gap-3 group-data-fullscreen/stage:min-h-0 group-data-fullscreen/stage:flex-1">
              <div
                // Capped so the controls and the title below still fit on screen.
                className={`relative w-full overflow-hidden rounded-card bg-map-frame max-h-[calc(100dvh-13rem)] group-data-fullscreen/stage:aspect-auto group-data-fullscreen/stage:max-h-none group-data-fullscreen/stage:flex-1 ${frameShape}`}
              >
                <video
                  ref={cleanRef}
                  key={tour.id}
                  src={src}
                  poster={tour.poster}
                  muted
                  playsInline
                  preload={activated ? "metadata" : "none"}
                  aria-hidden={painted || undefined}
                  aria-label={painted ? undefined : tour.title}
                  // The clips are silent: the subtitle (and the landmark list) is their text description.
                  aria-describedby={painted ? undefined : "tour-clip-description"}
                  {...playerEvents}
                  className="absolute inset-0 size-full cursor-pointer object-contain"
                />
                {tour.districtsVideo && (
                  // The districts version, stacked on top: it fades in and out over the clean clip.
                  <video
                    ref={paintedRef}
                    key={`${tour.id}-districts`}
                    src={paintedSrc}
                    poster={tour.poster}
                    muted
                    playsInline
                    preload={activated && painted ? "metadata" : "none"}
                    aria-hidden={!painted || undefined}
                    aria-label={painted ? `${tour.title}, with the masterplan districts painted on` : undefined}
                    aria-describedby={painted ? "tour-clip-description" : undefined}
                    {...playerEvents}
                    style={{ opacity: painted ? 1 : 0, transitionDuration: reduce ? "0ms" : `${FADE_MS}ms` }}
                    className={`absolute inset-0 size-full cursor-pointer object-contain transition-opacity ease-in-out ${
                      painted ? "" : "pointer-events-none"
                    }`}
                  />
                )}

                {/* A large play mark over the poster: a mouse shortcut; the Play button below is the control. */}
                {!playing && !upNext && !(clip.failed || !src) && (
                  <button
                    type="button"
                    tabIndex={-1}
                    aria-hidden="true"
                    onClick={togglePlay}
                    className="absolute left-1/2 top-1/2 flex size-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-linen/95 text-hearth transition-[scale] duration-200 ease-out hover:scale-105 sm:size-24"
                  >
                    <Play className="ml-1 size-8 sm:size-9" />
                  </button>
                )}

                {(clip.failed || !src) && (
                  <div className="absolute inset-0 flex items-center justify-center p-6">
                    <p className="max-w-[32ch] rounded-card bg-linen px-5 py-4 text-center text-muted">
                      Video unavailable right now. The map and landmarks still work.
                    </p>
                  </div>
                )}

                {/* Show districts: a switch in the video's bottom-right corner (hidden while "Up next" shows). */}
                {tour.districtsVideo && !upNext && (
                  <button
                    type="button"
                    aria-pressed={painted}
                    aria-describedby="tour-districts-note"
                    onClick={toggleDistricts}
                    className={`${buttonClass("linen", "sm")} absolute bottom-3 right-3 z-[1] aria-pressed:bg-gold aria-pressed:hover:bg-gold/90 sm:bottom-4 sm:right-4`}
                  >
                    Show districts
                  </button>
                )}

                <div role="status" className="absolute inset-x-3 bottom-3 sm:inset-x-4 sm:bottom-4">
                  {upNext && (
                    <div className="flex flex-wrap items-center justify-between gap-3 rounded-card bg-linen px-4 py-3 sm:px-5">
                      <p className="min-w-0">
                        <span className="text-muted">Up next: </span>
                        <span className="font-bold">{upNext.title}</span>
                      </p>
                      <button type="button" className={buttonClass("primary", "sm")} onClick={() => select(index + 1, "play")}>
                        <Play className="size-4" />
                        Play
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Controls */}
              <div className="flex items-center gap-2 sm:gap-3">
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={playing ? "Pause" : "Play"}
                  className={`${iconButton} bg-orange text-hearth hover:bg-orange-hover`}
                >
                  {playing ? <Pause /> : <Play className="ml-0.5 size-5" />}
                </button>
                <TourProgress time={time} duration={duration} landmarks={tour.landmarks} onSeek={seek} />
                <span className="shrink-0 text-[0.875rem] tabular text-muted sm:text-[0.9375rem]">
                  {fmt(time)} / {fmt(duration)}
                </span>
                {canFullscreen && (
                  <button
                    type="button"
                    onClick={toggleFullscreen}
                    aria-label={isFullscreen ? "Exit full screen" : "Full screen"}
                    className={`${iconButton} border-[1.5px] border-hearth text-hearth hover:bg-linen`}
                  >
                    {isFullscreen ? <Collapse /> : <Expand />}
                  </button>
                )}
              </div>

              <div className="mt-2 group-data-fullscreen/stage:hidden sm:mt-3">
                <h2 className="text-[26px] leading-[1.1] sm:text-[clamp(28px,2.2vw,36px)]">{tour.title}</h2>
                <p className="mt-2.5 flex flex-wrap items-center gap-2 text-[0.9375rem] tabular text-muted">
                  <KindTag kind={tour.kind} />
                  {tour.districtsVideo && <DistrictsTag />}
                  <span>{fmt(tour.duration)}</span>
                  <span aria-hidden="true">·</span>
                  <span>
                    Clip {index + 1} of {n}
                  </span>
                </p>
                <p id="tour-clip-description" className="mt-2.5 max-w-[64ch]">
                  {tour.subtitle}
                </p>
              </div>

              {tour.districtsVideo && (
                // The line every districts render carries (CLAUDE.md rule 3), as text under the player.
                <p id="tour-districts-note" className="text-[0.875rem] leading-snug text-muted">
                  {ILLUSTRATIVE}
                </p>
              )}

              {tour.landmarks.length > 0 && (
                // The clip's moments as buttons, close to the video and its progress bar.
                <div className="mt-3 group-data-fullscreen/stage:hidden">
                  <h3 className={columnHeading}>In this clip</h3>
                  <ol aria-label="Landmarks in this clip" className="mt-2.5 flex flex-wrap gap-2">
                    {tour.landmarks.map((l, i) => (
                      <li key={`${l.t}-${l.label}`}>
                        <button
                          type="button"
                          onClick={() => {
                            setActivated(true);
                            seek(l.t);
                          }}
                          aria-current={i === activeLandmark ? "time" : undefined}
                          className={`inline-flex min-h-11 items-center gap-2.5 rounded-chip px-4 py-2 text-left text-[0.9375rem] leading-snug transition-[background-color,filter,scale] duration-150 ease-out hover:brightness-[0.96] active:scale-[0.97] aria-[current=time]:bg-gold ${chipTints[i % chipTints.length]}`}
                        >
                          <span className="font-bold tabular">{fmt(l.t)}</span>
                          <span className="sr-only">, </span>
                          <span>{l.label}</span>
                        </button>
                      </li>
                    ))}
                  </ol>
                </div>
              )}
            </div>
          </div>

          {/* Side column: the map, the mode switch and the clip list (which scrolls inside on wide screens). */}
          <aside aria-label="Map and clips" className="min-w-0 min-[1100px]:row-span-2">
            <div className="flex flex-col gap-6 rounded-card bg-linen p-4 sm:p-5 group-data-fullscreen/stage:bg-transparent group-data-fullscreen/stage:p-0">
              {/*
               * The map, at the top of the column. In full screen it moves to the video's top-right
               * corner (and can be folded away there). It is rendered once and never remounted.
               */}
              <div className="flex flex-col items-end group-data-fullscreen/stage:absolute group-data-fullscreen/stage:right-7 group-data-fullscreen/stage:top-7 group-data-fullscreen/stage:z-10 group-data-fullscreen/stage:w-[clamp(300px,28%,560px)]">
                <div data-closed={!mapOpen || undefined} className="relative w-full group-data-fullscreen/stage:rounded-[18px] group-data-fullscreen/stage:bg-linen group-data-fullscreen/stage:p-1.5 group-data-fullscreen/stage:data-closed:hidden">
                  <TourMap
                    tours={modeTours}
                    index={index}
                    time={time}
                    playing={playing}
                    reduce={reduce}
                    start={mapStart}
                    onSeek={seek}
                    onSelect={chooseFromMap}
                    districts={mapDistricts}
                    showDistricts={mapDistrictsShown}
                    onToggleDistricts={() => setMapDistrictsShown((s) => !s)}
                    frameClassName="aspect-[4/3] w-full max-h-[min(60vh,460px)] min-[1100px]:max-h-none group-data-fullscreen/stage:max-h-none"
                  />
                  {isFullscreen && (
                    <button
                      type="button"
                      ref={mapOpen ? mapToggleRef : undefined}
                      onClick={() => {
                        moveFocus.current = true;
                        setMapOpen(false);
                      }}
                      aria-label="Hide map"
                      className={`${iconButton} absolute right-3 top-3 z-10 bg-linen text-hearth hover:bg-white`}
                    >
                      <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="size-5">
                        <path d="M5 10h10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                      </svg>
                    </button>
                  )}
                </div>
                {isFullscreen && !mapOpen && (
                  <button
                    ref={mapToggleRef}
                    type="button"
                    onClick={() => {
                      moveFocus.current = true;
                      setMapOpen(true);
                    }}
                    className={buttonClass("linen", "sm")}
                  >
                    Show map
                  </button>
                )}
              </div>

              {mapDistrictsShown && (
                <div className="group-data-fullscreen/stage:hidden">
                  <DistrictLegend districts={mapDistricts} shown={mapDistrictsShown} />
                </div>
              )}

              {/* From above / On the ground */}
              <div role="group" aria-label="Choose how to see the land" className="grid shrink-0 grid-cols-2 group-data-fullscreen/stage:hidden gap-1 rounded-full bg-sand p-1">
                {modes.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    aria-pressed={m.id === mode}
                    onClick={() => chooseMode(m.id)}
                    className={`h-11 whitespace-nowrap rounded-full px-3 text-[0.9375rem] text-hearth xl:text-base transition-colors duration-150 ease-out ${
                      m.id === mode ? "bg-gold font-bold" : "font-medium hover:bg-linen"
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>

              <div className="flex min-h-0 flex-1 flex-col group-data-fullscreen/stage:hidden">
                <h2 className={columnHeading}>
                  All clips <span className="font-normal text-muted">· {n}</span>
                </h2>
                <div ref={clipBoxRef} className="-mx-2 mt-2 overscroll-contain px-2 min-[1100px]:max-h-[min(60vh,560px)] min-[1100px]:overflow-y-auto">
                  <TourList tours={modeTours} current={index} onSelect={chooseFromList} />
                </div>
              </div>
            </div>
          </aside>

          {/* Notes: under the moments on wide screens, last on phones. */}
          <p className="max-w-[80ch] text-[0.875rem] leading-relaxed text-muted group-data-fullscreen/stage:hidden">
            {mode === "above"
              ? "Filmed by drone on October 28, 2026. Flight paths are worked out from landmarks matched between the footage and the map, so the drone's position and the direction it faces are approximate. Clips play without sound."
              : "Filmed September 27, 2026. Routes are matched to the footage by hand; between pinned moments the map marker's position is approximate. Clips play without sound."}
          </p>
        </div>
      </div>
    </section>
  );
}
