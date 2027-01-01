"use client";

import { AnimatePresence, motion } from "motion/react";
import { type MouseEvent, type ReactNode, useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { FilmText } from "@/components/home/FilmText";
import { ease } from "@/lib/motion";
import { useQueryParam } from "@/lib/use-query-param";
import { jumpTo } from "@/lib/smooth-scroll";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import { FILM, lineAt, phrasesAt } from "@/lib/vision-film";

type Playback = "none" | "playing" | "paused" | "ended";

const LAST = FILM.lines.length - 1;

/** Seconds the old line takes to leave and the new one to arrive (the next waits for the last). */
const LEAVE = 0.3;
const ARRIVE = 0.8;

/**
 * The Home hero film's words ("The vision in one minute", data/vision-film.json): one line at a time
 * over the drone film, as real text, with a bar of the film's five sections under it
 * (owner approval, Dec 14, 2026; Claude outputs/home-vision-film-proposal-2026-12-14.md).
 *
 * The words follow the video's own clock, so they pause, jump and replay with it. Without a video
 * to follow (reduced motion, or no video) nothing moves on its own: the bar and Back and Next step
 * through the lines, and a Play button starts the film from the line on screen.
 *
 * Screen readers get the whole script as a list instead, and hear a line only when they ask for it
 * (a segment, Back or Next). The visible words are hidden from them, so nothing is read out every
 * few seconds.
 */
export function VisionFilm({
  video,
  actions,
  continueTo,
  onLine,
}: {
  /** The hero's video element (HeroVideo's onVideo); null while there is none. */
  video: HTMLVideoElement | null;
  /** The hero's buttons, shown beside the words. */
  actions: ReactNode;
  /** Id of the section "Continue" scrolls to. */
  continueTo: string;
  /** Told which line is on screen whenever it changes (the hero's photo experiment, FilmPhotos). */
  onLine?: (line: number) => void;
}) {
  const reduce = usePrefersReducedMotion();
  // Keywords in yellow (experiment, Dec 14, 2026); `?hero-highlights=off` shows the words plain.
  const highlights = useQueryParam("hero-highlights") !== "off";
  const [stepLine, setStepLine] = useState(0);
  // Set when someone presses Play while the film was being stepped through (reduced motion).
  const [chosePlay, setChosePlay] = useState(false);
  const [announce, setAnnounce] = useState("");
  const fills = useRef<(HTMLSpanElement | null)[]>([]);
  const frame = useRef<HTMLDivElement>(null);

  const clock = !!video && (!reduce || chosePlay);

  // Where the video is: its play state and the line (and phrase) on screen, read as one string so
  // React re-renders only when one of them changes, not on every frame.
  const subscribe = useCallback(
    (changed: () => void) => {
      if (!video) return () => {};
      let raf = 0;
      const tick = () => {
        changed();
        raf = requestAnimationFrame(tick);
      };
      const onPlay = () => {
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(tick);
      };
      const onStop = () => {
        cancelAnimationFrame(raf);
        changed();
      };
      const stops = ["pause", "ended", "seeked", "timeupdate", "emptied"] as const;
      video.addEventListener("play", onPlay);
      stops.forEach((e) => video.addEventListener(e, onStop));
      if (!video.paused) onPlay();
      return () => {
        cancelAnimationFrame(raf);
        video.removeEventListener("play", onPlay);
        stops.forEach((e) => video.removeEventListener(e, onStop));
      };
    },
    [video],
  );
  const snapshot = useSyncExternalStore(
    subscribe,
    () => {
      if (!video) return "none 0 0";
      const t = video.currentTime;
      const state: Playback = video.ended ? "ended" : video.paused ? "paused" : "playing";
      const at = lineAt(t);
      return `${state} ${at} ${phrasesAt(at, t)}`;
    },
    () => "none 0 0",
  );
  const [playbackRead, clockLine, clockPhrases] = snapshot.split(" ");
  const playback = playbackRead as Playback;

  const line = clock ? Number(clockLine) : stepLine;
  const shownPhrases = clock ? Number(clockPhrases) : FILM.lines[line].phrases.length;
  const current = FILM.lines[line];
  const section = current.section;

  useEffect(() => {
    onLine?.(line);
  }, [line, onLine]);

  // The bar's fills. While stepping, each section's share of lines read so far.
  useEffect(() => {
    if (clock) return;
    paintFills(fills.current, (s, i) => (i < section ? 1 : i > section ? 0 : (line - s.first + 1) / (s.end - s.first)));
  }, [clock, line, section]);

  // With the film, drawn straight from the video's clock on every frame while it plays (no re-render).
  useEffect(() => {
    if (!clock || !video) return;
    let raf = 0;
    const loop = () => {
      const t = video.ended ? FILM.length : video.currentTime;
      paintFills(fills.current, (s) => (t - s.from) / (s.to - s.from));
      if (!video.paused) raf = requestAnimationFrame(loop);
    };
    const start = () => {
      cancelAnimationFrame(raf);
      loop();
    };
    const events = ["play", "pause", "seeked", "timeupdate", "ended"] as const;
    events.forEach((e) => video.addEventListener(e, start));
    start();
    return () => {
      cancelAnimationFrame(raf);
      events.forEach((e) => video.removeEventListener(e, start));
    };
  }, [clock, video]);

  // The film stops while the hero is scrolled out of view (saves battery and data) and carries on
  // when it comes back, unless someone paused it.
  useEffect(() => {
    const el = frame.current?.closest("section");
    if (!clock || !video || !el) return;
    let stoppedHere = false;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting && !video.paused) {
          stoppedHere = true;
          video.pause();
        } else if (entry.isIntersecting && stoppedHere) {
          stoppedHere = false;
          video.play().catch(() => {});
        }
      },
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [clock, video]);

  const say = (i: number) => setAnnounce(`${FILM.sections[FILM.lines[i].section].label}: ${FILM.lines[i].text}`);

  const goTo = (i: number) => {
    if (clock && video) {
      // A hair past the line's start, so rounding never lands on the line before.
      seek(video, FILM.lines[i].start + 0.05);
      if (video.paused) video.play().catch(() => {});
    } else setStepLine(i);
    say(i);
  };

  const playPause = () => {
    if (!video) return;
    if (!clock) {
      // Starting from the stepper: the film picks up at the line on screen.
      seek(video, FILM.lines[stepLine].start + 0.05);
      setChosePlay(true);
      video.play().catch(() => {});
      return;
    }
    if (playback === "playing") video.pause();
    else {
      if (playback === "ended") seek(video, 0);
      video.play().catch(() => {});
    }
  };

  // The site's glide for in-page links: it moves focus there too, and jumps with reduced motion.
  const onContinue = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    void jumpTo(`#${continueTo}`);
  };

  const ended = line === LAST;
  const playLabel = !clock ? "Play the film" : playback === "playing" ? "Pause the film" : playback === "ended" ? "Replay the film" : "Play the film";
  const playIcon = clock && playback === "playing" ? "pause" : clock && playback === "ended" ? "replay" : "play";

  // Reduced motion: the words simply cross-fade, without blur or movement.
  const arrive = reduce
    ? { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 } }
    : {
        initial: { opacity: 0, filter: "blur(10px)", y: 14 },
        animate: { opacity: 1, filter: "blur(0px)", y: 0 },
        exit: { opacity: 0, filter: "blur(6px)", y: 0 },
      };
  const timing = { duration: reduce ? 0.2 : ARRIVE, ease: ease.out };

  return (
    <div ref={frame} className="on-picture text-white">
      {/* For screen readers: the heading and the whole script, in order. */}
      <h1 id="home-title" className="sr-only">
        {FILM.lines[0].text}
      </h1>
      <div className="sr-only">
        <h2>{FILM.title}</h2>
        <ol>
          {FILM.sections.map((s) => (
            <li key={s.id}>
              {s.label}
              <ul>
                {FILM.lines.slice(s.first, s.end).map((l) => (
                  <li key={l.start}>{l.text}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
      <p aria-live="polite" className="sr-only">
        {announce}
      </p>

      <div className="grid items-end gap-[clamp(20px,4vw,64px)] lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <div aria-hidden="true" className="min-w-0">
          {/* Two lines tall on phones, where the first label wraps; a one-line label sits on the lower. */}
          <p data-intro-el="tag" className="mb-3 flex h-10 items-end text-[0.8125rem] font-bold leading-5 uppercase tracking-[0.08em] text-orange sm:mb-4 sm:h-5">
            <AnimatePresence initial={false} mode="wait">
              <motion.span
                key={section}
                className="inline-block"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, transition: { duration: LEAVE, ease: ease.out } }}
                transition={{ duration: reduce ? 0.2 : 0.5, ease: ease.out }}
              >
                {FILM.sections[section].eyebrow}
              </motion.span>
            </AnimatePresence>
          </p>
          {/* One fixed box for every line, as tall as the longest one at this screen width (all of
              them are laid out, invisibly, in the same grid cell), so each line starts in the same
              place and the label above never moves. */}
          <div className="grid">
            {FILM.lines.map((l, i) => (
              <p key={l.start} className={`invisible col-start-1 row-start-1 ${lineType(l.text)}`}>
                {i === 0
                  ? HEADLINE.map((s) => <span key={s} className="block">{s}</span>)
                  : l.phrases.length > 0
                    ? l.phrases.map((p) => <span key={p.text} className="block">{p.text}</span>)
                    : l.text}
              </p>
            ))}
            <AnimatePresence initial={false} mode="wait">
            <motion.p
              key={line}
              initial={arrive.initial}
              animate={arrive.animate}
              exit={{ ...arrive.exit, transition: { duration: reduce ? 0.15 : LEAVE, ease: ease.out } }}
              transition={timing}
              className={`col-start-1 row-start-1 ${lineType(current.text)}`}
            >
              {line === 0 ? (
                // The first line is the hero's headline: HomeIntro blurs it in word by word. Each of
                // its short sentences starts a new line, as on Our Vision.
                HEADLINE.map((sentence) => (
                  <span key={sentence} className="block">
                    {sentence.split(" ").map((word, i) => (
                      <span key={i}>
                        {i > 0 && " "}
                        <span data-intro-el="word" className="inline-block">
                          <FilmText text={word} highlight={current.highlight} on={highlights} />
                        </span>
                      </span>
                    ))}
                  </span>
                ))
              ) : current.phrases.length > 0 ? (
                current.phrases.map((p, i) => (
                  <motion.span
                    key={p.text}
                    className="block"
                    initial={false}
                    animate={i < shownPhrases ? { opacity: 1, filter: "blur(0px)" } : { opacity: 0, filter: reduce ? "blur(0px)" : "blur(8px)" }}
                    transition={timing}
                  >
                    <FilmText text={p.text} highlight={current.highlight} on={highlights} />
                  </motion.span>
                ))
              ) : (
                <FilmText text={current.text} highlight={current.highlight} on={highlights} />
              )}
            </motion.p>
            </AnimatePresence>
          </div>
        </div>
        {/* On wide screens they end where the controls below them end. */}
        <div className="flex flex-wrap gap-3 pb-1 lg:justify-end">{actions}</div>
      </div>

      {/* The film's sections: each segment fills as the film plays, and jumps there when pressed. */}
      {/* On a phone the controls drop below the segments when there are too many to share a row. */}
      <div data-intro-el="tag" className="mt-[clamp(20px,3vw,36px)] flex flex-wrap items-center gap-x-2 gap-y-1 sm:gap-x-3">
        <div role="group" aria-label={`${FILM.title}: sections`} className="flex min-w-[140px] flex-1 gap-1.5 sm:gap-3">
          {FILM.sections.map((s, i) => (
            <button
              key={s.id}
              type="button"
              onClick={() => goTo(s.first)}
              aria-label={`${clock ? "Play from" : "Go to"} ${s.label}`}
              aria-current={i === section ? "step" : undefined}
              className="group flex h-11 min-w-0 flex-1 flex-col justify-center gap-2 rounded-sm text-left focus-visible:outline-white"
            >
              <span className="block h-[3px] w-full overflow-hidden rounded-full bg-white/30 transition-colors duration-150 group-hover:bg-white/45">
                <span
                  ref={(el) => {
                    fills.current[i] = el;
                  }}
                  // Empty until painted; paintFills sets the transform. (Not scale-x-0: Tailwind's scale
                  // utilities use the separate `scale` property, which would multiply with it.)
                  className="block h-full origin-left bg-white [transform:scaleX(0)]"
                />
              </span>
              <span
                className={`hidden truncate text-[0.8125rem] leading-none transition-colors duration-150 sm:block ${i === section ? "text-white" : "text-white/70 group-hover:text-white"}`}
              >
                {s.label}
              </span>
            </button>
          ))}
        </div>

        <div className="ml-auto flex shrink-0 items-center gap-1.5 sm:gap-2">
          {!clock && (
            <>
              <RoundButton label="Previous line" disabled={line === 0} onClick={() => goTo(line - 1)} icon="back" />
              <RoundButton label="Next line" disabled={line === LAST} onClick={() => goTo(line + 1)} icon="next" />
            </>
          )}
          {/* Only once the video can be shown (it never is during the first render on the server). */}
          {video && <RoundButton label={playLabel} onClick={playPause} icon={playIcon} />}
          <a
            href={`#${continueTo}`}
            onClick={onContinue}
            className={`ml-1 inline-flex h-11 items-center gap-1.5 whitespace-nowrap rounded-full px-3 text-[0.9375rem] font-bold no-underline transition-[color,background-color,scale] duration-300 ease-out active:scale-[0.97] focus-visible:outline-white sm:px-4 ${ended ? "bg-linen/95 text-hearth hover:bg-white hover:text-hearth" : "text-white hover:bg-white/10 hover:text-white"}`}
          >
            Continue
            <svg aria-hidden="true" viewBox="0 0 20 20" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M10 4v12M5 11l5 5 5-5" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  );
}

/** The headline's sentences ("150 acres." and so on), each on its own line. */
const HEADLINE = FILM.lines[0].text.split(/(?<=\.) /);

/**
 * The film's words: the site's display face, sized between the section and hero titles. Andy's long
 * sentences are a step smaller, so the tallest line doesn't push the block up over the view.
 */
function lineType(text: string) {
  const size = text.length > 100 ? "max-w-[30ch] text-[clamp(24px,2.5vw,37px)] leading-[1.12]" : "max-w-[24ch] text-[clamp(30px,3.1vw,46px)] leading-[1.06]";
  return `font-display font-semibold tracking-[-0.025em] text-balance ${size}`;
}

/** Moves the film to a moment (the video belongs to HeroVideo; this only drives it). */
function seek(video: HTMLVideoElement, t: number) {
  video.currentTime = t;
}

/** Sets each section's fill (0 to 1, clamped) without a re-render. */
function paintFills(els: (HTMLSpanElement | null)[], share: (s: (typeof FILM.sections)[number], i: number) => number) {
  FILM.sections.forEach((s, i) => {
    const el = els[i];
    if (el) el.style.transform = `scaleX(${Math.min(1, Math.max(0, share(s, i)))})`;
  });
}

const icons = {
  play: <path d="M6 3.5v13l10.5-6.5z" />,
  pause: <path d="M5.5 3.5h3v13h-3zM11.5 3.5h3v13h-3z" />,
  replay: <path d="M10 3.5a6.5 6.5 0 1 1-6.2 8.5l1.9-.6A4.5 4.5 0 1 0 10 5.5c-1.3 0-2.4.5-3.2 1.3L9 9H3V3l2.3 2.3A6.5 6.5 0 0 1 10 3.5Z" />,
  back: <path d="M12.5 4.5 7 10l5.5 5.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />,
  next: <path d="M7.5 4.5 13 10l-5.5 5.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />,
};

function RoundButton({ label, icon, onClick, disabled = false }: { label: string; icon: keyof typeof icons; onClick: () => void; disabled?: boolean }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      title={label}
      className="grid size-11 shrink-0 place-items-center rounded-full bg-hearth/65 text-white backdrop-blur-sm transition-[background-color,opacity,scale] duration-150 ease-out hover:bg-hearth/80 active:scale-[0.97] focus-visible:outline-white disabled:pointer-events-none disabled:opacity-40"
    >
      <svg aria-hidden="true" viewBox="0 0 20 20" className="size-5" fill="currentColor">
        {icons[icon]}
      </svg>
    </button>
  );
}

