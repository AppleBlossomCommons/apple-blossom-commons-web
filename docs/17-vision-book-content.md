# 17 — The Vision Book and the Home rebuild

*As of December 13, 2026. Source: Andy's "Apple Blossom Commons — Master Plan Vision & Community Legacy", Vision Book, Reference edition, December 2026 (33-page PDF, kept outside the repo). Page numbers below are PDF pages; the book's printed numbers differ after page 17.*

## 1. Why this doc exists

Andy found the site too abstract: lines like "Once in a Generation" sounded good but said little. He supplied the Vision Book as approved language. The owner compared it with the site (full write-up: `Claude outputs/website-content-strategy-2026-12-13.md`, not in git) and decided on Dec 13, 2026:

- **The Vision Book is the source of truth** for vision and messaging (`CLAUDE.md`, "The Vision Book").
- **About 150 acres** (replaces about 160). Source: `vision-book-2026-12` in `data/sources.json`.
- **Name the hospital.** "Lake Chelan Health Hospital", "Columbia Valley Community Health" and "Walmart Supercenter" may be named as nearby, never as partners.
- **Lead with independent living.** Heritage Grove (assisted living, memory care, nursing) is the support next door.
- **Leave out** "luxury" and "public agencies".
- **No caveat** that walking distances need assessment.
- **Exact wording:** use Andy's words verbatim wherever the Vision Book has a line for it (decided after the first Home build paraphrased it).
- **Approved:** Home rebuild (built, section 3), Partner with Us build, and rewrites of the other pages. Plan pages stay at three (section 4).

## 2. What the Vision Book says, in brief

Less about buildings and numbers than about a way of living and a way of building. It names only one district (Chelan Wine Village) and gives no unit counts. Each aspiration is paired with its condition; keep that pairing in site copy.

| Section | Pages | Use on the site |
|---|---|---|
| Executive vision | 2–3 | The central question (independent, meaningful lives while growing older, without losing people and places). "A vision, not a finished development." Chelan Village's role: "to nurture the vision, coordinate opportunities and invite others to help create something lasting." |
| Discovering Chelan | 4–5 | "From destination to home". Permanent, year-round residents; a steadier year-round economy. |
| Land stewardship | 6–7 | One coordinated plan, not parcel by parcel. Seven guiding principles, also used to review proposed projects. "Flexible in execution. Consistent in purpose." |
| Healthy aging | 8–9 | The problem: mobility, housing costs, upkeep. Design priorities: step-free entries, single-level living, resting places, wayfinding, accessible bathrooms. Aging in place is not a guarantee. |
| The Future of Independent Living | 10–17 | A day in the life; the cottage (porches, adaptable kitchens, optional sensors, residents choose alerts and data sharing, manual controls stay); healthcare "Virtual when appropriate. Physical when needed."; staffed electric shuttles first; pedestrian-first, parking at the edges; a consent-based assistant; four-phase roadmap ("Start with real needs. Test carefully. Expand what works."). |
| Technology | 18–19 | Choice, privacy, consent, accessibility; small voluntary pilots, measured. |
| Housing | 20–21 | Refined homes and premium cottages; attainable homes and rentals for Chelan and Manson residents; income-qualified affordable and workforce housing as distinct models, with no promised prices, counts or eligibility. (Avoid "luxury".) |
| Existing resources | 22 | Hospital, Columbia Valley Community Health, Walmart Supercenter. "Proximity does not establish a partnership." |
| Lifestyle | 23–24 | Wine Village complements residential life. Lifelong learning across generations. |
| Responsible development | 25–26 | Wildfire, water, heat, utilities from the start. "Density and phasing should reflect verified capacity, not aspirational unit counts." |
| Master-planning process | 27–28 | Listen · Assess · Design · Refine · Partner · Finance · Deliver · Evaluate. |
| Community benefits | 29 | Chelan and Manson; benefits and costs stated together. |
| Collaboration and partnerships | 30–32 | Partner types, structures, selection criteria, due diligence. "Not an offer of securities." (Leave out "public agencies".) |
| Our legacy | 33 | Closing beliefs. |

The Vision Book's images (AI, several with crowds, vehicles or orchards) are not used on the site.

## 3. Home (built Dec 13, 2026)

**Owner decision, Dec 13, 2026: use Andy's exact wording wherever the Vision Book has a line for it.** The first build paraphrased the book; the owner caught it, and every line below is now quoted word for word (checked against the PDF text by script). **V** = verbatim, with its page. **Ours** = no Vision Book line exists for that spot (labels, buttons, the approved headline).

Order: Hero → Why Apple Blossom Commons → The future of independent living (photo steps) → A day in the life → Ten neighborhoods, one plan → Close to what matters most → Site tour → A vision, not a finished development → Doorways.

*Superseded Dec 14, 2026: Home now runs in seven chapters, with Andy's Vision Narrative added (section 5). The section notes below still hold for the parts that stayed; "Why Apple Blossom Commons" was removed.*

### Hero (`components/home/Hero.tsx`, `components/home/VisionFilm.tsx`)

*Superseded Dec 23, 2026: the film's lines now come from the Complete Developer Vision (section 10). How the film works is unchanged.*

*Dec 14, 2026 (Andy's phone feedback; proposal in `Claude outputs/home-vision-film-proposal-2026-12-14.md`):* the hero card is 80–120px shorter than the screen, so the top of the next section shows below it (Andy took the full-screen hero for the whole page). The drone clip became a 67.5-second film of seven sections from the clips Andy picked (`scripts/home-video/prepare.mjs`), one per act of the planned one-minute vision film. *Revised Dec 14, 2026 (owner):* the three slogans sit in the opening, after the 150-acre line; the sections after it follow the book's own p. 2 framework, Beauty · Independence · Belonging, then Our legacy, with one or two closing lines each (13 lines in all, every one verbatim). On screen the first is labelled "Why Chelan?" (ours), because "Beauty" alone could read as a beauty business, and the label above each line shows the section only, no page numbers (owner decisions, same day). The film was re-timed to this script and re-uploaded the same day: shots change at 0:11, 0:17, 0:27, 0:34, 0:39 and 0:50. *Dec 15, 2026 (owner):* "Honor those who have shaped Chelan. Welcome those who will help shape its future." (p. 29) moved from Belonging to the end of Why Chelan?, over its own shot of the lake and the town (`DJI_0147`, a return to the opening view); the lines after it start 6 seconds later and the closing shot is 6 seconds shorter, so the film still runs 67.5 seconds. Later that day (owner) "Beauty and dignity should not depend on the price of a home." (p. 21) was cut from the film (it stays on Our Vision, in "Who is it for?"), and its 5.5 seconds went to the three photo lines before it, so there is more time to read and look: technology 6 seconds (was 3.5), care 6.5 (was 5), getting around 7 (was 5.5). Shots now change at 0:11, 0:17, 0:27, 0:33, 0:42.5, 0:49 and 0:56; the film still runs 67.5 seconds. Belonging keeps one line, "A place to meet an old friend or make a new one." The re-cut film is in `public/local-video/`; the live site's copy is uploaded with `scripts/home-video/upload.mjs`.

*Built Dec 14, 2026 (owner's go-ahead; the script still goes to Andy):* the words are real text over the film, "The vision in one minute", one line at a time, following the video's clock. They live in `data/vision-film.json` (lines, start times, section labels; the page numbers there are for checking only). A bar of the five sections fills as the film plays and jumps there when pressed, with Pause/Play/Replay and a "Continue" link to the next section (it turns light at the end). "Explore the plan" and "Take the site tour" stay on screen throughout. With reduced motion, or without a video, nothing plays on its own: Back and Next step through the lines, and Play starts the film from the line on screen. Screen readers get the heading and the whole script as a list, and hear a line only when they choose one. The film pauses while the hero is scrolled out of view. To change a line, edit the JSON; to change when lines change, edit the JSON and `scripts/home-video/prepare.mjs` together, then re-cut and re-upload the film.

The hero's lines, in order (all V, word for word; the first two were the hero's headline and subline before the film):

| Text | Source |
|---|---|
| Embracing the beauty of Chelan. Envisioning a future for generations. | V, p. 1 (cover line; replaced "Home for every generation of Chelan." on Dec 13, 2026, owner request) |
| A 150-acre master-planned vision for healthy living, active aging, technology-assisted independence and lasting connections. | V, p. 1 (cover; replaced p. 2's "We envision elegant residences, charming cottages and affordable housing within a senior-friendly, technology-assisted community." on Dec 14, 2026, Andy's request; 150 read from `siteAcres` in `data/key-facts.json`) |
| Inspired by Nature. Guided by Humanity. Empowered by Technology. | V, p. 1 (cover; one phrase at a time) |
| There is something extraordinary about Chelan. | V, p. 2 |
| The intention is to reveal and celebrate what makes Chelan special, not to replace it. | V, p. 4 |
| Honor those who have shaped Chelan. Welcome those who will help shape its future. | V, p. 29 (in Why Chelan? since Dec 15, 2026) |
| Imagine growing older without growing limited. | V, p. 10 |
| Technology should quietly support dignity. | V, p. 12 |
| Care that fits into life, rather than life revolving around care. | V, p. 13 |
| The freedom to go somewhere should not depend on owning a car. | V, p. 14 |
| A place to meet an old friend or make a new one. | V, p. 23 |
| Inspired by the beauty of Chelan. Designed around people. Envisioned for generations. | V, p. 33 |
| Section labels: The vision · Why Chelan? · Independence · Belonging · Our legacy | Ours: "The vision", "Why Chelan?" (stands for the book's "Beauty"). V: "Independence", "Belonging" (p. 2), "Our legacy" (p. 33) |
| The vision in one minute (screen-reader title of the script); Continue; Play the film / Pause the film / Replay the film; Previous line / Next line | Ours |

### Why Apple Blossom Commons (`components/home/WhyItExists.tsx`)

*Removed Dec 14, 2026* (section 5): its heading is also the Narrative's chapter 3, which now opens "Who is it for?" with the same photo; the p. 2 question is in the Narrative's chapter 1 ("Why Chelan?"). The table records what it said.

| Text | Source |
|---|---|
| Why Apple Blossom Commons (eyebrow) | Ours |
| Growing older without growing apart | V, p. 8 (heading) |
| Home is where memories live and friendships grow. Yet changing mobility, housing costs and the demands of maintaining a home can make remaining in a familiar community difficult. We believe there should be more possibilities. | V, p. 8 |
| Our approximately 150-acre master-planned vision asks how people can continue to live independently and meaningfully as they grow older, without losing their connections to the people and places they love. | V, p. 2 (150 read from `siteAcres` in `data/key-facts.json`) |

Photo beside the words: `heritage-garden-raised-beds.jpg` (AI). *Dec 13, 2026 (owner):* the three key facts under this section were removed (the row looked awkward), and the section no longer pins; it scrolls normally.

### The future of independent living (`components/home/PhotoSteps.tsx`)

Section heading: "The future of independent living" (V, the book's section title, pp. 10–17). Button "How it works" (ours) → `/plan/neighborhoods`. *Dec 13, 2026 (owner decision):* each step is now a card carrying one whole Vision Book page, word for word: title, bold lead line (where the page has one), the body paragraphs and the italic closing line. The book's small labels (such as "Home · Mobility · Community") and image captions are left out.

| Card | Page | Lead line | Closing line | Photo |
|---|---|---|---|---|
| A neighborhood that grows with you (owner asked not to use "home" here) | V, p. 10 | Imagine growing older without growing limited. | Because growing older should never mean living less. | Cottage lane after the book's p. 10 illustration (`step-neighborhood.jpg`, prompt #11) |
| Healthcare close to home | V, p. 13 | Virtual when appropriate. Physical when needed. | Care that fits into life, rather than life revolving around care. | Nurse's home visit (`step-healthcare.jpg`) |
| Freedom without needing to drive (the page's lead line, kept as the title at the owner's request; the book's title "Intelligent neighborhood mobility" is unused) | V, p. 14 | none | The freedom to go somewhere should not depend on owning a car. | Walking lane and staffed shuttle (`step-mobility.jpg`) |
| A smarter home. A fuller life. (owner chose p. 18 over p. 19, "Innovation with a human touch") | V, p. 18 | none | Technology should give people more freedom to enjoy the things that matter. | Smart home, ordinary light switch (`plan/technology-human-touch.jpg`) |
| Life is meant to be savored (in full, owner request) | V, p. 23 | none | A place to meet an old friend or make a new one. | Friends on a tasting-room terrace (`step-savored.jpg`) |

The bodies are in `components/home/PhotoSteps.tsx`; a script checked all 22 lines against the book text (0 differences). p. 13 names Lake Chelan Health Hospital and Columbia Valley Community Health as nearby and continues "Future partnerships could explore home health…", then "No provider participation is assumed." Neither is called a partner, but Andy should see this card.

The four new step photos and the 8 a.m. and 9 a.m. photos below were made in Gemini for these lines on Dec 13, 2026 (prompts in `Claude outputs/image-prompts-2026-12-13.md`). They are AI images with people, published under the owner's decision and still waiting on Andy's sign-off. The shuttle looks self-driving, like the Vision Book cover, but carries an attendant: shuttles start staffed (p. 14).

Each step should eventually link to its own section once the Neighborhoods and Village pages are rewritten; for now there is one "How it works" button (a link on a card would take keyboard focus under the next card).

### A day in the life (`components/home/DayInTheLife.tsx`)

One photo per moment (owner request, Dec 13, 2026), all AI renderings: 8 a.m. `day-0800-morning-blinds.jpg`, 9 a.m. `day-0900-video-visit.jpg` (both made for these lines), 10 a.m. `vision-technology.webp` (the Neighborhoods technology picture, owner request; it shows a robot with a face, still waiting on Andy), Later `village-market-hall.webp`. Static: no fade-in, and the photo steps above no longer pin, so it doesn't slide over them. *Closing line:* "Your day belongs to you." (V, p. 11) now sits beside the heading instead of under the photos, and the book's subtitle "From morning coffee to sunset." was dropped (owner asked for an audit, Dec 13, 2026: at the bottom the line echoed "You decide when to return home." and sat alone above a gap).

All V, p. 11: heading "A day in the life", line beside it "Your day belongs to you." (the book's closing line; its subtitle "From morning coffee to sunset." is no longer used) Moments: 8 a.m. "Your cottage opens the blinds and reminds you of a routine appointment." · 9 a.m. "You speak with your clinician by video." · 10 a.m. "You ask your assistant to arrange a ride to the café and confirm your usual coffee order." · Later "You shop for groceries, meet friends, attend a painting class or visit the garden. You decide when to return home." The time labels replace the book's "At 8 a.m.," openings (ours). The two sentences about the neighborhood cart are left out (a phase 3 idea, p. 17).

### Close to what matters most (`components/home/CloseToWhatMatters.tsx`, its own section after the map since Dec 13, 2026)

All V, p. 22: "Close to what matters most" / "Lake Chelan Health Hospital offers the reassurance of nearby hospital and emergency medical services. Columbia Valley Community Health (CVCH) provides community-based healthcare. Walmart Supercenter offers everyday shopping and household essentials." The three sentences are listed one per row, unchanged. Photo: `nearby-hospital.jpg`, a close crop of the hospital campus from Andy's drone flight DJI_0150 (0:24). *Dec 15, 2026 (owner):* the card now cycles through one photo per sentence (`components/home/NearbyPhotos.tsx`): the hospital, `nearby-cvch.jpg` (DJI_0194 at 0:38) and `nearby-walmart.jpg` (DJI_0166 at 0:43). Later that day (owner) the photo fills the card, with the heading above it, and each place is set over the lower left of its photo as in the district heroes: the name large, then the rest of its sentence after the verb, capitalized ("Reassurance of nearby hospital and emergency medical services", "Community-based healthcare", "Everyday shopping and household essentials"). These shortened lines are ours, cut from p. 22 at the owner's direction; Andy to see. Screen readers still get the three whole sentences. One bar per place sits bottom right; the current one fills over 6 seconds, and choosing one shows its place. All three photos are now 16:9 (the hospital is the whole DJI_0150 frame). A Pause button stops it, it pauses on hover, keyboard focus and off screen, and it doesn't cycle with reduced motion. The Walmart and CVCH stills show full parking lots: check against the no-busy-scenes rule.

### A vision, not a finished development (`components/home/PlanNotPromise.tsx`)

Photo beside the words: `vision-land-today.jpg`, open land today from drone flight DJI_0151 (0:18). It replaced `our-story-aerial.jpg` on Dec 13, 2026 because that photo centered on the hospital (owner request). The day section's "Your day belongs to you." became a muted subtitle under its heading the same day. The numbered list of the book's three labels (Master plan · Partners · Phased delivery) was removed on Dec 13, 2026 (owner found it awkward).

All V, p. 3: the heading; "Apple Blossom Commons is an independent master-planning and land stewardship initiative. Its purpose is to establish a coherent framework for complementary projects, not to promise that every proposed building or service will be delivered."; "Our role is to nurture the vision, coordinate opportunities and invite others to help create something lasting."; Button "Who we are" (ours) → `/about#who-we-are`.

## 4. Still to do

- **Plan pages stay at three.** Neighborhoods for a lifetime becomes the independent-living page (cottage, healthcare, getting around, assistant, four-phase roadmap; the four levels of support below as "more support, next door"). "How the plan comes together" (principles in practice, process, infrastructure and resilience) goes on About Us. When those land, point the Home links above at the new sections.
- Partner with Us: built and approved (section 7). Connecting the forms to email, and the Privacy page, are still to do.
- Rewrites: Neighborhoods, Village and Chelan (Why Chelan → "From destination to home"; learning), About Us, Participate (FAQ answers, community benefits), district page links.
- Andy to read the new Home copy.
- **Andy to confirm the Vision Narrative's status** (section 5): it is used word for word, like the Vision Book.
- **Andy to approve the two-minute film script** (`Claude outputs/home-vision-narrative-proposal-2026-12-14.md`, section 3). Then re-cut the film to the seven chapters, move `data/vision-film.json` onto the ids in `data/home-chapters.json`, and add "Read the chapter ↓" under each film line and "Watch this part" in each chapter (mockup shown to the owner Dec 14, 2026).
- **Andy to approve the six new Home photos** (Dec 13, 2026), especially the futuristic-looking shuttle.
- **The same technology photo for The Plan:** `plan/technology-human-touch.jpg` could replace the held robot image (`vision-technology.webp`) on The Plan.

## 5. Home in seven chapters (built Dec 14, 2026)

*Moved Dec 14, 2026 (section 6): these seven chapters are now the Our Vision page (`/vision`); Home shows a card for each.*

Andy approved the hero's direction but found the story still not concrete, and supplied a second document: **"Apple Blossom Commons: Master Plan Vision & Community Legacy", Foundational Vision Narrative, December 2026** (16 pages, kept outside the repo; "the Narrative"). It is the Vision Book written out as prose in 14 chapters, in the book's order, with more concrete detail (who would stay in the valley, what a cottage has, what a day looks like, what comes first). The owner approved reorganizing Home around it on Dec 14, 2026 (proposal: `Claude outputs/home-vision-narrative-proposal-2026-12-14.md`).

**How the Narrative is used:** like the Vision Book, word for word (still to be confirmed by Andy, section 4). Its text is in `data/vision-narrative.json`, one entry per chapter, one string per paragraph, split where the PDF leaves paragraph space and checked against the PDF text by script. Two edits only: the 150 in chapters 1 and 2 is `{siteAcres}`, filled from `data/key-facts.json`; and chapter 9's sentence "We envision a range of housing choices, from elegant luxury residences to premium cottages, compact attainable homes and affordable rental opportunities." is left out for "luxury" (kept in the file as `omitted`). The Narrative's closing line, "Because growing older should never mean living less.", is not repeated on Home: the first photo card already ends with it.

**The structure.** Home's sections follow the hero film's chapters, same names, same order (`data/home-chapters.json`, read through `lib/home-chapters.ts`). Each chapter's first section carries its id, so the film can later link to it. Each Narrative chapter shows at two depths: its lead paragraphs, then **"Read the full chapter"** shows every paragraph in order (`components/home/NarrativeText.tsx`). Where a section already shows the Vision Book's short version, the Narrative chapter sits under it as a "Read the full chapter" row (`components/home/ChapterDetails.tsx`, a native `<details>`). The hero film itself is unchanged for now: it still has its own five sections, and its "Continue" now goes to `#why-chelan`.

| # | Chapter (label, #id) | Sections, in order | Narrative chapters (lead paragraphs, from 0) | Closing line |
|---|---|---|---|---|
| 1 | The vision | Hero film (unchanged) | — | — |
| 2 | Why Chelan? `#why-chelan` | **The beauty of Chelan, the promise of tomorrow** (new, `Chapters.tsx`), photo `lake-chelan-view.jpg` | 1 (0, 1) | "The intention is to reveal and celebrate what makes Chelan special, not to replace it." V, Book p. 4 |
| 3 | What is planned? `#what-is-planned` | **A master plan with a purpose** (new) → Ten neighborhoods, one plan (map) → Site tour | 2 (1) | "Flexible in execution. Consistent in purpose." V, Book p. 7 |
| 4 | Who is it for? `#who-is-it-for` | **Growing older without growing apart** (new; photo `heritage-garden-raised-beds.jpg`, from the old Why section) and **Beautiful homes for different circumstances** (photo `porch-every-chapter.jpg`, from Neighborhoods) | 3 (0, 2); 9 (0, 1, 3) | "Growing older should mean continuing to belong." V, Book p. 8; "Beauty and dignity should not depend on the price of a home." V, Book p. 21 |
| 5 | A day in the life `#a-day-in-the-life` | A day in the life (Book p. 11 moments) + row: Imagine a day in the life → The future of independent living (photo cards) + rows: The intelligent cottage, Freedom of movement without dependence on driving, A personal AI companion and connected neighborhood, A village worth stepping outside for → Close to what matters most + row: Healthcare close to home | 4, 5, 7, 8, 10, 6 (rows only) | The sections' own, unchanged |
| 6 | How will it grow? `#how-will-it-grow` (was "What comes first?" `#what-comes-first` until Dec 15, 2026; the old address still works) | **From vision to reality** and **Responsible growth and lasting resilience** side by side (new) → A vision, not a finished development | 12 (2); 11 (2) | "Start with real needs. Test carefully. Expand what works." V, Book p. 17; "Protect the landscape while preparing for the future." V, Book p. 26 |
| 7 | Our legacy `#our-legacy` | **A legacy for generations** (new; photo `couple-walking-path.jpg`, from Neighborhoods) and **An invitation to collaborate** → Doorways | 14 (1); 13 (0) | "Inspired by the beauty of Chelan. Designed around people. Envisioned for generations." V, Book p. 33; "Bring your expertise. Share your imagination. Help create something lasting." V, Book p. 31 |

All section headings in bold are the Narrative's chapter titles, word for word. Every photo was already published on the site.

**Ours:** the chapter labels "What is planned?", "Who is it for?", "How will it grow?" (Dec 15, 2026; replaced "What comes first?", which the owner found too vague beside the others) (with "The vision" and "Why Chelan?", already ours); "Read the full chapter" and "Show less".

**Order within chapters 6 and 7:** the Narrative puts 11 before 12 and 13 before 14. On Home, 12 leads chapter 6 because it answers "How will it grow?", and 14 comes before 13 so the invitation leads straight into the doorway cards.

**Dec 15, 2026 (owner): Our Vision shortened.** Chapter 3 is now **A master plan with a purpose** with Andy's district map beside it, then The village at the center; the 3D map and the site tour left the chapter (the tour moved to the end of the page). Chapter 4 shows only **Growing older without growing apart**: **Beautiful homes for different circumstances** (Narrative 9) is archived, still listed in `data/home-chapters.json` but not shown. Chapter 6 no longer ends with "A vision, not a finished development" (Book p. 3), which is off Our Vision. Chapter 7's **An invitation to collaborate** ends with a **Partner with Us** button (ours: the existing page name). The table above is the Dec 14 layout.

**Dec 15, 2026 (owner): chapter 5, "A day in the life", reorganized around the day.** The heading had repeated the chapter label, and the row of four timed photos read like the photo cards in "Who is it for?" just before it. Now the chapter is one section (`components/home/PhotoSteps.tsx`, on sand): the label "A day in the life", the heading **"Your day belongs to you."** (V, p. 11's closing line, until now the grey line under the heading), then the five cards with a timeline beside them. Each card after the first opens with p. 11's line for its time, word for word: 8 a.m. → **The intelligent cottage**, 9 a.m. → Healthcare close to home, 10 a.m. → Freedom without needing to drive, Later → Life is meant to be savored ("A neighborhood that grows with you" opens without a time). The time labels are ours, as before. Removed: the four moment photos (`DayInTheLife.tsx` was deleted; its photo files stay in `public/`) and the heading "The future of independent living" (V, pp. 10–17). The "Read the full chapter" rows now all sit under the cards, starting with "Imagine a day in the life".

**The intelligent cottage card** (was "A smarter home. A fuller life."): title "The intelligent cottage" (Narrative ch. 5's title, V); bold lead "A smarter home. A fuller life." (V, p. 18's title); body: Narrative ch. 5, paragraph 0 ("The cottage is the foundation of the resident experience…", read from `data/vision-narrative.json`), then V, p. 18's second paragraph ("We hope to explore intelligent home design…"); closing line V, p. 18. p. 18's first paragraph ("The most meaningful technology…") was dropped the same day so the photo keeps its height (owner's permission to shorten; the Narrative paragraph already covers lighting and controls). Whole paragraphs, word for word, none merged, but the card mixes the Book and the Narrative: **Andy to see**. Because this card is the longest, the cards stack only on screens where it fits below the header and chapter list with at least a 200px photo (about 930px tall and up, after the shortening below); on shorter screens the cards follow one another, with the timeline still pinned beside them (owner reported cards sliding under the navbars, Dec 15, 2026). Later the same day (owner: the photos cut off people's heads), each card's time line, title and lead moved onto the lower part of its photo, white over a hearth gradient as on the district page heroes; only the body and closing line sit under the photo. The photo keeps its height whatever the length of the words, and the cards stack on screens about 950px tall and up.

**The cart.** The Narrative's day (chapter 4, behind "Read the full chapter") includes "An intelligent electric cart arrives at your cottage. It greets you by name…", a later-phase idea. It stays out of the film. On Home it is only in the full chapter, which ends with its own "This imagined day is not a promise of existing services.", and the next card down ("Freedom without needing to drive") starts with staffed shuttles.

## 6. Our Vision, and Home as the short version (built Dec 14, 2026)

Andy's feedback after the seven-chapter Home: too much to scroll through on Home. Owner approved the plan the same day.

- **Our Vision (`app/vision/page.tsx`)** takes everything that was on Home below the hero, in the same order (section 5), plus the parts of the retired Plan story pages that the Vision Book doesn't cover (`docs/02-sitemap.md`, Dec 14 note). A sticky chapter list sits under the header (`components/vision/ChapterNav.tsx`). Its header is chapter 1, "The vision".
- **Home (`app/page.tsx`)**: the hero film, then **"The vision in brief"** (`components/home/VisionBrief.tsx`): one row per chapter 2 to 7, linking to the chapter on Our Vision. *Dec 15, 2026 (owner):* the six cards, each with a Vision Book tagline, read as generic, abstract punchlines, so the section became a list of questions and answers: the chapter's question (its blue label), a concrete answer, and a small photo already on the site, rows split by hairlines like the FAQ (`answer` in `data/home-chapters.json`). Answers: Why Chelan? "Beyond its sparkling lake, majestic mountains, orchards and rolling vineyards lies a community rich in character, warmth and possibility." (Narrative ch. 1, verbatim) · What is planned? "Ten districts on about 150 acres, with homes for every stage of life, a village of cafés and shops, care near the hospital, and parks and trails." (ours, from the district summaries; "Ten" and "150" filled from `data/districts.json` and `data/key-facts.json`; district names left for the map, where they have context) · Who is it for? "Older adults who want to stay independent in Chelan, with care close by when they need it. Also families, and people who work in the valley." (ours, from who each district's homes are for; the Narrative has no sentence naming the audience) · A day in the life: "You simply say, "Take me to the neighborhood café." An intelligent electric cart arrives at your cottage." (Narrative ch. 4, verbatim) · How will it grow? "An early cottage neighborhood could incorporate universal design, reliable connectivity, telehealth-ready spaces and staffed electric mobility where feasible. A later phase might introduce opt-in AI services and coordinated neighborhood commerce." (Narrative ch. 12, verbatim) · Our legacy: "Imagine a person who no longer drives but can still meet friends for coffee, attend a class and shop independently." (Narrative ch. 14, verbatim). The site checks each verbatim answer against the Narrative when it builds. *Later the same day (owner):* each answer sits right under its question, with a large photo beside them (under them on phones) so its details can be seen. "A day in the life" shows the neighborhood shuttle (`step-mobility.jpg`, as in the hero film); "What is planned?" shows a new frame of Andy's drone footage, the hospital campus beside the site with the hills behind (`brief-hospital-aerial.jpg`, DJI_0152 at 0:15), replacing an aerial of mostly open land. The questions are bigger and extra bold here (22px phones, 28px wider, weight 800); Our Vision keeps the smaller blue label, which sits above a large heading there. Then the doorways. The film's "Continue" now goes to "The vision in brief".
- **Chapter labels** ("Why Chelan?") are bigger (17px phones, 20px wider) and lake blue (`chapterEyebrow` in `components/site/layout.ts`), on Home and Our Vision. Andy suggested blue or yellow; yellow text fails contrast (`docs/04`, rule 7), lake-deep passes (5.2:1 on linen, 4.7:1 on sand). *Dec 15, 2026 (owner):* no chapter numbers ("02 ·") anywhere, on the labels, the "The vision in brief" cards or the Our Vision chapter navigator.
- **Hero photo experiment** (`components/home/FilmPhotos.tsx`). Dec 14, 2026: a small framed photo over the playing film was too busy; then the film gave way to photos, full frame or on part of the hero. Andy chose part of the hero with the film still running under a see-through dark layer, and a slower hand-over (2.4 seconds; photo to photo 1.8). Dec 15, 2026 (owner): photos on these lines ("photo" in `data/vision-film.json`): "Technology should quietly support dignity." with the senior and the robot (`plan/vision-technology.webp`, still waiting on Andy's sign-off), "Care that fits into life…" with the check-up at home (`step-healthcare.jpg`), "The freedom to go somewhere…" with the neighborhood shuttle (`step-mobility.jpg`), "A place to meet an old friend…" with friends on a terrace (`step-savored.jpg`), and the closing line with the picture of "A neighborhood that grows with you" (`step-neighborhood.jpg`). No photo on "Imagine growing older…" or "Honor those…". From the first photo on (0:36.5), the film stays dimmed even on lines without a photo, so the hero doesn't switch back and forth between the bright film and photos; the last photo stays when the film ends. The photo takes the right half of the hero; on phones the top 40%, toned down so the words over it stay legible. `?hero-photos=off` shows the film without photos.
- **Yellow keywords** (experiment, Andy's request, Dec 14, 2026; `components/home/FilmText.tsx`): key words of each film line are yellow (`--film-yellow`, #FFD66B), listed under "highlight" in `data/vision-film.json` (the site checks each is in its line). Ours to choose, for Andy to review: generations · Nature, Humanity, Technology · extraordinary · special · without growing limited · dignity · fits into life · freedom · Beauty and dignity · old friend, new one · Honor, Welcome · Chelan, people, generations (line 2, the 150-acre line, has none). `?hero-highlights=off` shows the words plain.

| Text | Source |
|---|---|
| Our vision (Our Vision page title) | Ours |
| A 150-acre master-planned vision for healthy living, active aging, technology-assisted independence and lasting connections. (Our Vision header) | V, p. 1 (from the film script; 150 from `data/key-facts.json`) |
| Inspired by Nature. Guided by Humanity. Empowered by Technology. (Our Vision header) | V, p. 1 |
| Our Vision (nav), The vision in brief, Read our vision, Read the chapter, Chapters (screen-reader name of the chapter list), See the whole plan, Read our vision. / "Why Chelan, who it is for, a day in the life and how it will grow, in seven short chapters." (doorway on The Plan) | Ours |
| The six card lines on Home | V: pp. 4, 7, 8, 11, 17, 33 (`brief` in `data/home-chapters.json`) |
| Lanes designed for walking. (title, Our Vision, walking section) | Ours (CLAUDE.md wording) |
| Within selected cottage neighborhoods, the pedestrian experience would take priority, with conventional vehicle traffic minimized and low-speed electric mobility providing an additional means of getting around. | V, Narrative ch. 7, paragraph 1 |

Still open: the copy kept from the old Plan pages (the village, walking, parks, the four levels of support) predates the Vision Book; it was checked against the rules in `CLAUDE.md` but not rewritten in Andy's words.

## 7. Partner with Us (built Dec 13, 2026; approved Dec 15, 2026)

`app/partners/page.tsx`. **Approved by the owner, Dec 15, 2026,** as built: p. 30 left out, "This vision book" kept word for word, and "Technology innovator or entrepreneur" added as a partner type.

Order since Dec 23, 2026 (owner): Hero → Build a part of it with us → Become a Partner (form). p. 30 ("Shared opportunities for public benefit") is left out because its list of partners names "public agencies", and Andy's sentences aren't shortened (approved Dec 15, 2026). The book's small labels (Developers · Operators · Innovators; Due diligence · Agreement · Execution) are left out, as on Home.

| Text | Source |
|---|---|
| Partner with Us (eyebrow) | Ours |
| Help bring the vision to life | V, p. 31 (heading) |
| Bring your expertise. Share your imagination. Help create something lasting. | V, p. 31 (closing line, used under the hero heading) |
| Become a Partner (button, section heading) | Ours (`docs/07`) |
| Build a part of it with us (heading) | Ours (owner's choice, Dec 24, 2026) |
| All four paragraphs under it | Complete Developer Vision, section 18, verbatim, read from `data/developer-vision.json`. The "We welcome" sentence is shown as a list |
| Tell us who you are and what you have in mind. A member of Chelan Village, LP will follow up. | Ours |
| Form labels, errors, "Send inquiry", "Thank you. We've received your inquiry, and a member of Chelan Village, LP will follow up." | Ours (`docs/07`; reworded Dec 24, 2026) |
| Page description (search results) | Ours, built from p. 31's list |
| This vision book is an invitation to discussion, not an offer of securities, a financial projection or a representation of committed funding. (last line of the form) | V, p. 32, verbatim. It says "This vision book"; Andy to confirm wording that covers the website |

**Dec 23, 2026 (owner), to keep the page simple:**

- Section 18 of the Complete Developer Vision came in, in full although Our Vision has it too, so "luxury" and "master developers" appear in it as Andy wrote them. Its own heading ("A development platform for strategic collaboration") stays on Our Vision; here the owner asked for a different one.
- "A disciplined path to investment" (p. 32) went, except its securities sentence, now at the bottom of the form.
- "Who we're looking for" (p. 31) went: its partner types and deal structures repeat section 18. Lost with it: "We seek partners who bring both execution capability and respect for the broader vision."
- "The future we imagine together" (p. 33) went: it is about beliefs and residents, which Our Vision covers.

Photo: `public/images/partners/partners-hero-land.jpg`, the land today from Andy's drone flight DJI_0155 (0:28), with the hospital campus, the town and the lake beyond.

The robot, self-driving and car-free lines that this branch first fixed on the old Plan pages were already replaced on main when those pages moved to Our Vision (Dec 14, 2026). Still open: the Research Library report "Growing older by the lake" (`data/research.json`) lists "robots for routine tasks" as planned. It is research content from Cowork, so it was not changed here.

## 8. Wellness District: What's planned here (added Dec 17, 2026)
Two points added under the existing three (owner request; `places` on the Wellness entry in `data/districts.json`). The names are ours, chosen for concrete details (owner: "concrete details is the goal"). Andy to read.

| Point (name: ours) | Text | Source |
|---|---|---|
| Electric shuttles to the hospital | "A practical initial service might use staffed electric carts and scheduled or on-demand rides. Autonomous operations would begin only when appropriate technology, insurance, safety validation and regulatory permissions are in place." | Narrative ch. 7 "Freedom of movement without dependence on driving", two sentences verbatim, in his order |
| Prescriptions delivered by robot | "Small delivery robots could one day bring prescriptions from a pharmacy to residents' doors, so a refill doesn't mean a trip." then "Autonomous mobility pilots and more advanced robotics could follow when the technology and operating arrangements are ready." | First sentence ours (the Narrative has no line on deliveries of medicine); second Narrative ch. 12, verbatim |

Left out of the owner's notes on purpose: the pharmacy at Lake Chelan Health or "a partner pharmacy" (the hospital is named only as a neighbor, nobody is called a partner), the hospital as "the primary local point of care", and the Pass 2 cost basis from the Site-Wide Consumption & Spend Study (internal research, not public copy). Shuttles start staffed; self-driving and robots only after testing (CLAUDE.md).

Dec 17, 2026 (owner), later the same day: "Walking routes and rides to the hospital" (Narrative ch. 6, verbatim) was cut as too close to "A short walk to the hospital campus"; the shuttle point was renamed from "Electric shuttles, self-driving in time"; and these two points no longer carry the "Concept" tag (the note under the list still says the places are planning concepts).

## 9. Our Vision in Andy's "Complete Developer Vision" (Dec 22, 2026)

Andy supplied a third document, **"Apple Blossom Commons | Complete Developer Vision"** (Word, last saved Dec 19, 2026, kept outside the repo; about 4,200 words, an opening, 20 headed sections and a one-page framework). It holds the exact language he wants on `/vision`. The owner approved the content plan on Dec 22, 2026 (`Claude outputs/vision-page-content-plan-2026-12-22.md`, not in git) with one condition: **keep the language seen in the document**. So "luxury", "public agencies" and "master developers" stay where Andy wrote them, on this page only; the plan's suggestions to remove them were not taken.

**The text** is in `data/developer-vision.json`, copied from the Word file by script and compared with it (identical). Three mechanical changes: the acreage is `{siteAcres}`, doubled spaces are single, and the stray "19." before "From vision to reality" is dropped. `lib/developer-vision.ts` reads it, and `quoteFrom` stops the build if a pulled line isn't word for word.

**The whole page is built (Dec 22, 2026), and only the document's text is on the page** (owner: "making sure not to paraphrase or summarize the content"). Each section shows its heading, whole sentences from it and a picture, then every paragraph in order behind "Read the full section". `lib/developer-vision.ts` stops the build if a line shown isn't whole and word for word. What isn't from the document: button and link labels, the district map's names and disclaimer, photo descriptions, and the doorway cards that end the site's pages. Checked against the Word file in both directions: every paragraph is on the page.

**Order (owner, Dec 22, 2026): the sections follow the document**, and so do the lines shown from each (`Lines` in `VisionChapters.tsx` sorts them). One exception: "One connected community", the document's last page, sits near the top so the vision can be understood at a glance.

| Part | What it shows | Source |
|---|---|---|
| First screen (`VisionHeader.tsx`) | The cover's label, headline and subhead; "Our vision for Apple Blossom Commons is to establish…"; "A community where people can continue to live independently…". Photo `step-neighborhood.jpg`. Replaced the title "Our vision" and the two Vision Book cover lines | V |
| One connected community (`VisionFramework.tsx`) | The framework table from the last page as a diagram, moved to the top because it explains the vision at a glance; the disclaimer in full under it. Each of the four parts links to its chapter | V |
| Inspired by Nature… (`VisionOpening.tsx`) | The slogan and both aspirations, then the whole opening section | V |
| Possibilities of Chelan (`#why-chelan`) | Section 2. The hospital, CVCH and Walmart photos came off on Dec 22, 2026 (owner), for the planned "Why Chelan?" page; they are also on the Wellness District page | V |
| Master planning (`#what-is-planned`) | Section 3; Andy's district map | V |
| Aging in place (`#who-is-it-for`) | Section 4, with its ten kinds of homes and care as one large photo beside the list of names; sections 5 to 8 | V |
| Imagine a day (`#a-day-in-the-life`) | Section 9 whole, as five photo cards; section 10 | V |
| A complete community (`#community-living`) | Sections 11 to 15 | V |
| Responsible development (`#how-will-it-grow`) | Sections 16 to 18; section 19 whole, as three steps and two tracks; section 20 | V |
| A legacy (`#our-legacy`) | Section 21, ending on the document's last lines | V |
| Chapter names in the sticky list | Each is a phrase from the document. The earlier ids didn't change, so old links work; `#community-living` is new | V |
| "Read the full section", "Show less", "Explore Chelan Wine Village", "Partner with Us" | Buttons and links | Ours |

**Opening a section hides its preview** (owner, Dec 22, 2026), so no sentence shows twice; "Show less" brings it back. Photos, the district map and the photo list of homes and care stay. The two "Our aspiration…" lines beside the slogan stay too: they come from the document's cover, so the full text doesn't repeat them. The rule is `data-preview` in `app/globals.css`.

Sentences that set limits (care, prices, privacy, land rights, funding) are part of the preview and of the full text, so they show whether a section is open or closed. Two exceptions show only in the full text (owner, Dec 22, 2026): "The platform must remain accessible to people who do not use smartphones…" ("With appropriate consent and privacy safeguards" stays in that preview) and, in "Exploring a new model", "No funding, partnership or public endorsement is assumed.", which follows the collaboration it limits.

**Formatting pass (owner approved, Dec 22, 2026; branch `vision-page-formatting`).** No wording or order changed.

- **Chapter list:** kept, because the page is long, but slimmer (44px): plain names with a sage underline on the current one, so it no longer looks like a second copy of the header.
- **One connected community:** the four parts are photos filling their cards, white text on a dark fade like the district heroes (4.5:1 or better at every width checked).
- **"Show the full text" is gone.** It opened every section at once, but beside "Read the full section" it read as the same button twice.
- **Imagine a day:** the heading is on top and the cards use the full width, photo beside text. The side list, which repeated each card's first words, is gone. Clock times weren't added because the document gives none.
- **Creating an intelligent and connected community:** `vision-technology.webp` (the helper robot) is beside the opening lines. Andy hasn't approved this picture yet (`docs/09`).
- **Strategic collaboration:** the text runs on beside "We welcome" instead of starting again under it.
- **The sage line at the side of a paragraph** now marks only the sentences that set limits.
- **Phones:** the first photo sits right under the headline.
- **Polish pass (same day).** Neighborhood mobility, Chelan Wine Village and "Exploring a new model" put the heading on the left and the text on the right (`Wide` in `VisionChapters.tsx`), so no section leaves half its row empty. Hyphenated words stay on one line (`Unbroken.tsx`; the characters don't change). Phones: step numbers sit beside their text, and the district links are 44px tall.
- **Sections slide open and closed** (owner, Dec 22, 2026; `lib/section-slide.ts`). About 0.4 seconds; the button glides to its new place and the page follows it if it would leave the screen. With reduced motion the section switches at once.
- **The ten kinds of homes and care are one large photo and a list** (owner, Dec 22, 2026; `HomesAndCare.tsx`), instead of ten small photos. All ten names stay in view, in Andy's order; pointing at, tapping or tabbing to one shows its photo. A carousel was considered and left out: it would hide most of the range the sentence is about.
- **What the AI assistant "could help" with is a bulleted list** under Andy's sentence, beside the robot photo, instead of six colored tiles that looked like buttons.
- **Opened text starts right under its heading** (owner, Dec 22, 2026). In "Beautiful homes…" and "Creating an intelligent and connected community" it used to start below the photo and left a gap; now it runs beside the photo (`Beside` in `VisionChapters.tsx`).
- **"Exploring a new model" preview** now opens with the challenges communities face, then what Apple Blossom Commons could demonstrate. The sentence about "these strengths" is only in the full text, because the strengths it refers to are named there.
- **Line spacing is 1.32** for paragraphs, lists and captions (owner, Dec 23, 2026); on every page since Dec 24, 2026. See `docs/04`, Typography.

**Where the page's earlier text went (Dec 22, 2026).** The words are unchanged.

| Earlier text | Now |
|---|---|
| Narrative "A village worth stepping outside for" | Chelan Wine Village page |
| "Close to what matters most" (Vision Book p. 22) and Narrative "Healthcare close to home" | Wellness District page |
| Narrative "Growing older without growing apart" and "The intelligent cottage" | Orchard Grove page |
| "Move in once, stay as your needs change" (opening paragraph; the page already lists the four levels) | Heritage Grove page |
| Narrative "The beauty of Chelan, the promise of tomorrow", the Vision Book p. 4 line, and the migration figures (`MigrationEvidence.tsx`) | **Held for the planned "Why Chelan?" page** for potential partners. Section 2 of the Complete Developer Vision and the nearby photos would suit it too |
| Narrative chapters the new document covers (master plan with a purpose, day in the life, freedom of movement, AI companion, homes for different circumstances, responsible growth, vision to reality, invitation, legacy) | On file in `data/vision-narrative.json`, not shown on `/vision` |
| "See the land for yourself" (`TourTeaser.tsx`) | Off the page: its words aren't Andy's. Site Tour is in the header |

The district sections are in `components/district/DistrictStories.tsx`. Home quotes this document too since Dec 23, 2026 (section 10).

For Andy: "share experience with younger generations" ("Healthy living, recreation and lifelong learning") may be meant as "experiences"; kept as written.

## 10. Home in Andy's "Complete Developer Vision" (Dec 23, 2026)

Owner request: with Our Vision rebuilt around "Master Plan Vision & Community Legacy", Home should tell the same story, the words over the drone film included, so a first-time visitor quickly understands what the project is for. Every line below is a whole sentence (or cover line) of the document, and the build stops if one isn't word for word (`lib/vision-film-check.ts`, `lib/home-chapters.ts`). Home keeps to the site's excluded words ("luxury", "public agencies"); no line chosen uses them.

**Hero film** (`data/vision-film.json`). The document's title sits above the first section's lines, and the first line is Our Vision's headline. The footage is the same file: the words are re-timed to it, so nothing was re-cut or re-uploaded.

| Starts | Section | Line | From |
|---|---|---|---|
| 0:00 | Our vision | 150 acres. One connected community. A lifetime of possibilities. | cover |
| 0:05 | Our vision | A Community for Healthy Living, Active Aging, and Lasting Connections. | cover |
| 0:11 | Our vision | Inspired by Nature. Guided by Humanity. Empowered by Technology. | cover |
| 0:17 | Why Chelan? | Our intention is not to change what makes Chelan special, but to discover, connect and enhance its existing qualities through thoughtful master planning. | discovering-chelan |
| 0:27 | Independence | A community where people can continue to live independently, actively and meaningfully throughout the different seasons of their lives. | opening |
| 0:35 | Independence | We envision intelligent homes that can adapt to preferences and evolving needs. | technology-assisted-living |
| 0:41 | Independence | One of the most compelling advantages of Apple Blossom Commons is its proximity to established healthcare facilities. | healthcare |
| 0:48.5 | Independence | Growing older should not necessarily mean losing the freedom to go places. | neighborhood-mobility |
| 0:54.5 | Belonging | A place where everyday activities naturally create opportunities for human connection. | complete-community |
| 1:00.5 | Our legacy | Embracing the Beauty of Chelan. Reimagining the Future of Community Living. Creating a Legacy for Generations. | legacy |

Sentences over 100 characters are a step smaller, so they don't push the text up over the view. The last line's three sentences appear one at a time, like the slogan, each on its own line.

**The vision in brief** (`components/home/VisionBrief.tsx`) opens with the sentence that says what the project is ("Our vision for Apple Blossom Commons is to establish…", as at the top of Our Vision) and ends with the document's note that the plans are conceptual. The six rows, photos and links are the same; the answers are new, and "A day in the life" is now "Imagine a day", as on Our Vision.

| Row | Answer | From |
|---|---|---|
| Why Chelan? | The presence of a modern community hospital, established healthcare services, everyday shopping conveniences, recreation and regional infrastructure creates a compelling foundation for senior-friendly development. | discovering-chelan |
| What is planned? | Apple Blossom Commons envisions a thoughtful mix of residential, healthcare, commercial, recreational, hospitality and civic uses. | complete-community |
| Who is it for? | For longtime residents of Chelan and Manson, we hope to create opportunities to downsize without leaving the community they love. For retirees seeking a new chapter, we hope to offer an attractive alternative to conventional retirement communities. For households with more modest resources, we seek housing choices that allow them to participate in the same welcoming community. | beautiful-homes |
| Imagine a day | Later, you decide to meet a friend for coffee. You simply ask your personal AI assistant to arrange a ride to the neighborhood café. An intelligent electric neighborhood cart arrives outside your cottage. | imagine-a-day |
| How will it grow? | Initial phases could focus on essential physical foundations, accessible housing, pedestrian connectivity and complementary commercial opportunities. Additional independent living, assisted living, nursing care, healthcare, civic and recreation facilities could follow as suitable operators and resources become available. | vision-to-reality |
| Our legacy | A place where growing older does not necessarily mean growing apart from the people, places and experiences that make life meaningful. | legacy |

**Polish pass (Dec 23, 2026).** No wording changed.

- **Dark fade behind the film's words** (`Hero.tsx`): on wide screens a soft pool of the same brown sits behind the words only, so the view beside them stays bright. On phones the fade is measured in pixels, because the words are about as tall on a short phone as on a long one. The small label, the hardest text to read, typically measures 4.5:1 or better at every size checked (320 to 1440px wide); a few bright spots dip to about 4:1 on an iPhone SE and a tablet.
- **Small phones:** the hero card grows to fit its words (its label was cut off at 320px), and the header's name takes two lines below 360px so Menu fits.
- **Hero buttons** end where the controls under them end, on wide screens.
- **The vision in brief:** on phones "Read our vision" comes after the sentence, not before it.
- **Doorway cards** (`DoorwayCards.tsx`, every page that has them): on tablets the third card fills the second row, instead of leaving a gap beside it.

Replaced on Home: the Vision Book film lines (section 3), the Vision Narrative answers, and the two answers in our own words (section 6). For Andy to review: which lines were chosen, and the yellow keywords.

## 11. Why Chelan? (built Dec 22, 2026; visitor section added Dec 26, reordered and shortened Dec 27, hero and nearby photos Dec 28, 2026)

`app/why-chelan/page.tsx`, at `/why-chelan`: introduces Chelan to potential partners. The owner approved the plan on Dec 22, 2026. Andy's paragraphs are shown whole and read from the data files, never typed into the page; the build stops if one can't be found. The page as served was compared with the data files by script: all identical. **V** = Complete Developer Vision, **N** = Vision Narrative, **B** = Vision Book.

**Order (owner, Dec 27, 2026):** the lake, what is nearby (photos first, as the hook), who visits, who moves here, the vision, then the partner link. The long vision text sits last because it is about Apple Blossom Commons rather than Chelan, and it ends on "inspire collaboration".

**Shortened (owner, Dec 27, 2026):** each point is made once. Off the page: "Beyond its natural beauty…" and "The region's hydropower resources…" (sections 2 and 16; both are whole on Our Vision, and the Narrative ch. 6 paragraph covers what is nearby), the 38% Seattle-area share, and the small labels above the two evidence headings. If the "regional infrastructure" paragraph ever comes back, bring the section 16 paragraph with it: it says capacity is not assumed.

| Part | Text | Source |
|---|---|---|
| Opening | "Why Chelan?" (heading). Until Dec 28, 2026 it was the label over "The beauty of Chelan, the promise of tomorrow" (N, ch. 1), which the owner found too abstract; that title now shows only on "Read the full chapter" | Ours |
| | "The intention is to reveal and celebrate what makes Chelan special, not to replace it." Photo `lake-chelan-view.jpg` fills the hero, with white text, like the district heroes (owner, Dec 28, 2026) | B, p. 4 |
| Close to what matters most | Heading | B, p. 22 |
| | Hospital, CVCH and Walmart in the slideshow (`NearbyPhotos.tsx`), as on Wellness District. It was three separate photos for a day; the owner brought it back because drone photos lose their detail when small. Screen readers get p. 22's whole sentences; the captions are shortened from them | B, p. 22 |
| | O'Reilly Auto Parts, "Everyday car parts and supplies", in the same slideshow, on this page only. Photo `nearby-oreilly.jpg`: DJI_0186 at 0:53, cropped | Ours (owner request, Dec 28, 2026) |
| | "Nearby ball fields", "A baseball field and open green space", in the same slideshow, on this page only. Photo `nearby-ball-fields.jpg`: DJI_0171 at 0:45. No proper name until it is confirmed (a 2012 state cleanup report lists Lake Chelan School District ball fields north of Apple Blossom Drive, which may be these), and nothing about public use | Ours (owner request, Dec 28, 2026) |
| | "Riverwalk Park", "A waterfront boardwalk and walking paths", and "Downtown Chelan", "Local shops, restaurants and places to stay", in the same slideshow, on this page only. Photos `nearby-riverwalk.jpg` and `nearby-downtown.jpg` (Campbell's hotel, not named in the caption): "Chelan, WA - Riverwalk 02" and "Chelan, WA - Campbell's" by Joe Mabel, Sept 7, 2008, Wikimedia Commons, cropped. CC BY-SA 3.0: the credit line under the slideshow must stay while the photos are used | Ours (owner approval, Dec 28, 2026) |
| | Slideshow order: Andy's three places, then Riverwalk Park, downtown, the ball fields and O'Reilly | Ours |
| | "Apple Blossom Commons benefits from the presence of… Their presence does not establish a formal partnership…" | N, ch. 6 |
| A place people already love to visit (`VisitorEconomy.tsx`, `data/visitor-economy.json`) | Heading, one short paragraph, three figures, source footnote with a link to Chelan Today (`data/sources.json`, `berk-tourism-2026-02`). Page numbers are in the data file | Ours (owner approval, Dec 26, 2026); figures from the Chelan County Tourism Impact Assessment, BERK Consulting, Feb 2026 |
| | "At the same time, we welcome new permanent residents…" | V, section 15 |
| Who is moving to Chelan (`MigrationEvidence.tsx`) | Heading, explanation with the "a pattern, not a proven flow" caveat, chart, source footnote with a link to Who Chooses Chelan (`uw-apl-migration-2010-2020`) | Ours (homepage mockup, Oct 16, 2026) |
| The future we imagine together | Heading. Dec 27, 2026: the section moved here from second place and got a heading | B, p. 33 |
| | "Apple Blossom Commons is an approximately 150-acre master-planned vision…" and "This is a vision in the making…", just above the buttons. Photo `hero-still.jpg`. The whole chapter opens under "Read the full chapter" (`ChapterDetails.tsx`) | N, ch. 1 |
| Next step | "Partner with Us", "Read our vision" | Ours |
| Links from other pages (owner, Dec 28, 2026) | "More about Chelan" (Home, Our Vision, Wellness District); "Our Why Chelan? page has more about the town and what is nearby." (About Us) | Ours |

Left out because they repeat the lines above: the Complete Developer Vision's section 2. The section is whole on Our Vision.

Left out of the visitor section on purpose: 30 visitors per resident (suggests crowding), tourism wages and residents' housing worries (they need more context than a short section allows), and the 4 million visits to the town (counted differently, locals included, so it can't sit beside 2.6 million). The study is not a tourism promotion strategy: never suggest the county endorses the plan, or that tourism figures show demand for homes or returns.

**For Andy to confirm:** (1) using the Vision Narrative's text here; (2) the visitor and migration sections, whose words are ours; (3) the shortened photo captions, and O'Reilly Auto Parts, the ball fields, Riverwalk Park and downtown, which the Vision Book doesn't name.

**Still to add (owner, Dec 28, 2026):** Don Morse Memorial Park, once there is a photo we may use. None with an open license was found on Wikimedia Commons or Openverse. A newer downtown photo from the owner or Andy could replace the 2008 one.
