"use client";

import Link from "next/link";
import { useActionState, useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { submitPartnerInquiry } from "@/app/partners/actions";
import { Checkbox, Field, fieldClass, Honeypot, Sent } from "@/components/forms/fields";
import { buttonClass } from "@/components/site/buttons";
import { Check } from "@/components/site/icons";
import {
  OPERATOR_SECTORS,
  PARTNER_ERRORS,
  PARTNER_FOLLOW_UPS,
  PARTNER_TYPE_HINTS,
  PARTNER_TYPES,
  PRIVACY_LINE,
  type FormState,
  type PartnerType,
} from "@/lib/forms/options";
import { ease } from "@/lib/motion";
import { glideTo, headerClearance } from "@/lib/smooth-scroll";

const initial: FormState = { status: "idle" };
// Vision Book, p. 32, word for word: legal text, so change it only with Andy's approval.
const NOT_AN_OFFER =
  "This vision book is an invitation to discussion, not an offer of securities, a financial projection or a representation of committed funding.";
const inlineLink = "font-bold text-hearth underline decoration-sage-deep decoration-2 underline-offset-4 hover:text-hearth";

/** Bring a part that just opened into view, moving the page no further than needed. */
function showPart(part: HTMLElement) {
  const box = part.getBoundingClientRect();
  const move = Math.min(box.bottom - (window.innerHeight - 24), box.top - headerClearance());
  if (move <= 0) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) window.scrollBy({ top: move, behavior: "instant" });
  else void glideTo(window.scrollY + move, 0.5, ease.out);
}

/**
 * "Become a Partner" inquiry (docs/07). An inquiry, never an application. Three parts that open in
 * turn, each under the last, so earlier answers stay in view and can be changed (owner, Dec 24,
 * 2026): who you are (choosing opens the next), what you have in mind (Continue checks it), and how
 * to reach you. The kind of partner picks the optional details in part 2. Without JavaScript all
 * three parts show. On an error the first field with a problem takes focus; once sent, the
 * confirmation replaces the form.
 */
export function PartnerInquiryForm({ districtNames }: { districtNames: string[] }) {
  const [state, action, pending] = useActionState(submitPartnerInquiry, initial);
  const form = useRef<HTMLFormElement>(null);
  const done = useRef<HTMLDivElement>(null);
  const [type, setType] = useState<PartnerType | "">("");
  /** The last part that is open. Parts never close again. */
  const [open, setOpen] = useState(1);
  const [missing, setMissing] = useState<"type" | "message" | "">("");
  /** Arrow keys also choose a type; only a click or tap should move the page. */
  const byPointer = useRef(false);

  useEffect(() => {
    if (state.status === "invalid") form.current?.querySelector<HTMLElement>("[aria-invalid=true]")?.focus();
    if (state.status === "sent") done.current?.querySelector<HTMLElement>("[data-sent]")?.focus();
  }, [state]);

  useEffect(() => {
    if (missing) form.current?.querySelector<HTMLElement>("[aria-invalid=true]")?.focus();
  }, [missing]);

  useEffect(() => {
    if (open === 1) return;
    const part = form.current?.querySelector<HTMLElement>(`[data-part="${open}"]`);
    if (!part) return;
    // Continue disappears once pressed, so focus goes to the part it opened.
    if (open === 3) part.focus({ preventScroll: true });
    if (open === 3 || byPointer.current) showPart(part);
  }, [open]);

  if (state.status === "sent") {
    return (
      <div ref={done}>
        <Sent>Thank you. We&apos;ve received your inquiry, and a member of Chelan Village, LP will follow up.</Sent>
      </div>
    );
  }

  const errors: Record<string, string> = state.status === "invalid" ? { ...state.errors } : {};
  if (missing) errors[missing] = PARTNER_ERRORS[missing];
  if (type) delete errors.type;
  const values = state.status === "invalid" || state.status === "failed" ? state.values : {};
  const v = (name: string) => (typeof values[name] === "string" ? (values[name] as string) : "");
  const list = (name: string) => (Array.isArray(values[name]) ? (values[name] as string[]) : []);
  const invalid = (name: string) => (errors[name] ? { "aria-invalid": true, "aria-describedby": `pi-${name}-error` } : {});

  const choose = (t: PartnerType) => {
    setType(t);
    setMissing("");
    setOpen((n) => Math.max(n, 2));
  };

  const next = () => {
    const message = form.current?.querySelector<HTMLTextAreaElement>("#pi-message");
    if (!type) setMissing("type");
    else if (!message?.value.trim()) {
      setMissing("message");
      message?.focus();
    } else {
      setMissing("");
      setOpen(3);
    }
  };

  // Enter in a one-line field sends a form. Before part 3 is open, it means Continue.
  const onSubmit = (e: FormEvent) => {
    if (open === 3) return;
    e.preventDefault();
    next();
  };

  return (
    <form ref={form} action={action} onSubmit={onSubmit} aria-label="Partner inquiry" noValidate className="relative flex flex-col gap-8 sm:gap-10">
      <noscript>
        <style>{`[data-part]{display:flex!important}[data-continue]{display:none!important}`}</style>
      </noscript>

      <Part n={1} open={open} title={<span id="pi-type-label">Which best describes you?</span>}>
        <div
          role="radiogroup"
          aria-labelledby="pi-type-label"
          aria-required="true"
          aria-describedby={errors.type ? "pi-type-error" : undefined}
          onPointerDown={() => (byPointer.current = true)}
          onKeyDown={() => (byPointer.current = false)}
          className="grid gap-3 sm:grid-cols-2"
        >
          {PARTNER_TYPES.map((t) => (
            <label
              key={t}
              className="group/type relative flex cursor-pointer items-start justify-between gap-3 rounded-chip border-[1.5px] border-muted bg-[#FFFDF9] px-4 py-3.5 transition-[background-color,border-color,scale] duration-150 ease-out hover:border-hearth active:scale-[0.98] has-checked:border-hearth has-checked:bg-lime has-focus-visible:shadow-[0_0_0_3px_var(--gold)]"
            >
              <input
                type="radio"
                name="type"
                value={t}
                // Not `checked`: React resets the form after each send, which would unpick a controlled
                // radio while the page still thinks it's chosen. The reset restores this default.
                defaultChecked={type === t}
                onClick={() => choose(t)}
                className="sr-only"
                {...(errors.type ? { "aria-invalid": true } : {})}
              />
              <span className="flex flex-col gap-0.5">
                <span className="font-bold leading-snug">{t}</span>
                <span className="text-[15px] leading-snug text-muted group-has-checked/type:text-hearth sm:text-base sm:leading-snug">
                  {PARTNER_TYPE_HINTS[t]}
                </span>
              </span>
              <Check className="mt-1 size-4 shrink-0 opacity-0 group-has-checked/type:opacity-100" />
            </label>
          ))}
        </div>
        {errors.type && <FieldError id="pi-type-error">{errors.type}</FieldError>}
      </Part>

      <Part n={2} open={open} title={<label htmlFor="pi-message">What do you have in mind?</label>}>
        <div className="flex flex-col gap-2">
          <p id="pi-message-note" className="text-muted">
            A few sentences is enough.
          </p>
          <textarea
            id="pi-message"
            name="message"
            required
            rows={5}
            defaultValue={v("message")}
            onChange={() => missing === "message" && setMissing("")}
            className={`resize-y py-3 leading-normal ${fieldClass}`}
            aria-invalid={errors.message ? true : undefined}
            aria-describedby={errors.message ? "pi-message-note pi-message-error" : "pi-message-note"}
          />
          {errors.message && <FieldError id="pi-message-error">{errors.message}</FieldError>}
        </div>
        {type && <FollowUps type={type} districtNames={districtNames} v={v} list={list} />}
        {open < 3 && (
          <button data-continue type="button" onClick={next} className={`self-start ${buttonClass("primary", "lg")}`}>
            Continue
          </button>
        )}
      </Part>

      <Part n={3} open={open} title="How can we contact you?">
        <p className="text-[15px] text-muted sm:text-base">* Required</p>
        <div className="grid items-start gap-4 sm:grid-cols-2">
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

        {state.status === "failed" && (
          <p role="alert" className="font-bold">
            {state.message}
          </p>
        )}
        <button type="submit" disabled={pending} className={`self-start disabled:opacity-60 ${buttonClass("primary", "lg")}`}>
          {pending ? "Sending…" : "Send inquiry"}
        </button>
      </Part>

      <Honeypot />
      <p role="status" className="sr-only">
        {open === 2 && "Part 2 of 3 is open below: What do you have in mind?"}
      </p>
      <div className="flex flex-col gap-3 border-t border-line pt-5 text-[15px] text-muted sm:text-base">
        <p>
          {PRIVACY_LINE}{" "}
          <Link href="/privacy" className={inlineLink}>
            Privacy
          </Link>
        </p>
        <p>{NOT_AN_OFFER}</p>
      </div>
    </form>
  );
}

/** One of the form's three parts: its question, "2 of 3", and the fields. Fades in as it opens. */
function Part({ n, open, title, children }: { n: number; open: number; title: ReactNode; children: ReactNode }) {
  return (
    <div
      data-part={n}
      role="group"
      aria-labelledby={`pi-part-${n}`}
      tabIndex={-1}
      className={`${open >= n ? "flex" : "hidden"} flex-col gap-5 outline-none transition-[opacity,translate] duration-300 ease-out motion-reduce:transition-none ${n > 1 ? "border-t border-line pt-8 sm:pt-10 starting:translate-y-3 starting:opacity-0" : ""}`}
    >
      <div className="flex items-baseline justify-between gap-4">
        <h3 id={`pi-part-${n}`} className="text-[24px] leading-[1.1] sm:text-[28px]">
          {title}
        </h3>
        <p className="tabular shrink-0 text-[15px] text-muted sm:text-base">{n} of 3</p>
      </div>
      {children}
    </div>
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
          To share your views on the plan instead of proposing something, go to{" "}
          <Link href="/contact" className={inlineLink}>
            Contact
          </Link>
          .
        </p>
        <TextField name="topic" label={fields[0].label} note="optional" value={v("topic")} />
      </div>
    );
  }
  if (!fields.length) return null;

  return (
    <div role="group" aria-labelledby="pi-details" className="grid items-end gap-4 sm:grid-cols-2">
      <p id="pi-details" className="text-muted sm:col-span-2">
        If you have them, a few details help. All are optional.
      </p>
      {fields.map((f) => {
        if (f.name === "districts") {
          const chosen = list("districts");
          return (
            <fieldset key={f.name} className="flex flex-col gap-1 sm:col-span-2">
              <legend className="mb-2 font-bold">
                {f.label} <span className="font-normal text-muted">(choose any)</span>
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
            <Field key={f.name} id="pi-sector" label={f.label}>
              {/* The key redraws the menu with the sent choice, which the form's reset would otherwise lose. */}
              <select key={v("sector")} id="pi-sector" name="sector" defaultValue={v("sector")} className={`h-[52px] ${fieldClass}`}>
                <option value="">Choose one</option>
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
      <Field id={`pi-${name}`} label={label} note={note}>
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
