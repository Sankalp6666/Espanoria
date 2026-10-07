/**
 * Online Classes page wording.
 * Timings, fees and other details are filled in once in facts.ts. Replace the
 * remaining [PLACEHOLDERS] here with your own wording, and adjust the levels
 * and class formats to match what you offer.
 */
import type { Route } from "next";
import type { CardContent, FaqItem, SeoContent } from "./types";

const onlineClassesPath: Route = "/online-spanish-classes";

const onlineSeo: SeoContent = {
  title: "Live Online Spanish Classes for IB, IGCSE, OxfordAQA & ICSE",
  description:
    "Live online Spanish classes for school students: IB MYP and DP Spanish (B and ab initio), Cambridge IGCSE, OxfordAQA International GCSE and ICSE. Small groups or one-to-one.",
  keywords: [
    "online Spanish classes",
    "online Spanish classes India",
    "online Spanish tutor",
    "IB Spanish tutor online",
    "IB Spanish B tutor",
    "Spanish ab initio tutor",
    "IB MYP Spanish classes",
    "IGCSE Spanish tutor",
    "IGCSE Spanish 0530",
    "OxfordAQA International GCSE Spanish 9269",
    "ICSE Spanish tuition",
    "Spanish classes for kids online",
  ],
  shareImage: {
    title: "Live Online Spanish Classes",
    subtitle: "IB MYP & DP · Cambridge IGCSE · OxfordAQA · ICSE",
    alt: "Live online Spanish classes by Espanoria Learning",
  },
};

const onlineHero = {
  eyebrow: "_Clases en línea_",
  detailsButton: "Timings & fees",
  title: "Live Online Spanish Classes",
  lead: "Live, interactive Spanish lessons for school students, matched to your child's curriculum and level, and taught for real understanding — from anywhere in India.",
} as const;

const onlineOverview = {
  title: "Real Spanish, live, from home",
  paragraphs: [
    "Every class is taught live, so students speak, ask questions and get feedback in the moment. Lessons follow the same principles as everything we do: understand the pattern, practise it until it sticks, and come back to it over time so it lasts.",
    "Classes are planned around the skills your child's board actually assesses, so the work in class builds directly towards school assessments and exams, as well as towards confident everyday Spanish.",
  ],
} as const;

const levels = {
  title: "Levels we teach",
  intro:
    "Levels follow the Common European Framework of Reference (CEFR), the widely used international scale. We find the right starting point together. [CONFIRM LEVELS OFFERED]",
  items: [
    {
      eyebrow: "A1",
      title: "Beginner",
      text: "First steps: sounds, greetings, everyday words and the basic patterns of Spanish. Ideal for complete beginners and IB ab initio starters.",
    },
    {
      eyebrow: "A2",
      title: "Elementary",
      text: "Everyday conversations, describing people and places, and talking about the past and the future.",
    },
    {
      eyebrow: "B1",
      title: "Intermediate",
      text: "Opinions, stories and longer texts. Cambridge IGCSE Spanish is designed around A2, with some elements of B1.",
    },
    {
      eyebrow: "B2",
      title: "Upper intermediate",
      text: "Nuanced discussion, complex grammar and wide-ranging texts, for confident students and those following IB DP Spanish B.",
    },
  ] satisfies readonly CardContent[],
} as const;

const curriculaSupported = {
  title: "Curricula we support",
  intro: "Lessons are matched to what each board assesses. We never use or predict real exam material, and nobody can honestly guarantee a grade — but we can make sure students practise the right skills.",
  items: [
    {
      eyebrow: "IB Middle Years Programme",
      title: "MYP Spanish (Language acquisition)",
      text: "Support across all four criteria: listening, reading, speaking and writing.",
    },
    {
      eyebrow: "IB Diploma Programme",
      title: "DP Spanish B (SL and HL)",
      text: "Unseen listening and reading, writing for different text types and audiences, and practice for the individual oral.",
    },
    {
      eyebrow: "IB Diploma Programme",
      title: "DP Spanish ab initio",
      text: "Strong foundations from the very first lesson for students new to Spanish.",
    },
    {
      eyebrow: "Cambridge",
      title: "IGCSE Spanish (0530)",
      text: "All four papers: listening, reading, speaking (role plays and conversation) and writing.",
    },
    {
      eyebrow: "OxfordAQA",
      title: "International GCSE Spanish (9269)",
      text: "Photo-card and conversation practice, unexpected questions, and translation in both directions.",
    },
    {
      eyebrow: "CISCE",
      title: "ICSE Spanish",
      text: "Composition, letter writing, unseen comprehension and grammar in context.",
    },
  ] satisfies readonly CardContent[],
  otherNote:
    "Following another board, or learning Spanish for travel, study or fun? Tell us what you need in your enquiry.",
} as const;

const formats = {
  title: "Class formats",
  items: [
    {
      eyebrow: "_En grupo_",
      title: "Small-group classes",
      text: "Learn with peers at a similar level, with plenty of pair and group speaking. Group size: {onlineClasses.groupSize}.",
    },
    {
      eyebrow: "_Individual_",
      title: "One-to-one classes",
      text: "Fully personalised lessons around your child's curriculum, goals and pace. [1-ON-1 DETAILS]",
    },
  ] satisfies readonly CardContent[],
} as const;

const practicalities = {
  title: "Timings and fees",
  facts: [
    { label: "Class days & times", value: "{onlineClasses.classTimings} (India time)" },
    { label: "Session length", value: "{onlineClasses.sessionLength}" },
    { label: "Platform", value: "{onlineClasses.platform}" },
    { label: "Group class fees", value: "{onlineClasses.groupFees}" },
    { label: "1-on-1 fees", value: "{onlineClasses.oneToOneFees}" },
    { label: "Trial class", value: "[TRIAL CLASS POLICY]" },
  ],
} as const;

const howItWorks = {
  title: "How to start",
  steps: [
    {
      title: "Send an enquiry",
      text: "Use the enquiry form or WhatsApp to tell us about your child, their curriculum and their Spanish so far.",
    },
    {
      title: "Talk with us",
      text: "We get in touch to understand your child's level and goals, and suggest the right class or format.",
    },
    {
      title: "Start learning",
      text: "Your child joins their first live class. [NEXT STEPS]",
    },
  ] satisfies readonly CardContent[],
} as const;

const onlineFaq: readonly FaqItem[] = [
  {
    question: "Which platform do you use?",
    answer: "{onlineClasses.platform}. You will receive a link before each class.",
  },
  {
    question: "What do we need at home?",
    answer:
      "A laptop or tablet with a camera and microphone, a stable internet connection and a quiet space. Headphones help.",
  },
  {
    question: "Can classes follow my child's school syllabus?",
    answer:
      "Yes. Lessons are planned around the skills each curriculum assesses: IB MYP and DP, Cambridge IGCSE, OxfordAQA and ICSE.",
  },
  {
    question: "Do you prepare students for exams?",
    answer:
      "Yes. Students practise the formats their board uses, such as unseen listening and reading, timed writing, and speaking practice with unseen images or role-play cards, while building the understanding those exams reward. We never use or predict real exam material, and no one can guarantee a grade.",
  },
  {
    question: "What if we miss a class?",
    answer: "[MISSED CLASS POLICY]",
  },
  {
    question: "How will I know how my child is doing?",
    answer: "[PROGRESS UPDATES]",
  },
  {
    question: "Is there a trial class?",
    answer: "[TRIAL CLASS POLICY]",
  },
  {
    question: "What is the cancellation and refund policy?",
    answer: "[REFUND POLICY]",
  },
];

const onlineCta = {
  eyebrow: "_¡Empecemos!_",
  title: "Find the right class for your child",
  text: "Tell us about your child's curriculum and level, and we will suggest the best way to start.",
  primary: { label: "Enquire about Online Classes", href: "/contact?interest=online-classes" as Route },
} as const;

/** Small labels around the page's sections. */
const onlineLabels = {
  levelsEyebrow: "_Niveles_",
  curriculaEyebrow: "_Currículos_",
  formatsEyebrow: "_Formatos_",
  practicalitiesEyebrow: "_Horarios y precios_",
  howEyebrow: "_Cómo empezar_",
  faqEyebrow: "_Preguntas frecuentes_",
  faqTitle: "Frequently asked questions",
  moreEyebrow: "_Más opciones_",
  moreTitle: "Holiday camps",
  breadcrumb: "Online Classes",
} as const;

export const onlineClasses = {
  path: onlineClassesPath,
  seo: onlineSeo,
  hero: onlineHero,
  overview: onlineOverview,
  levels,
  curricula: curriculaSupported,
  formats,
  practicalities,
  howItWorks,
  faq: onlineFaq,
  cta: onlineCta,
  labels: onlineLabels,
} as const;
