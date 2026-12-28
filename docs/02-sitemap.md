# 02 — Sitemap v0 (approved October 16, 2026)

The owner and Andy approved this as the starting structure. Page layouts and final copy are still open, and are proposed and approved page by page during the build. Source doc: "ABC Website — Sitemap v0" (Claude Doc).

## Page tree

*Page tree updated Dec 14, 2026 (Andy's feedback; see the note at the end of this section), and Dec 22, 2026 (Why Chelan?).*

```
/                          Home: the hero film, "The vision in brief" (six questions and answers) + audience doorways
├── /vision                Our Vision: Andy's Complete Developer Vision in full, with a sticky chapter list
├── /why-chelan            Why Chelan?: introduces Chelan to potential partners (in the header since Dec 28, 2026)
├── /plan                  The Plan: Andy's district map and legend (no 3D model)
├── /districts/[slug]      District page: one shared template, ten pages (no index page, see below)
├── /tour                  Virtual Site Tour (16 verified tours)
├── /about                 Stewardship: who Chelan Village, LP is and how it plans
├── /research              Research Library: public summaries only
│   └── /research/[slug]   Report summary page, one per report (docs/15)
├── /partners              Partner with Us: "Become a Partner" → inquiry form
│   └── /partners/access   Partner Access: invite-only login data room (GATED, later phase)
├── /contact
├── /privacy
└── /terms
```

**Header:** The Plan · Districts · Connected Community · Site Tour · Chelan & the Region · Stewardship.
**Header utility links:** Research Library · Partner with Us.

*Updated Oct 22, 2026 to follow the owner's public copy rules (see `CLAUDE.md`).* The Planning Framework page (`/planning`) was removed and redirects permanently to `/`.

*Updated Oct 28, 2026 (owner decision):* there is no Districts index page. "Districts" in the header opens a menu listing the ten district pages in legend order, plus "See all districts on the map". `/districts` redirects permanently to the district model on The Plan (`/plan#explore`), and the footer's "Districts" link goes there too. The Plan already shows all ten districts together.
**Footer:** Contact · Privacy · Terms, plus the illustrative-plan disclaimer.

*Updated Nov 15, 2026 (`docs/15-research-library-content.md`):* the Research Library is built at `/research`, with one summary page per report at `/research/[slug]` (`growing-older-by-the-lake`, `care-close-by`, `learning-from-others`, `village-economy`). It is reached from the footer and from "Read the research" links on The Plan, four district pages, Partner with Us, the FAQs and About Us; it is not in the main nav yet (commented-out entry in `components/site/nav.ts`). Report PDFs download from `/downloads/research/`. Reports marked `"draft"` in `data/research.json` show only on preview deployments and local dev, never on production.

*Updated Nov 19, 2026 (owner decision; Andy's sign-off still to be recorded): The Plan was split into three pages.* It had grown to about 19 screens on desktop after `docs/10` folded Connected Community and Chelan & the Region into it and `docs/14` added three sections.

- `/plan` is the overview (since Dec 12, 2026 the hero is Andy's district map and legend from page 3 of the masterplan PDF; the 3D explorer is archived): hero, intro, A different kind of retirement (each pillar links to its section on Neighborhoods for a lifetime), the 3D/2D explorer, How it fits together, What guides the plan, and two doorway cards to the story pages. About 7 screens.
- `/plan/neighborhoods`: What is a Life Plan Community?, Heritage Grove, Care close by (with Technology that supports people).
- `/plan/village-and-chelan`: The village at the center, A neighborhood designed for walking, Parks trails and open space, Why Chelan.
- Heritage Grove on Neighborhoods for a lifetime is a short summary (intro, the place names, a link). The full place cards are on `/districts/heritage-grove`, which reads the same `places` from `data/districts.json`.
- All three pages share a bar under the hero: the three pages as tabs, then an "On this page" jump list (`components/plan/PlanPageNav.tsx`).
- "The Plan" in the header is now a menu of the three pages, like Districts. The footer's Explore column lists all three.
- Redirects: `/connected-community` → `/plan/neighborhoods#care-close-by`, `/chelan` → `/plan/village-and-chelan#why-chelan`. Old in-page links such as `/plan#village` are forwarded in the browser by `components/plan/MovedSections.tsx`, since the part after `#` never reaches the server.
- The two new heroes, the doorway cards and the menu descriptions are new short copy written in the build, not from a content pack. They need a read by the owner and Andy.

*Updated Nov 22, 2026 (owner decision):* the two story pages were renamed. "Living and care" is now **Neighborhoods for a lifetime** and "Village and outdoors" is now **The Village and Chelan**, in the header menu, footer, page titles, tabs and doorway cards. The web addresses changed with them: `/plan/living-and-care` is now `/plan/neighborhoods` and `/plan/village-and-outdoors` is now `/plan/village-and-chelan`. The old addresses forward to the new ones (`next.config.ts`).

*Updated Dec 14, 2026 (Andy's feedback, owner approval): Our Vision, and The Plan pages retired.* Andy found Home too long to scroll through.

- **`/vision`, Our Vision**, holds everything that was on Home below the hero, in the same seven chapters (`data/home-chapters.json`), with a table of contents that sticks under the header and marks the chapter being read (`components/vision/ChapterNav.tsx`). Chapter 1, "The vision", is the page header.
- **Home** keeps the hero film and adds "The vision in brief": one row per chapter (2 to 7), its question answered with a concrete detail, with a small photo, linking to the chapter on Our Vision (a list of questions and answers since Dec 15, 2026; before that, cards with a Vision Book tagline). Then the doorways.
- **The Plan story pages were folded into Our Vision.** Kept, because the Vision Book doesn't cover them: the four levels of support ("Move in once, stay as your needs change") under "Who is it for?", and The village at the center, A neighborhood designed for walking, and Parks, trails and open space under "What is planned?". Dropped, because the Vision Book chapters now say the same (or the copy predated the Vision Book and conflicted with it, such as self-driving shuttles on car-free lanes): the overview intro, A different kind of retirement, How it fits together, What guides the plan, Care close by, Technology that supports people, Why plan this way, What makes this one different, Why Chelan. "Lanes without cars" became "Lanes designed for walking", with the Narrative's own sentence.
- **`/plan`** is now only Andy's district map and legend, plus doorways.
- **The district map with the 3D model** (Home's "Ten neighborhoods, one plan") moved to Our Vision with the rest. The dive into a district starts there, and "Back to the map" returns there (`MAP_PAGE` in `components/transitions/SiteTransition.tsx`). The logo on a district page is a plain link home.
- **Redirects:** `/plan/neighborhoods` and `/plan/village-and-chelan` → `/vision` (temporary, 307, while the layout settles); `/plan/living-and-care`, `/plan/village-and-outdoors` → `/vision`; `/connected-community` → `/vision#nearby`; `/chelan` → `/vision#why-chelan`; `/districts` → `/plan`. Old `/plan#…` links are forwarded by `components/plan/MovedSections.tsx`, and section ids that changed are mapped by `components/vision/OldPlanLinks.tsx`.

*Updated Dec 15, 2026 (owner): Our Vision shortened* ("far too long"). Taken off the page, with their components kept on file unused: the 3D map "Ten neighborhoods, one plan" (`HomeMap`), "A neighborhood designed for walking" and "Parks, trails and open space" (`PlanPlaceSections`), "Beautiful homes for different circumstances" and "A vision, not a finished development" (`PlanNotPromise`). Andy's district map from `/plan` now sits beside "A master plan with a purpose" (`components/vision/VisionDistrictMap.tsx`, sharing `components/plan/DistrictMap.tsx` with The Plan), with a short numbered list of the districts linking to their pages and an "Explore The Plan" button. "See the land for yourself" moved to the end of the page, after the doorways. "An invitation to collaborate" ends with a "Partner with Us" button. "Back to the map" on a district page now returns to `/plan`, where the district just left shows as chosen (`MAP_PAGE`, `components/transitions/useMapReturn.ts`); this replaces the bullet above about the 3D map.

*Updated Dec 22, 2026 (owner):* **Our Vision's text is now Andy's Complete Developer Vision** (`docs/17`, section 9). Its sections follow the document's order, in eight chapters named in his words; the seven earlier addresses still work. Earlier text about one district moved to the Chelan Wine Village, Wellness District, Orchard Grove and Heritage Grove pages (`components/district/DistrictStories.tsx`), and the tour teaser came off. `/connected-community` now goes to `/vision#healthcare`.

*Updated Dec 22, 2026 (owner approval):* **Why Chelan? is built at `/why-chelan`** and introduces Chelan to potential partners (`docs/17`, section 11). It is linked from Partner with Us (at the end of "Build a part of it with us") and the footer's Get involved column. Since Dec 26, 2026 it also has "Who visits Chelan", with figures from the county's 2026 tourism study. Since Dec 27, 2026 (owner) "Close to what matters most" comes second, as the hook, and the vision text comes last. It is not in the header: the menu already has six items and a button. `/chelan` now goes to `/why-chelan` (this replaces the `/vision#why-chelan` target above); `/vision#why-chelan` itself still works. Still to add: a link from Our Vision's "Discovering the possibilities of Chelan" section.

*Updated Dec 24, 2026 (owner):* **How Can I Participate? became Contact** (`/contact`): one short form for thoughts and the update list. `/participate` forwards there (temporary, 307). The FAQs are archived. In the header, Contact comes last, after Research; the footer columns are now Explore, Get involved, About and Legal.

*Updated Dec 28, 2026 (owner):* **Why Chelan? joined the header**, second, and Research moved ahead of About Us. **Header now:** Our Vision · Why Chelan? · The Plan (menu) · Site Tour · Research · About Us · Contact, with Partner with Us as the button: the idea, the place, the plan, the land, the evidence, the people, then getting in touch. Links to Why Chelan? now also sit on Home (the "Why Chelan?" row of The vision in brief, which used to open Our Vision), About Us (Our story), Wellness District (under "Close to what matters most") and the Chelan Today and Who Chooses Chelan reports; in the footer it moved to Explore. This replaces "It is not in the header" above. Still to add: the link from Our Vision.

**Header, Dec 14 to 24, 2026:** Our Vision · The Plan (menu: the ten district pages and "See the whole plan", was "Districts") · Site Tour · How Can I Participate? · About Us · Research, with Partner with Us as the button. Source of truth: `components/site/nav.ts`.

## District slugs (legend order)

`wine-village`, `wellness-district`, `orchard-grove`, `heritage-grove`, `apple-blossom-residence`, `harvest-crossing`, `summit-recreation-park`, `discovery-commons`, `orchard-preserve`, `grand-orchard-hotel`

## Page purposes

| Page | Purpose | Primary audience | Key content | Tier |
|---|---|---|---|---|
| Home | The vision in brief; route each audience | All | The hero film, one question and answer per vision chapter, audience doorways | Public |
| Our Vision | The whole vision, in seven chapters (Dec 14, 2026; took in Neighborhoods for a lifetime and The Village and Chelan) | All | Andy's Complete Developer Vision (Dec 22, 2026), whole, with his district map | Public |
| Why Chelan? | Introduce Chelan to potential partners (Dec 22, 2026) | Investors, operators, land buyers | What is nearby (hospital, CVCH, Walmart), who visits Chelan, who is moving to Chelan, the Vision Narrative's first chapter | Public |
| The Plan | The ten districts on the masterplan map | All | Andy's district map and legend, each district linking to its page | Public |
| District page (×10) | One district in depth | Varies | Role in the community, what's planned, map highlight, neighbors, related research, "see this from the road" tour clips (later) | Public |
| Site Tour | Remote site visit | Investors, land buyers | Virtual Site Tour (see `06-virtual-site-tour.md`) | Public |
| Stewardship (About) | Who plans this and how | All | Planning philosophy, Center vs Commons, partnership model | Public |
| Research Library | Public research summaries | Investors, neighbors | Report cards, how the reports are made, reports on the way (`docs/15`); full reports via Partner Access | Public summaries |
| Report page (×4 so far) | One report's web summary | Investors, neighbors, future residents | Key findings, charts, how Apple Blossom Commons responds, notes for each reader, sources, PDF download (`docs/15`, section 4) | Public once published |
| Partner with Us | Turn interest into a conversation | Investors, operators, land buyers | One section per partner type + "Become a Partner" button → inquiry form | Public |
| Partner Access | Gated material | Approved partners | Invite-only data room (see `07-partners-and-data-room.md`) | Gated |
| Contact, Privacy, Terms | Basics | All | Contact form; policies needed once forms and video hosting exist | Public |

## Audience paths

| Audience | Doorway on Home | Path | Ends at |
|---|---|---|---|
| Investors | "Investment perspective" | The Plan → Neighborhoods for a lifetime → Research Library | Become a Partner |
| Strategic land buyers | "Development opportunities" | Districts menu (or the map on The Plan) → District page → Site Tour | Become a Partner |

## Deliberately left out of v1

- News / Updates page (to be added once updates arrive regularly)
- Phasing page or phase dates
- Any chatbot (a future "Yogi" assistant is being scoped separately)
