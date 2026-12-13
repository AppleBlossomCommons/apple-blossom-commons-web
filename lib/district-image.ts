/**
 * The district hero image, shared by the district page and the transition overlay so the swap
 * between them is invisible. TEMPORARY: one flat pale version of the district's color until the
 * "Illustrative concept" renders exist (docs/10-content-v2.md, Imagery plan).
 *
 * It is half the district color and half white, mixed in oklab so the hue stays clean (mixing toward
 * white in oklab keeps the hue exactly). Not oklch: white has no hue there, and Chrome then loses the
 * hue of a nearly gray color like the Residence's taupe and draws it a cool pinkish gray. Text on it
 * is hearth, so it needs no dark fade.
 */
export function districtImage(color: string) {
  return `color-mix(in oklab, ${color} 50%, white)`;
}

/** The masterplan sheet under the 2D plan and on the 3D board, lightened to warm cream (paper ≈ #EBE5D8). Draw it as is, untinted. */
export const PLAN_SHEET = "/plan/districts-sheet-cream.webp";

/**
 * The sheet's buildings, parking, paths and tracks on pure white, printed over the district colors
 * with a multiply blend on both maps, so the features show while the colors stay full strength.
 * Made from reference/districts-sheet-greyscale.jpg by `npm run prepare:plan-features`.
 */
export const PLAN_FEATURES = "/plan/districts-sheet-features.webp";

/** The color masterplan (the /plan header image and the walk-ring diagram). It has no printed walk rings. */
export const PLAN_COLOR = "/plan/masterplan-color.webp";

/**
 * Where the color masterplan sits in plan-sheet coordinates (SVG orientation, the same units as the
 * district shapes), so the two can be drawn together. It is a tighter crop than the greyscale sheet:
 * wider on both sides, and the top ~59 units of the sheet are cut off.
 *
 * Measured Oct 28, 2026 by matching the roads in the two images: 1 color-image pixel = 1/1.5142
 * sheet units, image pixel (0, 0) at sheet (−560.4, −288.2). Checked by drawing every district
 * outline over the image.
 */
export const PLAN_COLOR_BOUNDS = { x: -560.4, y: -288.2, width: 1091.7, height: 628.7 } as const;

/**
 * Where the district map from page 3 ("Districts") of the July 2026 masterplan PDF sits
 * (public/plan/districts-sheet-andy.webp, the map Andy approved for The Plan, owner decision,
 * Dec 12, 2026; cropped to the map, without the legend or the architect's logo, by
 * scripts/plan/district-sheet/prepare.py), in plan-sheet coordinates (SVG orientation, the same
 * units as the district shapes), so the shapes can be drawn over it. Measured Dec 12, 2026 by
 * matching 517 points against the color masterplan (mean error about half a pixel), then converted
 * through PLAN_COLOR_BOUNDS.
 */
export const PLAN_ANDY_BOUNDS = { x: -512.9, y: -337.6, width: 1015.6, height: 682.0 } as const;
