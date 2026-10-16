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
import type { ReferenceId } from "./references";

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

/** A card that can cite sources (they are listed at the bottom of the page). */
export type LandingCard = CardContent & {
  sources?: readonly ReferenceId[];
};

/** A group of cards with a heading, used for the explainer and "how we help" sections. */
export type LandingSection = {
  eyebrow: string;
  title: string;
  intro?: string;
  columns?: 2 | 3 | 4;
  items: readonly LandingCard[];
};

/**
 * Content for the pages that answer one question for one kind of family
 * (IB Spanish, IGCSE Spanish, DELE preparation, Spanish for kids). They share
 * one template; each is written only from verified facts, with sources.
 */
export type LandingPageContent = {
  id: string;
  path: Route;
  /** Short name used in breadcrumbs, the footer and "related pages" cards. */
  shortName: string;
  seo: SeoContent;
  hero: PageHeroContent;
  /** Text of the second hero button, which jumps to the explainer section. */
  explainerButton: string;
  overview: {
    title: string;
    paragraphs: readonly string[];
    asideTitle: string;
    aside: readonly string[];
  };
  explainer: LandingSection;
  /** Optional side-by-side guide, e.g. "ab initio or Spanish B?". */
  compare?: {
    eyebrow: string;
    title: string;
    intro: string;
    columns: readonly { title: string; items: readonly string[] }[];
    note: string;
  };
  /** Optional second group of cited cards (the research-based reasons). */
  evidence?: LandingSection;
  help: LandingSection;
  facts: {
    eyebrow: string;
    title: string;
    items: readonly Fact[];
  };
  faq: readonly FaqItem[];
  sources: {
    title: string;
    intro: string;
    ids: readonly ReferenceId[];
  };
  cta: CtaContent;
  labels: {
    breadcrumb: string;
    faqEyebrow: string;
  };
};
