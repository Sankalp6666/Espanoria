/**
 * Brand, contact details and navigation used across the whole site.
 * Edit the wording here; components read from this file.
 */
import type { LinkContent } from "./types";

export type ImageAsset = {
  /** Path of the file inside /public, e.g. "/brand/espanoria-logo.png". */
  src: string;
  width: number;
  height: number;
};

export const site = {
  name: "Espanoria Learning",
  /** How the name is written in the logo and headings. */
  wordmark: "ESPAÑORIA",
  /** The same word in normal case; shown in capitals with CSS so screen readers say it as a word. */
  shortName: "Españoria",
  wordmarkSub: "Learning",
  /** The name with its tilde, in normal capitalisation (used for screen readers). */
  displayName: "Españoria Learning",
  tagline: "Español that stays in your memoria.",
  /** Default description for search engines and social sharing. */
  description:
    "Live online Spanish classes and Spanish summer and winter camps for students of IB, Cambridge IGCSE, OxfordAQA and ICSE schools in India, taught for real understanding instead of rote memorisation.",
  locale: "en_IN",
  language: "en-IN",
  founder: {
    name: "Astha Sachdeva",
    role: "Founder & Spanish teacher",
    /**
     * Your photo. While this is null a labelled placeholder is shown.
     * To add it: put the file in /public/images/ and fill this in, e.g.
     *   photo: { src: "/images/astha-sachdeva.jpg", width: 1200, height: 1500 },
     */
    photo: null as ImageAsset | null,
  },
  /**
   * The logo. While this is null a placeholder emblem is shown.
   * To add your logo: put the file in /public/brand/ and fill this in, e.g.
   *   logo: { src: "/brand/espanoria-logo.png", width: 1024, height: 1024 },
   */
  logo: null as ImageAsset | null,
} as const;

export const contact = {
  email: "asthaesp@gmail.com",
  phone: {
    display: "+91 96435 27842",
    href: "tel:+919643527842",
    /** Machine-readable form for structured data. */
    international: "+91-96435-27842",
  },
  whatsapp: {
    href: "https://wa.me/919643527842",
    label: "Chat with us on WhatsApp",
  },
  linkedin: {
    href: "https://www.linkedin.com/in/astha-sachdeva-04201b1ab/",
  },
} as const;

/** Main navigation, in order. */
export const primaryNav: readonly LinkContent[] = [
  { label: "Summer Camp", href: "/spanish-summer-camp" },
  { label: "Winter Camp", href: "/spanish-winter-camp" },
  { label: "Online Classes", href: "/online-spanish-classes" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const enquireLink: LinkContent = { label: "Enquire now", href: "/contact" };

export const privacyLink: LinkContent = { label: "Privacy", href: "/privacy" };

/** The curricula the classes are planned around (plain text only, no logos). */
export const curricula: readonly string[] = [
  "IB MYP",
  "IB DP",
  "Cambridge IGCSE",
  "OxfordAQA",
  "ICSE",
];

/** Shown in the footer so no one mistakes Espanoria for an official provider. */
export const independenceNote =
  "Espanoria Learning is an independent provider. It is not affiliated with, authorised or endorsed by the International Baccalaureate, Cambridge University Press & Assessment, OxfordAQA, CISCE or CBSE. Their names are used only to describe the curricula our students follow.";
