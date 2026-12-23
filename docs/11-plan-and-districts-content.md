# 11 — The Plan page and district pages (content pack v1)

*Prepared in Cowork, 2026-10-28, from the July 2026 masterplan (jeffrey mak: architect ltd). Put this file in the repo as `docs/11-plan-and-districts-content.md`. It adds to `docs/10-content-v2.md`. Where the two conflict, this file wins for The Plan and district pages. Every line follows the public copy rules in `CLAUDE.md`.*

Words in [brackets] are notes for the builder, not copy.

---

## 0. Read this first (for Claude Code)

1. **Get approval before building.** This pack adds five sections to The Plan and one section to every district page, plus a new `places` field in `data/districts.json`. That's a major feature under `CLAUDE.md`. Play back the plan, propose the components, and wait for a yes.
2. **One source for the data.** The proposed replacement for `data/districts.json` is in `docs/11-districts-proposed.json`. After approval, replace `data/districts.json` with it, update the `District` type and mapping in `lib/districts.ts` to carry `places`, and delete the proposed file. `internalNotes` still never reaches a page.
3. **Shared text.** The village cards on The Plan read from `places` on the Wine Village entry. Don't type them into a component.
4. **Never work from the masterplan PDF itself.** The sheets are overlaid with unrelated material: a "Bellissimo" 400+ unit project, a Kidder Mathews lease listing, 103 Golden Ave, Walmart visit counts, a retail parking table and a phasing diagram. None of it is about Apple Blossom Commons. Everything usable is already in this pack (see section 4). *Exceptions (owner decisions, Dec 15 and 17, 2026):* the Wine Village, Wellness District, Orchard Grove, Heritage Grove, Apple Blossom Residence, Harvest Crossing, Summit Recreation Park, Discovery Commons, Orchard Preserve and Grand Orchard Hotel maps in section 2.3, and the Heritage Grove card text from page 11 (section 2.2).
5. **Everything here is a concept.** Each district page and the new Plan sections carry the concept note in section 1.9.

---

## 1. The Plan (/plan)

**New page order:** Hero · Intro · 3D explorer · How it fits together · **A neighborhood designed for walking** · **The village at the center** · Care, close by *(expanded)* · **Parks, trails and open space** · **What guides the plan** · Why Chelan.

Keep the hero, intro, 3D explorer, How it fits together and Why Chelan as they are (copy in `docs/10-content-v2.md`). New and changed sections follow.

### 1.1 How it fits together [one wording change]
- In "Built in phases.", keep the text and add a jump link: **How the plan grows →** [→ #guiding-ideas]

### 1.2 A neighborhood designed for walking [id="walking"; new]
- **Heading:** A neighborhood designed for walking
- **Intro:** The plan puts everyday places close together. From the village center, most of the community is planned within about a 15-minute walk.
- **Items** [four short items, same style as How it fits together]:
  - **Five, ten, fifteen minutes.** Homes, shops, care and parks are arranged in rings around the village, so a coffee, a checkup or a trailhead is meant to be a short walk away.
  - **Lanes without cars.** Car-free lanes are planned to link the neighborhoods to one another. Slow, low-speed shuttles or carts could share them, so getting around stays easy for everyone. *(concept)*
  - **A main street to the hospital campus.** A shopping street is planned to run through the middle of the plan, from the northeast corner to the hospital campus.
  - **Trails all the way through.** Walking and bike trails are planned to connect every neighborhood, the parks and the village, with a hiking trail along the eastern edge.
- **Visual** [walk-ring diagram: three soft concentric rings centered on Harvest Square, drawn over the flat 2D plan. Label them "about 5 min", "about 10 min", "about 15 min". The radii are not confirmed with the architect (`docs/09-open-items.md`), so read them from one constant marked TBC, and put this caption under the diagram: "Walking times are approximate. Illustrative interpretation of the July 2026 masterplan." HTML equivalent: the four items above.]

### 1.3 The village at the center [id="village"; new]
- **Heading:** The village at the center
- **Intro:** Chelan Wine Village is planned as the heart of the community: a small village of tasting rooms, cafés and places to eat, laid out for people on foot. It's sized to add to downtown Chelan, not compete with it.
- **Cards** [five cards, each with a name, a line of text and an image slot (section 3). Read the names and text from the first five entries of `places` on the `wine` entry of `data/districts.json`: Harvest Square, Vintner's Walk, The Tasting Courtyard, Market Hall, The Barrel House. The sixth entry, "Neighborhood shops", appears on the district page only.]
- **Link:** Explore Chelan Wine Village → [/districts/wine-village]

### 1.4 Care, close by [id="care-close-by"; expanded]
Keep the heading, both paragraphs, "Technology that supports people" and the link from `docs/10-content-v2.md`. Add one paragraph after the first one:

- **New text:** Senior homes are planned around quiet courtyards, so residents have a protected garden for a short walk or a seat in the sun, right outside their door. Shared clubhouses are planned for the things that make a day good: a fitness room, a library, a place to have a meal or host family overnight. *(concept)*

[Name Lake Chelan Health only as a neighbor ("the hospital campus"). Don't name Columbia Valley Community Health on this page.]

### 1.5 Parks, trails and open space [id="outdoors"; new]
- **Heading:** Parks, trails and open space
- **Intro:** A large share of the land is planned to stay open: orchards, trails, play areas and a lookout at the top of the site.
- **Items** [three items with image slots]:
  - **Summit Recreation Park.** Sports fields, a playground, a small pond and a rink that could be roller skating in summer and ice skating in winter. *(concept)* → [/districts/summit-recreation-park]
  - **Orchard Preserve.** Open hillside with a nature trail and a scenic overlook at the highest point of the site, looking out over the town. → [/districts/orchard-preserve]
  - **Green edges.** Planted buffers are planned along the busier roads, so homes look out on green rather than traffic.

### 1.6 What guides the plan [id="guiding-ideas"; new]
- **Heading:** What guides the plan
- **Intro:** A few simple ideas shape every part of Apple Blossom Commons.
- **Items** [six items in a 3 × 2 grid; one column on phones]:
  - **Homes for people who live here.** The plan is meant first for people who call Chelan home all year, including local workers and families.
  - **Built for aging in place.** Level paths, shorter blocks, single-level homes and daily needs close by, so you can stay in your neighborhood as your needs change.
  - **Designed for walking.** Getting around on foot, inside the community and to the places nearby, is planned in from the start.
  - **Firewise from the start.** Site and building design follow Firewise principles, and emergency access is planned with the hillsides in mind.
  - **Sized for year-round life.** Roads, water and power are planned around the people who live here all year, not the busiest summer weekend. That work is still being studied.
  - **Growing at the right pace.** Each neighborhood comes when there's real demand for it. How many homes the land should hold will be settled through the public review process, not decided up front.

[Don't add a source line, a quote or any mention of a plan by the City (`CLAUDE.md`, public copy rules). These are presented as Chelan Village, LP's own ideas.]

### 1.7 Why Chelan
No change.

### 1.8 Metadata
- **Description:** A long-range plan near Lake Chelan: homes for every stage of life, a small village at the center, care close by, and parks and trails throughout, growing one neighborhood at a time.

### 1.9 Concept note [small text at the end of each new section that names places, and on every district page]
Names and places are ideas from the July 2026 masterplan. They're planning concepts and will change as the plan is refined.

---

## 2. District pages (/districts/[slug])

### 2.1 New section: What's planned here [new; directly under the hero, before "At a glance"]
[Order changed Dec 4, 2026 (owner decision): "What's planned here" now comes first. "At a glance" was trimmed at the same time to the locator map plus the `glanceFacts` lines in `data/districts.json` (figures, location and status); lines that only name a place are left to the place cards. Summit Recreation Park and Orchard Preserve have no `glanceFacts`, so their "At a glance" shows only the heading, the map and the map link. The Plan page still shows every `publicFacts` line.]
- **Heading:** What's planned here
- **Layout** [a list of cards from `places` in `data/districts.json`: name, then one or two lines of text. Two columns on desktop, one on phones. Add an image slot only where section 3 gives a brief. If a place's text ends with "(concept)", show that word in the muted style rather than in parentheses.]
- **Under the list:** the concept note from section 1.9.
- Discovery Commons only: show this line above the list, in the same style as the intro: **This is an aspiration, not a commitment.**
- *Dec 18, 2026 (owner: the section "kinda repeats the content above it"):* Discovery Commons no longer shows "What's planned here". In its place is a section from page 18 of the **July 16, 2026** masterplan (`260716 - Apple Blossom Commons - Reduced.pdf`), stored once as `feature` on the Discovery Commons entry in `data/districts.json` (component `components/district/DistrictFeatureSection.tsx`). Heading, the sheet's lead line in sentence case: "A hub for lifelong learning, connection, and community engagement". List, the architect's words with periods added: **Learn** "Programs and resources for all ages." **Engage** "Spaces that bring people together." **Thrive** "Support for well-being and personal growth." **Belong** "A welcoming place for every generation." **For the owner and Andy to approve.** The concept note follows. The picture is `discovery-education-center` (AI image made by the owner after the page 18 rendering; original in `reference/plan-image-originals/`). Its monument sign reads "CHELAN Civic & Education Center", which could be read as a City of Chelan building (public copy rules); flagged to the owner on Dec 18, 2026. The district's `places` stay in the data for The Plan page's cards. The "This is an aspiration, not a commitment." line now comes from the map's intro (section 2.3). Our words: the alt text.
- *Dec 18, 2026 (owner):* Orchard Preserve's cards under "What's planned here" are replaced by the owner's three lines (source not named; they are not on the July 2026 masterplan sheet), with "connecti" fixed and periods added: **Green space** "Open spaces to relax, play, and connect with nature." **Common areas** "Gather, celebrate, and connect in welcoming spaces for all." **Bike trails** "Scenic trails that connect neighborhoods, parks, and the town center." The old cards (Scenic overlook, Open hillside, Bike and walking trails, RV park and campground) are gone; the overlook, open spaces and RV park now show in the map legend above (section 2.3). These cards were only used on this page.
- *Dec 17, 2026 (owner):* the Wellness District and Orchard Grove cards carry no "Concept" tag ("(concept)" removed from their `places` text). The concept note under the list still says the places are planning concepts.
- *Dec 17, 2026 (owner):* Orchard Grove's cards give the home counts from the Aug 25, 2026 plan stats workbook (Orchard Grove sheet): 63 cottage homes, 30 townhomes, about 23 apartments (28,000 sf at about 1,200 sf each). They live once in `homeCounts` on the Orchard Grove entry in `data/districts.json` and are filled into the cards and the Plan's facts line. A new card, **Apartments** (ours): "About 23 apartments, designed with accessibility as a priority for people who want to age in place." It follows Andy's legend line ("55+ apartments… designed with ADA accessibility requirements as priority for age-in-place owners") without "55+" (undecided, `09-open-items.md`). The townhomes card's "A range of townhomes" became "30 townhomes". Other ideas offered the same day (inside the cottage, lanes designed for walking, technology residents choose) were not taken.
- *Dec 17, 2026 (owner):* Apple Blossom Residence's cards give the home counts from the Aug 25, 2026 plan stats workbook (Apple Blossom Residence sheet): 64 townhomes and 37 duplex / single-family homes, stored once in `homeCounts` and filled into the cards and the Plan's facts line. "Townhomes and apartments" became two cards (ours, after the page 12 legend): **Townhomes** ("64 larger, family-sized townhomes, designed as market-rate homes.") and **Apartments**. **Detached homes** now reads "37 single-family and duplex homes with private backyards…". Apartments: first left out as an open item, then the same day (owner: "You can have it say about 231 apartment units") the card reads "About 231 larger, family-sized apartment units, designed as market-rate homes." (the workbook's three apartment buildings, 75 + 56.25 + 100 at about 800 sf each), and the Plan's facts line reads "64 townhomes · 37 duplex / single-family · ~231 apartments (planning concept)", replacing "Apartment count under review". No district total is shown.
- *Dec 18, 2026 (owner request):* Harvest Crossing's cards give the home counts from the Aug 25, 2026 plan stats workbook (Harvest Crossing sheet): 200 apartments (two 80,000 sf buildings at about 800 sf each, the working figure approved Oct 16, 2026) and 32 townhomes (48,000 sf at about 1,500 sf each), stored once in `homeCounts` and filled into the cards and the Plan's facts line. **Apartments near the village** now opens with "200 studio and one-bedroom apartment units". New card **Townhomes** (ours): "32 townhomes for people who work in Chelan and want a bit more room." The workbook's Summary tab gives about 133 apartments (the same 160,000 sf at 1,200 sf); the district sheet's 200 is used. No district total is shown.
- *Dec 18, 2026 (owner):* two Summit Recreation Park cards take the owner's wording (corrected the same day; a first try using the page 15 photo captions was wrong): **Vineyard hiking trail** "Scenic trails with native landscaping promote wellness, connection to nature, and the beauty of Chelan." and **Children's discovery park** "Nature-inspired play encourages creativity, exploration, and outdoor fun for children and families." The other Summit cards keep their text.
- *Dec 17, 2026 (owner: "I prefer the language from the master plan"):* where a Heritage Grove card has a matching item on page 11 of the masterplan PDF, its text is now the architect's caption, with only spelling fixed ("Alzhiemers" → "Alzheimer's"). The card names stay. Matches: Memory care ← MEMORY CARE; Assisted living ← ASSISTED LIVING; Nursing care ← NURSING ASSISTANCE; Fitness for every age ← SENIOR FITNESS CLASSES; Dining ← DINING CHOICES; Activities and classes ← ACTIVITIES; Pet-friendly homes ← PET-FRIENDLY HOMES. With the new text these cards no longer carry "(concept)"; the owner also removed it from Shared clubhouses the same day, so no Heritage Grove card has the tag. Independent living, Garden courtyards and Shared clubhouses have no page 11 caption and keep their text (the page 10 map now gives the courtyard and club house wording beside them). Page 11's photos are not used.

### 2.3 On the masterplan [Wine Village, added Dec 15, 2026; Wellness District, Orchard Grove, Heritage Grove and Apple Blossom Residence, added Dec 17, 2026; Harvest Crossing, Summit Recreation Park, Discovery Commons, Orchard Preserve and Grand Orchard Hotel, added Dec 18, 2026; owner decisions; directly under the hero, before "What's planned here"]
The district page shows the maps from pages 4 and 5 of the July 2026 masterplan PDF (the page 6 photos are left out: mood images, and some show crowds). Each map is full width with its legend below as text, so the legend is the map's text equivalent. Data: `masterplanMaps` on the Wine Village entry in `data/districts.json`; images cut by `scripts/plan/district-sheet/masterplan-maps.py` (named `wine-village-maps.py` until Dec 17, 2026); component `components/district/MasterplanMaps.tsx`. A district without `masterplanMaps` skips the section.
- **Legend text:** the architect's legend, with light edits approved by the owner on Dec 15, 2026:

| Architect's wording | On the site | Why |
|---|---|---|
| "the development" (4 times) | "the community" | Vocabulary (`docs/01`) |
| "for convenience and walkability" | "designed for convenience and walking" | Say "designed to be walkable" (CLAUDE.md) |
| "a proxy tasting room" | "a tasting room" | Plain language |
| "restuarants", "neighbouring", "wineries/ breweries", "Car/ Boat" | "restaurants", "neighboring", "wineries or breweries", "Car and boat" | Spelling and punctuation |
| "…the center of Apple Blossom Center East" | "…the center of the village" | Apple Blossom Center is the land platform, not a public place |
| "is located", "located in this area" | "is planned", "planned in this area" | Planning concepts |
| "…the North-East corner of the development to the Hospital" | "…the northeast corner of the community and the hospital" | Grammar; the hospital is named only as a neighbor |

- **Wellness District (owner request, Dec 17, 2026):** the map from page 7 of the masterplan PDF, cut the same way, with its four-line legend as text. As on the Wine Village page, "At a glance" steps aside, so its "Two new 12,000 sf buildings (planning concept)" line leaves the Wellness page (The Plan still shows it). Legend edits, **for the owner and Andy to approve**:

| Architect's wording | On the site | Why |
|---|---|---|
| "Lake Chelan Community Hospital" (no description) | "Lake Chelan Health Hospital – The existing hospital campus." | The name the site may use (owner decision, Dec 13, 2026); the description is ours and says it already exists, so the legend doesn't read as a new building or a partnership |
| "Medical Services - Clinics, Physiotherapists, and Rehabilitation Centers in close proximity of the Senior Care homes for ease of access via car and walking" | "Medical Services – Clinics, physical therapists and rehabilitation centers planned close to the senior care homes, for ease of access by car and on foot." | Capitals and plain US wording ("physical therapists", "close to", "on foot"); "planned" (planning concepts) |
| "Columbia Valley Community Health Center" (no description) | "Columbia Valley Community Health – The existing community health center." | The name the site may use (Dec 13, 2026); our description, as for the hospital |
| "Lot 17 - Medical Assisted Living" | "Medical Assisted Living – Assisted living with medical support, planned beside the hospital campus." | "Lot 17" is a parcel number, not public language (section 4); the description is the Wellness "places" line already on the page |

  Our words: the map title "The district in the wider plan" and the alt text.

- **Orchard Grove (owner request, Dec 17, 2026):** the map from page 8 of the masterplan PDF, cut the same way, with its three numbered lines and the pink arrow's line as text. "At a glance" steps aside here too, so the "63 cottage homes · 30 townhomes · ~23 apartments (planning concept)" line leaves the Orchard Grove page (The Plan still shows it). The sheet's "Life Plan Communities" bullets are left out, as on Oct 28, 2026 (fee and priority-care promises; the other ideas are already in the "Everyday life, taken care of" card). Legend edits, **for the owner and Andy to approve**:

| Architect's wording | On the site | Why |
|---|---|---|
| "55+ Cottage Home Community - Single family detached homes designed for a 55+ of age individuals and couples with the convenience of community amenities nearby while maintaining a level of privacy" | "Cottage homes – Single-family detached homes designed for individuals and couples, with community amenities nearby while keeping a level of privacy." | "55+" is undecided (`09-open-items.md`); grammar |
| "The Recreation Center - This area will include outdoor gardens, tennis courts, running track, and an exhibition hall for community events." | "The Recreation Center – Planned to include outdoor gardens, tennis courts, a walking track and a hall for community events." | "Planned" (planning concepts); "walking track" and "hall" as in the approved `publicFacts` line |
| "Affordable Senior Housing - Townhome complex to provide a variety of typologies of homes for residents" | "Senior townhomes – Townhomes planned to offer residents more than one kind of home to choose from." | "Affordable" is undecided (section 5); plain language |
| "Access to Lake Chelan Hospital and Clinics" (pink arrow) | "The pink route – The way from the cottage homes to Lake Chelan Health Hospital and its clinics." | The hospital's approved name, named only as a neighbor |

  Our words: the map title "The district in the wider plan" and the alt text. **Still on the image:** the architect's label "55+ COTTAGE HOME COMMUNITY" is drawn on the map itself; owner to decide whether it stays while "55+" is undecided.

- **Heritage Grove (owner request, Dec 17, 2026):** the maps from pages 9 and 10 of the masterplan PDF, cut the same way. Page 9 gives the lead line, five numbered lines and the pink arrow's line; page 10 gives the lead paragraph and the two club house amenity lists (shown as headed lists, `groups`). The owner prefers the masterplan's language, so the text stays word for word apart from the edits below. "At a glance" steps aside here too, so the "335,000 sf (planning concept)" line leaves the Heritage Grove page (The Plan still shows it). Edits, **for the owner and Andy to approve**:

| Architect's wording | On the site | Why |
|---|---|---|
| "**Four types** of senoir housing are proposed at the Apple Blossom East development." | "Four types of senior housing are proposed in Heritage Grove." | Spelling; "Apple Blossom East" is an old name for the land, not a public place |
| "Alzhiemers and Dementia focused care" | "Alzheimer's and Dementia focused care." | Spelling |
| "Access to Lake Chelan Community Hospital and Clinics" (pink arrow) | "The pink route – Access to Lake Chelan Health Hospital and Clinics." | The hospital's approved name, named only as a neighbor (as on Orchard Grove) |
| "Senior Care Home Club Houses" (no description) | "Senior Care Home Club Houses" (name alone) | — |
| Page 10: "…and connect residents and visitors to other parts of the development." | "…to other parts of the community." | Vocabulary (`docs/01`) |
| Page 10 list headings (none on the sheet; the map labels say "Independent/ Assisted guest suites and club house" and "Nursing/ Memory care guest suites and clubhouse") | "Independent and Assisted Living club house", "Memory Care and Nursing clubhouse" | Ours, from the map labels, so each list has a heading |

  Kept as written, for the owner to weigh: "24/7 monitoring and care" (Nursing Homes), "24/7 Nurse Care" and "will have", "will be designed", "will be provided" (the cards say the same about care that the earlier wording did, "nursing staff on hand around the clock"; the concept note under the cards still calls them planning concepts). Our words: the map titles "The district in the wider plan" and "A closer look at the senior homes", and the alt text.
- **Apple Blossom Residence (owner request, Dec 17, 2026):** the map from page 12 of the masterplan PDF, cut the same way, with its two numbered lines and the two "green buffer" labels as text. "At a glance" steps aside here too, so the home counts line leaves the page (The Plan still shows them). Edits, **for the owner and Andy to approve**:

| Architect's wording | On the site | Why |
|---|---|---|
| "Family Townhouse/ Apartments - Larger apartments and townhomes designed as market apartments" | "Family townhomes and apartments – Larger apartments and townhomes designed as market-rate homes." | Plain language; "market-rate" as in Andy's legend line |
| "Single Family Detached Homes - Detached homes with private backyards providing a choice of more private living" | "Single-family detached homes – Detached homes with private backyards, offering a choice of more private living." | Grammar |
| "GREEN BUFFER FROM I-150" (map label) | "Green buffer from Chelan Falls Road – A planted edge between the homes and Chelan Falls Road, labeled I-150 on the map." | Ours; the road's name as on the map ("Chelan Falls Rd (I-150)") |
| "GREEN BUFFER FROM APPLE BLOSSOM DR" (map label) | "Green buffer from Apple Blossom Drive – A planted edge between the homes and Apple Blossom Drive." | Ours |

  Our words: the map title "The district in the wider plan" and the alt text.
- **Harvest Crossing (owner request, Dec 18, 2026):** the map from page 13 of the masterplan PDF, cut the same way, with its one numbered line as text. "At a glance" steps aside, so the facts line leaves the page (The Plan still shows it; the counts are on the cards). Edits, **for the owner and Andy to approve**:

| Architect's wording | On the site | Why |
|---|---|---|
| "Workforce Apartments - Studio and One Bedroom Apartments designed in proximity of the retail/ commercial centers provide an affordable option for market apartments" | "Workforce apartments – Studio and one-bedroom apartments designed close to the retail and commercial centers." | Plain language; "an affordable option" left out (no pricing claims, `03-content-and-tiers.md`) |

  Our words: the map title "The district in the wider plan" and the alt text.
- **Summit Recreation Park (owner request, Dec 18, 2026):** the map from page 14 of the masterplan PDF (the owner's viewer numbers it 15), cut the same way, with its legend as text. The sheet's "SUMMIT RECREATION PARK (SOUTH)" heading becomes the map's intro (ours): "The park has two parts: the existing fields and the rink in the north (1 and 2), and the playground, pond and a new field in the south (3 to 5)." Numbered lines 1, 2 and 5 are the architect's words as printed. Edits, **for the owner and Andy to approve**:

| Architect's wording | On the site | Why |
|---|---|---|
| "Playground - Area in Apple Blossom Center for children and families" | "Playground – Area in Apple Blossom Commons for children and families." | Apple Blossom Center is the land platform, not a public place |
| "Decorative Pond - Proposed artificial pond to enhance the eco system of Apple Blossom Center" | "Decorative pond – Proposed artificial pond to enhance the ecosystem of Apple Blossom Commons." | The same; spelling |
| "Trails - … These trails will not be able to accommodate self-driving carts" | "Trails – … These trails are for people on foot, not carts." | Self-driving is a later phase, only after testing (`CLAUDE.md`) |
| "Pedestrian Streets - Car-free streets proposed to link each sub-community to each other. Slow self-driving carts will be permitted on these streets" | "Pedestrian streets – Streets designed for walking, proposed to link each sub-community to each other. Slow, low-speed carts could share them." | "Designed for walking", not "car-free"; no self-driving promise (`CLAUDE.md`; as in section 1) |

  Our words: the map title "The park in the wider plan", the intro and the alt text.
- **Discovery Commons (owner request, Dec 18, 2026):** the map from page 16 of the masterplan PDF (the owner's viewer numbers it 17), cut the same way, with its three numbered lines as text. Only "Community Center" is lower-cased to "Community center"; otherwise the architect's words as printed (Education, Community center, Library). The owner also named the viewer's page 18, which is the Orchard Preserve sheet; on the owner's choice the same day it is not shown here. Because "At a glance" steps aside on pages with maps, its "Aspirational, not a commitment" line no longer shows, so the map's intro (ours) carries it: "This is an aspiration, not a commitment. The masterplan marks where a school, a community center and a library could one day go." Our words: the map title "The district in the wider plan", the intro and the alt text.
- **Orchard Preserve (owner request, Dec 18, 2026):** the map from page 17 of the masterplan PDF (the Orchard Preserve sheet; the owner asked for "page 19", the PDF's last page, which is the whole-site plan with no legend), cut the same way, with its legend as text. Numbered lines are the architect's words as printed, with periods added and "Campground" lower-cased. The Trails line takes the Summit Recreation Park edit ("These trails are for people on foot, not carts."; self-driving is a later phase). **For the owner and Andy to approve.** Our words: the map title "The preserve in the wider plan" and the alt text.
- **Grand Orchard Hotel (owner request, Dec 18, 2026):** the map from page 18 of the masterplan PDF (the owner asked for "page 21", which is the same sheet in the July 16, 2026 PDF), cut the same way, with its three numbered lines as text. The architect's words with periods added, "Hotel Amenity Space" lower-cased, and "visitor's" corrected to "visitors'". **Three edits, following section 4:** the Hotel line drops "65 unit", since the key count is unresolved (65 units on the sheet, 115 keys in the stats; `internalNotes`), and drops "The facility will be technology enhanced for convenience and automation."; the amenity line says "event space" for "convention center". **For the owner and Andy to approve.** Our words: the map title "The hotel in the wider plan" and the alt text. "At a glance" steps aside, as on every page with maps.
- **Land note (owner request, Dec 18, 2026):** on every district page with a drone clip, under the hero's "Illustrative interpretation of the July 2026 masterplan. Not a survey or final design." line: "Some land shown in the drone video and on the masterplan is not owned by Chelan Village, LP." (ours; `components/district/DistrictHero.tsx`).
- **Summit Recreation Park hero (owner request, Dec 18, 2026):** the drone clip is re-rendered the Wine Village way: brighter fill (0.78) and no floating name label, with the same cut and fade-out as before (the color goes at 9.3 s to show the ball fields). The winter (ice) rink photo, then the Children's discovery park photo, take over the hero from 8 s (`heroPlaces`; `single: "after"` on the rink's summer/winter pair in `lib/place-images.ts`; `photosAt` in `lib/district-video.ts`).
- **Apple Blossom Residence hero (owner request, Dec 18, 2026):** the drone clip is re-rendered the Wine Village way: brighter fill (0.78), no floating name label, and the color fades out over the last 2 s (from 18 s). The Townhomes photo, then the Detached homes photo, take over the hero from 14.5 s (owner, same day: earlier than the first 16.5 s) (`heroPlaces`, `photosAt` in `lib/district-video.ts`). Render settings are in `scripts/district-videos/prepare.mjs`.
- **Hero photos cycle (owner request, Dec 19, 2026):** on the Wine Village, Wellness District, Apple Blossom Residence, Summit Recreation Park and Grand Orchard Hotel pages, every "What's planned here" photo now takes its turn in the hero, and they keep cycling after the last one instead of it staying, as on the Orchard Preserve page. `heroPlaces` lists every place (the two named above still come first); `photosLoop` in `lib/district-video.ts`. The Seasonal rink shows its winter (ice) side, then its summer (roller) side right after (owner, same day; `heroBoth` in `lib/place-images.ts`).
- **Harvest Crossing hero (owner request, Dec 20–21, 2026):** a drone clip, DJI_0173 0:00–0:15, with Harvest Crossing painted on "bright and obvious": the masterplan's pale tan is deepened to amber (same hue), and the color fades out over the last 2 s (from 13.1 s). Only the tracer's keyframes at 0 s and 15 s are used, so the near end stays off Isenhart Road. From 10 s the three "What's planned here" photos (Apartments near the village, Townhomes, Live-work zone) take over the hero and keep cycling, as on the other district pages (`heroPlaces`; `photosAt` and `photosLoop` in `lib/district-video.ts`). Render settings are in `scripts/district-videos/prepare.mjs`.
- **Heritage Grove hero (owner request, Dec 21, 2026):** a drone clip, DJI_0173 0:20–0:35, with Heritage Grove painted on "bright and obvious": the masterplan's pale yellow is deepened (same hue), the edge follows the road as hand-drawn in the tracer, and the color fades out over the last 2 s (from 13.1 s). So the color stays bright on the page, the mini-map card waits until 4 s (`cardAt`) and the dark fade ends just past the hero text (`shortFade`). From 10 s the ten "What's planned here" photos take over the hero and keep cycling, as on the other district pages (`heroPlaces`; `photosAt` and `photosLoop` in `lib/district-video.ts`). Render settings are in `scripts/district-videos/prepare.mjs`.
- **Orchard Grove hero (owner request, Dec 23, 2026; temporary):** there is no good drone clip of this district yet, so its five "What's planned here" photos fill the whole hero and keep cycling, 5 seconds each with the usual 1.8 s crossfade, on phones too (`heroPlaces`; `components/district/HeroSlideshow.tsx`). There is a pause button, and with reduced motion it stays on the first photo. The mini-map card shows only the map. The land note is left out, as it is about the drone video. When a clip arrives, add it as for the other districts (`lib/district-video.ts`) and it replaces the slideshow.
- **Our words** (to be read by the owner and Andy): the heading "On the masterplan"; the map titles "The village in the wider plan" and "A closer look at the village"; the caption "From the July 2026 masterplan. Illustrative, not a survey or final design."; the link "Open the map full size"; and each map's alt text.
- **Hero mini-map** (same day, every district page): the locator map from "At a glance" in a small card at the bottom right of the hero, on laptops and up, with the link "See it on the map" (the wording "At a glance" already uses).
- **Dec 16, 2026 changes (owner):**
  - The mini-map is larger (280–360px wide) and becomes a slideshow: the map, then the photos of the places named in `heroPlaces` (Wine Village: The Tasting Courtyard, Market Hall), 5 seconds each, with a pause button and dots. Under a photo the caption is the place name. It holds still under the pointer or keyboard focus, and starts paused with reduced motion.
  - Later the same day (Andy: the map size is fine, the photos too small): the card grows to 280–480px wide (unchanged on laptops up to about 1500px wide). Then the photos leave the card, Home's way (`components/district/HeroPhotos.tsx`): the card shows only the map while the drone clip paints the district on the land; a little before the color fades off (12s into the Wine Village clip, where the pink fades from 13.5s; `photosAt` in `lib/district-video.ts`; moved from 13.5s the same day, owner: "slightly earlier"), the film dims, the card fades away and the photos take the right half of the hero, 5 seconds each (2.4s hand-over, 1.8s cross-fade), the last one staying. No name tag on the photos (removed the same day, owner: distracting; the names are under "What's planned here"). Pause holds them; Replay goes back to the map. With reduced motion, with `?hero-photos=off`, or for a clip without `photosAt`, the photos stay in the card's slideshow.
  - Each masterplan map sits beside its legend on laptops and up (legend left, map right and held in view), instead of full width with the legend below.
  - A district with `masterplanMaps` no longer shows "At a glance": the masterplan maps show where it is. For the Wine Village this also drops its `glanceFacts` line ("188,900 sf commercial · ~21 apartments (planning concept)") from the page; The Plan still shows it.
  - "Related research" on district pages is now the report card with its cover (`ResearchCallout`, as in The Plan's village section) instead of a text link.

### 2.2 What changes in `data/districts.json`
The full proposed file is `docs/11-districts-proposed.json`. Summary of changes:

| District | Change | Why |
|---|---|---|
| All | New `places` array: `{ "name", "text" }` | Named places from the masterplan |
| Wine Village | Summary rewritten for plain voice; facts unchanged | — |
| Wellness District | Hospital and Columbia Valley no longer listed as district facts; "Lot 17" removed; summary keeps "rehabilitation" | Name the hospital only as a neighbor. "Lot 17" is a parcel number, not public language. The masterplan's Wellness sheet does list rehabilitation, which closes that open item |
| Orchard Grove | Facts add tennis courts and an event hall; promise language left out | The Life Plan bullets ("monthly fees will remain stable", "priority access to all levels of care") contradict the FAQ's "too early to say" |
| Heritage Grove | Facts unchanged; places add courtyards and the two clubhouses | — |
| Apple Blossom Residence | Facts add green buffers | — |
| Harvest Crossing | Facts add studios and one-bedrooms; "affordable" not used | No pricing claims |
| Summit Recreation Park | Facts add the seasonal rink and children's discovery park | — |
| Discovery Commons | No change to facts | Stays aspirational |
| Orchard Preserve | RV park marked as a concept | — |
| Grand Orchard Hotel | **"65 hotel cottages" removed from public facts** | The current file shows 65 publicly, but its own internal note says not to publish a count (65 vs 115 unresolved) |

---

## 3. Images for the new sections

**What's in the masterplan.** The masterplan's 15 pictures are mood images: Vintner's Walk, Harvest Square, the Barrel House, Market Hall, cottages, an age-in-place courtyard, an overlook bench and an aerial view of the village. **Don't use them on the site.** Most show people (AI images may not), four have titles baked in (one misspelled "Vitner's Walk"), two show busy patios, several look like stock photos of unknown origin, and the copies we have are thumbnails. They're useful as art direction only. Andy is asking the architect for the originals and their sources (section 5).

> **Note (Nov 13, 2026):** for The Plan page, `docs/14-plan-vision-content.md` section 8 replaces the image rules and the "no people in AI images" rule in this section and in `docs/10-content-v2.md`. It keeps AI images free of people **and animals**, allows people only in licensed stock with model releases (now including the "A different kind of retirement" pillars and the Heritage Grove cards), and gives the file names, alt text and Gemini prompts to use.

**Until then,** use the existing placeholder pattern (`PlaceholderImage` + `PlaceholderLabel`). The briefs below follow the imagery rules in `docs/10-content-v2.md`: no people in AI images, label "Illustrative concept", no crowds, traffic or real landmarks.

| Slot | Source | Brief (art direction from the masterplan renderings) |
|---|---|---|
| Harvest Square | AI, no people | A small town plaza at golden hour: a low round fountain, two fire pits with empty Adirondack chairs, wood-and-stone pavilions with deep eaves, native grasses, dry golden hills beyond |
| Vintner's Walk | AI, no people | A quiet pedestrian lane between low timber-and-stone storefronts, string lights, planters with lavender and grasses, café chairs set out but empty, early-morning light |
| The Tasting Courtyard | AI, no people | A small courtyard ringed by tasting-room doors, a long communal table with empty wine glasses, vines on a trellis overhead |
| Market Hall | AI, no people | An open-sided timber market hall with tall doors rolled up, produce crates and flowers on tables, soft late-afternoon light |
| The Barrel House | AI, no people | A warm industrial-rustic hall: stacked oak barrels, exposed timber trusses, big glass doors open to a terrace with fire pits |
| Care, close by (courtyard) | AI, no people | A sheltered garden courtyard between single-storey homes with porches, a looping level path, benches in the sun, a small fountain |
| Summit Recreation Park | Licensed stock | A quiet community park in the dry interior Northwest: green field, a small pond, hills behind; no crowds |
| Orchard Preserve | Licensed stock | A wooden bench on a dry hillside looking over a lake valley at sunset. Must not be an identifiable Lake Chelan landmark unless licensed as a photo of one |
| Walking (optional) | AI, no people | A wide, level car-free lane with low-speed carts parked at a rest spot, trees and benches, wayfinding sign with blank arrows |

**Prompt template** (as in `docs/10-content-v2.md`): "Photorealistic, [scene]. Pacific Northwest high-desert lake country, warm natural light, calm and quiet, shallow depth of field, soft film grain. No people, no animals, no text, no logos, no recognizable landmarks."

---

## 4. Left out of the masterplan on purpose

| Masterplan item | Why it isn't used |
|---|---|
| Bellissimo text, Kidder Mathews listing, 103 Golden Ave, Walmart visits, retail parking table, phasing diagram | Not about Apple Blossom Commons (base-sheet overlay) |
| Comprehensive Plan quote and "Key principles from the City" heading | Public copy rules: no citing the City or its plans. The ideas appear in our own words in section 1.6 |
| "Monthly fees will remain stable", "priority access to all levels of care" | Promises the FAQ says are too early to make |
| "Affordable senior housing" | A program term that implies income limits. Described as "a range of senior townhomes" until confirmed |
| Hotel "65 units" | Unresolved (65 vs 115) |
| "Lot 17" | Parcel number |
| Car and boat wash services | Small service use; adds nothing to the story. Add later if wanted |
| "Technology enhanced… automation" for the hotel | Reads as hype. The self-serve shop card no longer carries the "(concept)" tag (owner, Dec 18, 2026) |
| "Convention center" | Implies a larger venue than planned; "event space" instead |
| "Vibrant", "thoughtfully curated", "safe space to enjoy wines responsibly" | Hype, or raises questions better left to later |

---

## 5. Open items this pack adds (copy into `docs/09-open-items.md`)

- **Resolved:** Wellness District "rehabilitation" is confirmed. The masterplan's Wellness sheet lists clinics, physiotherapists and rehabilitation centers.
- **Hotel count:** 65 cottages (masterplan text) vs 115 keys (stats). These may both be right if the 115 is 65 cottages plus about 50 hotel apartments. Confirm with the architect before publishing any count.
- **55+ wording:** the district data says "55+ cottage homes", but the FAQ answers "Is senior living 55+?" with "too early to say". Owner to pick one.
- **"Affordable senior housing"** in Orchard Grove: is it meant as income-restricted housing? Until answered, it's "a range of senior townhomes".
- **Masterplan renderings:** ask the architect for full-size originals, whether each is AI-generated or a licensed photo, and permission for web use.
- **Walk rings:** radii still need confirming with the architect (already listed). The walk-ring diagram is built around a single constant so the radii can change.
- **Self-driving carts:** kept as a concept ("low-speed shuttles or carts"). Owner to confirm it should be public.
