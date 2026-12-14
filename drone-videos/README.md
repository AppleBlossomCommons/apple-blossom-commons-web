# Drone videos (originals)

Put Andy's original aerial drone videos here. Nothing in this folder except this
README is committed to Git: video files are too large for the repo, and the project
rule is "never commit video to this repo". Keep a backup of the originals elsewhere too.

## In use

| File | Where | Part shown |
|---|---|---|
| `DJI_0147.MP4` | Home hero film, The vision (lake and valley) | 0:29.5–0:39.1 |
| `DJI_0200.MP4` | Home hero film, Inspired by Nature (vineyard) | 0:01.2–0:05.2 |
| `DJI_0185.MP4` | Home hero film, Inspired by Nature (hills) | 0:59.5–1:03.5 |
| `DJI_0186.MP4` | Home hero film, Guided by Humanity (open land, town, lake) | 0:01.2–0:09.4 |
| `DJI_0152.MP4` | Home hero film, Empowered by Technology (hospital campus) | 0:09.5–0:14.5 |
| `DJI_0198.MP4` | Home hero film, Empowered by Technology (open slope) | 0:28–0:33 |
| `DJI_0152.MP4` | Home hero film, For generations (lake, held at the end) | 0:44–0:55.8 |
| `districts/DJI_0171_districts_6-13s_33-42s.mp4` | Summit Recreation Park hero | whole clip (already cut) |
| `DJI_0150.MP4` | Home, "Close to what matters most" (`public/images/home/nearby-hospital.jpg`) | still at 0:24, cropped on the hospital |
| `DJI_0151.MP4` | Home, "A vision, not a finished development" (`public/images/home/vision-land-today.jpg`) | still at 0:18 |

## Home hero clip

Andy picked 0147, 0152, 0185, 0186, 0192, 0198 and 0200 on Dec 14, 2026 ("especially 152"), without timestamps; the moments above are ours. 0192 is not used: its usable moments are mostly parking lots.

1. `node scripts/home-video/prepare.mjs` cuts the sections, slows them to 80% (baked into the file), joins them with 1.5-second crossfades (placed just outside each section, so it plays in full), converts the result to web video (H.264,
   1080p, no audio) at `public/local-video/home-hero.mp4` (git-ignored, served by the dev
   server), and saves its first frame to `public/images/home/hero-still.jpg` (committed).
   To change the parts shown, edit `CLIPS` at the top of that script.
2. `node --env-file=.env.vercel.local scripts/home-video/upload.mjs` puts the clip on Vercel
   Blob and prints `NEXT_PUBLIC_HOME_VIDEO_URL`. Add that in Vercel's environment variables.
   Until then the live site shows the still image only.

## Labeled versions

`scripts/drone-labels/` is a small local tool for adding district labels to these videos
(see its README). Labeled renders are written to `drone-videos/labeled/`.

## District videos

`scripts/drone-districts/` turns a clip into a video with the masterplan districts painted on the
ground, following the camera (see its README). Renders are written to `drone-videos/districts/`.

## District hero clips

1. `node scripts/district-videos/prepare.mjs` converts each clip listed in `VIDEOS` (top of the
   script) to web video at `public/local-video/districts/<slug>.mp4` (git-ignored) and saves its
   first frame to `public/images/districts/<slug>-still.jpg` (committed). To add a district, add it
   to `VIDEOS` and to the still list in `lib/district-video.ts`.
2. `node --env-file=.env.vercel.local scripts/district-videos/upload.mjs` puts the clips on Vercel
   Blob and prints `NEXT_PUBLIC_DISTRICT_VIDEO_BASE_URL`. Add that in Vercel's environment variables.
   Until then the live site shows the still image only.
