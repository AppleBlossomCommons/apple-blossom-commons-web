# About Us page content pack (v1)

Drafted 2026-10-28. Put this file in the repo as `docs/12-about-us-content.md`. It adds the About Us page and replaces the "Stewardship" placeholder at `/about`. The public copy rules in `CLAUDE.md` apply to every line.

**Voice:** warm, friendly and plain, like the other public pages. Second person where it fits, short sentences, no hype words, no exclamation marks. This page should feel like meeting people, not reading a company profile.

**Andy's name:** "Andy Yeung" on first mention, "Andy" after that.

Words in [brackets] are notes for the builder, not copy. Everything about Andy needs Andy's sign-off before launch (see section 9).

---

## 1. Navigation and footer changes

**Main nav (new):** The Plan · Districts · Site Tour · How Can I Participate? · About Us · [button] Partner with Us

[In `components/site/nav.ts`, add `{ href: "/about", label: "About Us" }` to `mainNav` after "How Can I Participate?". Check the header at about 1024px wide: with five text links plus the button, it may need to switch to the mobile menu a little earlier.]

**Footer, "About" column (new):** About Us (/about) · Research Library (/research)

[Rename the footer link "Our Approach" to "About Us". Same URL.]

**Page metadata**
- Title: About Us
- Description: Meet the people behind Apple Blossom Commons, a community being planned slowly and carefully near Lake Chelan.

---

## 2. Intro [photo header; white text on a soft dark-brown fade since Dec 24, 2026, owner request]

- **Eyebrow:** About us
- **Heading:** A place to call home, planned with patience
- **Text:** Apple Blossom Commons is a community being planned near Lake Chelan for people at every stage of life. Behind it are people who care about this place and want to get it right, even if that takes time.

[Header image: the real Lake Chelan photo from the Research Library intro, `research/library-hero-lake.jpg` (owner request, Dec 24, 2026). It replaced the AI orchard lane, `about/about-hero-orchard-lane.jpg`, which is no longer used on the page.]

---

## 3. Our story [id="our-story"]

- **Heading:** It started with an orchard
- **Text:**
  The land where Apple Blossom Commons will grow was once orchard, rows of fruit trees on the edge of town.

  When Andy Yeung looked at it, he saw the start of a village. A place where retirees and young families could live side by side. Where a cup of coffee, a visit to the doctor and a walk among the trees could all be close to home. Where people could stay in the community they love as their needs change.

  That idea became Apple Blossom Commons. It is still taking shape, and it will grow slowly, one neighborhood at a time, over many years.

  At Chelan Village, LP, we think of ourselves as caretakers. We aren't planning to build every home ourselves. Our job is to shape the plan, take care of the land, and welcome builders, care providers and local businesses who share our long view.

  Like any proposal, each neighborhood goes through Chelan's public review process before it is built. You can read what we've learned so far in our Research Library. [Link → /research]

[The last two paragraphs came from "Who we are" (section 6), merged here Dec 24, 2026, owner request.]

[Image beside the text: AI, no people, labeled "Illustrative concept". Apple blossoms in the foreground with an orchard row behind. See section 8.]

---

## 4. Meet Andy [id="andy"; photo + text, side by side on desktop, stacked on mobile]

- **Photo:** `andy-yeung-portrait` (4:5) on desktop; `andy-yeung-square` (1:1) on small screens if the layout needs it.
- **Alt text:** Andy Yeung, founder of Apple Blossom Commons, standing on a hillside above Lake Chelan with mountains in the background.
- **Caption (optional):** Andy, on a winter afternoon above the lake.
- **Name line:** Andy Yeung
- **Title line:** Founder & Visionary
- **Text:**
  Apple Blossom Commons began with Andy Yeung's vision of a community with a true village feel, a place that welcomes seniors and families alike.

  Andy leads Chelan Village, LP, which looks after the land and the long-term plan. He has guided Apple Blossom Commons from the beginning, and his idea is still at its heart: a place where people feel at home, with neighbors close by and medical care within reach.

- **Pull quote (optional, Andy to approve):**
  > "Our vision was to create a master-planned community with a village feel... a lifestyle that balances comfort, convenience, and community."
  > — Andy Yeung

  [This quote comes from the project description Andy prepared in 2023 for the original Apple Blossom Center plan. Use it only if Andy is happy with it, or replace it with a sentence in his own words. A shorter version that reads more warmly: "A lifestyle that balances comfort, convenience and community." Never invent a quote for Andy.]

---

## 4b. Meet Huy [id="huy"; under Andy, same layout. Added Dec 24, 2026, owner request]

- **Photo:** `public/images/about/huy-phung-portrait.webp` (4:5, 864 x 1080), cropped from the portrait the owner supplied Dec 30, 2026.
- **Name line:** Huy Phung
- **Title line:** Co-founder [owner; the supplied profile says "Manager, Apple Blossom Center Holdings"]
- **Text:**
  Huy Phung co-manages Apple Blossom Center Holdings and helps lead the vision behind Apple Blossom Commons. He has 30 years of technology leadership and more than 25 years of real estate investing. He applies both to one goal: building Chelan into a place where people want to live, work and gather year-round.

  In 2021 Huy helped lead the purchase of Apple Blossom Center. Since then he has guided the property through entitlements, lot sales and infrastructure planning. Looking ahead, he is focused on senior housing and development that serves Chelan residents all year.

  His technology career began at Accenture and includes nearly two decades at Microsoft, where he led global programs in e-commerce, security and Microsoft 365. That background shapes how he runs Apple Blossom Commons, with clear plans, measurable milestones and open communication.

[Condensed from the long profile the owner supplied. Changed to follow the public copy rules: "ABC Commons" became "Apple Blossom Commons". Left out: his work with the City, the 368-home and 60-acre figures, water infrastructure, and the debt and member distribution details. Also left out for length: Creekside Development Group, his current employer, his degree and home city.]

---

## 4c. Meet Erik [id="erik"; under Huy, same layout. Added Dec 24, 2026, owner request]

- **Photo:** `public/images/about/erik-hunter-portrait.webp` (4:5, 864 x 1080), cropped from the portrait the owner supplied Dec 30, 2026.
- **Name line:** Erik Hunter
- **Title line:** Co-founder
- **Text:**
  Erik Hunter is a co-founder of Apple Blossom Commons, with 25 years of experience in business leadership and real estate. That experience covers both sides of a long-term project: developing land and buildings, and leading the teams that keep things running well.

  In 2019 Erik founded Urban Property Investments, a real estate company working across the Pacific Northwest. Over six years Erik led projects from purchase through development and renovation, including single-family homes, apartment buildings and raw land, before selling the portfolio in 2025.

  Erik's earlier career was in technology and travel, with six years at Microsoft in Redmond and London and more than 13 years at Expedia Group, rising to vice president. Erik describes a love of building as the thread through all of it, along with a belief in the right strategy and the right team.

[Drafted Dec 30, 2026 from Erik's LinkedIn profile, at the owner's request; Erik to approve. The profile does not mention Apple Blossom Commons, so the text says nothing about Erik's work on it beyond the owner's "Co-founder" title. Left out: Erik's current employer (as in Huy's section), portfolio values and returns, team sizes and degree. It uses Erik's name instead of a pronoun, because the profile gives none. Never invent facts about Erik.]

---

## 5. What we care about [id="values"; five short items with small icons or photos]

- **Heading:** What we care about
- **Items:**
  1. **Taking our time.** Good places aren't built in a rush. Each neighborhood comes when there's real need for it.
  2. **A home for every chapter.** Families, active adults and people who need more care, all in one community, so a move doesn't mean leaving your neighbors.
  3. **Medical care, close by.** Senior homes are planned within a short walk of the hospital campus.
  4. **Protecting what makes Chelan special.** The views, the open space, the orchards and a small-town pace. A large orchard preserve is part of the plan.
  5. **Adding to downtown, not competing with it.** The village is sized for the people who live nearby, so it adds to what downtown Chelan already offers.

- **Photos (owner request, Dec 24, 2026; all already on the site):** 1 `home/vision-land-today.jpg`, 2 `home/porch-every-chapter.jpg`, 3 `home/nearby-hospital.jpg`, 4 `home/lake-chelan-view.jpg`, 5 `plan/village-neighborhood-shops.webp`. 1, 3 and 4 are real places; 2 and 5 are illustrations, and their alt text says so.
- **Closing line:** And we listen. Supportive, critical or undecided, every view helps make a better plan. [Link "every view helps make a better plan" → /participate#neighbors]

---

## 6. Who we are [removed Dec 24, 2026, owner request]

Merged into "Our story" (section 3). The line "Chelan Village, LP owns the land" was dropped: how it relates to Apple Blossom Center Holdings (section 4b) is not confirmed.

---

## 7. Say hello [id="say-hello"; three cards, same style as the doorway cards]

- **Heading:** Come say hello
- **Text:** Whether you live in Chelan, are thinking about living here or want to build something with us, we'd love to hear from you.
- **Cards:** the same three photo cards as Home (For neighbors, For future residents, For investors and land buyers), from `DoorwayCards.tsx`. They replaced this page's own text-only cards on Dec 24, 2026.

---

## 8. Images

Rules from the Phase 1 pack still apply: AI images show **no people**, anything showing Apple Blossom Commons is labeled "Illustrative concept", no crowds, no dark backgrounds behind text.

| Slot | Source | Brief |
|---|---|---|
| Intro header | Real photo, shared with the Research Library | View over Lake Chelan (see section 2) |
| Our story | AI, no people (label: Illustrative concept) | Close-up of apple blossoms on a branch, orchard rows softly out of focus behind |
| Meet Andy | Andy's photo (supplied) | Files below |
| What we care about | Optional icons, or reuse collage images | Keep small; this section should read quickly |

**Andy's photo files** [put in `public/images/about/`]
- `andy-yeung-portrait.webp` / `.jpg`: 1200 × 1500 (4:5). Main image.
- `andy-yeung-square.webp` / `.jpg`: 800 × 800 (1:1). Small screens or a round avatar.

[Use `next/image` with the WebP and explicit width and height. Not `priority` (it's below the fold). Suggested `object-position: 70% 30%` so Andy stays in frame if the box is cropped. Rounded corners to match the cards.]

**Photo edits made:** cropped to Andy only (the second person is out of frame), and the winery logo on Andy's wine glass was digitally removed so no outside brand appears on the page. Nothing else was changed.

**AI prompts** (same template as the Phase 1 pack):
- *Intro header:* "Photorealistic, a quiet orchard lane with rows of apple trees in spring bloom, a calm lake glimpsed between the trees, soft morning light. Pacific Northwest high-desert lake country, calm and quiet, shallow depth of field, soft film grain. No people, no animals, no text, no logos, no recognizable landmarks."
- *Our story:* "Photorealistic, close-up of a branch of white and pink apple blossoms, orchard rows softly out of focus behind, warm late-afternoon light. Pacific Northwest high-desert lake country… No people, no text, no logos, no recognizable landmarks."

---

## 9. Open items for Andy (before launch)

1. **Approve the Meet Andy text and the "Founder & Visionary" title.**
2. **Pull quote:** keep the 2023 quote, use the shorter version, write a new line in his own words, or drop it.
3. **Photo:** OK with this photo, the crop and the logo removal? A wine glass fits Chelan's wine country, but if he'd rather have a photo without one, a new outdoor photo with the lake behind would work in the same slot.
4. **Our story:** the page says the land was orchard country without naming the former owner. Name them only if Andy wants to and they agree.
5. **Huy's section (4b):** Huy to approve the text, the portrait and the "Co-founder" title. Confirm how Apple Blossom Center Holdings relates to Chelan Village, LP, and which one owns the land.
6. **Erik's section (4c):** Erik to approve the text (drafted from LinkedIn), confirm pronouns and what to say about their role in Apple Blossom Commons, and approve the portrait and the "Co-founder" title.
7. **More people later?** The page is built so a "Our team" row can be added under Meet Andy if others should be introduced.

---

## 10. Copy check (done 2026-10-28)

- Public name "Apple Blossom Commons" used; "ABC" not used. "Apple Blossom Center" explained as the land and planning framework, not a second project.
- The City, its Council and staff are not named or addressed. Approvals are "Chelan's public review process", matching the FAQ.
- Lake Chelan Health is not named; the page says "the hospital campus".
- No unit counts, acreage, prices, dates or "walkable" claims. No "growth corridor", "density", "luxury", "world-class" or exclamation marks.
- Growth described as slow and in phases, over many years.
- No made-up facts about Andy: his role, his leadership of Chelan Village, LP and the original village-feel vision for seniors and families come from project records. The quote is his own 2023 wording.
