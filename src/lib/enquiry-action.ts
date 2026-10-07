"use server";

import { headers } from "next/headers";
import { isLocale } from "@/i18n/locales";
import { readEnquiryValues, validateEnquiry, type EnquiryState } from "./enquiry-schema";
import { MailNotConfiguredError, sendEnquiryEmail } from "./mailer";
import { isRateLimited } from "./rate-limit";

async function visitorKey(): Promise<string> {
  const requestHeaders = await headers();
  const forwardedFor = requestHeaders.get("x-forwarded-for")?.split(",")[0]?.trim();
  return forwardedFor || requestHeaders.get("x-real-ip")?.trim() || "unknown";
}

/** Receives the enquiry form, validates it on the server and emails it. */
export async function submitEnquiry(_previousState: EnquiryState, formData: FormData): Promise<EnquiryState> {
  // Hidden "website" field: people never see it, bots often fill it in.
  const honeypot = formData.get("website");
  if (typeof honeypot === "string" && honeypot.trim() !== "") {
    return { status: "success" };
  }

  const values = readEnquiryValues(formData);
  const result = validateEnquiry(values);
  if (!result.success) {
    return { status: "invalid", fieldErrors: result.fieldErrors, values };
  }

  // Per visitor, plus an overall cap in case visitor addresses are spoofed.
  if (isRateLimited(`enquiry:${await visitorKey()}`, 5) || isRateLimited("enquiry:all", 30)) {
    return { status: "error", reason: "rate-limited", values };
  }

  const locale = formData.get("locale");
  try {
    await sendEnquiryEmail(result.data, isLocale(locale) ? locale : "en");
    return { status: "success" };
  } catch (error) {
    // Log only the technical reason — never the visitor's personal details.
    console.error(
      error instanceof MailNotConfiguredError
        ? "[enquiry] Email is not configured. Set the SMTP_* environment variables."
        : `[enquiry] Sending failed: ${error instanceof Error ? error.message : "unknown error"}`,
    );
    return { status: "error", reason: "send-failed", values };
  }
}
