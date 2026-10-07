"use client";

import Link from "next/link";
import { useActionState, useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { submitEnquiry } from "@/app/contact/actions";
import { contact, privacyLink } from "@/content/site";
import {
  curriculumOptions,
  gradeOptions,
  initialEnquiryState,
  interestOptions,
  readEnquiryValues,
  validateEnquiry,
  type EnquiryField,
  type EnquiryFieldErrors,
  type EnquiryState,
  type InterestValue,
} from "@/lib/enquiry-schema";
import { buttonClasses } from "@/components/ui/button-link";
import { IconCheck, IconWhatsApp } from "@/components/ui/icons";
import { cn } from "@/lib/cn";

const FIELD_ORDER: readonly EnquiryField[] = [
  "name",
  "email",
  "phone",
  "grade",
  "curriculum",
  "curriculumOther",
  "interests",
  "message",
  "consent",
];

const networkErrorMessage = `We couldn't reach the server. Please check your connection and try again, or contact us at ${contact.email} or on WhatsApp (${contact.phone.display}).`;

const inputClass =
  "block w-full rounded-xl border border-cream-300 bg-white px-4 py-3 text-base text-navy-900 shadow-sm transition-colors placeholder:text-ink-muted/70 hover:border-navy-600/40 aria-[invalid=true]:border-error aria-[invalid=true]:bg-[#fff8f6]";

function focusFirstInvalid(form: HTMLFormElement, errors: EnquiryFieldErrors) {
  const first = FIELD_ORDER.find((field) => errors[field]);
  if (!first) return;
  form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
}

export function EnquiryForm({ defaultInterest }: { defaultInterest?: InterestValue }) {
  const [serverState, formAction, isActionPending] = useActionState(submitEnquiry, initialEnquiryState);
  // When JavaScript is running we submit ourselves (to keep typed answers and
  // handle network errors); without JavaScript the form posts to `formAction`.
  const [clientState, setClientState] = useState<EnquiryState | null>(null);
  const [isSending, setIsSending] = useState(false);
  const [clientErrors, setClientErrors] = useState<EnquiryFieldErrors | null>(null);
  const [formKey, setFormKey] = useState(0);
  const successHeadingRef = useRef<HTMLHeadingElement>(null);

  const state = clientState ?? serverState;
  const values = state.status === "invalid" || state.status === "error" ? state.values : undefined;
  const errors: EnquiryFieldErrors =
    clientErrors ?? (serverState.status === "invalid" && !clientState ? serverState.fieldErrors : {});
  const errorCount = Object.keys(errors).length;
  const isPending = isSending || isActionPending;

  useEffect(() => {
    if (state.status === "success") successHeadingRef.current?.focus();
  }, [state.status]);

  function revalidate(form: HTMLFormElement) {
    if (clientErrors === null) return; // Only after the first attempt to send.
    const result = validateEnquiry(readEnquiryValues(new FormData(form)));
    setClientErrors(result.success ? {} : result.fieldErrors);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isPending) return;

    const form = event.currentTarget;
    const formData = new FormData(form);
    const result = validateEnquiry(readEnquiryValues(formData));
    if (!result.success) {
      setClientErrors(result.fieldErrors);
      focusFirstInvalid(form, result.fieldErrors);
      return;
    }

    setClientErrors({});
    setIsSending(true);
    try {
      const response = await submitEnquiry(initialEnquiryState, formData);
      setClientState(response);
      if (response.status === "invalid") {
        setClientErrors(response.fieldErrors);
        focusFirstInvalid(form, response.fieldErrors);
      }
    } catch {
      setClientState({ status: "error", message: networkErrorMessage, values: readEnquiryValues(formData) });
    } finally {
      setIsSending(false);
    }
  }

  function startOver() {
    setClientState({ status: "idle" });
    setClientErrors(null);
    setFormKey((key) => key + 1);
  }

  if (state.status === "success") {
    return (
      <div className="rounded-3xl border border-olive-700/25 bg-olive-100 p-6 sm:p-10">
        <span className="inline-flex size-12 items-center justify-center rounded-full bg-olive-700 text-white">
          <IconCheck className="size-6" />
        </span>
        <h2 ref={successHeadingRef} tabIndex={-1} className="mt-5 text-3xl font-semibold focus:outline-none">
          <span lang="es">¡Gracias!</span> Your enquiry has been sent.
        </h2>
        <p className="mt-3 text-lg text-ink">
          Thank you for getting in touch. We will reply by email or phone soon. If your question is urgent,
          message us on WhatsApp.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={contact.whatsapp.href}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonClasses("whatsapp")}
          >
            <IconWhatsApp className="size-5" />
            WhatsApp us
            <span className="sr-only">(opens in a new tab)</span>
          </a>
          <button type="button" onClick={startOver} className={buttonClasses("secondary")}>
            Send another enquiry
          </button>
        </div>
      </div>
    );
  }

  const defaultInterests: readonly string[] = values?.interests ?? (defaultInterest ? [defaultInterest] : []);

  return (
    <form
      key={formKey}
      action={formAction}
      onSubmit={handleSubmit}
      onChange={(event) => revalidate(event.currentTarget)}
      noValidate
      aria-describedby="enquiry-form-note"
      className="grid gap-6"
    >
      <p id="enquiry-form-note" className="text-[0.95rem] text-ink-muted">
        All fields are required unless marked optional.
      </p>

      <div role="status" aria-live="polite" className="empty:hidden">
        {errorCount > 0 ? (
          <p className="rounded-xl border border-error/30 bg-[#fff8f6] px-4 py-3 font-semibold text-error">
            Please check {errorCount === 1 ? "the highlighted field" : `the ${errorCount} highlighted fields`}.
          </p>
        ) : null}
      </div>

      {state.status === "error" ? (
        <div role="alert" className="rounded-xl border border-error/30 bg-[#fff8f6] px-4 py-3 text-error">
          {state.message}
        </div>
      ) : null}

      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="enquiry-name" label="Parent or student name" error={errors.name}>
          <input
            id="enquiry-name"
            name="name"
            type="text"
            autoComplete="name"
            maxLength={80}
            defaultValue={values?.name}
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? "enquiry-name-error" : undefined}
            className={inputClass}
          />
        </Field>

        <Field id="enquiry-email" label="Email" error={errors.email}>
          <input
            id="enquiry-email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            maxLength={254}
            defaultValue={values?.email}
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={errors.email ? "enquiry-email-error" : undefined}
            className={inputClass}
          />
        </Field>

        <Field id="enquiry-phone" label="Mobile number" hint="Indian mobile, e.g. +91 98765 43210" error={errors.phone}>
          <input
            id="enquiry-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            maxLength={20}
            placeholder="+91 98765 43210"
            defaultValue={values?.phone}
            aria-invalid={errors.phone ? true : undefined}
            aria-describedby={cn("enquiry-phone-hint", errors.phone && "enquiry-phone-error")}
            className={inputClass}
          />
        </Field>

        <Field id="enquiry-grade" label="Student's grade" error={errors.grade}>
          <select
            id="enquiry-grade"
            name="grade"
            defaultValue={values?.grade ?? ""}
            aria-invalid={errors.grade ? true : undefined}
            aria-describedby={errors.grade ? "enquiry-grade-error" : undefined}
            className={cn(inputClass, "appearance-none bg-[length:1.1rem] bg-[right_1rem_center] bg-no-repeat pr-10")}
            style={{
              backgroundImage:
                "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%2313213F' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")",
            }}
          >
            <option value="" disabled>
              Choose a grade
            </option>
            {gradeOptions.map((grade) => (
              <option key={grade} value={grade}>
                {grade}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <fieldset
        className="curriculum-group"
        aria-describedby={errors.curriculum ? "enquiry-curriculum-error" : undefined}
      >
        <legend className="font-semibold text-navy-900">School curriculum</legend>
        <div className="mt-3 grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
          {curriculumOptions.map((option) => (
            <Choice
              key={option.value}
              type="radio"
              name="curriculum"
              value={option.value}
              label={option.label}
              defaultChecked={values?.curriculum === option.value}
              invalid={Boolean(errors.curriculum)}
            />
          ))}
        </div>
        <ErrorText id="enquiry-curriculum-error" message={errors.curriculum} />

        <div className="curriculum-other mt-4 max-w-md">
          <Field id="enquiry-curriculum-other" label="Which education board?" error={errors.curriculumOther}>
            <input
              id="enquiry-curriculum-other"
              name="curriculumOther"
              type="text"
              maxLength={80}
              placeholder="e.g. CBSE, IB PYP, state board"
              defaultValue={values?.curriculumOther}
              aria-invalid={errors.curriculumOther ? true : undefined}
              aria-describedby={errors.curriculumOther ? "enquiry-curriculum-other-error" : undefined}
              className={inputClass}
            />
          </Field>
        </div>
      </fieldset>

      <fieldset aria-describedby={errors.interests ? "enquiry-interests-error" : undefined}>
        <legend className="font-semibold text-navy-900">
          Interested in <span className="font-normal text-ink-muted">(choose one or more)</span>
        </legend>
        <div className="mt-3 grid gap-2 sm:grid-cols-3">
          {interestOptions.map((option) => (
            <Choice
              key={option.value}
              type="checkbox"
              name="interests"
              value={option.value}
              label={option.label}
              defaultChecked={defaultInterests.includes(option.value)}
              invalid={Boolean(errors.interests)}
            />
          ))}
        </div>
        <ErrorText id="enquiry-interests-error" message={errors.interests} />
      </fieldset>

      <Field id="enquiry-message" label="Message" optional error={errors.message}>
        <textarea
          id="enquiry-message"
          name="message"
          rows={5}
          maxLength={1500}
          placeholder="Tell us about the student, their level of Spanish and what you are looking for."
          defaultValue={values?.message}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? "enquiry-message-error" : undefined}
          className={cn(inputClass, "resize-y")}
        />
      </Field>

      {/* Honeypot for spam bots: hidden from people and assistive technology. */}
      <div aria-hidden="true" className="absolute -left-[10000px] h-px w-px overflow-hidden">
        <label htmlFor="enquiry-website">Leave this field empty</label>
        <input id="enquiry-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div>
        <label className="flex items-start gap-3 text-[0.97rem] text-ink">
          <input
            type="checkbox"
            name="consent"
            value="yes"
            defaultChecked={values?.consent === "yes"}
            aria-invalid={errors.consent ? true : undefined}
            aria-describedby={errors.consent ? "enquiry-consent-error" : undefined}
            className="mt-1 size-5 shrink-0 accent-terracotta-600"
          />
          <span>
            I am a parent or guardian (or a student aged 18 or over), and I agree that Espanoria Learning may use these
            details to reply to this enquiry, as described in the{" "}
            <Link
              href={privacyLink.href}
              target="_blank"
              className="font-semibold text-terracotta-700 underline underline-offset-4"
            >
              privacy notice
              <span className="sr-only"> (opens in a new tab)</span>
            </Link>
            .
          </span>
        </label>
        <ErrorText id="enquiry-consent-error" message={errors.consent} />
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" aria-disabled={isPending} className={buttonClasses("primary", "md", "min-w-48")}>
          {isPending ? "Sending…" : "Send enquiry"}
        </button>
        <p className="text-[0.95rem] text-ink-muted">We usually reply by email or phone.</p>
      </div>
    </form>
  );
}

function Field({
  id,
  label,
  hint,
  optional = false,
  error,
  children,
}: {
  id: string;
  label: string;
  hint?: string;
  optional?: boolean;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="block font-semibold text-navy-900">
        {label}
        {optional ? <span className="font-normal text-ink-muted"> (optional)</span> : null}
      </label>
      {hint ? (
        <p id={`${id}-hint`} className="mt-1 text-sm text-ink-muted">
          {hint}
        </p>
      ) : null}
      <div className="mt-2">{children}</div>
      <ErrorText id={`${id}-error`} message={error} />
    </div>
  );
}

function ErrorText({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-2 text-sm font-semibold text-error">
      {message}
    </p>
  );
}

function Choice({
  type,
  name,
  value,
  label,
  defaultChecked,
  invalid,
}: {
  type: "radio" | "checkbox";
  name: string;
  value: string;
  label: string;
  defaultChecked: boolean;
  invalid: boolean;
}) {
  return (
    <label
      className={cn(
        "flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border bg-white px-4 py-2.5 text-[0.98rem] text-navy-900 transition-colors has-[:checked]:border-terracotta-600 has-[:checked]:bg-terracotta-100",
        invalid ? "border-error" : "border-cream-300 hover:border-navy-600/40",
      )}
    >
      <input
        type={type}
        name={name}
        value={value}
        defaultChecked={defaultChecked}
        className="size-5 shrink-0 accent-terracotta-600"
      />
      {label}
    </label>
  );
}
