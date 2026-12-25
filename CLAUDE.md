# Apple Blossom Commons — Website

The public website for Apple Blossom Commons, a generational, mixed-use master-planned community on about 150 acres in Chelan, Washington. Chelan Village, LP is the long-term steward and master planner. This repo is the site build. Research and content decisions are made separately (in Claude Cowork) and arrive here as the files under `docs/` and `data/`.

Read `docs/01-project-brief.md` before the first task in any session. Read the other `docs/` files when a task touches their topic.

## Who you are working with

- The owner is new to web development and treats this as a learning project. Explain what you are doing in plain language, one step at a time. Show the result (run the dev server, share the URL or a screenshot) before moving on.
- **Get approval before building major features.** Propose the approach, wait for a yes, then build. Small fixes don't need approval.
- Andy (Chelan Village) and the owner approve what is public, gated or private. Never publish research content that isn't listed as public in `docs/03-content-and-tiers.md`.

## Stack (decided)

- Next.js (App Router) + React + TypeScript + Tailwind CSS. Deploy target: Vercel.
- 3D: three.js through React Three Fiber (`@react-three/fiber`) and Drei (`@react-three/drei`). R3F v9 pairs with React 19. Check current stable versions when installing; don't guess versions from memory.
- Fonts: headings in Arial (a system font, not downloaded). Atkinson Hyperlegible Next for body, interface, labels and figures, through `next/font`. No monospace font: IBM Plex Mono was removed site-wide (owner decision, Oct 28, 2026).
- Partner Access (later phase): a managed sign-in service. Never hand-written authentication or file-security code.
- Use pnpm or npm, whichever is set up first, and stay consistent.

## Non-negotiable rules

1. **Names.** The public name is "Apple Blossom Commons". "Apple Blossom Center" is the land and planning platform, not a second project. The organization is "Chelan Village, LP". Never "ABC" in public copy.
2. **Tone.** Institutional, disciplined, forward-looking: a master-planning organization, not a salesperson. No hype, no "luxury", no "world-class", no exclamation marks. Growth is always described as evolving over decades, in phases.
3. **Honesty in copy:**
   - Unit counts and square footage are "planning concepts", never commitments.
   - Say "designed to be walkable", never "walkable" (Walk Score today is 23).
   - Never imply utility capacity is solved. It has not been assessed.
   - Discovery Commons is an aspiration, not a commitment.
   - The 3D model and maps are "Illustrative interpretation of the July 2026 masterplan. Not a survey or final design."
   - Lake Chelan Health is not called a "partner" until they agree to be named.
   - Technology is presented as supporting residents and care staff, never as replacing human care.
4. **One source for each piece of data.** District facts live in `data/districts.json` and geometry in `data/district-geometry-v1.json`. Pages read from these files. Never type figures into page components.
5. **Every number carries a source** in `data/sources.json` (the Evidence Margin pattern, see `docs/04-design-direction.md`). On public pages, sources show only on Research Library pages and in footnotes (see the public copy rules below).
6. **Accessibility is part of "done":** keyboard navigation, visible focus, alt text, 4.5:1 text contrast, `prefers-reduced-motion` respected, and every 3D or map view has an HTML equivalent.
7. **Never commit secrets.** Keys go in `.env.local`, which is git-ignored.

## Public copy rules (owner decisions, 2026-10-22)
- Never name or address the City of Chelan, its Council or its staff anywhere on the site. Do not imply that the City is working with Chelan Village, LP.
- Call residents "neighbors" or "the Chelan community". Call approvals "the public review process" or "public hearings".
- Do not cite or claim alignment with the Comprehensive Plan. Describe the ideas directly (walkability, aging in place, Firewise design).
- Name Lake Chelan Health only as a neighbor ("a short walk from the hospital campus"). Never call it a partner.
  - Update (owner decision, Dec 13, 2026): the site may name "Lake Chelan Health Hospital", "Columbia Valley Community Health" and "Walmart Supercenter" as nearby resources, as the Vision Book does. Still never call any of them a partner.
  - Exception (owner decision, Dec 12, 2026): The Plan shows Andy's approved district legend word for word (`sheetDescription` in `data/districts.json`), so the Wellness District line reads "Zone designated for medical use including the Lake Chelan Hospital". Use that wording only there.
- Do not use "public agencies" as an audience or partner type.
- Public pages show no confidence labels, source tags or placeholders like [SOURCE TO CONFIRM]. Sources belong on Research Library pages and in footnotes.
- Do not show crowds, traffic or busy scenes. Avoid "growth corridor", "density" and unit or acreage counts in hero copy.
  - Exception (owner decision, Dec 14, 2026): a Vision Book line may be used anywhere, the hero included, even when it carries a figure, such as the cover's "A 150-acre master-planned vision for…". The figure still comes from the data files.

## The Vision Book (owner decision, 2026-12-13)
- Andy's Vision Book (Reference edition, December 2026; summary and approved copy in `docs/17-vision-book-content.md`) is the source of truth for the project's vision and messaging. Where it conflicts with older docs or with the public copy rules above, the Vision Book wins (owner, Dec 14, 2026: "whatever is said in it should be allowed"), except for the exclusions below.
- **Use Andy's exact wording wherever the Vision Book has a line for it.** Don't paraphrase, shorten or merge his sentences. Write new words only where the book has nothing (labels, buttons), and record each line's page in `docs/17` as verbatim or ours.
- Andy's Vision Narrative (Foundational vision narrative, December 2026; text in `data/vision-narrative.json`, uses in `docs/17` section 5) is the Vision Book written out as 14 prose chapters. Treat it the same way: word for word, same exclusions (owner's go-ahead Dec 14, 2026; Andy to confirm). Since Dec 14, 2026 Home shows only the hero film and a short row per chapter.
- **Our Vision page (owner decision, Dec 22, 2026):** its text is Andy's "Complete Developer Vision" (Word document, Dec 19, 2026; text in `data/developer-vision.json`, record in `docs/17` section 9), with the language kept exactly as in the document. On `/vision` only, that includes "luxury", "public agencies", "master developers" and "walkable" where Andy wrote them; the exclusions below still apply everywhere else and to words we write. The page shows only the document's text, never paraphrased or summarized (owner). The Vision Book and Narrative text it replaced moved to district pages or is held for a planned "Why Chelan?" page for potential partners (`docs/17` section 9).
- **Partner with Us (owner request, Dec 23, 2026):** `/partners` shows the same document's section 18 in full, under our own heading "Build a part of it with us" (owner, Dec 24, 2026), so "luxury" and "master developers" are allowed there, in that section only (`docs/17` section 7).
- **Home (owner request, Dec 23, 2026):** the hero film and "The vision in brief" quote the same document, whole sentences word for word (`docs/17` section 10; the build checks them). The excluded words stay off Home.
- The site area is "about 150 acres" (Vision Book). The older "about 160 acres" is retired.
- Lead the retirement story with independent living (homes built for aging in place, care close to home, getting around without driving, technology residents choose). Assisted living, memory care and nursing in Heritage Grove are the support next door.
- Still left out, even though the Vision Book uses them: "luxury" (say "refined homes" or "premium cottages") and "public agencies".
- Walking-distance claims ("a short walk from the hospital campus") don't need an assessment caveat (owner decision).
- Pedestrian-first "where practical": say "lanes designed for walking", not "car-free streets". Shuttles start staffed; self-driving and robotics are later phases, only after testing.

## Where things are

| Path | What it is |
|---|---|
| `docs/01-project-brief.md` | Who the site is for, the core story, vocabulary |
| `docs/02-sitemap.md` | Approved sitemap v0 (Oct 16, 2026) |
| `docs/03-content-and-tiers.md` | District facts, what's public, gated or never published, copy guardrails |
| `docs/04-design-direction.md` | "Orchard Atlas": color tokens, type, layout, motion, maps |
| `docs/05-3d-district-model.md` | How the 3D prototype works and how to port it to R3F |
| `docs/06-virtual-site-tour.md` | The existing tour app and how to integrate it |
| `docs/07-partners-and-data-room.md` | Become a Partner form and the Partner Access data room |
| `docs/08-build-plan.md` | Phases, the first build target, definition of done |
| `docs/09-open-items.md` | Unresolved facts. Check here before stating a contested figure |
| `docs/17-vision-book-content.md` | Andy's Vision Book: summary, the Dec 13, 2026 decisions and the approved Home copy |
| `data/` | `districts.json`, `district-geometry-v1.json` |
| `reference/` | The working 3D prototype (single HTML file) and the masterplan base image |

## Skills to use

- **emil-design-eng:** animation and interaction polish.
- **web-design-guidelines:** run it to review UI before calling a page done.
- **r3f-best-practices** (in `.claude/skills/`): any React Three Fiber work.
- **impeccable** and **ui-ux-pro-max** plugins, if installed: design critique and audits.

When the skills disagree with `docs/04-design-direction.md`, the design direction wins. In particular, motion explains space and never decorates.

## Working conventions

- Small commits with clear messages. One feature per branch once the repo is on GitHub.
- Run lint, type-check and build before saying a task is finished.
- When something in `docs/` looks wrong or out of date, say so. Don't silently work around it.
