# Drone videos (originals)

Put Andy's original aerial drone videos here. Nothing in this folder except this
README is committed to Git: video files are too large for the repo, and the project
rule is "never commit video to this repo". Keep a backup of the originals elsewhere too.

## In use

| File | Where | Part shown |
|---|---|---|
| `DJI_0150.MP4` | Home hero, 1st section | 0:12–0:17 |
| `DJI_0151.MP4` | Home hero, 2nd section | 0:11–0:16 |
| `DJI_0197.MP4` | Home hero, 3rd section | 0:18–0:23 |
| `districts/DJI_0171_districts_6-13s_33-42s.mp4` | Summit Recreation Park hero | whole clip (already cut) |
| `DJI_0150.MP4` | Home, "Close to what matters most" (`public/images/home/nearby-hospital.jpg`) | still at 0:24, cropped on the hospital |
| `DJI_0151.MP4` | Home, "A vision, not a finished development" (`public/images/home/vision-land-today.jpg`) | still at 0:18 |

## Home hero clip

1. `node scripts/home-video/prepare.mjs` cuts the sections, joins them with 1.2-second crossfades (placed just outside each section, so it plays in full), converts the result to web video (H.264,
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
