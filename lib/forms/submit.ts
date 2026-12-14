/**
 * Server-side helpers shared by every form action (app/participate/actions.ts,
 * app/partners/actions.ts). Kept out of those files because a "use server" file may only export
 * async actions.
 */
import { headers } from "next/headers";
import { allowSubmission, deliver, DeliveryNotConfigured, type Submission } from "@/lib/forms/deliver";
import { HONEYPOT_FIELD, type FormState } from "@/lib/forms/options";

export const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const EMAIL_ERROR = "Please check the email address, for example name@example.com.";

/** A trimmed text field, cut to `max` characters. */
export const text = (data: FormData, name: string, max = 200) => String(data.get(name) ?? "").trim().slice(0, max);

/** One of the allowed choices, or the first one if something else came back. */
export const pick = <T extends readonly string[]>(value: string, options: T): T[number] =>
  (options as readonly string[]).includes(value) ? value : options[0];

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
    if (!(error instanceof DeliveryNotConfigured)) console.error("[forms] delivery failed", error);
    return { status: "failed", message: "Sorry, we couldn't send this right now. Please try again later.", values };
  }
}
