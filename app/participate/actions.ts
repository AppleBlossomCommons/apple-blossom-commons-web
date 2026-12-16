"use server";

import { EMAIL, EMAIL_ERROR, pick, send, text } from "@/lib/forms/submit";
import { FEEDBACK_TOPICS, UPDATE_LIST_INTERESTS, UPDATE_LIST_ROLES, type FormState } from "@/lib/forms/options";

/** Feedback form (/participate#neighbors). Only the comments are required. */
export async function submitFeedback(_prev: FormState, data: FormData): Promise<FormState> {
  const values = {
    name: text(data, "name", 120),
    email: text(data, "email", 200),
    topic: pick(text(data, "topic"), FEEDBACK_TOPICS),
    comments: text(data, "comments", 5000),
    updates: data.get("updates") ? "yes" : "",
  };
  const errors: Record<string, string> = {};
  if (!values.comments) errors.comments = "Please add your comments.";
  if (values.email && !EMAIL.test(values.email)) errors.email = EMAIL_ERROR;
  if (values.updates && !values.email) errors.email = "Add your email so we can send you updates.";
  if (Object.keys(errors).length) return { status: "invalid", errors, values };

  return send(
    data,
    {
      form: "feedback",
      receivedAt: new Date().toISOString(),
      fields: { ...values, updates: Boolean(values.updates) },
    },
    values,
  );
}

/** Update list form (/participate#update-list). Name and email are required. */
export async function joinUpdateList(_prev: FormState, data: FormData): Promise<FormState> {
  const values = {
    name: text(data, "name", 120),
    email: text(data, "email", 200),
    role: pick(text(data, "role"), UPDATE_LIST_ROLES),
    interests: data.getAll("interests").map(String).filter((i) => (UPDATE_LIST_INTERESTS as readonly string[]).includes(i)),
  };
  const errors: Record<string, string> = {};
  if (!values.name) errors.name = "Please add your name.";
  if (!values.email) errors.email = "Please add your email.";
  else if (!EMAIL.test(values.email)) errors.email = EMAIL_ERROR;
  if (Object.keys(errors).length) return { status: "invalid", errors, values };

  return send(data, { form: "update-list", receivedAt: new Date().toISOString(), fields: values }, values);
}
