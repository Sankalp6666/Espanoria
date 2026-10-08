/**
 * About page wording. The story is a placeholder: replace each [PLACEHOLDER]
 * with your own words, and keep it honest and specific. Years of experience
 * and qualifications are filled in once in facts.ts.
 */
import type { Route } from "next";
import type { CardContent, SeoContent } from "./types";

const aboutPath: Route = "/about";

const aboutSeo: SeoContent = {
  title: "About Astha Sachdeva & Espanoria Learning",
  description:
    "Meet Astha Sachdeva, an experienced Spanish teacher of IB, Cambridge, OxfordAQA and ICSE curricula, and discover the meaning and teaching approach behind Espanoria Learning.",
  keywords: [
    "Astha Sachdeva",
    "Spanish teacher India",
    "IB Spanish teacher",
    "IGCSE Spanish teacher",
    "Spanish teacher for international curricula",
    "about Espanoria Learning",
  ],
  shareImage: {
    title: "Meet Astha Sachdeva",
    subtitle: "An experienced Spanish teacher of international curricula",
    alt: "About Astha Sachdeva, founder of Espanoria Learning",
  },
};

const aboutHero = {
  eyebrow: "_Sobre nosotros_",
  title: "_¡Hola!_ I'm Astha.",
  lead: "I teach Spanish so that it is understood, used and remembered, not just memorised for a test.",
} as const;

const story = {
  title: "My story",
  paragraphs: [
    "I am an experienced Spanish teacher who teaches international curricula: IB, Cambridge, OxfordAQA and ICSE. I have {teacher.yearsOfExperience} years of classroom experience. {teacher.qualifications}",
    "[YOUR STORY — for example, how you came to love Spanish, where you learned it, and what you enjoy most about teaching it.]",
    "[WHY YOU STARTED ESPANORIA — for example, what you have seen help students learn Spanish that lasts, and what you want families to experience.]",
  ],
  /** One-line summary used for search engines' understanding of the page. */
  summary:
    "Astha Sachdeva is an experienced Spanish teacher of international curricula (IB, Cambridge, OxfordAQA and ICSE) and the founder of Espanoria Learning.",
} as const;

const credentials = {
  title: "Curricula I teach",
  items: [
    "IB Middle Years Programme (Language acquisition)",
    "IB Diploma Programme (Spanish B and Spanish ab initio)",
    "Cambridge IGCSE Spanish",
    "OxfordAQA International GCSE Spanish",
    "ICSE Spanish",
  ],
  qualificationsLabel: "Qualifications",
  qualifications: "{teacher.qualifications}",
  experienceLabel: "Experience",
  experience: "{teacher.yearsOfExperience} years teaching Spanish",
} as const;

const meaning = {
  eyebrow: "_Español + Memoria_",
  title: "What ESPAÑORIA means",
  paragraphs: [
    "ESPAÑORIA brings together two Spanish words: _español_, the language, and _memoria_, memory. Our tagline, “_Español_ that stays in your _memoria_”, is the standard I hold every lesson to.",
    "Plenty of Spanish is learned for one test and forgotten soon after. I want students to understand how the language works, so that what they learn has something to hold on to, and to keep using it long after the exam.",
  ],
} as const;

const approach = {
  eyebrow: "_Mi método_",
  title: "How I teach",
  intro:
    "My lessons are designed around well-established principles from educational psychology and second-language research. In practice, that means:",
  items: [
    {
      title: "Understanding before memorising",
      text: "Grammar is taught as a system of patterns that make sense, so students can build sentences they have never seen.",
    },
    {
      title: "Little and often",
      text: "New material comes back at spaced intervals, in quick, low-pressure recall activities that strengthen memory.",
    },
    {
      title: "Speaking from day one",
      text: "Students talk in pairs, small groups and real conversations, not just in prepared speeches.",
    },
    {
      title: "Feedback that teaches",
      text: "Corrections name the pattern and help students fix mistakes themselves.",
    },
    {
      title: "A calm, warm classroom",
      text: "Mistakes are a normal part of learning, and nobody is put on the spot.",
    },
    {
      title: "Culture that brings Spanish to life",
      text: "Music, stories, festivals and food from across the Spanish-speaking world.",
    },
  ] satisfies readonly CardContent[],
  linkLabel: "See the research behind the method",
} as const;

const promises = {
  eyebrow: "_Mi compromiso_",
  title: "My promise to families",
  items: [
    "Honest advice about your child's level and progress",
    "No grade guarantees and no pressure tactics: just good teaching",
    "Lessons matched to your child's curriculum and goals",
    "Clear communication with parents",
  ],
} as const;

const aboutCta = {
  eyebrow: "_¡Hablemos!_",
  title: "Let's talk about your child's Spanish",
  text: "Tell me a little about your child and what you are looking for. I will reply with honest advice on the best place to start.",
  primary: { label: "Send an enquiry", href: "/contact" as Route },
} as const;

/** Small labels around the page's sections. */
const aboutLabels = {
  breadcrumb: "About",
} as const;

export const about = {
  path: aboutPath,
  seo: aboutSeo,
  hero: aboutHero,
  story,
  credentials,
  meaning,
  approach,
  promises,
  cta: aboutCta,
  labels: aboutLabels,
} as const;
