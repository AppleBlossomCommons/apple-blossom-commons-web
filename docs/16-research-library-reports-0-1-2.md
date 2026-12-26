# 16 — Research Library: Reports 0, 1 and 2 (content pack v1)

*Prepared 2026-11-29. Adds three drafts to the Research Library built from `docs/15-research-library-content.md`: Report 0 "Key Findings at a Glance" (overview), Report 1 "Chelan Today" and Report 2 "Who Chooses Chelan". The public copy rules in `CLAUDE.md` apply to every line. Words in [brackets] are notes for the builder.*

## 0. Read this first (for Claude Code)

1. **Inputs.** Three PDFs in `incoming/research/` (`ABC_Research_Library_Report0_…`, `…Report1_…`, `…Report2_…`, all "Draft v1") and `docs/16-research-proposed.json` (three report entries plus a new `planned` list).
2. **Get approval before building.** This adds three report pages and four new chart types (section 3). Play back the plan and wait for a yes.
3. **Same rules as docs/15.** All copy and chart data come from the JSON. All three stay `"status": "draft"` (preview only) until the owner and Andy approve the final PDFs. Don't edit the PDFs.
4. **After approval:** merge the three objects into `data/research.json` `reports`, replace `planned` with the JSON's `planned` (Reports 1 and 2 leave it; 7 and 8 stay hidden), delete the proposed file, then run `npm run prepare:research`. The script already matches "Report0", "Report1" and "Report2" by name. The three covers keep the linen block above a straight-edged photo band, so the photo crop works as before.
5. **Check web copy against the PDFs** (docs/15, section 5.3). Report the table and don't change the JSON to match; mismatches go to the owner.

## 1. Report 0 on the library page

Report 0 is an overview, not a seventh topic. Suggested treatment [propose, don't build without a yes]:
- On `/research`, show it as a wide "Start here" card above the report grid, not as "Report 0" in the grid. The PDF cover's eyebrow says "Overview".
- Its page uses the same template. Its `extraSections` items carry an optional `href` to each report page (new optional field).
- *Updated Dec 24, 2026 (owner asked for a simpler page):* the Report 0 page no longer uses the shared template. It shows the header, the lead, one list of the five findings (each with what's planned in answer and links to the reports behind it, as mapped on page 2 of the PDF), the closing finding, and a short "About the data" with the update list. "Twelve numbers", "Report by report", "What this means for you", "What comes next" and the sources table are off the page; their text stays in `data/research.json` and in the PDF. Reports 1 to 6 follow the same simpler design, with their charts and sources (docs/15, section 4).
- Once Reports 0–2 are live, the library has seven documents. docs/15, section 2, says to revisit adding Research to the main nav at six or more. That has already happened (commit `ca05da1`), so no change is needed.

## 2. What the three reports say (summary for reviewers)

| Report | Pages | Key public figures | Main sources |
|---|---|---|---|
| 0 Key Findings at a Glance | 6 | Repeats figures from Reports 1–6 only | Reports 1–6 |
| 1 Chelan Today | 9 | 83,500 residents (2026); the town of Chelan up ~10% since 2020; 44,650 jobs (2025), agriculture 17%, health care 17%, government 16%; $675.5M visitor spending, 6,700 jobs; unemployment 6.3% (Feb) to 3.4% (Sep) in 2024; health care practitioners' median wage $104,310 vs $49,290 for all jobs; median-income household had 60% of the income needed for a median-priced home (2025); 15% of homes seasonal | WA ESD county profile (Oct 2026), BERK Tourism Impact Assessment (Feb 2026), OFM April 1 2026, BLS OEWS May 2025, BEA, LODES 2023 |
| 2 Who Chooses Chelan | 10 | 99% of county growth 2020–26 from net migration; 65–69 net migration +11.95% (Chelan) vs −10.50% (King), 2010–20; 65+ vs 25–64 rates in six counties; net households by origin county (IRS 2022–23); $58M net income added, $53M of it from King, Snohomish and Pierce; 7 in 10 movers from within WA | OFM April 1 2026, UW–Madison APL 2010–2020, IRS SOI 2022–23, ACS 2020–24 |

Left out on purpose: named employers (the newest public list is from 2022 and the JLL list is never published), anything about the City of Chelan or its plans, unit counts, fiscal figures, and the Comprehensive Plan.

## 3. New chart types and fields

The JSON uses existing types where possible. These are new [build to look like the existing charts; every chart keeps its "Show the numbers" table]:

| Chart id | Type | What it draws |
|---|---|---|
| `r2-growth-from-moves` | `bars` with `valueFormat: "percent"` | Existing bars, new format (value is a whole percent) |
| `r2-age-profile` | `divergingColumns` (new) | Columns above and below a zero line, one per age group, with `groups` brackets under the axis (`from`/`to` labels) |
| `r2-king-chelan-mirror` | `pairedDiverging` (new) | Two horizontal bars per age group around a center line (series 1 King, series 2 Chelan); "More moving away / More moving in" labels |
| `r2-where-from` | `divergingBars` (new) | One horizontal bar per county, positive to the right, negative to the left |
| `r1-jobs-by-sector` | `bars` with `valueFormat: "count"` | Existing bars, counts with share |
| `r1-seasonal-unemployment` | `columns` with string `x` and `projectedFrom: null`, `valueFormat: "percent1"` | Existing columns; allow month labels and no projection marker |
| `r1-visitor-economy`, `r0-twelve-numbers` | `statTiles` | Existing; now carry `subtitle` |
| `r1-wages-by-occupation` | `barsWithReference` | Existing (reference = all occupations) |

`percent1` means one decimal place (values are stored as percentages, e.g. `11.9`). Update `lib/research.ts` types to match.

## 4. Open items before publishing (owner and Andy)

1. **Approve Reports 0, 1 and 2 as public.** Report 2 compares King County with Chelan County by age. Report 1 states plainly that homes are hard to afford on local wages (from the county's own study).
2. **Report 3 cross-reference.** Report 3's PDF points to "Report 2 in this library, 'Who Chooses Chelan'". Publishing Report 2 at the same time resolves docs/15, open item 3.
3. **Cover images.** Report 0 (grandmother and grandchild on a porch) and Report 2 (mug on a deck rail above orchards) use the site's AI-generated images. Andy's sign-off on AI images still applies. Report 1 uses the owner's own Lake Chelan photo, cropped to leave out the private home in the mid-ground.
4. **Report 6 visitor-spending categories.** The BERK study (Exhibit 12) gives lodging $285.4M, food and drink $136.5M, retail $104.7M, recreation $80.7M and transport $68.2M. Report 6's chart shows 284 / 135 / 108 / 81 / 68. Report 1 uses the BERK figures. Check Report 6 against the study and correct whichever is off.
5. **Data age.** Report 2's age-by-age migration data covers 2010–2020, past the three-year freshness rule. It is the newest available until the 2030 Census, says so in "About the data", and is paired with state estimates through April 2026.
6. **Report 0's Wake Robin tile** says "a community that is the only one of its kind in its state" to avoid the term "Life Plan Community" (counsel check, docs/15 open item 7). Reports 0, 1 and 2 don't use the term.
