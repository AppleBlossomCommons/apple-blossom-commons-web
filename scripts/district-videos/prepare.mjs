// Prepares the district hero videos for the web.
// Each entry in VIDEOS is an already-cut clip (usually a district render from
// scripts/drone-districts). This re-encodes it as H.264 at 1080p, removes any audio, and moves the
// file index to the front ("faststart") so playback can begin before the whole file downloads.
// It also saves the first frame as the still image (poster, the transition image, and what people
// see with reduced motion on), which is committed with the site.
//
// Usage (from the repo root):
//   node scripts/district-videos/prepare.mjs                 (every district)
//   node scripts/district-videos/prepare.mjs wine-village    (only the districts named)
// Output, per district:
//   public/local-video/districts/<slug>.mp4      (git-ignored; served by the dev server, uploaded by upload.mjs)
//   public/images/districts/<slug>-still.jpg     (committed)
//
// ffmpeg comes from the ffmpeg-static dev dependency, or set FFMPEG_PATH to use your own.
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, statSync } from "node:fs";
import { createRequire } from "node:module";

/** District slug → source clip in drone-videos/. Add a district here and to lib/district-video.ts. */
export const VIDEOS = {
  // Owner choice, Dec 2, 2026: DJI_0171 with the districts painted on, 0:06–0:13 and 0:33–0:42.
  // Dec 18, 2026 (owner): brighter fill and no floating name label, as on the Wine Village. Each half
  // rendered from scripts/drone-districts/projects/DJI_0171.json with --opacity 0.78 --no-labels
  // (--start 6 --end 13; and --start 33 --end 42 --reveal 0 --fade 0 --hide 3.3 --hide-fade 0.6, so the
  // ball fields show at the end), each with --out ..._bright.mp4, then joined with ffmpeg xfade (fade, 1 s, offset 6.01).
  "summit-recreation-park": "drone-videos/districts/DJI_0171_districts_6-13s_33-42s_bright.mp4",
  // Owner choice, Dec 9, 2026: DJI_0151 0:03–0:12, 1 s crossfade, DJI_0188 0:00–0:12, Residence painted on
  // (scripts/drone-districts/projects/apple-blossom-residence.json, rendered with --drawn abr).
  // Dec 18, 2026 (owner): brighter fill and no floating name label, as on the Wine Village, and the
  // color fades out over the last 2 s so the hero photos can take over. Each half rendered with
  // --drawn abr --opacity 0.78 --no-labels (DJI_0151: --video drone-videos/DJI_0151.MP4 --start 3 --end 12;
  // DJI_0188: --video drone-videos/DJI_0188.MP4 --start 0 --end 12 --reveal 0 --fade 0 --hide 10 --hide-fade 2),
  // each with --out ..._bright.mp4, then joined with ffmpeg xfade (fade, 1 s, offset 8.009).
  // Dec 19, 2026 (Andy, via owner): show the masterplan's green edge and lawns, not grey only. Same renders
  // with --zones abr added, each with --out ..._green.mp4, joined the same way.
  "apple-blossom-residence": "drone-videos/districts/ABR_districts_0151-3-12s_0188-0-12s_green.mp4",
  // Owner choice, Dec 9, 2026: DJI_0176 0:30–0:45, Hotel painted on
  // (scripts/drone-districts/projects/grand-orchard-hotel.json, rendered with --start 30 --end 45.1
  // --drawn hotel --hide 13.1 --hide-fade 2: hand-drawn edge along S Apple Blossom Dr, fades out over the last 2 s).
  // Dec 18, 2026 (owner): brighter fill and no floating name label, as on the Wine Village:
  // add --opacity 0.78 --no-labels --out drone-videos/districts/DJI_0176_districts_30-45s_bright.mp4
  "grand-orchard-hotel": "drone-videos/districts/DJI_0176_districts_30-45s_bright.mp4",
  // Owner choice, Dec 12, 2026: DJI_0173 0:36–0:51, Wine Village painted on
  // (scripts/drone-districts/projects/wine-village.json, rendered with --start 35.95 --end 51.05
  // --drawn wine --hide 13.1 --hide-fade 2: hand-drawn edges, fades out over the last 2 s).
  // Dec 15, 2026 (owner): brighter fill and no floating name label, since the hero title names it:
  // add --opacity 0.78 --no-labels --out drone-videos/districts/DJI_0173_districts_36-51s_bright.mp4
  "wine-village": "drone-videos/districts/DJI_0173_districts_36-51s_bright.mp4",
  // Owner choice, Dec 17, 2026: DJI_0186 0:17–0:32, Wellness District painted on, Wine Village style
  // (scripts/drone-districts/projects/wellness-district.json, rendered with --start 16.95 --end 32.05
  // --drawn wellness --hide 9 --hide-fade 2 --opacity 0.78 --no-labels
  // --out drone-videos/districts/DJI_0186_districts_17-32s.mp4). Owner, Dec 17: the fade-out starts at 9 s
  // (fully gone at 11 s). Road-side nodes moved onto the S Apple Blossom Dr curb on every keyframe.
  "wellness-district": "drone-videos/districts/DJI_0186_districts_17-32s.mp4",
  // Owner choice, Dec 18, 2026: DJI_0192 0:18–0:33, Orchard Preserve painted on, Wine Village style but
  // brighter, since the Preserve sits far off on the hillside (owner: "bright and obvious")
  // (scripts/drone-districts/projects/orchard-preserve.json, plan shapes, rendered with --start 17.95 --end 33.05
  // --opacity 0.85 --no-labels --hide 13.1 --hide-fade 2 --keyframes 17.95,22.95 --track-near preserve
  // --out drone-videos/districts/DJI_0192_districts_18-33s.mp4). The keyframes at 27.95 s and 32.95 s are left out:
  // they have one point on the Preserve hillside, so the shape lifted off the slope; tracking the hillside itself carries on instead.
  "orchard-preserve": "drone-videos/districts/DJI_0192_districts_18-33s.mp4",
  // Owner choice, Dec 19, 2026: DJI_0147 0:00–0:15, Discovery Commons painted on, "bright and obvious"
  // (scripts/drone-districts/projects/discovery-commons.json, plan shapes, rendered with --start 0 --end 15.05
  // --opacity 0.85 --saturation 0.6 --lightness 0.62 --edge 3 --no-labels --hide 13.1 --hide-fade 2 --keyframes 0
  // --out drone-videos/districts/DJI_0147_districts_0-15s.mp4). The masterplan's pale lavender read as grey on the
  // dry grass, so the render deepens it (same hue) and draws a thicker edge. Only the keyframe at 0 s is used: it is
  // the only one with a point near the district's east end, so with the later ones (5, 10, 15 s, all their points
  // further west) the east end sloped down into the hillside. Tracking from 0 s still lands on their west points.
  "discovery-commons": "drone-videos/districts/DJI_0147_districts_0-15s.mp4",
  // Owner choice, Dec 20, 2026: DJI_0173 0:00–0:15, Harvest Crossing painted on, "bright and obvious"
  // (scripts/drone-districts/projects/harvest-crossing.json, plan shapes, rendered with --districts harvest
  // --start 0 --end 15.05 --opacity 0.85 --saturation 0.85 --lightness 0.55 --edge 3 --no-labels --hide 13.1
  // --hide-fade 2 --keyframes 0,15 --out drone-videos/districts/DJI_0173_harvest_0-15s.mp4). The masterplan's pale
  // tan matched the dry grass, so the render deepens it to amber (same hue). The tracer's keyframes have Heritage
  // Grove ticked, so --districts picks Harvest Crossing. Owner, Dec 20: the keyframe at 10 s made the near (west)
  // half swell from about 3 s to the end and spill onto Isenhart Rd, so only 0 s and 15 s are used. With 5 s added,
  // the west tip touched the road's edge around 7.5 s.
  "harvest-crossing": "drone-videos/districts/DJI_0173_harvest_0-15s.mp4",
  // Owner choice, Dec 21, 2026: DJI_0173 0:20–0:35, Heritage Grove painted on, "bright and obvious"
  // (scripts/drone-districts/projects/heritage-grove.json, rendered with --start 19.95 --end 35 --drawn heritage
  // --opacity 0.85 --saturation 0.85 --lightness 0.55 --edge 3 --no-labels --hide 13.1 --hide-fade 2
  // --track-near heritage --track-margin 10 --out drone-videos/districts/DJI_0173_heritage_20-35s.mp4). The masterplan's
  // pale yellow matched the dry grass, so the render deepens it (same hue). The hand-drawn shape follows the road, where
  // the plan's own edge is jagged. The project's keyframe at 29.96 s was adjusted in the repo: its points were all far
  // away, so the near edge swelled; it now uses the tracked ground with the road edge traced in the tracer.
  "heritage-grove": "drone-videos/districts/DJI_0173_heritage_20-35s.mp4",
};
export const videoOut = (slug) => `public/local-video/districts/${slug}.mp4`;
const stillOut = (slug) => `public/images/districts/${slug}-still.jpg`;

let ffmpeg = process.env.FFMPEG_PATH;
if (!ffmpeg) {
  try { ffmpeg = createRequire(import.meta.url)("ffmpeg-static"); }
  catch { console.error("ffmpeg not found. Run: npm install --save-dev ffmpeg-static (or set FFMPEG_PATH)."); process.exit(1); }
}
const run = (args) => {
  const r = spawnSync(ffmpeg, ["-v", "error", "-y", ...args], { stdio: "inherit" });
  if (r.status !== 0) process.exit(1);
};
mkdirSync("public/local-video/districts", { recursive: true });
mkdirSync("public/images/districts", { recursive: true });

const only = process.argv.slice(2);
for (const [slug, source] of Object.entries(VIDEOS)) {
  if (only.length && !only.includes(slug)) continue;
  if (!existsSync(source)) {
    console.error(`Missing ${source}. Put the clip in drone-videos/.`);
    process.exit(1);
  }
  const video = videoOut(slug);
  const still = stillOut(slug);
  run(["-i", source, "-vf", "scale=1920:-2,format=yuv420p", "-an",
    "-c:v", "libx264", "-preset", "slow", "-crf", "27",
    "-profile:v", "high", "-pix_fmt", "yuv420p", "-movflags", "+faststart", video]);
  run(["-i", video, "-frames:v", "1", "-q:v", "4", still]);
  for (const f of [video, still]) console.log(`ok  ${f.padEnd(52)} ${(statSync(f).size / 1e6).toFixed(1)} MB`);
}
