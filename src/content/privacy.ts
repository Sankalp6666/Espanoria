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
  description: "How Espanoria Learning uses the details you share when you contact us, and your choices.",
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

const lastUpdated = "21 December 2026";

const privacySections: ReadonlyArray<{ title: string; paragraphs: readonly string[] }> = [
  {
    title: "What we collect",
    paragraphs: [
      "This website has no forms, so it never asks for your name or contact details. When you contact us by email, phone or WhatsApp, we receive only what you choose to share with us, such as your name, contact details and information about the student.",
      "This website uses Google Analytics, through Google Tag Manager, to count visits and see which pages are read. Google Analytics sets cookies in your browser and sends Google the pages you visit, your approximate location and details of your device and browser. We use these reports only to improve the website, and the website shows no ads. You can block these cookies in your browser settings.",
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
      "Messages you send us reach us through the email, phone or WhatsApp service you use. Nothing you send us is stored on this website.",
    ],
  },
  {
    title: "Children",
    paragraphs: [
      "Our classes and camps are for school students, so we ask a parent or guardian to contact us for anyone under 18.",
    ],
  },
  {
    title: "How long we keep it",
    paragraphs: [
      "There is no fixed time limit for how long we keep enquiry messages, but you can ask us to delete yours at any time.",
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
