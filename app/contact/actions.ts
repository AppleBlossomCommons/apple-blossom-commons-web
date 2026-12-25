"use server";

import type { FormState } from "@/lib/forms/options";
import { EMAIL, EMAIL_ERROR, send, text } from "@/lib/forms/submit";

/**
 * Contact form (/contact). A message, the update list, or both. The email is only needed to send
 * updates or a reply, so a neighbor can leave a comment without giving one.
 */
export async function submitContact(_prev: FormState, data: FormData): Promise<FormState> {
  const values = {
    message: text(data, "message", 5000),
    name: text(data, "name", 120),
    email: text(data, "email", 200),
    updates: data.get("updates") ? "yes" : "",
  };
  const errors: Record<string, string> = {};
  if (!values.message && !values.updates) errors.message = "Please share your thoughts, or tick the box below to get updates.";
  if (values.email && !EMAIL.test(values.email)) errors.email = EMAIL_ERROR;
  if (values.updates && !values.email) errors.email = "Please add your email so we can send you updates.";
  if (Object.keys(errors).length) return { status: "invalid", errors, values };

  const result = await send(
    data,
    { form: "contact", receivedAt: new Date().toISOString(), fields: { ...values, updates: Boolean(values.updates) } },
    values,
  );
  if (result.status !== "sent") return result;
  if (!values.message) return { status: "sent", message: "You're on the list. We'll be in touch as plans take shape." };
  return {
    status: "sent",
    message: values.updates
      ? "Thank you for sharing your views. We'll also send you updates as plans take shape."
      : "Thank you for sharing your views. Every comment is read.",
  };
}
