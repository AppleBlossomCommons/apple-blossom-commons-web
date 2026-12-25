/**
 * Where form submissions go (server only: used through lib/forms/submit.ts).
 *
 * Every submission is emailed through the project's own Gmail account (owner decision, Dec 24,
 * 2026), which also keeps a copy in its Sent folder. It needs GMAIL_APP_PASSWORD: in .env.local on
 * a computer, and in the Vercel project's environment variables for the live site. Setup steps are
 * in docs/07.
 * - Live site: goes to every address in FORM_RECIPIENTS. Without the password, sending fails and
 *   the form tells the visitor it wasn't sent. It never pretends a message went out.
 * - On a computer (npm run dev): goes only to the Gmail account itself, so testing never emails
 *   Andy. Without the password, it is written to .data/form-submissions.jsonl (git-ignored).
 *
 * To move to an email service later, replace the transport in `sendEmail`.
 */
import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";
import nodemailer from "nodemailer";
import { composeEmail } from "@/lib/forms/email";

/** The Gmail account the site sends through. */
const SENDER = "appleblossomcommons@gmail.com";

/** The addresses every form sends to (content pack, "Forms"). */
export const FORM_RECIPIENTS = ["andyhyeung@gmail.com", "appleblossomcommons@gmail.com"] as const;

export type Submission = {
  form: "contact" | "partner-inquiry";
  receivedAt: string;
  fields: Record<string, string | string[] | boolean>;
};

async function sendEmail(submission: Submission, password: string, to: readonly string[]) {
  const transport = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    // Google shows app passwords in groups of four; the spaces aren't part of it.
    auth: { user: SENDER, pass: password.replace(/\s/g, "") },
    // Give up in seconds, so a visitor isn't left waiting on "Sending…".
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
  });
  await transport.sendMail({ from: { name: "Apple Blossom Commons website", address: SENDER }, to: [...to], ...composeEmail(submission) });
}

export async function deliver(submission: Submission) {
  const live = process.env.NODE_ENV === "production";
  const password = process.env.GMAIL_APP_PASSWORD?.trim();
  if (password) return sendEmail(submission, password, live ? FORM_RECIPIENTS : [SENDER]);
  if (live) throw new Error("GMAIL_APP_PASSWORD is not set, so the forms can't send email.");

  const dir = path.join(process.cwd(), ".data");
  await mkdir(dir, { recursive: true });
  await appendFile(path.join(dir, "form-submissions.jsonl"), JSON.stringify(submission) + "\n", "utf8");
  console.info(`[forms] ${submission.form} submission saved to .data (no GMAIL_APP_PASSWORD, so not emailed)`);
}

// Best-effort rate limit: at most 5 submissions per visitor per 10 minutes. It lives in server
// memory, so it resets when a server instance restarts; a shared store can replace it
// later.
const WINDOW_MS = 10 * 60 * 1000;
const LIMIT = 5;
const recent = new Map<string, number[]>();

/** True when this visitor may submit again; records the attempt. */
export function allowSubmission(visitor: string) {
  const now = Date.now();
  const times = (recent.get(visitor) ?? []).filter((t) => now - t < WINDOW_MS);
  if (times.length >= LIMIT) {
    recent.set(visitor, times);
    return false;
  }
  times.push(now);
  recent.set(visitor, times);
  return true;
}
