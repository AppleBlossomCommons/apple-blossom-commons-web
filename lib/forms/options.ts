/**
 * Choices for the public forms, from docs/10-content-v2.md ("Forms"). Shared by the form
 * components (to draw them) and the server actions (to check what comes back).
 */

export const FEEDBACK_TOPICS = [
  "General",
  "Traffic and roads",
  "Housing",
  "Parks and open space",
  "Senior living and care",
  "Community group",
  "Other",
] as const;

export const UPDATE_LIST_ROLES = ["Neighbor", "Future resident", "Family member", "Other"] as const;

export const UPDATE_LIST_INTERESTS = [
  "Active adult homes",
  "Independent living",
  "Assisted living or memory care",
  "Family homes",
  "Parks and trails",
] as const;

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

export const OPERATOR_SECTORS = ["Senior living", "Healthcare", "Hospitality", "Retail", "Other"] as const;

/**
 * The follow-up questions for each partner type (docs/07, all optional). `name` is the form field;
 * a field listed here is the only kind the server keeps for that type. `districts` and `sector`
 * are drawn as checkboxes and a select; the rest are one-line text fields.
 */
export const PARTNER_FOLLOW_UPS: Record<PartnerType, { name: string; label: string; note?: string }[]> = {
  Investor: [
    { name: "focus", label: "Investment focus", note: "for example senior housing, hospitality or mixed-use" },
    { name: "size", label: "Typical investment size" },
    { name: "timeline", label: "Timeline" },
  ],
  "Operator or brand partner": [
    { name: "sector", label: "Sector" },
    { name: "markets", label: "Current markets" },
    { name: "product", label: "Product or brand of interest" },
  ],
  "Strategic land buyer or developer": [
    { name: "productType", label: "Product type" },
    { name: "acreage", label: "Acreage range" },
    { name: "districts", label: "Districts of interest" },
  ],
  "Technology innovator or entrepreneur": [{ name: "field", label: "What you work on" }],
  "Community organization": [{ name: "topic", label: "Topic" }],
  Other: [],
};

/** Shown under every form. */
export const PRIVACY_LINE = "We'll only use your information to respond and to send updates you asked for. We don't sell or share it.";

/** The hidden field bots fill in and people never see (spam protection, no puzzle CAPTCHA). */
export const HONEYPOT_FIELD = "company";

/** What a form action returns to its form. */
export type FormState =
  | { status: "idle" }
  | { status: "sent" }
  | { status: "invalid"; errors: Record<string, string>; values: Record<string, string | string[]> }
  | { status: "failed"; message: string; values: Record<string, string | string[]> };
