// Prepares the Home hero drone film for the web.
// Cuts each section in CLIPS out of Andy's original drone videos, slows it to 80% (baked into the
// file, so the film's own clock is what visitors see), joins the sections in order with a
// crossfade (placed just outside each section's window, so the window itself plays in full),
// re-encodes the result as H.264 at 1080p (the DJI originals are 4K HEVC, which many browsers
// can't play), removes any audio, and moves the file index to the front ("faststart") so
// playback can begin before the whole file downloads. It also saves the first frame as the still
// image (poster, and what people see with reduced motion on), which is committed with the site.
//
// Usage (from the repo root):
//   node scripts/home-video/prepare.mjs
// Output:
//   public/local-video/home-hero.mp4   (git-ignored; served by the dev server, uploaded by upload.mjs)
//   public/images/home/hero-still.jpg  (committed)
//
// ffmpeg comes from the ffmpeg-static dev dependency, or set FFMPEG_PATH to use your own.
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, statSync } from "node:fs";
import { createRequire } from "node:module";

/**
 * The sections of Andy's drone footage shown on Home, in order, in seconds of the original clip
 * (Dec 14, 2026: Andy picked 0147, 0152, 0185, 0186, 0192, 0198 and 0200, "especially 152", with
 * no timestamps; the moments are ours). 0192 is left out: its usable moments are mostly parking lots.
 *
 * Timed to the revised script of the one-minute vision film (Claude outputs/home-vision-film-
 * proposal-2026-12-14.md, Dec 14, 2026): each shot change falls on a line change, at the middle of
 * its crossfade. Re-timed Dec 15, 2026, when "Honor those who have shaped Chelan…" moved from
 * Belonging to Why Chelan? (owner): it gets its own shot of the lake and town, and the closing shot is
 * 6 s shorter. Later that day "Beauty and dignity…" was cut and its time went to the three photo
 * lines before it (owner). On screen the cuts land at 0:11, 0:17, 0:27, 0:33, 0:42.5, 0:49 and 0:56; the film still
 * runs 67.5 s. A window of w seconds here plays for w / 0.8 + 1.5 seconds between cuts (0.75 at
 * either end of the film).
 */
export const CLIPS = [
  { source: "drone-videos/DJI_0147.MP4", start: 29.5, end: 37.7 }, // The vision: lake and valley, wide (cover lines)
  { source: "drone-videos/DJI_0200.MP4", start: 1.2, end: 4.8 }, // The vision: vineyard rows under the hills (the three slogans)
  { source: "drone-videos/DJI_0185.MP4", start: 58.8, end: 65.6 }, // Why Chelan?: golden hills, low sun
  { source: "drone-videos/DJI_0147.MP4", start: 40, end: 43.6 }, // Why Chelan?: the lake and the town of Chelan, wide ("Honor those who have shaped Chelan…")
  { source: "drone-videos/DJI_0186.MP4", start: 1.2, end: 7.6 }, // Independence: open land, town and lake beyond
  { source: "drone-videos/DJI_0152.MP4", start: 10, end: 14 }, // Independence: the hospital campus (care close to home)
  { source: "drone-videos/DJI_0198.MP4", start: 27, end: 31.4 }, // Independence: the open slope beside it (getting around)
  { source: "drone-videos/DJI_0152.MP4", start: 47.2, end: 55.8 }, // Belonging, Our legacy: open land, lake and mountains beyond (held at the end)
];
/** Playback speed, baked into the file (owner request, Dec 13, 2026: a little slower than filmed). */
const SPEED = 0.8;
/** Length of each crossfade between sections, in seconds of the original clips (1.5 s on screen). */
const FADE = 1.2;
export const VIDEO_OUT = "public/local-video/home-hero.mp4";
const STILL_OUT = "public/images/home/hero-still.jpg";

for (const c of CLIPS) {
  if (!existsSync(c.source)) {
    console.error(`Missing ${c.source}. Put the original drone video in drone-videos/.`);
    process.exit(1);
  }
}
let ffmpeg = process.env.FFMPEG_PATH;
if (!ffmpeg) {
  try { ffmpeg = createRequire(import.meta.url)("ffmpeg-static"); }
  catch { console.error("ffmpeg not found. Run: npm install --save-dev ffmpeg-static (or set FFMPEG_PATH)."); process.exit(1); }
}
const run = (args) => {
  const r = spawnSync(ffmpeg, ["-v", "error", "-y", ...args], { stdio: "inherit" });
  if (r.status !== 0) process.exit(1);
};
mkdirSync("public/local-video", { recursive: true });
mkdirSync("public/images/home", { recursive: true });

// Each section is cut a little wider than its window: the crossfade into it ends at its start, and
// the crossfade out of it begins at its end, so every window plays in full with no fade over it.
const cuts = CLIPS.map((c, i) => {
  const start = i > 0 ? Math.max(0, c.start - FADE) : c.start;
  const end = i < CLIPS.length - 1 ? c.end + FADE : c.end;
  return { source: c.source, start, length: end - start };
});
// One input per section, each cut to its (padded) start and length.
const inputs = cuts.flatMap((c) => ["-ss", c.start.toFixed(3), "-t", c.length.toFixed(3), "-i", c.source]);
// Bring every section to the same size and clock, slow it down, then chain crossfades. Slowing
// 29.97 fps footage to 80% gives exactly 23.976 fps, so every original frame is kept, none doubled.
// Each fade starts one fade-length before the end of everything joined so far (on-screen seconds).
const prep = `scale=1920:-2,setpts=(PTS-STARTPTS)/${SPEED},fps=24000/1001,format=yuv420p`;
const fade = FADE / SPEED;
const parts = cuts.map((_, i) => `[${i}:v]${prep}[s${i}]`);
let last = "s0";
let length = cuts[0].length / SPEED;
const starts = [0];
for (let i = 1; i < cuts.length; i++) {
  const out = i === cuts.length - 1 ? "out" : `x${i}`;
  parts.push(`[${last}][s${i}]xfade=transition=fade:duration=${fade.toFixed(3)}:offset=${(length - fade).toFixed(3)}[${out}]`);
  starts.push(length);
  length += cuts[i].length / SPEED - fade;
  last = out;
}
if (CLIPS.length === 1) parts.push("[s0]null[out]");

run([...inputs, "-filter_complex", parts.join(";"), "-map", "[out]", "-an",
  "-c:v", "libx264", "-preset", "slow", "-crf", "28", "-maxrate", "3.5M", "-bufsize", "7M",
  "-profile:v", "high", "-pix_fmt", "yuv420p", "-movflags", "+faststart", VIDEO_OUT]);
run(["-i", VIDEO_OUT, "-frames:v", "1", "-q:v", "4", STILL_OUT]);

for (const f of [VIDEO_OUT, STILL_OUT]) console.log(`ok  ${f.padEnd(36)} ${(statSync(f).size / 1e6).toFixed(1)} MB`);
console.log(`length ${length.toFixed(1)} s on screen`);
// Where each section is fully in view, in on-screen seconds (for timing the film's words).
CLIPS.forEach((c, i) => {
  const from = i === 0 ? 0 : starts[i];
  const to = i === CLIPS.length - 1 ? length : starts[i + 1] - fade;
  console.log(`  ${from.toFixed(1).padStart(5)}–${to.toFixed(1).padEnd(5)} ${c.source.replace("drone-videos/", "")} ${c.start}–${c.end}`);
});
