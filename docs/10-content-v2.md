# Website content v2 (Phase 1 content pack)

Owner-approved direction, 2026-10-22. Put this file in the repo as `docs/10-content-v2.md`. It replaces page copy in `docs/03-content-and-tiers.md` where the two conflict. The public copy rules in `CLAUDE.md` apply to every line.

Voice: public pages (Home, The Plan, Districts, Site Tour, How Can I Participate?) are friendly, plain and second person. Partner with Us stays professional. Short sentences. No hype words ("revolutionary", "world-class", "luxury").

Words in [brackets] are notes for the builder, not copy.

---

## Navigation and footer

*Updated 2026-10-28: `docs/12-about-us-content.md` adds "About Us" to the main nav and renames the footer link "Our Approach" to "About Us". That file wins where the two differ.*

**Main nav:** The Plan · Districts · Site Tour · How Can I Participate? · [button] Partner with Us

**Footer columns**
- Explore: The Plan · Districts · Site Tour
- Get involved: How Can I Participate? · Join the update list · FAQs
- About: Our Approach (/about) · Research Library (/research)
- Connect: Partner with Us · Contact · Privacy · Terms

**Footer line:** Apple Blossom Commons is a long-range community plan for land near the Lake Chelan hospital campus, carried out by Chelan Village, LP over many years. Plans shown are illustrative and will change as they are refined.

**Redirects:** /connected-community → /plan#care-close-by · /chelan → /plan#why-chelan · /planning → / (already done) · /districts → /plan#explore (added Oct 28, 2026: "Districts" in the main nav is a menu of the ten district pages, not an index page; see `docs/02-sitemap.md`)

---

## Home (/)

### 1. Hero [full-bleed video, white text on a soft dark fade]
- **Headline:** Home for every generation of Chelan.
- **Subline:** Ten neighborhoods beside the hospital campus, with cottages and townhomes, a small wine village with tasting rooms and a market hall, parks, and trails up to a scenic overlook, all linked by car-free walking streets.
- **Subline (phones):** Cottages and townhomes, a small wine village, parks and trails, all a short walk from the hospital campus.
- **Buttons:** Explore the plan [→ /plan] · Take the site tour [→ /tour]

### 2. Collage [bento grid, 5 tiles, white text on photos]
| Tile | Word | Line |
|---|---|---|
| Large | **Once in a Generation** | Land like this, planned with this much care, comes along rarely. |
| Wide | **A New Way to Retire** | Paths designed for walking and biking, care close by, and room for the grandkids. |
| Medium | **Home for Every Chapter** | Stay in the community you love as your needs change. |
| Small | **Unhurried** | Mornings with nowhere you have to be. |
| Small | **Care, Close By** | The hospital campus is a short walk from home. |

### 3. Ten neighborhoods, one plan [the 3D district map, kept as is]
- **Heading:** Ten neighborhoods, one plan
- **Intro:** From cottages and townhomes to a wine village, parks and open space. Tap a neighborhood to look closer.
- **Card button:** Learn more [→ /districts/[slug]]
- **Note under the map:** Illustrative interpretation of the July 2026 masterplan. Not a survey or final design.

### 4. What makes it different [three short items, icons or small photos]
- **Care, close by.** Senior homes are planned within a short walk of the hospital campus and clinics.
- **A home for every chapter.** Independent homes, assisted living and memory care are planned in one connected community, so moving between them doesn't mean leaving your neighbors.
- **Everything within a stroll.** Coffee, dinner, a glass of wine and the trailhead, all planned within about a 15-minute walk of the village center.
- **Link:** See the whole plan → [/plan]

### 5. Site tour teaser
- **Heading:** See the land for yourself
- **Text:** Drive the roads around the site in sixteen short clips, each matched to a map.
- **Button:** Start the tour [→ /tour]

### 6. Doorways [three cards]
- **For neighbors:** *Have a say.* Learn how the plan is reviewed and share your views. → How Can I Participate?
- **For future residents:** *Be the first to know.* Join the update list for news as homes and care options take shape. → How Can I Participate?#update-list
- **For investors and land buyers:** *Build with us.* Explore investment and development opportunities. → Partner with Us

[Removed from Home: the hospital-campus section (now on The Plan) and "Who is moving to Chelan" (now on Partner with Us and the Research Library).]

---

## The Plan (/plan)

### Intro
- **Heading:** The plan
- **Text:** Apple Blossom Commons is a long-range plan for about 160 acres near Lake Chelan. It is meant to grow slowly, one neighborhood at a time, over many years. Each part is planned to work with the others: homes near care, a small village within walking distance, and parks and open space throughout.

### 3D model [existing model and list]
- Label: Illustrative 3D interpretation of the July 2026 masterplan. Not a survey or final design.

### How it fits together [short items]
- **Homes for every stage of life.** Cottages and townhomes for active adults, independent and assisted living, memory care, and family homes and apartments.
- **A small village.** Cafés, restaurants, tasting rooms and shops along a lane designed for walking, sized to add to downtown Chelan, not compete with it.
- **Parks and open space.** A recreation park, trails and a large orchard preserve.
- **Built in phases.** Each neighborhood comes when there is real demand for it. [Jump link "How the plan grows →" to #guiding-ideas, per `11-plan-and-districts-content.md`.]

### Care, close by [id="care-close-by"; was Connected Community]
- **Heading:** Care, close by
- **Text:** The senior neighborhoods, Orchard Grove and Heritage Grove, are planned within a short walk of the hospital campus. The Wellness District nearby is planned for clinics, therapy and medical-assisted living. [Name Lake Chelan Health only as a neighbor, per CLAUDE.md.]
- **Subheading:** Technology that supports people
- **Text:** We're exploring ideas like virtual visits with specialists, home sensors that can alert a caregiver, and walking paths designed for everyday health. These are ideas for supporting independence and caregivers. They will never replace the people who give care, and residents will decide how their own information is used.
- **Link:** Read the full vision → [/research, Connected Community summary]

### Why Chelan [id="why-chelan"; was Chelan & the Region]
- **Heading:** Why Chelan
- **Text:** Four seasons, the lake, orchards and vineyards, and a small-town pace. People come to Chelan for the same reasons they stay. The plan is shaped to protect what makes this place special: the views, the open space and a town that knows its neighbors.

---

## Districts (/districts and /districts/[slug])

No copy changes in this pack beyond the rules in CLAUDE.md. Keep the "(planning concept)" notes on district pages until the redesign. Each district page ends with the doorway cards from Home section 6.

---

## How Can I Participate? (/participate)

*Superseded Dec 24, 2026 (owner):* How Can I Participate? was replaced by **Contact** (`/contact`), with one form instead of two.
- **Removed the same day (owner):** "How the plan is reviewed" and the note about official comments. The site does not point people to public hearings or comment periods.
- **Archived:** the FAQs (`components/contact/Faqs.tsx`, shown nowhere), because too many answers were "It's too early to say".
- **Dropped:** the five "I'm a…" doorways, the sections for families and community groups, and the topic, role and interest questions.
- `/participate` forwards to `/contact`. The rest of this section is the old copy, for reference.

### Intro
- **Heading:** How can I participate?
- **Text:** Apple Blossom Commons will take shape over many years, and the people of Chelan should have a voice in it. Here's how to learn more, share your views or get involved.

### Doorways [jump links to the sections below]
I'm a Chelan neighbor · I'm thinking about living here · I'm helping a parent plan ahead · I'm with a community group · I'm an investor or land buyer

### I'm a Chelan neighbor [id="neighbors"]
- **How the plan is reviewed.** Like any proposal, the plan goes through Chelan's public review process. That includes public hearings where anyone can speak, and comment periods where anyone can send written comments. Hearing dates are posted publicly in advance.
- **Share your views, whatever they are.** Supportive, critical or undecided, every view helps shape a better plan. You can speak at a public hearing, send a written comment during a comment period, or tell us directly using the form below.
- **Feedback form** [see Forms]
- **Stay informed.** Join the update list for plan news and notice of public hearings.

### I'm thinking about living here [id="update-list"]
- **Text:** It will be some time before homes are available. Join the update list and we'll let you know as homes and care options take shape.
- **Update list form** [see Forms]

### I'm helping a parent plan ahead [id="families"]
- **Text:** Many people start looking at senior living for a parent. The plan brings independent homes, assisted living and memory care together within a short walk of the hospital campus. Join the update list to hear more as care options are planned.

### I'm with a community group [id="community"]
- **Text:** Parks, trails and gathering places are a big part of the plan. If your group has ideas for how they could serve Chelan, we'd like to hear from you.
- **Button:** Get in touch [→ feedback form, topic "Community group"]

### I'm an investor or land buyer [id="partners"]
- **Text:** For investment, development and operating partnerships, visit Partner with Us.
- **Button:** Partner with Us

### FAQs [id="faqs"; accordion]

**About the plan**
- **Who is behind Apple Blossom Commons?** Chelan Village, LP, which owns the land and is responsible for the long-term plan. We work with builders, operators and other partners to bring each neighborhood to life over many years.
- **Is the City a partner?** Chelan Village, LP is a private, long-term steward of this land. Like any proposal, the plan goes through Chelan's public review process.
- **Is the plan approved?** Parts of the land already have zoning in place, and each neighborhood still goes through review before it is built. [Andy to confirm wording.]
- **How fast will it be built?** Slowly. The plan is designed to grow in phases over many years, one neighborhood at a time, as demand is real.
- **When might the first homes or businesses open?** It's too early to say. We'll share timing as plans firm up.

**For neighbors**
- **Will this bring traffic and crowds?** The plan is built around neighborhoods designed for walking and phased growth, so change comes gradually. Traffic and road access are studied as part of the review process.
- **Who pays for roads, water and sewer upgrades?** It's too early to say. These questions are worked out during the review process, and we'll share answers as they're settled.
- **Will homes be used as short-term rentals?** It's too early to say. We know this matters to Chelan, and we'll share our approach as plans firm up.
- **Will there be housing for local workers and families?** The plan includes family homes and apartments as well as senior living. Details are still being worked out.
- **Will the parks and trails be open to the public?** It's too early to say. We'll share plans as the parks are designed.
- **What happens to the orchards and the views?** Protecting open space and scenic views is a core part of the plan, including a large orchard preserve.
- **How will wildfire and evacuation be handled?** The plan follows Firewise design principles. Emergency access is reviewed as part of the approval process.
- **Will it compete with downtown Chelan?** The village is sized to serve people who live nearby and to add to what downtown offers, not to replace it.

**For future residents and families**
- **Is it only for retirees?** No. The plan includes homes for active adults and seniors, and family homes and apartments.
- **Is senior living 55+? Will there be entrance fees?** It's too early to say. Join the update list to hear as plans firm up.
- **Can I stay if my care needs change?** That's the goal. Independent homes, assisted living and memory care are planned in one connected community.
- **How close is the hospital?** The senior neighborhoods are planned within a short walk of the hospital campus.
- **What will homes cost?** It's too early to say. We'll share pricing when homes are ready to offer.
- **How do I join the update list?** Use the form on this page.

**For partners**
- **How do I invest or buy land?** Visit Partner with Us and send an inquiry.
- **Can I see the detailed research?** Approved partners can access detailed reports. Start with an inquiry on Partner with Us.

---

## Partner with Us (/partners) [professional voice]

### Intro
- **Heading:** Partner with us
- **Text:** Apple Blossom Commons is a long-term, multi-phase community plan. Chelan Village, LP provides the land, the master plan and the coordination. We're looking for partners who share a long view: investors, senior living and healthcare operators, hospitality and retail brands, and builders.
- **Button:** Become a Partner [→ inquiry form]

### Opportunities [cards, one line each]
- **Investors:** Phased participation in a master-planned community with a healthcare anchor next door.
- **Operators and brand partners:** Senior living, healthcare, hospitality and village retail sites, planned together.
- **Land buyers and developers:** Defined parcels with planned uses and neighboring districts.

### The demand evidence [moved from Home]
- **Heading:** Who is moving to Chelan
- **Text:** From 2010 to 2020, Chelan County gained adults aged 65 to 69 through net migration (+11.95%) while King County lost them (−10.50%). No public dataset links a mover's age to the county they left, so this shows a pattern, not a proven flow. (Source: UW–Madison Applied Population Laboratory.)
- **Link:** See the research summary → [/research]

### Ask a question [chatbot placeholder until the chatbot phase]
- **Text:** Coming soon: ask questions about the plan and get answers drawn from our published research. Until then, send an inquiry and we'll reply directly.

### Inquiry form [see Forms]

### Detailed research
- **Text:** Detailed reports are shared with approved partners through Partner Access after an inquiry and a confidentiality acknowledgement.

---

## Forms

Both forms (Contact and the partner inquiry, since Dec 24, 2026) send to **andyhyeung@gmail.com** and **appleblossomcommons@gmail.com** through Gmail (`docs/07`, "Form email"; Gmail's Sent folder keeps a copy), use spam protection (a hidden honeypot field plus rate limiting; no puzzle CAPTCHA), and show a confirmation on screen. Each has the privacy line: "We'll only use your information to respond and to send updates you asked for. We don't sell or share it."

**1. Partner inquiry (/partners)**
- Fields: Name* · Organization · Email* · Phone · I am a…* [Investor / Operator or brand partner / Strategic land buyer or developer / Community organization / Other] · What are you interested in?* (short text) · Districts of interest (checkboxes, optional) · How did you hear about us?
- Button: Send inquiry
- Confirmation: Thank you. We've received your inquiry and will reply within a few business days.
- Auto-reply email subject: We received your inquiry, Apple Blossom Commons
- Auto-reply body: Thank you for your interest in Apple Blossom Commons. We've received your inquiry and will reply within a few business days. — Chelan Village, LP

**Contact (/contact), since Dec 24, 2026; replaces forms 2 and 3 below**
- Fields: Share your thoughts (optional) · Name (optional) · Email (needed for a reply or updates) · Checkbox: Send me updates about the plan
- Rules: a message or the checkbox is required; the checkbox requires an email. "Join the update list" links (`/contact#update-list`) arrive with the box ticked.
- Button: Send
- Confirmation: for a message, "Thank you for sharing your views. Every comment is read."; with the box ticked, "Thank you for sharing your views. We'll also send you updates as plans take shape."; for the box alone, "You're on the list. We'll be in touch as plans take shape."

**2. Feedback (/participate#neighbors)** (retired)
- Fields: Name (optional) · Email (optional, needed for a reply) · Topic [General / Traffic and roads / Housing / Parks and open space / Senior living and care / Community group / Other] · Your comments* · Checkbox: Add me to the update list
- Button: Send feedback
- Confirmation: Thank you for sharing your views. Every comment is read.
- Note under the form: Comments sent here go to Chelan Village, LP. To comment as part of the public review process, speak at a public hearing or send a written comment during the official comment period.

**3. Update list (/participate#update-list)** (retired)
- Fields: Name* · Email* · I'm interested as a… [Neighbor / Future resident / Family member / Other] · Interested in (optional checkboxes): Active adult homes · Independent living · Assisted living or memory care · Family homes · Parks and trails
- Button: Join the update list
- Confirmation: You're on the list. We'll be in touch as plans take shape.

---

## Imagery plan

> **Note (Nov 13, 2026):** for The Plan page, `docs/14-plan-vision-content.md` section 8 replaces the image rules and the "no people in AI images" rule in this section. It keeps AI images free of people **and animals**, allows people only in licensed stock with model releases (now including the "A different kind of retirement" pillars and the Heritage Grove cards), and gives the file names, alt text and Gemini prompts to use.

Rules: AI images may show **no people**. People appear only in licensed stock with model releases. AI images never depict real Lake Chelan landmarks as photos; anything showing ABC buildings is labeled "Illustrative concept". No crowds, traffic, busy patios or construction.

| Slot | Source | Brief |
|---|---|---|
| Home hero video | **Done (Nov 7, 2026; recut Nov 8 and Dec 12):** Andy's commissioned drone footage, three sections joined with crossfades: `DJI_0150.MP4` 0:12–0:17, `DJI_0151.MP4` 0:11–0:16, `DJI_0197.MP4` 0:18–0:23 (see `drone-videos/README.md`); each section plays in full, with the fades just outside it | 17.4 s, plays once and holds on the last frame (no loop, per the motion rules); still image with reduced motion |
| Once in a Generation | Licensed stock photo | Wide view of orchards with the lake beyond, golden hour |
| A New Way to Retire | Licensed stock with people | Couple in their late 60s–70s walking or biking on a quiet tree-lined path |
| Home for Every Chapter | AI, no people (label: Illustrative concept) | Cottage porch with two empty chairs and a blanket, apple blossoms, warm evening light |
| Unhurried | AI, no people | Coffee mug on a wooden deck rail, morning mist over calm water, hills beyond |
| Care, Close By | Licensed stock with people | Older couple on a calm walking path lined with trees; no clinical imagery |
| Why Chelan (/plan) | Licensed stock | Vineyard rows in autumn; snowy trail in winter |
| Participate header | AI, no people | Open orchard lane with a bench, soft spring light |

**AI prompt template** (Higgsfield, Adobe Firefly or similar):
> Photorealistic, [scene]. Pacific Northwest high-desert lake country, warm natural light, calm and quiet, shallow depth of field, soft film grain. No people, no animals, no text, no logos, no recognizable landmarks.

Examples:
- *Home for Every Chapter:* "Photorealistic, a small cottage porch with two empty wooden chairs and a folded wool blanket, apple blossom branches in the foreground, warm evening light. Pacific Northwest high-desert lake country… No people, no text, no logos, no recognizable landmarks."
- *Unhurried:* "Photorealistic, a ceramic coffee mug on a weathered wooden deck rail, morning mist over calm water, dry golden hills beyond, soft sunrise light…"
- *Participate header:* "Photorealistic, a quiet orchard lane with a simple wooden bench, rows of apple trees in spring bloom, soft morning light…"

Placeholders until images are licensed: use the shaded gradients from the palette page, never stock images with visible watermarks.
