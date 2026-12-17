// Uploads the prepared district hero videos to Vercel Blob at stable addresses:
// districts/<slug>.mp4 (the same store as the Home and Site Tour videos).
//
// Usage (from the repo root, after prepare.mjs):
//   node --env-file=.env.vercel.local scripts/district-videos/upload.mjs           (upload)
//   node --env-file=.env.vercel.local scripts/district-videos/upload.mjs --dry-run (show what would upload)
//   node --env-file=.env.vercel.local scripts/district-videos/upload.mjs wine-village (only the districts named)
//
// Credentials: see the top of scripts/tour-videos/upload.mjs.
// Prints the value to use for NEXT_PUBLIC_DISTRICT_VIDEO_BASE_URL.
import { createReadStream, existsSync, readdirSync, statSync } from "node:fs";
import { put } from "@vercel/blob";

// Every clip prepare.mjs has made.
const dir = "public/local-video/districts";
const slugs = existsSync(dir) ? readdirSync(dir).filter((f) => f.endsWith(".mp4")).map((f) => f.slice(0, -4)) : [];
if (!slugs.length) { console.error(`No clips in ${dir}. Run scripts/district-videos/prepare.mjs first.`); process.exit(1); }
const dryRun = process.argv.includes("--dry-run");
const only = process.argv.slice(2).filter((a) => !a.startsWith("--"));
for (const s of only) if (!slugs.includes(s)) { console.error(`No prepared clip for "${s}" in ${dir}.`); process.exit(1); }

let base = "";
for (const slug of slugs) {
  if (only.length && !only.includes(slug)) continue;
  const file = `${dir}/${slug}.mp4`;
  const mb = (statSync(file).size / 1e6).toFixed(1);
  if (dryRun) { console.log(`would upload districts/${slug}.mp4 (${mb} MB)`); continue; }
  if (!(process.env.BLOB_STORE_ID && process.env.VERCEL_OIDC_TOKEN) && !process.env.BLOB_READ_WRITE_TOKEN) {
    console.error("No Blob credentials found. See the top of scripts/tour-videos/upload.mjs.");
    process.exit(1);
  }
  const blob = await put(`districts/${slug}.mp4`, createReadStream(file), {
    access: "public",
    addRandomSuffix: false,        // keep a stable, predictable address
    allowOverwrite: true,          // re-running replaces the clip in place
    contentType: "video/mp4",
    cacheControlMaxAge: 60 * 60 * 24 * 30,
    multipart: true,
  });
  console.log(`uploaded  districts/${slug}.mp4  ${mb} MB`);
  base = blob.url.slice(0, blob.url.lastIndexOf("/"));
}
if (base) console.log(`\nSet this in Vercel (Settings > Environment Variables) and, if you like, .env.local:\nNEXT_PUBLIC_DISTRICT_VIDEO_BASE_URL=${base}`);
