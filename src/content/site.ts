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

/** Names and images that stay the same in every language. */
export const brand = {
  name: "Espanoria Learning",
  /** How the name is written in the logo and headings. */
  wordmark: "ESPAÑORIA",
  /** The same word in normal case; shown in capitals with CSS so screen readers say it as a word. */
  shortName: "Españoria",
  wordmarkSub: "Learning",
  /** The name with its tilde, in normal capitalisation (used for screen readers). */
  displayName: "Españoria Learning",
  /** The logo, in /public/brand/. Replace the file (same name) to update it everywhere. */
  logo: { src: "/brand/espanoria-logo.png", width: 640, height: 640 } satisfies ImageAsset,
  founder: {
    name: "Astha Sachdeva",
    /**
     * Your photo, in /public/images/ (portrait, 4:5), cropped from the original
     * at full resolution and served exactly as it is (no resizing or
     * re-compression). To change it, replace the file and update the width
     * and height here; set it to null to show a labelled placeholder instead.
     */
    photo: { src: "/images/astha-sachdeva.png", width: 360, height: 450 } as ImageAsset | null,
  },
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
    /** The address that opens WhatsApp's "send this message to anyone" screen (used by the Share link). */
    share: "https://wa.me/",
  },
  linkedin: {
    href: "https://www.linkedin.com/in/astha-sachdeva-04201b1ab/",
  },
} as const;

/** The curricula the classes are planned around (plain text only, no logos). */
export const curricula: readonly string[] = [
  "IB MYP",
  "IB DP",
  "Cambridge IGCSE",
  "OxfordAQA",
  "ICSE",
];

/** Wording about the business, used across the site and by search engines. */
export const site = {
  /** Shown with _Spanish_ words in italics; see types.ts for the conventions. */
  tagline: "_Español_ that stays in your _memoria_.",
  /** Default description for search engines and social sharing. */
  description:
    "Live online Spanish classes and Spanish summer and winter camps for students of IB, Cambridge IGCSE, OxfordAQA and ICSE schools in India, taught for real understanding instead of rote memorisation.",
  founderName: "Astha Sachdeva",
  founderRole: "Founder & Spanish teacher",
  /** Shown in the footer so no one mistakes Espanoria for an official provider. */
  independenceNote:
    "Espanoria Learning is an independent provider and is not an exam centre. It is not affiliated with, authorised or endorsed by the International Baccalaureate, Cambridge University Press & Assessment, OxfordAQA, CISCE, CBSE or Instituto Cervantes. Their names are used only to describe the curricula and exams our students follow.",
} as const;

/** Main navigation, in order. */
export const navigation = {
  primary: [
    { label: "Summer Camp", href: "/spanish-summer-camp" },
    { label: "Winter Camp", href: "/spanish-winter-camp" },
    { label: "Online Classes", href: "/online-spanish-classes" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ] satisfies readonly LinkContent[],
  enquire: { label: "Enquire now", href: "/contact" } satisfies LinkContent,
  privacy: { label: "Privacy", href: "/privacy" } satisfies LinkContent,
} as const;
