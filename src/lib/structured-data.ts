/**
 * schema.org structured data (JSON-LD) that helps search engines understand
 * who Espanoria is and what each page offers. Only facts that are true today
 * are included — no invented prices, dates or ratings.
 */
import type { Route } from "next";
import { brand, contact } from "@/content/site";
import type { FaqItem } from "@/content/types";
import type { SiteContent } from "@/i18n/content";
import { localeInfo, localizeHref, type Locale } from "@/i18n/locales";
import { plainText } from "./text";
import { absoluteUrl } from "./site-config";

export type JsonLdNode = Record<string, unknown>;

const organizationId = absoluteUrl("/#organization");
const founderId = absoluteUrl("/about#founder");

export function organizationJsonLd(locale: Locale, site: SiteContent["site"]): JsonLdNode {
  return {
    "@type": "EducationalOrganization",
    "@id": organizationId,
    name: brand.name,
    alternateName: brand.displayName,
    url: absoluteUrl(localizeHref(locale, "/")),
    description: site.description,
    slogan: plainText(site.tagline),
    email: contact.email,
    telephone: contact.phone.international,
    logo: absoluteUrl(brand.logo.src),
    founder: { "@id": founderId },
    areaServed: { "@type": "Country", name: "India" },
    knowsLanguage: ["en", "es"],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "enquiries",
      email: contact.email,
      telephone: contact.phone.international,
      availableLanguage: ["English", "Spanish"],
    },
  };
}

export function websiteJsonLd(locale: Locale): JsonLdNode {
  const home = absoluteUrl(localizeHref(locale, "/"));
  return {
    "@type": "WebSite",
    "@id": `${home}#website`,
    name: brand.name,
    alternateName: brand.displayName,
    url: home,
    inLanguage: localeInfo[locale].htmlLang,
    publisher: { "@id": organizationId },
  };
}

type FounderInput = { locale: Locale; description: string; jobTitle: string };

export function founderJsonLd({ locale, description, jobTitle }: FounderInput): JsonLdNode {
  return {
    "@type": "Person",
    "@id": founderId,
    name: brand.founder.name,
    jobTitle,
    description: plainText(description),
    url: absoluteUrl(localizeHref(locale, "/about")),
    worksFor: { "@id": organizationId },
    knowsLanguage: ["es", "en"],
    sameAs: [contact.linkedin.href],
  };
}

type CourseInput = {
  locale: Locale;
  name: string;
  description: string;
  path: Route;
  courseMode?: "online" | "onsite" | "blended";
};

export function courseJsonLd({ locale, name, description, path, courseMode }: CourseInput): JsonLdNode {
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
