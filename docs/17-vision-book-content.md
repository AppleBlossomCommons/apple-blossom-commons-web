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

Order: Hero → Why Apple Blossom Commons → What makes it different (photo steps) → A day in the life → Ten neighborhoods, one plan (+ already nearby) → Site tour → A vision, not a finished development → Doorways.

### Hero (`components/home/Hero.tsx`)

Headline unchanged: "Home for every generation of Chelan."
Subline: "A master-planned community beside the hospital campus, designed so people can keep living independently as they grow older, with homes for every stage of life, a small wine village, parks and trails." (Drops "car-free walking streets".)

### Why Apple Blossom Commons (`components/home/WhyItExists.tsx`)

Heading: "How can people keep living independently as they grow older, without losing the people and places they love?" (pp. 2, 8)
Body: "Home is where memories live and friendships grow. Yet changing mobility, housing costs and the work of keeping up a home can make it hard to stay in a familiar community. Apple Blossom Commons is a master plan for about 150 acres in Chelan, shaped around that question."
Facts (`data/key-facts.json`): About 150 acres, planned as one community · 10 neighborhoods, from cottages to open space · Next door to Lake Chelan Health Hospital.

### What makes it different (`components/home/PhotoSteps.tsx`)

| Title | Line | Detail | Link |
|---|---|---|---|
| A home that grows with you | Single-level cottages built so you can stay as your needs change. | Step-free entries, accessible bathrooms, adaptable kitchens and porches, with assisted living and memory care planned next door. (pp. 9, 12) | `/plan/neighborhoods#life-plan` |
| Care close to home | Virtual when appropriate. In person when needed. | Video visits with your clinician from home, and Lake Chelan Health Hospital a short walk away. (p. 13) | `/plan/neighborhoods#care-close-by` |
| Freedom without driving | Getting somewhere shouldn't depend on owning a car. | Lanes designed for walking, parking kept to the edges, and staffed electric shuttles planned to link homes, shops and care. (pp. 14–15) | `/plan/village-and-chelan#walking` |
| Technology you choose | Optional, private, and never a substitute for people. | Voice controls, reminders and sensors if you want them. You decide what's turned on, who is alerted and how your information is shared. (pp. 12, 16) | `/plan/neighborhoods#technology` |
| A whole community | Not a campus set apart: neighbors of every age, a village and open hillsides. | Family homes, homes for people who work in Chelan, a small wine village with a market hall, and trails up to a scenic overlook. (p. 23; `data/districts.json`) | `/plan/village-and-chelan#village` |

Photos are the five already on Home, reassigned (porch, couple walking, couple biking, morning mug, lake view). Built with one "How it works" button (to `/plan/neighborhoods`) under the section heading instead of a link on each photo: covered photos are faded out, so a link on one would take keyboard focus out of sight. The links column above is where each step should point once the target pages are rewritten.

### A day in the life (`components/home/DayInTheLife.tsx`)

Heading "Your day belongs to you"; intro "An illustration of the life the plan is designed for." Five moments from p. 11 (8 a.m. blinds and a reminder; 9 a.m. video call with a clinician; 10 a.m. a ride to the café; afternoon groceries, friends, a painting class, the garden; evening "You decide when to return home."). The cart that greets you by name is left out here (a phase 3 idea).

### Already nearby (`components/home/HomeMap.tsx`)

"Already nearby: Lake Chelan Health Hospital, Columbia Valley Community Health and a Walmart Supercenter for everyday shopping." (p. 22)

### A vision, not a finished development (`components/home/PlanNotPromise.tsx`)

"Chelan Village, LP looks after the land and the master plan. Our role is to nurture the vision, coordinate opportunities and invite others to help create something lasting. Each project will need its own design, approvals and financing, and the community grows in phases, as real needs and infrastructure allow." Labels: Master plan · Partners · Phased delivery (p. 3). Link: About Us, "Who we are".

## 4. Still to do

- **Plan pages stay at three.** Neighborhoods for a lifetime becomes the independent-living page (cottage, healthcare, getting around, assistant, four-phase roadmap; the four levels of support below as "more support, next door"). "How the plan comes together" (principles in practice, process, infrastructure and resilience) goes on About Us. When those land, point the Home links above at the new sections.
- Partner with Us, from pp. 30–32.
- Rewrites: Neighborhoods, Village and Chelan (Why Chelan → "From destination to home"; learning), About Us, Participate (FAQ answers, community benefits), district page links.
- Andy to read the new Home copy.
