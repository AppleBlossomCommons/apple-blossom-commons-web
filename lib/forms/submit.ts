/**
 * Server-side helpers shared by every form action (app/contact/actions.ts,
 * app/partners/actions.ts). Kept out of those files because a "use server" file may only export
 * async actions.
 */
import { headers } from "next/headers";
import { allowSubmission, deliver, type Submission } from "@/lib/forms/deliver";
import { HONEYPOT_FIELD, type FormState } from "@/lib/forms/options";

export const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const EMAIL_ERROR = "Please check the email address, for example name@example.com.";

/** A trimmed text field, cut to `max` characters. */
export const text = (data: FormData, name: string, max = 200) => String(data.get(name) ?? "").trim().slice(0, max);

/** Only the values that are among the allowed choices. */
export const pickMany = (data: FormData, name: string, options: readonly string[]) =>
  data
    .getAll(name)
    .map(String)
    .filter((v) => options.includes(v));

async function visitorId() {
  const h = await headers();
  return h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "unknown";
}

/**
 * Shared checks for every form: the honeypot (a bot filled the hidden field: report success and
 * drop it), the rate limit, then delivery.
 */
export async function send(data: FormData, submission: Submission, values: Record<string, string | string[]>): Promise<FormState> {
  if (text(data, HONEYPOT_FIELD)) return { status: "sent" };
  if (!allowSubmission(await visitorId())) {
    return { status: "failed", message: "You've sent a few messages in a short time. Please wait a few minutes and try again.", values };
  }
  try {
    await deliver(submission);
    return { status: "sent" };
  } catch (error) {
    console.error("[forms] delivery failed:", error instanceof Error ? error.message : error);
    return { status: "failed", message: "Sorry, this wasn't sent. Your answers are still on this page, so you can try again.", values };
  }
}
