// Prepares the Site Tour videos for the web.
//
// Ground tours ("drive", "walk"): copies each original phone clip without re-encoding, removes the
// audio track (phone audio can carry private conversation and road noise), ends the clip early
// where a tour has "trimEnd" (seconds), and moves the index to the front of the file
// ("faststart") so playback can begin before the whole file downloads.
//
// Aerial tours ("flight", the "From above" clips): the drone originals are 4K HEVC at about
// 100 Mb/s, far too heavy for the web. Each one is cut to clipStart–clipEnd, converted to H.264 at
// 1080p (at most 3.5 Mb/s) with a keyframe every second (so seeking and the Show districts switch land quickly), with
// no audio and faststart. A tour with "districtsSource" also gets its districts version (a render
// from scripts/drone-districts, already cut to the same span) as "districtsVideo". The poster
// frame at "posterTime" is saved to public/tour/posters/ (committed).
//
// Usage (from the repo root):
//   node scripts/tour-videos/prepare.mjs --source "<folder with the original VID_*.mp4 files>"
//   node scripts/tour-videos/prepare.mjs --kind flight          (aerial clips only, from drone-videos/)
// Options: --kind drive|walk|flight, --drone "<folder>" (default drone-videos), --out "<folder>"
// Output: .tour-videos/<video>.mp4  (git-ignored; uploaded by upload.mjs)
//
// ffmpeg comes from the ffmpeg-static dev dependency, or set FFMPEG_PATH to use your own.
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";

const args = process.argv.slice(2);
const flag = (name) => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : undefined; };
const source = flag("--source") || process.env.TOUR_VIDEO_SOURCE;
const droneDir = flag("--drone") || "drone-videos";
const outDir = flag("--out") || ".tour-videos";
const kind = flag("--kind");

let ffmpeg = process.env.FFMPEG_PATH;
if (!ffmpeg) {
  try { ffmpeg = createRequire(import.meta.url)("ffmpeg-static"); }
  catch { console.error("ffmpeg not found. Run: npm install --save-dev ffmpeg-static (or set FFMPEG_PATH)."); process.exit(1); }
}

const tours = JSON.parse(readFileSync("data/tours.json", "utf8")).tours.filter((t) => !kind || t.kind === kind);
const needsSource = tours.some((t) => t.kind !== "flight");
if (needsSource && (!source || !existsSync(source))) {
  console.error('Pass the folder that holds the original phone clips: --source "<folder>" (or --kind flight for the aerial clips only)');
  process.exit(1);
}
mkdirSync(outDir, { recursive: true });

const ffrun = (args) => spawnSync(ffmpeg, ["-v", "error", "-y", ...args], { stdio: "inherit" }).status === 0;

/** 1080p H.264 capped at 3.5 Mb/s (the home hero rate), a keyframe every second, no audio, index at the front. */
const webVideo = (src, out, start, length) =>
  ffrun(["-ss", String(start), "-i", src, "-t", String(length), "-map", "0:v:0", "-an",
    "-vf", "scale=-2:1080:flags=lanczos", "-c:v", "libx264", "-preset", "slow", "-crf", "23", "-maxrate", "3.5M", "-bufsize", "7M",
    "-profile:v", "high", "-pix_fmt", "yuv420p", "-g", "30", "-keyint_min", "30", "-sc_threshold", "0",
    "-movflags", "+faststart", out]);

let total = 0, missing = 0, done = 0;
const report = (label, out) => {
  const mb = statSync(out).size / 1e6; total += mb;
  console.log(`ok  ${label.padEnd(4)} ${path.basename(out).padEnd(36)} ${mb.toFixed(1)} MB`);
};
for (const t of tours) {
  const label = `${t.kind === "flight" ? "A" : ""}${t.order}`;
  if (t.kind === "flight") {
    const src = path.join(droneDir, t.sourceFile);
    if (!existsSync(src)) { console.warn(`MISSING  ${src}  (aerial ${t.order}: ${t.id})`); missing++; continue; }
    const out = path.join(outDir, t.video);
    if (!webVideo(src, out, t.clipStart ?? 0, (t.clipEnd ?? t.duration) - (t.clipStart ?? 0))) { console.error(`FAILED   ${t.id}`); process.exit(1); }
    report(label, out);
    if (t.districtsSource) {
      const dsrc = path.join(droneDir, t.districtsSource);
      if (!existsSync(dsrc)) { console.warn(`MISSING  ${dsrc}  (districts version of ${t.id})`); missing++; continue; }
      const dout = path.join(outDir, t.districtsVideo);
      if (!webVideo(dsrc, dout, 0, t.duration)) { console.error(`FAILED   ${t.id} (districts)`); process.exit(1); }
      report(label, dout);
    }
    // Poster: the frame at posterTime, at most 1280 px wide.
    mkdirSync("public/tour/posters", { recursive: true });
    if (!ffrun(["-ss", String(t.posterTime ?? 0), "-i", out, "-frames:v", "1", "-vf", "scale=1280:-2", "-q:v", "3", path.join("public", t.poster)])) {
      console.error(`FAILED   poster for ${t.id}`); process.exit(1);
    }
    done++;
    continue;
  }
  const src = path.join(source, t.sourceFile);
  const out = path.join(outDir, t.video);
  if (!existsSync(src)) { console.warn(`MISSING  ${t.sourceFile}  (tour ${t.order}: ${t.id})`); missing++; continue; }
  const trim = t.trimEnd ? ["-t", String(t.trimEnd)] : [];
  if (!ffrun(["-i", src, ...trim, "-map", "0:v:0", "-c:v", "copy", "-an", "-movflags", "+faststart", out])) {
    console.error(`FAILED   ${t.id}`); process.exit(1);
  }
  report(label, out);
  done++;
}
console.log(`\n${done} of ${tours.length} clips ready in ${outDir}/ (${total.toFixed(0)} MB).`);
if (missing) process.exit(1);
