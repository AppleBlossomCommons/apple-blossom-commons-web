"use client";

import Link from "next/link";
import { useActionState, useEffect, useRef, useState } from "react";
import { submitPartnerInquiry } from "@/app/partners/actions";
import { Checkbox, Field, fieldClass, Honeypot, Sent } from "@/components/participate/fields";
import { buttonClass } from "@/components/site/buttons";
import {
  OPERATOR_SECTORS,
  PARTNER_FOLLOW_UPS,
  PARTNER_TYPES,
  PRIVACY_LINE,
  type FormState,
  type PartnerType,
} from "@/lib/forms/options";

const initial: FormState = { status: "idle" };
const inlineLink = "font-bold text-hearth underline decoration-sage-deep decoration-2 underline-offset-4 hover:text-hearth";

/**
 * "Become a Partner" inquiry (docs/07). An inquiry, never an application. The first question picks
 * the follow-up fields (all optional). On an error the first field with a problem takes focus; once
 * sent, the confirmation replaces the form.
 */
export function PartnerInquiryForm({ districtNames }: { districtNames: string[] }) {
  const [state, action, pending] = useActionState(submitPartnerInquiry, initial);
  const form = useRef<HTMLFormElement>(null);
  const done = useRef<HTMLDivElement>(null);
  const [type, setType] = useState<PartnerType | "">("");

  useEffect(() => {
    if (state.status === "invalid") form.current?.querySelector<HTMLElement>("[aria-invalid=true]")?.focus();
    if (state.status === "sent") done.current?.querySelector<HTMLElement>("[data-sent]")?.focus();
  }, [state]);

  if (state.status === "sent") {
    return (
      <div ref={done}>
        <Sent>Thank you for your inquiry. A member of Chelan Village, LP will follow up.</Sent>
      </div>
    );
  }

  const errors = state.status === "invalid" ? state.errors : {};
  const values = state.status === "invalid" || state.status === "failed" ? state.values : {};
  const v = (name: string) => (typeof values[name] === "string" ? (values[name] as string) : "");
  const list = (name: string) => (Array.isArray(values[name]) ? (values[name] as string[]) : []);
  const invalid = (name: string) => (errors[name] ? { "aria-invalid": true, "aria-describedby": `pi-${name}-error` } : {});

  return (
    <form ref={form} action={action} aria-label="Partner inquiry" noValidate className="relative flex flex-col gap-5 sm:gap-[22px]">
      <p className="text-[15px] text-muted sm:text-base">* Required</p>

      <fieldset className="flex flex-col gap-2" aria-describedby={errors.type && !type ? "pi-type-error" : undefined}>
        <legend className="mb-2 font-bold">
          Which best describes you?<span aria-hidden="true"> *</span>
        </legend>
        <div className="grid gap-x-6 gap-y-1 sm:grid-cols-2">
          {PARTNER_TYPES.map((t) => (
            <label key={t} className="flex min-h-11 cursor-pointer items-center gap-3">
              <input
                type="radio"
                name="type"
                value={t}
                checked={type === t}
                onChange={() => setType(t)}
                required
                className="m-0 size-[22px] shrink-0 accent-sage-deep"
                {...(errors.type && !type ? { "aria-invalid": true } : {})}
              />
              <span>{t}</span>
            </label>
          ))}
        </div>
        {errors.type && !type && <FieldError id="pi-type-error">{errors.type}</FieldError>}
      </fieldset>

      {type && <FollowUps type={type} districtNames={districtNames} v={v} list={list} />}

      <div className="grid items-end gap-4 sm:grid-cols-2">
        <Field id="pi-name" label="Name" required error={errors.name}>
          <input id="pi-name" name="name" type="text" autoComplete="name" required defaultValue={v("name")} className={`h-[52px] ${fieldClass}`} {...invalid("name")} />
        </Field>
        <Field id="pi-organization" label="Organization" note="optional">
          <input id="pi-organization" name="organization" type="text" autoComplete="organization" defaultValue={v("organization")} className={`h-[52px] ${fieldClass}`} />
        </Field>
        <Field id="pi-email" label="Email" required error={errors.email}>
          <input
            id="pi-email"
            name="email"
            type="email"
            autoComplete="email"
            spellCheck={false}
            required
            defaultValue={v("email")}
            className={`h-[52px] ${fieldClass}`}
            {...invalid("email")}
          />
        </Field>
        <Field id="pi-phone" label="Phone" note="optional">
          <input id="pi-phone" name="phone" type="tel" autoComplete="tel" defaultValue={v("phone")} className={`h-[52px] ${fieldClass}`} />
        </Field>
      </div>

      <Field id="pi-message" label="What do you have in mind?" required error={errors.message}>
        <textarea
          id="pi-message"
          name="message"
          required
          rows={6}
          defaultValue={v("message")}
          className={`resize-y py-3 leading-normal ${fieldClass}`}
          {...invalid("message")}
        />
      </Field>

      <Field id="pi-heard" label="How did you hear about Apple Blossom Commons?" note="optional">
        <input id="pi-heard" name="heard" type="text" defaultValue={v("heard")} className={`h-[52px] ${fieldClass}`} />
      </Field>

      <div className="flex flex-col gap-2">
        <label className="flex min-h-11 cursor-pointer items-start gap-3 pt-2.5">
          <input
            type="checkbox"
            name="consent"
            required
            defaultChecked={v("consent") === "yes"}
            className="m-0 mt-0.5 size-[22px] shrink-0 accent-sage-deep"
            {...invalid("consent")}
          />
          <span>
            Chelan Village, LP may contact me about this inquiry.<span aria-hidden="true"> *</span>
          </span>
        </label>
        {errors.consent && <FieldError id="pi-consent-error">{errors.consent}</FieldError>}
      </div>

      <Honeypot />
      {state.status === "failed" && (
        <p role="alert" className="font-bold">
          {state.message}
        </p>
      )}
      <button type="submit" disabled={pending} className={`self-start disabled:opacity-60 ${buttonClass("primary", "lg")}`}>
        {pending ? "Sending…" : "Send inquiry"}
      </button>
      <p className="text-[15px] text-muted sm:text-base">
        {PRIVACY_LINE}{" "}
        <Link href="/privacy" className={inlineLink}>
          Privacy
        </Link>
      </p>
    </form>
  );
}

/** The optional follow-up questions for the chosen type (docs/07). */
function FollowUps({
  type,
  districtNames,
  v,
  list,
}: {
  type: PartnerType;
  districtNames: string[];
  v: (name: string) => string;
  list: (name: string) => string[];
}) {
  const fields = PARTNER_FOLLOW_UPS[type];
  if (type === "Community organization") {
    return (
      <div className="flex flex-col gap-4 rounded-chip bg-linen p-4 sm:p-5">
        <p>
          Community groups can also reach us through{" "}
          <Link href="/participate#community" className={inlineLink}>
            How Can I Participate?
          </Link>
        </p>
        <TextField name="topic" label="Topic" value={v("topic")} />
      </div>
    );
  }
  if (!fields.length) return null;

  return (
    <div className="grid items-end gap-4 sm:grid-cols-2">
      {fields.map((f) => {
        if (f.name === "districts") {
          const chosen = list("districts");
          return (
            <fieldset key={f.name} className="flex flex-col gap-1 sm:col-span-2">
              <legend className="mb-2 font-bold">
                {f.label} <span className="font-normal text-muted">(optional)</span>
              </legend>
              <div className="grid gap-x-6 sm:grid-cols-2">
                {districtNames.map((name) => (
                  <Checkbox key={name} name="districts" value={name} label={name} defaultChecked={chosen.includes(name)} />
                ))}
              </div>
            </fieldset>
          );
        }
        if (f.name === "sector") {
          return (
            <Field key={f.name} id="pi-sector" label={f.label} note="optional">
              <select id="pi-sector" name="sector" defaultValue={v("sector") || OPERATOR_SECTORS[0]} className={`h-[52px] ${fieldClass}`}>
                {OPERATOR_SECTORS.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </Field>
          );
        }
        return <TextField key={f.name} name={f.name} label={f.label} note={f.note} value={v(f.name)} wide={fields.length === 1 || Boolean(f.note)} />;
      })}
    </div>
  );
}

function TextField({ name, label, note, value, wide }: { name: string; label: string; note?: string; value: string; wide?: boolean }) {
  return (
    <div className={wide ? "sm:col-span-2" : undefined}>
      <Field id={`pi-${name}`} label={label} note={note ? `optional, ${note}` : "optional"}>
        <input id={`pi-${name}`} name={name} type="text" defaultValue={value} className={`h-[52px] ${fieldClass}`} />
      </Field>
    </div>
  );
}

/** Same look as Field's error, for the radio group and the consent box. */
function FieldError({ id, children }: { id: string; children: string }) {
  return (
    <p id={id} className="flex items-start gap-2 text-base font-bold">
      <span aria-hidden="true" className="mt-[0.45em] size-2 shrink-0 rounded-full bg-rose" />
      {children}
    </p>
  );
}
