/**
 * schema.org structured data (JSON-LD) that helps search engines understand
 * who Espanoria is and what each page offers. Only facts that are true today
 * are included — no invented prices, dates or ratings.
 */
import type { Route } from "next";
import { facts } from "@/content/facts";
import { brand, contact } from "@/content/site";
import type { FaqItem } from "@/content/types";
import type { SiteContent } from "@/i18n/content";
import { localeInfo, localizeHref, type Locale } from "@/i18n/locales";
import { plainText } from "./text";
import { absoluteUrl } from "./site-config";

export type JsonLdNode = Record<string, unknown>;

const organizationId = absoluteUrl("/#organization");

/**
 * Other ways people write the name, so search engines connect a search for
 * "Espanoria" or "Españoria" (with or without "Learning") to this site.
 */
const brandAlternateNames = [brand.displayName, brand.shortName, "Espanoria"] as const;
const founderId = absoluteUrl("/about#founder");

/** What the organisation teaches, for search engines (machine-readable, kept in English). */
const organizationTopics = [
  "Spanish language",
  "IB MYP Spanish",
  "IB Diploma Spanish B",
  "IB Spanish ab initio",
  "Cambridge IGCSE Spanish (0530)",
  "OxfordAQA International GCSE Spanish (9269)",
  "ICSE Spanish",
  "Spanish as a third language in CBSE",
  "DELE exam preparation",
  "Spanish for children",
] as const;

/** Every course page, so search engines can list the courses with the organisation. */
const catalogCourses: readonly { name: string; path: Route }[] = [
  { name: "Online Spanish classes", path: "/online-spanish-classes" },
  { name: "IB Spanish classes", path: "/ib-spanish-classes" },
  { name: "IGCSE Spanish classes", path: "/igcse-spanish-classes" },
  { name: "ICSE Spanish classes", path: "/icse-spanish-classes" },
  { name: "CBSE Spanish classes", path: "/cbse-spanish-classes" },
  { name: "DELE exam preparation", path: "/dele-exam-preparation" },
  { name: "Spanish classes for kids", path: "/spanish-classes-for-kids" },
  { name: "Spanish classes for beginners", path: "/spanish-classes-for-beginners" },
  { name: "One-to-one online Spanish tutor", path: "/online-spanish-tutor" },
  { name: "Spanish classes in Gurgaon (Gurugram)", path: "/spanish-classes-gurugram" },
  { name: "Spanish Summer Camp", path: "/spanish-summer-camp" },
  { name: "Spanish Winter Camp", path: "/spanish-winter-camp" },
];

export function organizationJsonLd(locale: Locale, site: SiteContent["site"]): JsonLdNode {
  return {
    "@type": "EducationalOrganization",
    "@id": organizationId,
    name: brand.name,
    alternateName: brandAlternateNames,
    url: absoluteUrl(localizeHref(locale, "/")),
    description: site.description,
    slogan: plainText(site.tagline),
    email: contact.email,
    telephone: contact.phone.international,
    logo: absoluteUrl(brand.logo.src),
    founder: { "@id": founderId },
    areaServed: [
      { "@type": "Country", name: "India" },
      { "@type": "City", name: "Gurugram", alternateName: "Gurgaon" },
    ],
    knowsLanguage: ["en", "es", "hi"],
    knowsAbout: organizationTopics,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Spanish classes and camps",
      itemListElement: catalogCourses.map(({ name, path }) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Course",
          name,
          url: absoluteUrl(localizeHref(locale, path)),
          provider: { "@id": organizationId },
        },
      })),
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "enquiries",
      email: contact.email,
      telephone: contact.phone.international,
      availableLanguage: ["English", "Spanish", "Hindi"],
    },
  };
}

export function websiteJsonLd(locale: Locale): JsonLdNode {
  const home = absoluteUrl(localizeHref(locale, "/"));
  return {
    "@type": "WebSite",
    "@id": `${home}#website`,
    name: brand.name,
    alternateName: brandAlternateNames,
    url: home,
    inLanguage: localeInfo[locale].htmlLang,
    publisher: { "@id": organizationId },
  };
}

type WebPageInput = {
  locale: Locale;
  /** The page's English address, e.g. "/ib-spanish-classes". */
  path: Route;
  name: string;
  description: string;
  /** When a person last checked the page's facts, as "YYYY-MM-DD". */
  reviewedOn: string;
};

/** The page itself: its language, who wrote it and when its facts were last checked. */
export function webPageJsonLd({ locale, path, name, description, reviewedOn }: WebPageInput): JsonLdNode {
  const url = absoluteUrl(localizeHref(locale, path));
  return {
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name,
    description: plainText(description),
    inLanguage: localeInfo[locale].htmlLang,
    isPartOf: { "@id": `${absoluteUrl(localizeHref(locale, "/"))}#website` },
    about: { "@id": organizationId },
    author: { "@id": founderId },
    dateModified: reviewedOn,
    lastReviewed: reviewedOn,
  };
}

type FounderInput = { locale: Locale; description: string; jobTitle: string };

/** Qualifications that are written out on the About page (DELE C1 and B1, Instituto Cervantes). */
const founderCredentials: readonly JsonLdNode[] = ["DELE C1", "DELE B1"].map((name) => ({
  "@type": "EducationalOccupationalCredential",
  name,
  credentialCategory: "certificate",
  recognizedBy: { "@type": "Organization", name: "Instituto Cervantes" },
}));

export function founderJsonLd({ locale, description, jobTitle }: FounderInput): JsonLdNode {
  return {
    "@type": "Person",
    "@id": founderId,
    name: brand.founder.name,
    jobTitle,
    description: plainText(description),
    url: absoluteUrl(localizeHref(locale, "/about")),
    ...(brand.founder.photo ? { image: absoluteUrl(brand.founder.photo.src) } : {}),
    worksFor: { "@id": organizationId },
    knowsLanguage: ["es", "en", "hi"],
    hasCredential: founderCredentials,
    alumniOf: { "@type": "Organization", name: "Manav Rachna Centre of Foreign Languages" },
    sameAs: [contact.linkedin.href],
  };
}

/** One price, from facts.ts (always shown on the page as including taxes). */
export type OfferInput = {
  /** What the price covers, e.g. "Full camp, per student". Machine-readable; kept in English. */
  name: string;
  /** The amount as written in facts.ts, e.g. "₹1,200". */
  amount: string;
};

/** "₹1,200" → "1200". */
export function rupeeValue(amount: string): string {
  return amount.replace(/[^\d.]/g, "");
}

function offerJsonLd(path: Route, { name, amount }: OfferInput): JsonLdNode {
  const price = rupeeValue(amount);
  return {
    "@type": "Offer",
    name,
    url: absoluteUrl(path),
    price,
    priceCurrency: "INR",
    category: "Paid",
    priceSpecification: {
      "@type": "PriceSpecification",
      price,
      priceCurrency: "INR",
      valueAddedTaxIncluded: true,
    },
  };
}

/** Prices for the camps and online classes, taken from facts.ts so they can never disagree with the page. */
export const campOffers = {
  summerCamp: [{ name: "Summer Camp: full camp, per student", amount: facts.summerCamp.fees }],
  winterCamp: [{ name: "Winter Camp: full camp, per student", amount: facts.winterCamp.fees }],
} as const satisfies Record<string, readonly OfferInput[]>;

export const onlineClassOffers: readonly OfferInput[] = [
  { name: "Online classes: one-to-one, 16 classes", amount: facts.onlineClasses.oneToOneFees },
  { name: "Online classes: groups of 2 or 3, 16 classes, per student", amount: facts.onlineClasses.smallGroupFees },
  { name: "Online classes: groups of 4 to 6, 16 classes, per student", amount: facts.onlineClasses.groupFees },
];

type CourseInput = {
  locale: Locale;
  name: string;
  description: string;
  path: Route;
  courseMode?: string | readonly string[];
  offers?: readonly OfferInput[];
};

export function courseJsonLd({ locale, name, description, path, courseMode, offers }: CourseInput): JsonLdNode {
  const url = absoluteUrl(localizeHref(locale, path));
  return {
    "@type": "Course",
    "@id": `${url}#course`,
    name: plainText(name),
    description: plainText(description),
    url,
    provider: { "@id": organizationId },
    inLanguage: ["en", "es"],
    teaches: "Spanish language",
    ...(courseMode ? { courseMode } : {}),
    ...(offers?.length ? { offers: offers.map((offer) => offerJsonLd(localizeHref(locale, path), offer)) } : {}),
  };
}

/**
 * A list of the course pages (Google's "course list" format: each address
 * leads to a page that describes one course). Addresses are already in the
 * page's language.
 */
export function courseListJsonLd(courses: readonly { name: string; path: Route }[]): JsonLdNode {
  return {
    "@type": "ItemList",
    itemListElement: courses.map((course, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: plainText(course.name),
      url: absoluteUrl(course.path),
    })),
  };
}

export function faqJsonLd(items: readonly FaqItem[]): JsonLdNode {
  return {
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: plainText(item.question),
      acceptedAnswer: { "@type": "Answer", text: plainText(item.answer) },
    })),
  };
}

export type Crumb = { name: string; path: Route };

/** Breadcrumb trail; `path`s are already in the page's language. */
export function breadcrumbJsonLd(trail: readonly Crumb[]): JsonLdNode {
  return {
    "@type": "BreadcrumbList",
    itemListElement: trail.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: plainText(crumb.name),
      item: absoluteUrl(crumb.path),
    })),
  };
}
