"use server";

import { districts } from "@/lib/districts";
import { OPERATOR_SECTORS, PARTNER_FOLLOW_UPS, PARTNER_TYPES, type FormState, type PartnerType } from "@/lib/forms/options";
import { EMAIL, EMAIL_ERROR, pick, pickMany, send, text } from "@/lib/forms/submit";

const DISTRICT_NAMES = districts.map((d) => d.name);

/**
 * Partner inquiry (/partners#inquiry, docs/07). Required: who they are, name, email, a message and
 * consent. Only the follow-up fields of the chosen type are kept.
 */
export async function submitPartnerInquiry(_prev: FormState, data: FormData): Promise<FormState> {
  const rawType = text(data, "type");
  const type = (PARTNER_TYPES as readonly string[]).includes(rawType) ? (rawType as PartnerType) : "";

  const values: Record<string, string | string[]> = {
    type,
    name: text(data, "name", 120),
    email: text(data, "email", 200),
    phone: text(data, "phone", 40),
    organization: text(data, "organization", 160),
    message: text(data, "message", 5000),
    heard: text(data, "heard", 200),
    consent: data.get("consent") ? "yes" : "",
  };
  if (type) {
    for (const field of PARTNER_FOLLOW_UPS[type]) {
      if (field.name === "districts") values.districts = pickMany(data, "districts", DISTRICT_NAMES);
      else if (field.name === "sector") values.sector = pick(text(data, "sector"), OPERATOR_SECTORS);
      else values[field.name] = text(data, field.name, 200);
    }
  }

  const errors: Record<string, string> = {};
  if (!type) errors.type = "Please choose the option that best describes you.";
  if (!values.name) errors.name = "Please add your name.";
  if (!values.email) errors.email = "Please add your email.";
  else if (!EMAIL.test(values.email as string)) errors.email = EMAIL_ERROR;
  if (!values.message) errors.message = "Please tell us a little about what you have in mind.";
  if (!values.consent) errors.consent = "Please confirm we may contact you about this inquiry.";
  if (Object.keys(errors).length) return { status: "invalid", errors, values };

  return send(data, { form: "partner-inquiry", receivedAt: new Date().toISOString(), fields: { ...values, consent: true } }, values);
}
