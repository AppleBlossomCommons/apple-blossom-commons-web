# Drone district videos

Makes a drone video in which the masterplan districts are painted on the ground and stay
in place as the drone flies. It is a working tool, not part of the website: nothing here is deployed.

It has two parts:

1. **Drone district tracer** (a page in Claude: https://claude.ai/artifact/RDYowtVh9kMDpP3WJJVUVV).
   You pick frames of a clip and match points between the frame and the masterplan aerial.
   Each matched frame becomes a **keyframe**. Save the work with **Save… > Project file**.
2. **`render.py`** (this folder) reads that project file and the original clip and writes the
   finished video.

## Making a video

1. Put the original clip in `drone-videos/` (git-ignored, see `drone-videos/README.md`).
2. In the tracer, open the clip and add a keyframe every 3–6 seconds over the part you want:
   - Press **Use this frame**, switch to **Match to plan** and match at least 4 points (6–8 is better).
   - On the next frame, press **Copy points from the previous frame** and drag the dots on the
     frame onto the same spots.
   - Press **Add to this frame** on at least one keyframe, with the districts you want in the video ticked.
     Those are the districts the video draws.
   - Add more keyframes where the drone turns quickly.
3. Save the project file into `scripts/drone-districts/projects/` (for example `DJI_0155.json`).
   These files are small and are committed, so the work is kept.
4. Render. From the repo root, with the Python set up for the label tool:

   ```bash
   scripts/drone-labels/.venv/bin/python scripts/drone-districts/render.py scripts/drone-districts/projects/DJI_0155.json --start 0 --end 31
   ```

   The result goes to `drone-videos/districts/DJI_0155_districts_0-31s.mp4` (git-ignored).
   A 31-second clip takes about two minutes.

## Options

| Option | What it does |
|---|---|
| `--start`, `--end` | Part of the clip to render, in seconds |
| `--districts wine,discovery` | Draw these districts instead of the ones on your keyframes |
| `--reveal 2 --fade 1.5` | Districts start fading in 2 s into the render, over 1.5 s |
| `--hide 3.3 --hide-fade 0.6` | Districts start fading out 3.3 s into the render, over 0.6 s (the Summit hero uses this to show the ball fields at the end) |
| `--opacity 0.5` | Fill strength, 0–1 (the Wine Village hero uses 0.78) |
| `--saturation 0.6 --lightness 0.62` | Deepen a pale district color for the video, keeping its hue (0–1 each). The Discovery Commons hero uses these, since the masterplan's pale lavender reads as grey on dry grass |
| `--edge 3` | Edge line, this many times the usual width (the Discovery Commons hero uses 3) |
| `--no-labels` | Leave out the floating district name labels (the Wine Village hero, since its title names the district) |
| `--width 1920` | Output width; height follows the clip |
| `--keyframes 17.95,22.95` | Use only the keyframes at these times. Leave out a keyframe whose points put far land in the wrong place (all its points near the camera), and tracking carries on from the others. The Orchard Preserve hero (DJI_0192) uses the first two of its four. The Discovery Commons hero (DJI_0147) uses only the one at 0 s: the later ones had no point near the district's east end, so that end sloped down. Each keyframe should have a point near every end of the districts it draws |
| `--track-near preserve` | Track the ground on and around these districts only, instead of the whole site. For a district on a far hillside, which moves differently on screen from the near ground. `--track-margin 40` sets how far around them (px at 960 wide). The Orchard Preserve hero uses it |
| `--zones abr` | Also paint these districts' areas in other colors (or `all`), as on the masterplan: the Residence's green edge and lawns, Summit's park and pond, Heritage Grove's lawns, the Preserve's meadow. Shapes from `zones` in `data/district-geometry-v1.json`, colors from `data/districts.json`. They stay inside the district's edge, hand-drawn ones included. The Apple Blossom Residence hero uses it |
| `--previews 3.5,14,28` | Also save stills at these times, to check the result quickly |
| `--smooth 2` | Smooths small jitter over 2 frames each side; 0 turns it off |
| `--gap 5` | Closes gaps between neighboring districts up to 5 plan px wide (the masterplan file leaves thin gutters between districts, which show up close to the drone). Wider gaps, such as roads, stay. 0 turns it off |
| `--drawn wellness` | For these districts (or `all`), use the shapes as drawn (and hand-adjusted) on each keyframe in the tracer instead of `data/district-geometry-v1.json`, blended between keyframes. A shape the tracer cut at the horizon is skipped on that keyframe (the plan shape is used there). Neighbors that come from the plan won't follow the hand-drawn edge exactly. DJI_0155 uses `--drawn wellness` (Wellness District pulled back off Highway 97) |
| `--snap 40` | With `--drawn`: when a drawn shape has a different number of corners than the plan shape (points added or removed in the tracer), each plan corner within 40 plan px of the drawn line is moved onto it, instead of skipping the drawing. This also smooths a jagged plan edge. 0 turns it off. The Apple Blossom Residence hero uses it on DJI_0151 (edges along S Apple Blossom Dr and ALT 97) |

Keys: `wine`, `wellness`, `orchardgrove`, `heritage`, `abr`, `harvest`, `summit`, `discovery`, `preserve`, `hotel`.

## How it works

- On each keyframe, the matched points fix exactly how the plan sits on the frame.
- Between keyframes, hundreds of points on the ground (inside the site area, not the sky or
  the mountains) are tracked from frame to frame. The ground is treated as one tilted plane.
  Tracking runs forward from one keyframe and backward from the next, and the two are blended,
  so the districts land exactly on both keyframes and errors don't build up.
- Before the first keyframe and after the last there is only one direction to track, so drift
  grows there. Start and end the render close to a keyframe.
- Shapes come from `data/district-geometry-v1.json`, colors and names from `data/districts.json`.
  Every frame carries the line "Illustrative interpretation of the July 2026 masterplan. Not a survey or final design."

## Limits

- The site slopes and has buildings, so edges can wobble by a few pixels. More keyframes help.
- Districts near the horizon flatten into thin strips; leave them out with `--districts` if they distract.
- The output is high quality (about 1 MB per second at 1080p). Encode a smaller web version
  before it goes on the site.

## Flight paths for the Site Tour map

`solve-path.py` works out where the drone was and which way the camera faced at each keyframe of a
project, using `data/plan-georeference.json` (where the masterplan sits on the map). Its output is
the `anchors` list for an aerial clip in `data/tours.json`:

```bash
scripts/drone-labels/.venv/bin/python scripts/drone-districts/solve-path.py scripts/drone-districts/projects/DJI_0155.json
```

Any clip traced for districts gets an accurate path for free. `DJI_0147-path.json` and
`DJI_0153-path.json` hold points matched by hand for the path only (no districts ticked). Open them
in the tracer to refine the points or add districts. Positions are good to tens of metres.
