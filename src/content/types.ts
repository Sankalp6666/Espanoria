/**
 * Shared shapes for the editable content files in this folder.
 *
 * Writing conventions inside any text string:
 *   [LIKE THIS]   → shown as a highlighted placeholder you still need to fill in
 *   _¡Hola!_      → Spanish words, shown in italics and read aloud in Spanish
 *   **important** → bold emphasis
 *   ~नमस्ते~      → Hindi words, read aloud in Hindi
 *   {summerCamp.fees} → a detail from facts.ts, filled in for every language
 *   {count}, {link} → filled in by the website itself; keep these as they are
 *
 * Translations: every sentence here is the key for its translation in
 * src/i18n/translations/. If you change an English sentence, the other
 * languages show the new English sentence until its translation is updated.
 */
import type { Route } from "next";

export type SeoContent = {
  /** Page title shown in the browser tab and search results (keep under ~60 characters). */
  title: string;
  /** Search-result summary (keep under ~160 characters). */
  description: string;
  keywords: readonly string[];
  /**
   * The picture shown when the page is shared on WhatsApp, LinkedIn etc., and
   * its description for people who cannot see it. Share pictures are always in
   * English (the image renderer cannot draw Indian scripts).
   */
  shareImage: { title: string; subtitle: string; alt: string };
};

export type LinkContent = {
  label: string;
  href: Route;
};

export type PageHeroContent = {
  /** Small Spanish label above the heading, e.g. "Campamento de verano". */
  eyebrow: string;
  title: string;
  lead: string;
};

export type CardContent = {
  title: string;
  text: string;
  /** Optional small label above the title (often Spanish). */
  eyebrow?: string;
};

export type FaqItem = {
  question: string;
  answer: string;
  /** Optional: shows a "Contact us"-style link to this page under the answer. */
  href?: Route;
};

export type Fact = {
  label: string;
  value: string;
  /** Optional: makes the value a link to this page on the site. */
  href?: Route;
};

export type ScheduleSlot = {
  /** Optional: leave out until the times are decided. */
  time?: string;
  title: string;
  text: string;
};

export type CtaContent = {
  eyebrow: string;
  title: string;
  text: string;
  primary: LinkContent;
};

/** Content for the Summer Camp and Winter Camp pages (they share one template). */
export type CampPageContent = {
  path: Route;
  /** "Summer Camp" — used in breadcrumbs. */
  shortName: string;
  seo: SeoContent;
  hero: PageHeroContent;
  overview: {
    title: string;
    paragraphs: readonly string[];
  };
  facts: readonly Fact[];
  audience: {
    title: string;
    intro: string;
    points: readonly string[];
  };
  activities: {
    title: string;
    intro: string;
    items: readonly CardContent[];
  };
  outcomes: {
    title: string;
    items: readonly string[];
  };
  schedule: {
    title: string;
    intro: string;
    slots: readonly ScheduleSlot[];
    note: string;
  };
  faq: readonly FaqItem[];
  cta: CtaContent;
};
