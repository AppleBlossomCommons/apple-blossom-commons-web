import type { Submission } from "@/lib/forms/deliver";
import { PARTNER_FOLLOW_UPS } from "@/lib/forms/options";

/** What each answer is called in the email. The partner details use the words on the form. */
const LABELS: Record<string, string> = {
  type: "Describes themselves as",
  name: "Name",
  organization: "Organization",
  email: "Email",
  phone: "Phone",
  updates: "Wants updates about the plan",
  ...Object.fromEntries(Object.values(PARTNER_FOLLOW_UPS).flatMap((fields) => fields.map((f) => [f.name, f.label]))),
};

/** Contact details first, in this order; anything else follows as it came. */
const ORDER = ["name", "organization", "email", "phone", "type", "updates"];

const oneLine = (value: unknown) => (typeof value === "string" ? value.replace(/\s+/g, " ").trim() : "");

/**
 * The email for one form submission: plain text, so nothing a visitor types can act as a link or
 * code. Blank answers are left out. `replyTo` is the visitor, so Reply goes to them.
 */
export function composeEmail({ form, receivedAt, fields }: Submission) {
  const name = oneLine(fields.name);
  const email = oneLine(fields.email);
  const message = typeof fields.message === "string" ? fields.message : "";
  const from = name || email || "no name given";
  const kind = form === "partner-inquiry" ? `Partner inquiry (${oneLine(fields.type)})` : message ? "Website message" : "Update list";

  const names = [...ORDER.filter((n) => n in fields), ...Object.keys(fields).filter((n) => !ORDER.includes(n))];
  const details = names.flatMap((n) => {
    const value = fields[n];
    // Consent is required to send an inquiry, so it says nothing new.
    if (n === "message" || n === "consent" || !value || (Array.isArray(value) && !value.length)) return [];
    return [`${LABELS[n] ?? n}: ${value === true ? "Yes" : Array.isArray(value) ? value.join(", ") : oneLine(value)}`];
  });
  const received = new Date(receivedAt).toLocaleString("en-US", { timeZone: "America/Los_Angeles", dateStyle: "long", timeStyle: "short" });

  return {
    subject: `${kind}: ${from}`,
    replyTo: email ? { name, address: email } : undefined,
    text: [
      ...(message ? [message, ""] : []),
      ...details,
      "",
      email ? "Reply to this email to answer them directly." : "They left no email address, so there is no way to reply.",
      `Sent from the Apple Blossom Commons website, ${received} (Chelan time).`,
    ].join("\n"),
  };
}
