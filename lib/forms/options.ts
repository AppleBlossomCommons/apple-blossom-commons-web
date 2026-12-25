/**
 * Choices for the public forms, from docs/10-content-v2.md ("Forms"). Shared by the form
 * components (to draw them) and the server actions (to check what comes back).
 */

/**
 * Partner inquiry (/partners#inquiry): "Which best describes you?" (docs/07, owner decision Oct 22,
 * 2026). "Technology innovator or entrepreneur" added Dec 13, 2026 because the Vision Book (p. 31)
 * invites them. Never "public agencies".
 */
export const PARTNER_TYPES = [
  "Investor",
  "Operator or brand partner",
  "Strategic land buyer or developer",
  "Technology innovator or entrepreneur",
  "Community organization",
  "Other",
] as const;

export type PartnerType = (typeof PARTNER_TYPES)[number];

/**
 * A short line under each choice, so everyone in the page's "We welcome" list can tell which one is
 * theirs (Dec 24, 2026). The kinds of organization are from that list.
 */
export const PARTNER_TYPE_HINTS: Record<PartnerType, string> = {
  Investor: "Long-term investment",
  "Operator or brand partner": "Care, hospitality, restaurants or retail",
  "Strategic land buyer or developer": "Homes, cottages or a land purchase",
  "Technology innovator or entrepreneur": "AI, robotics or mobility",
  "Community organization": "Education or civic life",
  Other: "Infrastructure, research or anything else",
};

/** Checked in the browser as each part of the form opens the next, and again on the server. */
export const PARTNER_ERRORS = {
  type: "Please choose the option that best describes you.",
  message: "Please add a sentence or two about what you have in mind.",
} as const;

export const OPERATOR_SECTORS = ["Senior living", "Healthcare", "Hospitality", "Retail", "Other"] as const;

/**
 * The follow-up questions for each partner type (docs/07, all optional). `name` is the form field;
 * a field listed here is the only kind the server keeps for that type. `districts` and `sector`
 * are drawn as checkboxes and a select; the rest are one-line text fields.
 */
export const PARTNER_FOLLOW_UPS: Record<PartnerType, { name: string; label: string; note?: string }[]> = {
  // None: investors go straight from their message to contact details (owner, Dec 24, 2026).
  Investor: [],
  "Operator or brand partner": [
    { name: "sector", label: "Sector" },
    { name: "markets", label: "Where you operate now" },
    { name: "product", label: "What you would bring here", note: "for example a clinic, hotel or restaurant" },
  ],
  "Strategic land buyer or developer": [
    { name: "productType", label: "What you would build", note: "for example cottages, apartments or shops" },
    { name: "acreage", label: "How many acres you need", note: "a range is fine" },
    { name: "districts", label: "Districts that interest you" },
  ],
  "Technology innovator or entrepreneur": [{ name: "field", label: "What you work on" }],
  "Community organization": [{ name: "topic", label: "What your organization does" }],
  Other: [],
};

/** Shown under every form. */
export const PRIVACY_LINE = "We'll only use your information to respond and to send updates you asked for. We don't sell or share it.";

/** The hidden field bots fill in and people never see (spam protection, no puzzle CAPTCHA). */
export const HONEYPOT_FIELD = "company";

/** What a form action returns to its form. */
export type FormState =
  | { status: "idle" }
  /** `message`: the confirmation to show, for forms whose thanks depend on what was sent. */
  | { status: "sent"; message?: string }
  | { status: "invalid"; errors: Record<string, string>; values: Record<string, string | string[]> }
  | { status: "failed"; message: string; values: Record<string, string | string[]> };
