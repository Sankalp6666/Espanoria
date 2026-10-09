/**
 * About page wording, written from Astha's CV. Keep it honest and specific:
 * every qualification, role and award here can be checked. Her current
 * school is deliberately not named anywhere on the website. Years of
 * experience is filled in once in facts.ts.
 */
import type { Route } from "next";
import type { CardContent, SeoContent } from "./types";

const aboutPath: Route = "/about";

const aboutSeo: SeoContent = {
  title: "About Astha Sachdeva & Espanoria Learning",
  description:
    "Meet Astha Sachdeva, who teaches Spanish to IB, Cambridge, OxfordAQA and ICSE students, with C1-level Spanish from Instituto Cervantes, a B.Ed. and an M.Ed.",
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
    "I am a Spanish teacher with {teacher.yearsOfExperience} years of teaching experience, and I teach students of the IB, Cambridge, OxfordAQA and ICSE curricula. Today I teach Spanish full-time at an IB school, across MYP 1 to 5 and the Diploma Programme, and I supervise MYP Personal Projects and interdisciplinary units.",
    "I studied Spanish at Manav Rachna Centre of Foreign Languages from 2017, alongside a B.Tech in Mechatronics, and finished its Diploma in Spanish with the highest score in the programme. I went on to C1 level at Instituto Cervantes, New Delhi, where I also trained as a teacher of Spanish, and I have since added a B.Ed. and an M.Ed. Like my students, I learned Spanish as a foreign language, step by step, so I know the path they are on.",
    "I have taught Spanish online to learners of all ages and levels from Spain, India, China, the USA and many other countries; to school and university students, online and on campus; and to grades 5 to 10 as visiting faculty at a school in Gurugram. I also spent eight months in Spain as a language and culture assistant at a secondary school in Castilla-La Mancha.",
    "Espanoria Learning brings that experience to families directly, through holiday camps, small groups and one-to-one lessons, with the same aim in every lesson: Spanish that is understood, used and remembered.",
  ],
  /** One-line summary used for search engines' understanding of the page. */
  summary:
    "Astha Sachdeva teaches Spanish to students of the IB, Cambridge, OxfordAQA and ICSE curricula. She has C1-level Spanish from Instituto Cervantes, New Delhi, a B.Ed. and an M.Ed., and is the founder of Espanoria Learning.",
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
  experienceLabel: "Experience",
  experience: "{teacher.yearsOfExperience} years of teaching experience",
  levelLabel: "Spanish level",
  level: "C1, Instituto Cervantes, New Delhi",
} as const;

/** Qualifications, teaching roles and recognition, from Astha's CV. */
const background = {
  eyebrow: "_Mi formación_",
  title: "Qualifications and experience",
  qualifications: {
    title: "Qualifications",
    items: [
      "Spanish at C1 level, Instituto Cervantes, New Delhi (2023)",
      "_Curso de Formación Inicial_ for teachers of Spanish, Instituto Cervantes, New Delhi (2023)",
      "DELE B1, Instituto Cervantes, New Delhi (2019)",
      "Diploma in Spanish (150 hours) and Spanish Certification Course (120 hours), Manav Rachna Centre of Foreign Languages, Faridabad (2017–2019)",
      "B.Ed. and M.Ed., Chaudhary Ranbir Singh University (CRSU), Jind, Haryana (2023–2025)",
      "B.Tech in Mechatronics, GGSIPU, New Delhi (2017–2021)",
    ],
  },
  development: {
    title: "Professional development",
    items: [
      "IB professional development: MYP Language Acquisition (Category 2) online workshop (2024–2025)",
      "Professional development certificate from ECIS (Educational Collaborative for International Schools): Developing critical global perspectives (2026)",
      "Workshop on metacognitive approaches to teaching and learning (2026)",
    ],
  },
  experience: {
    title: "Teaching experience",
    items: [
      {
        period: "Since 2024",
        text: "Spanish teacher at an IB school: MYP 1–5 and Diploma Programme; supervisor for MYP Personal Projects and interdisciplinary units; IB exam invigilation",
      },
      {
        period: "2023–2024",
        text: "Visiting Spanish teacher for grades 5 to 10 at a school in Gurugram, including exam marking and orientation sessions for parents and students",
      },
      {
        period: "2022–2023",
        text: "Language and culture assistant for eight months at a secondary school in Castilla-La Mancha, Spain, on a Spanish government programme",
      },
      {
        period: "2021–2022",
        text: "Visiting Spanish trainer at an institute in Faridabad, teaching school and university students online and on campus",
      },
      {
        period: "2021–2022",
        text: "Online Spanish teacher for learners of all ages and levels from Spain, India, China, the USA and many other countries",
      },
    ],
  },
  recognition: {
    title: "Recognition and events",
    items: [
      "Achievers Trophy, Manav Rachna Centre of Foreign Languages, for the top score in the Diploma in Spanish (a near-perfect score)",
      "Two staff awards at my current school: a year-end award for outstanding contributions, and an award for leading a middle-school session at the school's learning festival",
      "Appreciation shields for anchoring a series of Spanish Olympiad India events in Mumbai and Delhi",
      "Anchor and host of the Spanish Olympiad India quiz at Instituto Cervantes, New Delhi (twice)",
      "Translator at the World Book Fair in New Delhi with the National Book Trust, working with Spanish and Indian authors on the translation and transliteration of literature from several countries",
      "Spanish–English interpreter for teachers from Romania, Italy and Spain on an Erasmus project in Caudete, Spain",
      "Attended a round-table conference for teachers of Spanish at the _Congreso de los profesores de español_, Instituto Cervantes, New Delhi",
      "Language-choice guidance sessions for parents and for students, and a Spanish awareness seminar for students in grades 4 to 6",
    ],
  },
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
  background,
  meaning,
  approach,
  promises,
  cta: aboutCta,
  labels: aboutLabels,
} as const;
