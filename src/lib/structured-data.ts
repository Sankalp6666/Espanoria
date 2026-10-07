/**
 * schema.org structured data (JSON-LD) that helps search engines understand
 * who Espanoria is and what each page offers. Only facts that are true today
 * are included — no invented prices, dates or ratings.
 */
import type { Route } from "next";
import { contact, site } from "@/content/site";
import type { FaqItem } from "@/content/types";
import { plainText } from "./text";
import { absoluteUrl } from "./site-config";

export type JsonLdNode = Record<string, unknown>;

const organizationId = absoluteUrl("/#organization");
const websiteId = absoluteUrl("/#website");
const founderId = absoluteUrl("/about#founder");

export function organizationJsonLd(): JsonLdNode {
  return {
    "@type": "EducationalOrganization",
    "@id": organizationId,
    name: site.name,
    alternateName: site.displayName,
    url: absoluteUrl("/"),
    description: site.description,
    slogan: site.tagline,
    email: contact.email,
    telephone: contact.phone.international,
    ...(site.logo ? { logo: absoluteUrl(site.logo.src) } : {}),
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

export function websiteJsonLd(): JsonLdNode {
  return {
    "@type": "WebSite",
    "@id": websiteId,
    name: site.name,
    alternateName: site.displayName,
    url: absoluteUrl("/"),
    inLanguage: site.language,
    publisher: { "@id": organizationId },
  };
}

export function founderJsonLd(description: string): JsonLdNode {
  return {
    "@type": "Person",
    "@id": founderId,
    name: site.founder.name,
    jobTitle: site.founder.role,
    description: plainText(description),
    url: absoluteUrl("/about"),
    worksFor: { "@id": organizationId },
    knowsLanguage: ["es", "en"],
    sameAs: [contact.linkedin.href],
  };
}

type CourseInput = {
  name: string;
  description: string;
  path: Route;
  educationalLevel?: string;
  courseMode?: "online" | "onsite" | "blended";
};

export function courseJsonLd({ name, description, path, educationalLevel, courseMode }: CourseInput): JsonLdNode {
  return {
    "@type": "Course",
    "@id": absoluteUrl(`${path}#course`),
    name,
    description: plainText(description),
    url: absoluteUrl(path),
    provider: { "@id": organizationId },
    inLanguage: ["en", "es"],
    teaches: "Spanish language",
    ...(educationalLevel ? { educationalLevel } : {}),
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

export function breadcrumbJsonLd(trail: ReadonlyArray<{ name: string; path: Route }>): JsonLdNode {
  return {
    "@type": "BreadcrumbList",
    itemListElement: trail.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: absoluteUrl(crumb.path),
    })),
  };
}
