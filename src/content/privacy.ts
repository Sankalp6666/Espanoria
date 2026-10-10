/**
 * Privacy notice. It describes exactly what this website does with enquiry
 * details. Review it, ideally with a professional, and update "lastUpdated"
 * whenever the wording changes.
 */
import type { Route } from "next";
import type { SeoContent } from "./types";

const privacyPath: Route = "/privacy";

const privacySeo: SeoContent = {
  title: "Privacy Notice",
  description: "How Espanoria Learning uses the details you share through the enquiry form, and your choices.",
  keywords: ["Espanoria Learning privacy"],
  shareImage: {
    title: "Privacy notice",
    subtitle: "How we use the details you share with us",
    alt: "Espanoria Learning privacy notice",
  },
};

const privacyHero = {
  eyebrow: "_Privacidad_",
  title: "Privacy notice",
  lead: "We collect as little information as possible, and use it only to reply to you and to provide the classes or camps you ask about.",
} as const;

const privacyLabels = {
  breadcrumb: "Privacy",
  /** {date} is replaced with the date below. */
  lastUpdated: "Last updated: {date}",
  contactTitle: "Contact",
  /** {email} and {phone} become links to the email address and phone number. */
  contactText: "Questions about your data? Email {email} or call {phone}.",
} as const;

const lastUpdated = "10 October 2026";

const privacySections: ReadonlyArray<{ title: string; paragraphs: readonly string[] }> = [
  {
    title: "What we collect",
    paragraphs: [
      "When you send an enquiry, we receive the details you type into the form: your name, email address, mobile number, the student's grade, the school curriculum, the programmes you are interested in and your message.",
      "The website does not use cookies for tracking or advertising, and it does not run analytics or advertising trackers.",
    ],
  },
  {
    title: "How we use it",
    paragraphs: [
      "We use your details only to reply to your enquiry and, if you choose to join a camp or class, to arrange it with you. We do not sell your details or share them for marketing.",
    ],
  },
  {
    title: "Where it goes",
    paragraphs: [
      "Enquiries are sent by email to our inbox. They are not stored in a database on this website. Our email provider and our website host process this information on our behalf, only to deliver the email and run the site.",
    ],
  },
  {
    title: "Children",
    paragraphs: [
      "Our classes and camps are for school students, so we ask a parent or guardian to send the enquiry for anyone under 18.",
    ],
  },
  {
    title: "How long we keep it",
    paragraphs: [
      "There is no fixed time limit for how long we keep enquiry emails, but you can ask us to delete yours at any time.",
    ],
  },
  {
    title: "Your choices",
    paragraphs: [
      "You can ask us at any time to show you, correct or delete the details you have sent us. Just email us and we will respond promptly.",
    ],
  },
];

export const privacy = {
  path: privacyPath,
  seo: privacySeo,
  hero: privacyHero,
  labels: privacyLabels,
  lastUpdated,
  sections: privacySections,
} as const;
