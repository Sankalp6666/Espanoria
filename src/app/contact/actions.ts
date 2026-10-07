"use server";

import { headers } from "next/headers";
import { contact } from "@/content/site";
import {
  readEnquiryValues,
  validateEnquiry,
  type EnquiryState,
} from "@/lib/enquiry-schema";
import { MailNotConfiguredError, sendEnquiryEmail } from "@/lib/mailer";
import { isRateLimited } from "@/lib/rate-limit";

const fallbackMessage = `Sorry, your enquiry could not be sent just now. Please try again in a few minutes, or reach us directly at ${contact.email} or on WhatsApp (${contact.phone.display}).`;

async function visitorKey(): Promise<string> {
  const requestHeaders = await headers();
  const forwardedFor = requestHeaders.get("x-forwarded-for")?.split(",")[0]?.trim();
  return forwardedFor || requestHeaders.get("x-real-ip")?.trim() || "unknown";
}

/** Receives the enquiry form, validates it on the server and emails it. */
export async function submitEnquiry(
  _previousState: EnquiryState,
  formData: FormData,
): Promise<EnquiryState> {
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
    return {
      status: "error",
      message: `Too many enquiries have been sent in a short time. Please wait a few minutes and try again, or reach us directly at ${contact.email} or on WhatsApp (${contact.phone.display}).`,
      values,
    };
  }

  try {
    await sendEnquiryEmail(result.data);
    return { status: "success" };
  } catch (error) {
    // Log only the technical reason — never the visitor's personal details.
    console.error(
      error instanceof MailNotConfiguredError
        ? "[enquiry] Email is not configured. Set the SMTP_* environment variables."
        : `[enquiry] Sending failed: ${error instanceof Error ? error.message : "unknown error"}`,
    );
    return { status: "error", message: fallbackMessage, values };
  }
}
