/** Contact page wording. Contact details themselves live in site.ts. */
import type { Route } from "next";
import type { SeoContent } from "./types";

export const contactPath: Route = "/contact";

export const contactSeo: SeoContent = {
  title: "Contact Us — Spanish Classes & Camps Enquiry",
  description:
    "Enquire about Spanish summer camps, winter camps and live online Spanish classes. Email, call or WhatsApp Espanoria Learning, or send the enquiry form.",
  keywords: [
    "contact Espanoria Learning",
    "Spanish classes enquiry",
    "Spanish camp registration",
    "Spanish teacher contact",
    "book Spanish classes",
  ],
};

export const contactHero = {
  eyebrow: "_Contacto_",
  title: "Let's talk Spanish",
  lead: "Tell us about your child and what you are looking for, and we will reply with the right next step. Prefer to chat? Email, call or WhatsApp us.",
} as const;

export const formIntro = {
  title: "Send an enquiry",
  text: "It takes about two minutes. We use your details only to reply to you.",
} as const;

export const directContact = {
  title: "Or reach us directly",
  emailLabel: "Email",
  phoneLabel: "Phone",
  whatsappLabel: "WhatsApp",
  whatsappText: "Chat with us",
  linkedinLabel: "LinkedIn",
  linkedinText: "Astha Sachdeva",
} as const;

export const nextSteps = {
  title: "What happens next?",
  items: [
    "We read every enquiry personally.",
    "We reply by email or phone to understand your child's level, curriculum and goals.",
    "We suggest the camp or class that fits best. There is no obligation.",
  ],
} as const;
