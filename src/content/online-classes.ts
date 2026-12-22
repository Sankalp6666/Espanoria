/**
 * Online Classes page wording.
 * Fees and the platform are filled in once in facts.ts.
 * Replace any [PLACEHOLDERS] here with your own wording.
 */
import type { Route } from "next";
import type { CardContent, FaqItem, SeoContent } from "./types";

const onlineClassesPath: Route = "/online-spanish-classes";

const onlineSeo: SeoContent = {
  title: "Online Spanish Classes in India: IB, IGCSE, ICSE",
  description:
    "Live online Spanish classes for IB MYP and DP, Cambridge IGCSE, OxfordAQA and ICSE students in India. One-to-one or small groups, A1 to B2, with a free trial class.",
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
  detailsButton: "Class details & fees",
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
    "Levels follow the Common European Framework of Reference (CEFR), the widely used international scale. We teach A1, A2, B1 and B2, and the free trial class shows where your child should start.",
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
  dele: {
    eyebrow: "Instituto Cervantes",
    title: "DELE exam preparation",
    text: "For senior students (14+): preparation for the DELE, the official Spanish diplomas from Instituto Cervantes, with a teacher who holds the DELE C1 and B1 herself.",
  },
  otherNote:
    "Following another board, or learning Spanish for travel, study or fun? Tell us what you need in your enquiry.",
} as const;

const formats = {
  title: "Class formats",
  items: [
    {
      eyebrow: "_Individual_",
      title: "One-to-one classes",
      text: "Fully personalised lessons around your child's curriculum, goals and pace.",
    },
    {
      eyebrow: "_Grupos de 2 o 3_",
      title: "Groups of 2 or 3",
      text: "Learn alongside one or two other students, with close individual attention and plenty of speaking practice.",
    },
    {
      eyebrow: "_Grupos de 4 a 6_",
      title: "Groups of 4 to 6",
      text: "Learn with peers at a similar level, with plenty of pair and group speaking.",
    },
  ] satisfies readonly CardContent[],
} as const;

const practicalities = {
  title: "Class details and fees",
  facts: [
    { label: "Levels", value: "A1, A2, B1 and B2" },
    { label: "Trial class", value: "Free, before regular classes begin" },
    { label: "Class days", value: "Customised, and agreed between parents and the teacher" },
    { label: "Session length", value: "1 hour or 1½ hours; for groups of 6, 1 hour 45 minutes to 2 hours" },
    { label: "Platform", value: "{onlineClasses.platform}" },
    { label: "Taught in", value: "Mainly English, or Hindi if your child is more comfortable in it" },
    { label: "Fees: one-to-one", value: "{onlineClasses.oneToOneFees} for 16 classes, including taxes" },
    { label: "Fees: groups of 2 or 3", value: "{onlineClasses.smallGroupFees} per student, for 16 classes, including taxes" },
    { label: "Fees: groups of 4 to 6", value: "{onlineClasses.groupFees} per student, for 16 classes, including taxes" },
  ],
} as const;

const howItWorks = {
  title: "How to start",
  steps: [
    {
      title: "Send an enquiry",
      text: "Email, call or WhatsApp us to tell us about your child, their curriculum and their Spanish so far.",
    },
    {
      title: "Talk with us",
      text: "We get in touch to understand your child's level and goals, and suggest the right class or format.",
    },
    {
      title: "Free trial class",
      text: "Your child takes a free trial class. It gives them a feel for the lessons, and it shows Astha their level of Spanish (A1, A2, B1 or B2), so she knows where to start.",
    },
    {
      title: "Start learning",
      text: "Together we agree the class days and format, and your child starts regular live classes on {onlineClasses.platform}.",
    },
  ] satisfies readonly CardContent[],
} as const;

const onlineFaq: readonly FaqItem[] = [
  {
    question: "Which platform do you use?",
    answer: "Classes take place live on {onlineClasses.platform}. We share the link to join with you.",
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
    question: "Do you offer DELE exam preparation?",
    answer:
      "Yes, for senior students (14+). The DELE diplomas are official Spanish qualifications from Instituto Cervantes, and Astha holds the DELE C1 and B1 herself.",
  },
  {
    question: "How much do online classes cost?",
    answer:
      "Fees are for 16 classes and include taxes: {onlineClasses.oneToOneFees} for one-to-one classes, and per student {onlineClasses.smallGroupFees} in groups of 2 or 3 and {onlineClasses.groupFees} in groups of 4 to 6.",
  },
  {
    question: "Is there a trial class?",
    answer:
      "Yes. Before regular classes begin, your child takes a free trial class. It gives them a feel for the lessons, and it helps Astha find their level of Spanish (A1, A2, B1 or B2), so she knows where to start.",
  },
  {
    question: "Which class formats can we choose from?",
    answer: "One-to-one classes, groups of 2 or 3 students, or groups of 4 to 6 students.",
  },
  {
    question: "How long is each class?",
    answer: "Classes last 1 hour or 1½ hours. Classes for groups of 6 last 1 hour 45 minutes to 2 hours.",
  },
  {
    question: "How are class days decided?",
    answer: "Class days are customised for each student, and finalised in a conversation between parents and Astha.",
  },
  {
    question: "Which language are lessons taught in?",
    answer:
      "Astha mainly teaches in English. If your child doesn't know English or is more comfortable in Hindi, she can teach in Hindi.",
  },
  {
    question: "How will I know how my child is doing?",
    answer: "Every month, you hear about your child's progress in a parent–teacher meeting (PTM) and in conversations with Astha.",
  },
  {
    question: "Can students in Delhi, Noida or other cities join?",
    answer:
      "Yes. Classes are live online, so students join from Delhi, Gurgaon, Noida or anywhere in India. Astha earned her DELE diplomas at Instituto Cervantes, New Delhi.",
  },
  {
    question: "Are there online Spanish classes for teenagers?",
    answer:
      "Yes. Classes are for school students, including teenagers preparing for IB, IGCSE, ICSE or CBSE exams. Students aged 14 and above can also prepare for the DELE.",
  },
  {
    question: "Do students get a certificate?",
    answer:
      "The official certificate for Spanish is the DELE diploma from Instituto Cervantes. We prepare students aged 14 and above for the DELE exams, and Instituto Cervantes awards the diploma to students who pass.",
    href: "/dele-exam-preparation",
  },
  {
    question: "Are there free Spanish classes?",
    answer:
      "The first trial class is free. Regular classes are paid: fees are for 16 classes, include taxes and start at {onlineClasses.groupFees} per student.",
    href: "/spanish-class-fees",
  },
];

const onlineCta = {
  eyebrow: "_¡Empecemos!_",
  title: "Find the right class for your child",
  text: "Tell us about your child's curriculum and level, and we will suggest the best way to start.",
  primary: { label: "Book a free trial class", href: "/contact" as Route },
} as const;

/** Small labels around the page's sections. */
const onlineLabels = {
  levelsEyebrow: "_Niveles_",
  curriculaEyebrow: "_Currículos_",
  formatsEyebrow: "_Formatos_",
  practicalitiesEyebrow: "_Detalles y precios_",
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
