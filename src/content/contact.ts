/** Contact page wording. Contact details themselves live in site.ts. */
import type { Route } from "next";
import type { SeoContent } from "./types";

const contactPath: Route = "/contact";

const contactSeo: SeoContent = {
  title: "Contact Us — Spanish Classes & Camps Enquiry",
  description:
    "Enquire about Spanish summer camps, winter camps and live online Spanish classes. Email, call or WhatsApp Espanoria Learning.",
  keywords: [
    "contact Espanoria Learning",
    "Spanish classes enquiry",
    "Spanish camp registration",
    "Spanish teacher contact",
    "book Spanish classes",
  ],
  shareImage: {
    title: "Let’s talk Spanish",
    subtitle: "Enquire about Spanish camps and live online classes",
    alt: "Contact Espanoria Learning",
  },
};

const contactHero = {
  eyebrow: "_Contacto_",
  title: "Let's talk Spanish",
  lead: "Tell us about your child and what you are looking for, and we will reply with the right next step. Email, call or WhatsApp us.",
} as const;

const directContact = {
  title: "Get in touch",
  emailLabel: "Email",
  phoneLabel: "Phone",
  whatsappLabel: "WhatsApp",
  whatsappText: "Chat with us",
  linkedinLabel: "LinkedIn",
  linkedinText: "Astha Sachdeva",
} as const;

const nextSteps = {
  title: "What happens next?",
  items: [
    "We read every enquiry personally.",
    "We reply by email, phone or WhatsApp to understand your child's level, curriculum and goals.",
    "We suggest the camp or class that fits best. There is no obligation.",
  ],
} as const;

/** Shown beside the contact options. Every point is a confirmed fact. */
const whyUs = {
  title: "Why families choose us",
  items: [
    "Every class is taught by Astha herself.",
    "A qualified Spanish teacher: DELE C1 from Instituto Cervantes, a B.Ed. and an M.Ed.",
    "Lessons matched to IB, Cambridge IGCSE, OxfordAQA and ICSE.",
    "One-to-one classes or small groups, so every student gets to speak.",
    "Online classes start with a free trial class.",
    "Taught in English, or in Hindi if your child is more comfortable in it.",
  ],
} as const;

const contactLabels = {
  breadcrumb: "Contact",
} as const;

export const contactPage = {
  path: contactPath,
  seo: contactSeo,
  hero: contactHero,
  directContact,
  nextSteps,
  whyUs,
  labels: contactLabels,
} as const;
