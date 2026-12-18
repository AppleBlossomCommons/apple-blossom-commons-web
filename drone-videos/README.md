# Drone videos (originals)

Put Andy's original aerial drone videos here. Nothing in this folder except this
README is committed to Git: video files are too large for the repo, and the project
rule is "never commit video to this repo". Keep a backup of the originals elsewhere too.

## In use

| File | Where | Part shown |
|---|---|---|
| `DJI_0147.MP4` | Home hero film, The vision (lake and valley) | 0:29.5–0:37.7 |
| `DJI_0200.MP4` | Home hero film, The vision (vineyard, under the slogans) | 0:01.2–0:04.8 |
| `DJI_0185.MP4` | Home hero film, Why Chelan? (hills) | 0:58.8–1:05.6 |
| `DJI_0186.MP4` | Home hero film, Independence (open land, town, lake) | 0:01.2–0:05.6 |
| `DJI_0152.MP4` | Home hero film, Independence (hospital campus) | 0:10–0:12.8 |
| `DJI_0198.MP4` | Home hero film, Independence (open slope) | 0:27–0:34.6 |
| `DJI_0152.MP4` | Home hero film, Belonging and Our legacy (lake, held at the end) | 0:42.4–0:55.8 |
| `districts/DJI_0171_districts_6-13s_33-42s_bright.mp4` | Summit Recreation Park hero | whole clip (already cut) |
| `DJI_0150.MP4` | Our Vision, "Close to what matters most" (`public/images/home/nearby-hospital.jpg`) | still at 0:24, whole frame at 16:9 |
| `DJI_0194.MP4` | Our Vision, "Close to what matters most" (`public/images/home/nearby-cvch.jpg`) | still at 0:38, 16:9, the right part of the frame (the CVCH clinic) |
| `DJI_0166.MP4` | Our Vision, "Close to what matters most" (`public/images/home/nearby-walmart.jpg`) | still at 0:43, 16:9, the upper left of the frame (Walmart Supercenter) |
| `DJI_0151.MP4` | Home, "A vision, not a finished development" (`public/images/home/vision-land-today.jpg`) | still at 0:18 |
| `DJI_0155.MP4` | Partner with Us hero (`public/images/partners/partners-hero-land.jpg`) | still at 0:28, 2400px wide |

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
