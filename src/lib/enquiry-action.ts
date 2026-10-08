"use server";

import { headers } from "next/headers";
import { isLocale } from "@/i18n/locales";
import { readEnquiryValues, validateEnquiry, type EnquiryState } from "./enquiry-schema";
import { MailNotConfiguredError, sendEnquiryEmail } from "./mailer";
import { isRateLimited } from "./rate-limit";

/**
 * Identifies the visitor for rate limiting. Only addresses added by our own
 * proxy can be trusted: Vercel (and a correctly configured nginx) sets
 * X-Real-IP; otherwise the X-Forwarded-For entry added by the nearest
 * TRUSTED_PROXY_HOPS proxies is used (entries further left are whatever the
 * visitor chose to send).
 */
async function visitorKey(): Promise<string> {
  const requestHeaders = await headers();
  const realIp = requestHeaders.get("x-real-ip")?.trim();
  if (realIp) return realIp;
  const chain = (requestHeaders.get("x-forwarded-for") ?? "")
    .split(",")
    .map((entry) => entry.trim())
    .filter(Boolean);
  const hops = Math.max(1, Number.parseInt(process.env.TRUSTED_PROXY_HOPS ?? "", 10) || 1);
  return chain.at(-hops) ?? chain[0] ?? "unknown";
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
