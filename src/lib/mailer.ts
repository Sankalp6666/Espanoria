import "server-only";
import nodemailer, { type Transporter } from "nodemailer";
import { enquiryForm } from "@/content/contact";
import { brand, contact } from "@/content/site";
import { localeInfo, type Locale } from "@/i18n/locales";
import type { Enquiry } from "./enquiry-schema";

/**
 * Sends enquiry emails over SMTP. Works with Gmail (App Password) and any
 * other SMTP provider — only environment variables change. See .env.example.
 */

export class MailNotConfiguredError extends Error {
  constructor() {
    super("Email sending is not configured: set SMTP_HOST, SMTP_USER and SMTP_PASS.");
    this.name = "MailNotConfiguredError";
  }
}

type MailConfig = {
  host: string;
  port: number;
  secure: boolean;
  user: string;
  pass: string;
  from: string;
  to: string;
};

function readMailConfig(): MailConfig | null {
  const host = process.env.SMTP_HOST?.trim();
  const user = process.env.SMTP_USER?.trim();
  let pass = process.env.SMTP_PASS?.trim();
  if (!host || !user || !pass) return null;

  // Google shows App Passwords in four groups ("abcd efgh ijkl mnop"); accept that form too.
  if (/^([a-z]{4} ){3}[a-z]{4}$/i.test(pass)) pass = pass.replace(/ /g, "");

  const port = Number.parseInt(process.env.SMTP_PORT?.trim() || "465", 10);
  const secureSetting = process.env.SMTP_SECURE?.trim().toLowerCase();
  const secure = secureSetting ? secureSetting === "true" : port === 465;
  const from = process.env.ENQUIRY_FROM_EMAIL?.trim() || user;
  const to = process.env.ENQUIRY_TO_EMAIL?.trim() || contact.email;

  return { host, port: Number.isFinite(port) ? port : 465, secure, user, pass, from, to };
}

let cachedTransport: { key: string; transporter: Transporter } | null = null;

function getTransporter(config: MailConfig): Transporter {
  const key = `${config.host}:${config.port}:${config.secure}:${config.user}`;
  if (cachedTransport?.key !== key) {
    cachedTransport = {
      key,
      transporter: nodemailer.createTransport({
        host: config.host,
        port: config.port,
        secure: config.secure,
        requireTLS: !config.secure,
        auth: { user: config.user, pass: config.pass },
        // Fail fast instead of leaving the visitor waiting.
        connectionTimeout: 10_000,
        greetingTimeout: 10_000,
        socketTimeout: 20_000,
      }),
    };
  }
  return cachedTransport.transporter;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// The email is always in English, whichever language the visitor used.
function describeCurriculum(enquiry: Enquiry): string {
  return enquiry.curriculum === "other"
    ? `Other: ${enquiry.curriculumOther}`
    : enquiryForm.curriculumLabels[enquiry.curriculum];
}

/** Sends one enquiry to the inbox. Replying to the email answers the enquirer directly. */
export async function sendEnquiryEmail(enquiry: Enquiry, locale: Locale): Promise<void> {
  const config = readMailConfig();
  if (!config) throw new MailNotConfiguredError();

  const interests = enquiry.interests.map((interest) => enquiryForm.interestLabels[interest]).join(", ");
  const language = localeInfo[locale];
  const curriculum = describeCurriculum(enquiry);
  const phoneDigits = enquiry.phone.replace(/\D/g, "");
  const whatsappLink = `https://wa.me/${phoneDigits}`;
  const receivedAt = new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Kolkata",
  }).format(new Date());

  const rows: Array<[string, string]> = [
    ["Name", enquiry.name],
    ["Email", enquiry.email],
    ["Phone", enquiry.phone],
    ["Student's grade", enquiry.grade],
    ["School curriculum", curriculum],
    ["Interested in", interests],
    ["Message", enquiry.message || "(no message)"],
    [
      "Website language",
      language.nativeName === language.englishName
        ? language.englishName
        : `${language.englishName} (${language.nativeName})`,
    ],
    ["Received", `${receivedAt} (India time)`],
  ];

  const text = [
    `New enquiry from the ${brand.name} website`,
    "",
    ...rows.map(([label, value]) => `${label}: ${value}`),
    "",
    `Reply to this email to answer ${enquiry.name} directly.`,
    `WhatsApp them: ${whatsappLink}`,
  ].join("\n");

  const html = `<!doctype html>
<html lang="en">
  <body style="margin:0;padding:24px;background:#fbf7ef;font-family:Arial,Helvetica,sans-serif;color:#3a4560;">
    <div style="max-width:600px;margin:0 auto;background:#ffffff;border:1px solid #eadcc3;border-radius:12px;overflow:hidden;">
      <div style="background:#13213f;padding:20px 24px;color:#fbf7ef;">
        <div style="font-family:Georgia,serif;font-size:20px;letter-spacing:2px;">${escapeHtml(brand.wordmark)}</div>
        <div style="color:#d8b65e;font-size:14px;margin-top:4px;">New website enquiry</div>
      </div>
      <table role="presentation" style="width:100%;border-collapse:collapse;font-size:15px;">
        ${rows
          .map(
            ([label, value]) => `<tr>
          <th scope="row" style="text-align:left;vertical-align:top;padding:12px 24px;width:38%;color:#13213f;border-bottom:1px solid #f4ebdb;">${escapeHtml(label)}</th>
          <td style="padding:12px 24px;border-bottom:1px solid #f4ebdb;white-space:pre-wrap;">${escapeHtml(value)}</td>
        </tr>`,
          )
          .join("")}
      </table>
      <p style="padding:16px 24px 24px;margin:0;font-size:14px;">
        Reply to this email to answer ${escapeHtml(enquiry.name)} directly, or
        <a href="${escapeHtml(whatsappLink)}" style="color:#a84b2a;">message them on WhatsApp</a>.
      </p>
    </div>
  </body>
</html>`;

  await getTransporter(config).sendMail({
    from: { name: `${brand.name} website`, address: config.from },
    to: config.to,
    replyTo: { name: enquiry.name, address: enquiry.email },
    subject: `New enquiry: ${interests} — ${enquiry.name}`,
    text,
    html,
  });
}
