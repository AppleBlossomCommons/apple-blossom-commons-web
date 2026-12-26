# 07 — Partner with Us and Partner Access

*Decided Oct 16, 2026.*

## Partner with Us (`/partners`): public

One page with a short section per partner type and one **"Become a Partner"** button that opens the **partner inquiry form**. Call it an inquiry, never an "application".

### The inquiry form

The first question is "Which best describes you?":

| Type | Follow-up fields (proposal; confirm with owner) |
|---|---|
| Investor | Organization, investment focus (e.g. senior housing, hospitality, mixed-use), typical check size (optional), timeline |
| Operator or brand partner: senior living, healthcare, hospitality, retail | Organization, sector, current markets, product or brand of interest |
| Strategic land buyer or developer | Organization, product type, district(s) of interest, acreage range |
| Community organization | Organization, topic. Show a note pointing to Contact |
| Other | Free text |

Common fields: name, email, phone (optional), message, and a consent checkbox linking to `/privacy`.

Final list of types (owner decision, Oct 22, 2026): Investor · Operator or brand partner · Strategic land buyer or developer · Community organization · Other. "Public agencies" is not an audience or partner type.

*Dec 13, 2026 (built; `docs/17`, section 5):* "Technology innovator or entrepreneur" was added after Strategic land buyer, because the Vision Book (p. 31) invites them; its follow-up is "What you work on". Land buyers are asked product type, acreage range and districts of interest (checkboxes of the ten districts). The consent box reads "Chelan Village, LP may contact me about this inquiry." Delivery is the same as the Participate forms (`lib/forms/deliver.ts`): saved locally in development, and not yet connected to email on the live site. The Privacy page it links to is still a placeholder.

*Dec 24, 2026 (wording pass, owner request):* the wording lives in `lib/forms/options.ts`. The six types and their order are unchanged; each now has a line of examples, mostly from the page's "We welcome" list. Follow-up labels are plainer ("Where you operate now" for "Current markets", "How many acres you need" for "Acreage range"). Sector starts at "Choose one" and is stored blank if skipped; it used to record "Senior living" for anyone who left it alone. After an error the form now keeps the chosen type and sector; losing the type had blocked the next send without a message. Reply time is not promised: `docs/10` drafted "within a few business days", which the owner still has to confirm.

*Dec 24, 2026 (three parts, owner approved):* the form opens in three parts, each under the last, so earlier answers stay in view and can be changed: 1. Which best describes you? (six buttons; choosing one opens part 2), 2. What do you have in mind? (the message, then the optional details for that type, then Continue), 3. How can we contact you? (name, organization, email, phone, consent, Send). Continue checks the message before part 3 opens. The privacy and "not an offer" lines always show. Without JavaScript all three parts show. "How did you hear about Apple Blossom Commons?" was dropped. The Contact form stays a single short form. Later the same day the three investor questions (investment focus, typical size, timing) were dropped to keep the form quick (owner).

Build requirements:
- Validate on the server, with clear inline errors next to each field and labels always visible.
- Use spam protection that is invisible to normal visitors (for example a honeypot plus rate limiting, or a privacy-respecting challenge). Ask the owner before adding a third-party service.
- Submissions go to the owner and Andy by email, and optionally to a simple store. **Ask which email address and which service** before building. Don't guess.
- Confirmation screen: thank them, and say a member of Chelan Village will follow up.

### Form email (Dec 24, 2026, owner approved)

Both public forms (Partner with Us and Contact) are emailed through appleblossomcommons@gmail.com by `lib/forms/deliver.ts`; `lib/forms/email.ts` writes the message. Reply goes to the visitor. This replaces the earlier note that delivery was not connected.

- **Setup:** turn on 2-Step Verification for that Google account, create an app password at myaccount.google.com/apppasswords, and save it as `GMAIL_APP_PASSWORD` in `.env.local` and in Vercel (Settings, Environment Variables, Production), then redeploy. Never commit it or paste it in a chat.
- **On a computer (`npm run dev`)** mail goes only to appleblossomcommons@gmail.com, never to Andy. Without the password, submissions are saved to `.data/` instead.
- **On the live site** mail goes to both addresses. Without the password, the form says the message wasn't sent.
- **To switch it off:** delete the app password in the Google account. Changing the account's main password also cancels it.
- **Later:** move to an email service such as Resend once the site has its own domain. The update list is kept by hand until a newsletter service is chosen.

## Partner Access (`/partners/access`): gated, later phase

Andy's decision: an **invite-only login data room**.

Flow:
1. Someone sends a partner inquiry.
2. The owner or Andy approves them.
3. They receive an invitation email. There is no public sign-up.
4. On first sign-in they accept a confidentiality acknowledgement (wording supplied by the owner).
5. They see documents by tier, filtered to what they were granted.

Build requirements:
- **Use a managed sign-in service. Never hand-written authentication or file-security code.** Propose two or three options with trade-offs and costs. The owner decides.
- Files live in private storage and are served only through short-lived signed links after an access check. No public file URLs.
- Keep an access log: who viewed or downloaded what, and when.
- Give the owner and Andy a simple admin view to invite, revoke and assign document access.
- This is its own build phase, after the public pages ship (see `08-build-plan.md`).

Documents planned for Partner Access are listed under "Gated" in `03-content-and-tiers.md`. The JLL appraisal and the Operator/JV target list never go in, not even gated.
