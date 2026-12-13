"""
Makes public/plan/districts-sheet-andy.webp, the district map from page 3 ("Districts") of the
July 2026 masterplan PDF that Andy approved for The Plan page (owner decision, Dec 12, 2026), and
prints where it sits in plan-sheet coordinates (PLAN_ANDY_BOUNDS in lib/district-image.ts).

Rerun only if the masterplan PDF changes. Two steps, from the repo root:

  swift scripts/plan/district-sheet/render-pdf-page.swift "<masterplan.pdf>" 3 <scratch>/p3.png 6000
  scripts/drone-labels/.venv/bin/python -I scripts/plan/district-sheet/prepare.py <scratch>/p3.png

The first renders page 3 at 6000 px wide (macOS PDFKit). This script then:
  1. Crops the map, leaving out the legend (the site shows it as text) and the architect's logo.
  2. Finds where the crop sits on the color masterplan (public/plan/masterplan-color.webp) by
     matching features (SIFT + RANSAC, scale and shift only), and turns that into plan-sheet units
     through PLAN_COLOR_BOUNDS, so the district shapes in data/district-geometry-v1.json can be
     drawn over it.
  3. Saves the crop as a 2800 px WebP.
"""

import sys

import cv2
import numpy as np
from PIL import Image

# The map's edges on the 6000 px render (found from the non-white area right of the legend),
# 2 px inside so no white border is left.
CROP = (1590, 597, 5822, 3439)
OUT_WIDTH = 2800

# PLAN_COLOR_BOUNDS in lib/district-image.ts: 1 color-image px = 1/1.5142 sheet units, origin at (−560.4, −288.2).
COLOR_SCALE = 1 / 1.5142
COLOR_ORIGIN = (-560.4, -288.2)

page = Image.open(sys.argv[1]).convert("RGB")
crop = page.crop(CROP)
color = Image.open("public/plan/masterplan-color.webp").convert("RGB")

half = crop.resize((crop.width // 2, crop.height // 2), Image.LANCZOS)
a = cv2.cvtColor(np.asarray(half), cv2.COLOR_RGB2GRAY)
b = cv2.cvtColor(np.asarray(color), cv2.COLOR_RGB2GRAY)
sift = cv2.SIFT_create(8000)
ka, da = sift.detectAndCompute(a, None)
kb, db = sift.detectAndCompute(b, None)
good = [m for m, n in cv2.BFMatcher().knnMatch(da, db, k=2) if m.distance < 0.75 * n.distance]
pa = np.float32([ka[g.queryIdx].pt for g in good]) * 2
pb = np.float32([kb[g.trainIdx].pt for g in good])
M, inliers = cv2.estimateAffinePartial2D(pa, pb, method=cv2.RANSAC, ransacReprojThreshold=3)
keep = inliers.ravel() == 1
error = np.abs(pb[keep] - (pa[keep] @ M[:, :2].T + M[:, 2])).mean()
print(f"{keep.sum()} matched points, mean error {error:.2f} color-image px")


def to_sheet(x, y):
    cx = M[0, 0] * x + M[0, 1] * y + M[0, 2]
    cy = M[1, 0] * x + M[1, 1] * y + M[1, 2]
    return COLOR_ORIGIN[0] + cx * COLOR_SCALE, COLOR_ORIGIN[1] + cy * COLOR_SCALE


x0, y0 = to_sheet(0, 0)
x1, y1 = to_sheet(crop.width, crop.height)
print(f"PLAN_ANDY_BOUNDS = {{ x: {x0:.1f}, y: {y0:.1f}, width: {x1 - x0:.1f}, height: {y1 - y0:.1f} }}")

out_height = round(crop.height * OUT_WIDTH / crop.width)
crop.resize((OUT_WIDTH, out_height), Image.LANCZOS).save("public/plan/districts-sheet-andy.webp", quality=86, method=6)
print(f"wrote public/plan/districts-sheet-andy.webp ({OUT_WIDTH} x {out_height})")
