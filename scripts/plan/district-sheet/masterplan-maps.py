"""Cut district maps out of the July 2026 masterplan PDF for the district pages.

Owner decisions: the Wine Village page shows the maps from pages 4 and 5 of the masterplan
("260708 - Apple Blossom Commons - Updated Areas Reduced.pdf"; Dec 15, 2026), the Wellness District
page the map from page 7 and the Orchard Grove page the map from page 8 (Dec 17, 2026), the Heritage Grove page the maps from pages 9 and 10 (Dec 17, 2026), the Apple Blossom Residence page
the map from page 12 (Dec 17, 2026), the Harvest Crossing page the map from page 13 the Summit Recreation Park page the map from page 14, the Discovery Commons page the map from page 16, the Orchard Preserve page the map from page 17 and the Grand Orchard Hotel page the map from page 18 (Dec 18, 2026; the same sheet is page 21 of the July 16, 2026 PDF), with the legends as HTML text (data/districts.json,
"masterplanMaps"). Only the map panel is kept: no title, no legend text, no architect's logo.

Usage, from the repo root (the Python set up for the label tool has Pillow):

    scripts/drone-labels/.venv/bin/python scripts/plan/district-sheet/masterplan-maps.py "<path to the PDF>" [page ...]

With page numbers, only those pages are cut (the PDF's own page numbers, counted from 1).

Output (committed), in public/images/districts/: wine-village-map-overview.webp (page 4),
wine-village-map-core.webp (page 5), wellness-district-map.webp (page 7),
orchard-grove-map.webp (page 8), heritage-grove-map-overview.webp (page 9),
heritage-grove-map-core.webp (page 10), apple-blossom-residence-map.webp (page 12) and
harvest-crossing-map.webp (page 13), summit-recreation-park-map.webp (page 14),
discovery-commons-map.webp (page 16), orchard-preserve-map.webp (page 17) and
grand-orchard-hotel-map.webp (page 18).
"""
import os
import subprocess
import sys
import tempfile

from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
RENDER = os.path.join(HERE, "render-pdf-page.swift")
OUT_DIR = "public/images/districts"

# The map panel on these pages (the same on each), as fractions of the 1224 x 792 pt page (measured on a 4896 px render).
BOX = (1298 / 4896, 488 / 3168, 4750 / 4896, 2806 / 3168)
PAGES = {4: "wine-village-map-overview.webp", 5: "wine-village-map-core.webp", 7: "wellness-district-map.webp", 8: "orchard-grove-map.webp", 9: "heritage-grove-map-overview.webp", 10: "heritage-grove-map-core.webp", 12: "apple-blossom-residence-map.webp", 13: "harvest-crossing-map.webp", 14: "summit-recreation-park-map.webp", 16: "discovery-commons-map.webp", 17: "orchard-preserve-map.webp", 18: "grand-orchard-hotel-map.webp"}
RENDER_WIDTH = 4896  # 4 px per pt, so the map comes out about 3450 px wide
OUT_WIDTH = 2800  # enough for the widest layout (1240 px) on a 2x screen; next/image makes smaller copies


def main():
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    pdf = sys.argv[1]
    only = {int(a) for a in sys.argv[2:]}
    with tempfile.TemporaryDirectory() as tmp:
        for page, name in PAGES.items():
            if only and page not in only:
                continue
            png = os.path.join(tmp, f"p{page}.png")
            subprocess.run(["swift", RENDER, pdf, str(page), png, str(RENDER_WIDTH)], check=True, capture_output=True)
            im = Image.open(png).convert("RGB")
            w, h = im.size
            crop = im.crop((round(BOX[0] * w), round(BOX[1] * h), round(BOX[2] * w), round(BOX[3] * h)))
            crop = crop.resize((OUT_WIDTH, round(crop.height * OUT_WIDTH / crop.width)), Image.LANCZOS)
            out = os.path.join(OUT_DIR, name)
            crop.save(out, "WEBP", quality=84, method=6)
            print(f"ok  {out}  {crop.width}x{crop.height}  {os.path.getsize(out) / 1e6:.1f} MB")


if __name__ == "__main__":
    main()
