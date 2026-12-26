"use client";

import Link from "next/link";
import { useActionState, useEffect, useRef } from "react";
import { submitContact } from "@/app/contact/actions";
import { Checkbox, Field, fieldClass, Honeypot, Sent } from "@/components/forms/fields";
import { buttonClass } from "@/components/site/buttons";
import { PRIVACY_LINE, type FormState } from "@/lib/forms/options";

const initial: FormState = { status: "idle" };

/**
 * The one form for neighbors and future residents (owner, Dec 24, 2026). It replaced the feedback
 * and update list forms of How Can I Participate?. "Join the update list" links (/contact#update-list)
 * arrive with the box already ticked. On an error the first field with a problem takes focus; once
 * sent, the confirmation replaces the form.
 */
export function ContactForm() {
  const [state, action, pending] = useActionState(submitContact, initial);
  const form = useRef<HTMLFormElement>(null);
  const done = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const box = form.current?.querySelector<HTMLInputElement>("[name=updates]");
    if (box && window.location.hash === "#update-list") box.checked = true;
  }, []);

  useEffect(() => {
    if (state.status === "invalid") form.current?.querySelector<HTMLElement>("[aria-invalid=true]")?.focus();
    if (state.status === "sent") done.current?.querySelector<HTMLElement>("[data-sent]")?.focus();
  }, [state]);

  if (state.status === "sent") {
    return (
      <div ref={done}>
        <Sent>{state.message}</Sent>
      </div>
    );
  }

  const errors = state.status === "invalid" ? state.errors : {};
  const values = state.status === "invalid" || state.status === "failed" ? state.values : {};
  const v = (name: string) => (typeof values[name] === "string" ? (values[name] as string) : "");
  const invalid = (name: string) => (errors[name] ? { "aria-invalid": true, "aria-describedby": `ct-${name}-error` } : {});

  return (
    <form ref={form} action={action} aria-label="Contact" noValidate className="relative flex flex-col gap-5 sm:gap-[22px]">
      <Field id="ct-message" label="Share your thoughts" note="optional" error={errors.message}>
        <textarea
          id="ct-message"
          name="message"
          rows={6}
          defaultValue={v("message")}
          className={`resize-y py-3 leading-normal ${fieldClass}`}
          {...invalid("message")}
        />
      </Field>
      <Field id="ct-name" label="Name" note="optional">
        <input id="ct-name" name="name" type="text" autoComplete="name" defaultValue={v("name")} className={`h-[52px] ${fieldClass}`} />
      </Field>
      <Field id="ct-email" label="Email" note="needed for a reply or updates" error={errors.email}>
        <input
          id="ct-email"
          name="email"
          type="email"
          autoComplete="email"
          spellCheck={false}
          defaultValue={v("email")}
          className={`h-[52px] ${fieldClass}`}
          {...invalid("email")}
        />
      </Field>
      <Checkbox name="updates" value="yes" label="Send me updates about the plan" defaultChecked={v("updates") === "yes"} />
      <Honeypot />
      {state.status === "failed" && (
        <p role="alert" className="font-bold">
          {state.message}
        </p>
      )}
      <button type="submit" disabled={pending} className={`self-start disabled:opacity-60 ${buttonClass("primary", "lg")}`}>
        {pending ? "Sending…" : "Send"}
      </button>
      <p className="text-[15px] text-muted sm:text-base">
        {PRIVACY_LINE}{" "}
        <Link href="/privacy" className="font-bold text-hearth underline decoration-sage-deep decoration-2 underline-offset-4 hover:text-hearth">
          Privacy
        </Link>
      </p>
    </form>
  );
}
