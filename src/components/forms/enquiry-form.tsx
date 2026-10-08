"use client";

import Link from "next/link";
import type { Route } from "next";
import { useActionState, useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { contact } from "@/content/site";
import type { SiteContent } from "@/i18n/content";
import type { Locale } from "@/i18n/locales";
import { submitEnquiry } from "@/lib/enquiry-action";
import {
  curriculumOptions,
  gradeOptions,
  initialEnquiryState,
  interestOptions,
  isInterestValue,
  readEnquiryValues,
  validateEnquiry,
  type EnquiryErrorCode,
  type EnquiryField,
  type EnquiryFieldErrors,
  type EnquiryState,
} from "@/lib/enquiry-schema";
import { useSearch } from "@/components/layout/use-search";
import { buttonClasses } from "@/components/ui/button-link";
import { fillTemplate } from "@/components/ui/fill-template";
import { IconCheck, IconChevronDown, IconWhatsApp } from "@/components/ui/icons";
import { RichText } from "@/components/ui/rich-text";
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

const inputClass =
  "block w-full rounded-xl border border-field bg-card px-4 py-3 text-base text-heading shadow-sm transition-colors placeholder:text-ink-muted hover:border-heading/60 aria-[invalid=true]:border-error aria-[invalid=true]:bg-error-soft";

type EnquiryFormProps = {
  locale: Locale;
  /** All of the form's wording, in the page's language. */
  text: SiteContent["enquiryForm"];
  /** Read by screen readers after links that open in a new tab. */
  newTab: string;
  /** The privacy notice, in the page's language. */
  privacyHref: Route;
};

function focusFirstInvalid(form: HTMLFormElement, errors: EnquiryFieldErrors) {
  const first = FIELD_ORDER.find((field) => errors[field]);
  if (!first) return;
  form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
}

export function EnquiryForm({ locale, text, newTab, privacyHref }: EnquiryFormProps) {
  // Links such as /contact?interest=summer-camp pre-tick that programme. The
  // address is read in the browser so the page itself can be pre-built.
  const requestedInterest = new URLSearchParams(useSearch()).get("interest");
  const defaultInterest = isInterestValue(requestedInterest) ? requestedInterest : undefined;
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
  const errorText = (code: EnquiryErrorCode | undefined) => (code ? text.errors[code] : undefined);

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
      setClientState({ status: "error", reason: "network", values: readEnquiryValues(formData) });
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
      <div className="rounded-3xl border border-olive-700/25 bg-success-soft p-6 sm:p-10">
        <span className="inline-flex size-12 items-center justify-center rounded-full bg-olive-700 text-white">
          <IconCheck className="size-6" />
        </span>
        <h2 ref={successHeadingRef} tabIndex={-1} className="mt-5 text-3xl font-semibold focus:outline-none">
          <RichText text={text.success.title} />
        </h2>
        <p className="mt-3 text-lg text-ink">{text.success.text}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={contact.whatsapp.href}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonClasses("whatsapp")}
          >
            <IconWhatsApp className="size-5" />
            {text.success.whatsapp}
            <span className="sr-only"> {newTab}</span>
          </a>
          <button type="button" onClick={startOver} className={buttonClasses("secondary")}>
            {text.success.again}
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
      <input type="hidden" name="locale" value={locale} />
      <p id="enquiry-form-note" className="text-[0.95rem] text-ink-muted">
        {text.requiredNote}
      </p>

      <div role="status" aria-live="polite" className="empty:hidden">
        {errorCount > 0 ? (
          <p className="rounded-xl border border-error/30 bg-error-soft px-4 py-3 font-semibold text-error">
            {errorCount === 1
              ? text.errorSummaryOne
              : fillTemplate(text.errorSummaryMany, { count: String(errorCount) })}
          </p>
        ) : null}
      </div>

      {state.status === "error" ? (
        <div role="alert" className="rounded-xl border border-error/30 bg-error-soft px-4 py-3 text-error">
          {text.failures[state.reason]}
        </div>
      ) : null}

      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="enquiry-name" label={text.name.label} optionalLabel={text.optional} error={errorText(errors.name)}>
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

        <Field id="enquiry-email" label={text.email.label} optionalLabel={text.optional} error={errorText(errors.email)}>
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

        <Field
          id="enquiry-phone"
          label={text.phone.label}
          hint={text.phone.hint}
          optionalLabel={text.optional}
          error={errorText(errors.phone)}
        >
          <input
            id="enquiry-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            maxLength={20}
            placeholder="+91 98765 43210"
            dir="ltr"
            defaultValue={values?.phone}
            aria-invalid={errors.phone ? true : undefined}
            aria-describedby={cn("enquiry-phone-hint", errors.phone && "enquiry-phone-error")}
            className={inputClass}
          />
        </Field>

        <Field id="enquiry-grade" label={text.grade.label} optionalLabel={text.optional} error={errorText(errors.grade)}>
          <div className="relative">
            <select
              id="enquiry-grade"
              name="grade"
              defaultValue={values?.grade ?? ""}
              aria-invalid={errors.grade ? true : undefined}
              aria-describedby={errors.grade ? "enquiry-grade-error" : undefined}
              className={cn(inputClass, "appearance-none pe-11")}
            >
              <option value="" disabled>
                {text.grade.choose}
              </option>
              {gradeOptions.map((grade) => (
                <option key={grade} value={grade}>
                  {text.gradeLabels[grade]}
                </option>
              ))}
            </select>
            <IconChevronDown className="pointer-events-none absolute end-4 top-1/2 size-5 -translate-y-1/2 text-heading" />
          </div>
        </Field>
      </div>

      <fieldset
        className="curriculum-group min-w-0"
        aria-describedby={errors.curriculum ? "enquiry-curriculum-error" : undefined}
      >
        <legend className="font-semibold text-heading">{text.curriculum.legend}</legend>
        <div className="mt-3 grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
          {curriculumOptions.map((option) => (
            <Choice
              key={option}
              type="radio"
              name="curriculum"
              value={option}
              label={text.curriculumLabels[option]}
              defaultChecked={values?.curriculum === option}
              invalid={Boolean(errors.curriculum)}
            />
          ))}
        </div>
        <ErrorText id="enquiry-curriculum-error" message={errorText(errors.curriculum)} />

        <div className="curriculum-other mt-4 max-w-md">
          <Field
            id="enquiry-curriculum-other"
            label={text.curriculumOther.label}
            optionalLabel={text.optional}
            error={errorText(errors.curriculumOther)}
          >
            <input
              id="enquiry-curriculum-other"
              name="curriculumOther"
              type="text"
              maxLength={80}
              placeholder={text.curriculumOther.placeholder}
              defaultValue={values?.curriculumOther}
              aria-invalid={errors.curriculumOther ? true : undefined}
              aria-describedby={errors.curriculumOther ? "enquiry-curriculum-other-error" : undefined}
              className={inputClass}
            />
          </Field>
        </div>
      </fieldset>

      <fieldset className="min-w-0" aria-describedby={errors.interests ? "enquiry-interests-error" : undefined}>
        <legend className="font-semibold text-heading">
          {text.interests.legend} <span className="font-normal text-ink-muted">{text.interests.hint}</span>
        </legend>
        <div className="mt-3 grid gap-2 sm:grid-cols-3">
          {interestOptions.map((option) => (
            <Choice
              // A new key once ?interest= has been read: React does not re-tick
              // a checkbox that has already appeared on the page.
              key={`${option}:${defaultInterest ?? ""}`}
              type="checkbox"
              name="interests"
              value={option}
              label={text.interestLabels[option]}
              defaultChecked={defaultInterests.includes(option)}
              invalid={Boolean(errors.interests)}
            />
          ))}
        </div>
        <ErrorText id="enquiry-interests-error" message={errorText(errors.interests)} />
      </fieldset>

      <Field
        id="enquiry-message"
        label={text.message.label}
        optional
        optionalLabel={text.optional}
        error={errorText(errors.message)}
      >
        <textarea
          id="enquiry-message"
          name="message"
          rows={5}
          maxLength={1500}
          placeholder={text.message.placeholder}
          defaultValue={values?.message}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? "enquiry-message-error" : undefined}
          className={cn(inputClass, "resize-y")}
        />
      </Field>

      {/* Honeypot for spam bots: hidden from people and assistive technology. */}
      <div aria-hidden="true" className="absolute -start-[10000px] h-px w-px overflow-hidden">
        <label htmlFor="enquiry-website">{text.honeypotLabel}</label>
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
            {fillTemplate(text.consent.label, {
              link: (
                <Link href={privacyHref} target="_blank" className="font-semibold text-accent underline underline-offset-4">
                  {text.consent.linkText}
                  <span className="sr-only"> {newTab}</span>
                </Link>
              ),
            })}
          </span>
        </label>
        <ErrorText id="enquiry-consent-error" message={errorText(errors.consent)} />
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" aria-disabled={isPending} className={buttonClasses("primary", "md", "min-w-48")}>
          {isPending ? text.sending : text.submit}
        </button>
        <p className="text-[0.95rem] text-ink-muted">{text.replyNote}</p>
      </div>
    </form>
  );
}

function Field({
  id,
  label,
  hint,
  optional = false,
  optionalLabel,
  error,
  children,
}: {
  id: string;
  label: string;
  hint?: string;
  optional?: boolean;
  optionalLabel: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div className="min-w-0">
      <label htmlFor={id} className="block font-semibold text-heading">
        {label}
        {optional ? <span className="font-normal text-ink-muted"> {optionalLabel}</span> : null}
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
        "flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border bg-card px-4 py-2.5 text-[0.98rem] text-heading transition-colors has-[:checked]:border-terracotta-600 has-[:checked]:bg-accent-soft",
        invalid ? "border-error" : "border-field hover:border-heading/60",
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
