/**
 * The "answer one question for one kind of family" pages: IB Spanish, IGCSE
 * Spanish, DELE preparation and Spanish for kids. They share one template.
 *
 * Every statement about an exam is taken from the exam board's or Instituto
 * Cervantes' own published documents (see references.ts), and the wording is
 * kept to what those documents say. Everything about Espanoria's classes comes
 * from the business facts on the other pages (fees and the platform are in
 * facts.ts). No dates, results, reviews or numbers of students are claimed.
 *
 * ICSE is not covered here yet: the official CISCE syllabus could not be read,
 * so no ICSE exam fact has been checked. Add it when someone can read it.
 */
import type { Route } from "next";
import { home } from "./home";
import { onlineClasses } from "./online-classes";
import type { LandingCard, LandingPageContent } from "./types";

/** Picks cited cards that already exist on the home page, by title, so the wording and sources stay identical. */
function fromHome(titles: readonly string[]): readonly LandingCard[] {
  const all: readonly LandingCard[] = [...home.whyLanguages.items, ...home.whySpanish.items];
  return titles.map((title) => {
    const card = all.find((item) => item.title === title);
    if (!card) throw new Error(`Home page card not found: ${title}`);
    return card;
  });
}

const contactPath: Route = "/contact";

/** The same class details and fees as on the Online Classes page. */
const onlineFacts = {
  eyebrow: onlineClasses.labels.practicalitiesEyebrow,
  title: onlineClasses.practicalities.title,
  items: onlineClasses.practicalities.facts,
} as const;

/** Question and answers that are word for word the same as on the Online Classes page. */
const trialFaq = {
  question: "Is there a trial class?",
  answer:
    "Yes. Before regular classes begin, your child takes a free trial class. It gives them a feel for the lessons, and it helps Astha find their level of Spanish (A1, A2, B1 or B2), so she knows where to start.",
} as const;

const feesFaq = {
  question: "How much do online classes cost?",
  answer:
    "Fees are for 16 classes and include taxes: {onlineClasses.oneToOneFees} for one-to-one classes, and per student {onlineClasses.smallGroupFees} in groups of 2 or 3 and {onlineClasses.groupFees} in groups of 4 to 6.",
} as const;

const languageFaq = {
  question: "Which language are lessons taught in?",
  answer:
    "Astha mainly teaches in English. If your child doesn't know English or is more comfortable in Hindi, she can teach in Hindi.",
} as const;

const labels = (breadcrumb: string) => ({ breadcrumb, faqEyebrow: "_Preguntas frecuentes_" }) as const;

// ─────────────────────────────────────────────────────────────────────────────
// IB Spanish
// ─────────────────────────────────────────────────────────────────────────────
const ib: LandingPageContent = {
  id: "ib",
  path: "/ib-spanish-classes",
  shortName: "IB Spanish",
  seo: {
    title: "IB Spanish Classes Online (MYP & DP)",
    description:
      "Live online IB Spanish classes for MYP Language Acquisition, DP Spanish B (SL and HL) and ab initio. One-to-one or small groups, with a free trial class.",
    keywords: [
      "IB Spanish classes online",
      "IB Spanish tutor",
      "IB Spanish tutor India",
      "IB Spanish B tutor",
      "Spanish ab initio tutor",
      "IB Spanish ab initio vs Spanish B",
      "IB MYP language acquisition Spanish",
      "IB Spanish individual oral",
    ],
    shareImage: {
      title: "IB Spanish classes online",
      subtitle: "MYP · DP Spanish B · Ab initio",
      alt: "IB Spanish classes online by Espanoria Learning",
    },
  },
  hero: {
    eyebrow: "_Español en el IB_",
    title: "IB Spanish classes online",
    lead: "Live Spanish classes for IB students, from MYP Language Acquisition to Diploma Spanish B and ab initio, taught by a teacher who has taught IB Spanish full-time.",
  },
  explainerButton: "How the IB courses work",
  overview: {
    title: "Spanish in the IB, in plain words",
    paragraphs: [
      "In the IB Middle Years Programme (MYP, for students aged 11 to 16), Spanish is taught as Language Acquisition, a compulsory part of every year. In the two-year Diploma Programme (DP, for students aged 16 to 19), students choose Spanish B, for those who already have some Spanish, or Spanish ab initio, for beginners.",
      "Whichever course your child follows, the IB assesses the same four skills: listening, reading, speaking and writing. Our classes build all four, in the formats the IB uses, so that students understand the language instead of only memorising it for a test.",
    ],
    asideTitle: "At a glance",
    aside: [
      "MYP Language Acquisition, phases 1 to 6",
      "DP Spanish B, Standard Level and Higher Level",
      "DP Spanish ab initio, Standard Level",
      "Live online, one-to-one or in small groups",
      "A free trial class before you start",
    ],
  },
  explainer: {
    eyebrow: "_Los cursos_",
    title: "How the IB Spanish courses work",
    intro:
      "A short guide based on the IB's own course guides. Your school confirms exactly which course and level your child follows, and the IB updates its course guides from time to time.",
    items: [
      {
        eyebrow: "MYP, ages 11 to 16",
        title: "Language Acquisition",
        text: "Students learn through six phases, grouped into three levels: emergent (phases 1 and 2), capable (phases 3 and 4) and proficient (phases 5 and 6). Complete beginners start in phase 1, students can join at any phase, and the phases are not tied to a particular age or MYP year.",
        sources: ["ibMypLanguage", "ibMypBrief"],
      },
      {
        eyebrow: "MYP assessment",
        title: "Four skills, equal weight",
        text: "Listening, reading, speaking and writing each have their own criterion, marked out of 8. Students who go for MYP course results (this is optional) sit an on-screen exam of 1 hour 45 minutes and a speaking exam of 15 to 17 minutes, including preparation time.",
        sources: ["ibMypLanguage", "ibMypBrief"],
      },
      {
        eyebrow: "DP, ages 16 to 19",
        title: "Spanish B (SL and HL)",
        text: "For students who already have some Spanish. Paper 1 tests writing (25%), Paper 2 tests listening and reading (50%), and the individual oral (25%) is marked by the teacher and moderated by the IB. At Higher Level, students also study two literary works originally written in Spanish.",
        sources: ["ibLanguageBGuide"],
      },
      {
        eyebrow: "DP, ages 16 to 19",
        title: "Spanish ab initio (SL only)",
        text: "For complete beginners, or students with very limited experience of Spanish. It has the same three parts and weights as Spanish B (writing 25%, listening and reading 50%, individual oral 25%), with 20 set topics, four for each of the five themes.",
        sources: ["ibAbInitioGuide"],
      },
      {
        eyebrow: "DP, the individual oral",
        title: "Speaking, in 7 to 15 minutes",
        text: "At Standard Level the Spanish B oral lasts 12 to 15 minutes after 15 minutes of preparation and is based on a visual stimulus. At Higher Level it follows 20 minutes of preparation and is based on an extract from one of the literary works studied. The ab initio oral lasts 7 to 10 minutes.",
        sources: ["ibLanguageBGuide", "ibAbInitioGuide"],
      },
      {
        eyebrow: "DP, the five themes",
        title: "Identities to sharing the planet",
        text: "Both DP courses are built around the same five themes: identities, experiences, human ingenuity, social organization and sharing the planet.",
        sources: ["ibLanguageBGuide", "ibAbInitioGuide"],
      },
    ],
    columns: 3,
  },
  compare: {
    eyebrow: "_¿Cuál elegir?_",
    title: "Spanish B or ab initio? How to choose",
    intro: "The IB's guidance is simple: the right course depends on how much Spanish a student already has.",
    columns: [
      {
        title: "Ab initio is a good fit if…",
        items: [
          "You are a complete beginner, or have had very limited contact with Spanish.",
          "You are happy to study at Standard Level, the only level offered for ab initio.",
          "You like a clear, set list of topics to prepare.",
        ],
      },
      {
        title: "Spanish B is a good fit if…",
        items: [
          "You already have some Spanish.",
          "You can understand and respond to spoken and written Spanish on a range of everyday topics.",
          "You want the choice of Standard Level or Higher Level.",
          "At Higher Level, you are ready to read two literary works as well.",
        ],
      },
    ],
    note: "Not sure? Take our free trial class to see where your Spanish stands, and talk it through with your school's IB coordinator.",
  },
  help: {
    eyebrow: "_Cómo te ayudamos_",
    title: "How our classes help IB students",
    columns: 3,
    items: [
      {
        title: "A teacher who knows the IB",
        text: "Astha has taught Spanish full-time across MYP 1 to 5 and the Diploma Programme at an IB school, so she knows how these courses are taught.",
      },
      {
        title: "Speaking from the first class",
        text: "Students speak Spanish from day one. Mistakes are welcome: they are how everyone learns, and nobody is put on the spot.",
      },
      {
        title: "Practice in the IB's formats",
        text: "Unseen listening and reading, timed writing, and speaking practice with unseen images. We never use or predict real exam material, and no one can guarantee a grade.",
      },
      {
        title: "Understanding, not just memorising",
        text: "We teach how Spanish works, with its sounds, patterns and structure, so students can build their own sentences instead of repeating memorised lines.",
      },
      {
        title: "A starting point that fits",
        text: "The free trial class shows Astha your child's level of Spanish (A1, A2, B1 or B2), so lessons begin in the right place.",
      },
      {
        title: "Progress you can see",
        text: "Every month, parents hear about their child's progress in a parent–teacher meeting (PTM) and in conversations with Astha.",
      },
    ],
  },
  facts: onlineFacts,
  faq: [
    {
      question: "What is the difference between IB Spanish ab initio and Spanish B?",
      answer:
        "Ab initio is for complete beginners and is offered at Standard Level only. Spanish B is for students who already have some Spanish, and is offered at Standard Level and Higher Level. Both have three parts (writing 25%, listening and reading 50%, individual oral 25%) and the same five themes, but ab initio has 20 set topics and Spanish B lets teachers choose the topics.",
    },
    {
      question: "Can you help with the individual oral?",
      answer:
        "Yes. Practice for the individual oral is part of our Spanish B classes. At Standard Level the oral is based on a visual stimulus, and at Higher Level on an extract from a literary work studied in class.",
    },
    {
      question: "Do you teach both Standard Level and Higher Level Spanish B?",
      answer: "Yes. Classes follow the course and level your child studies at school.",
    },
    {
      question: "My child is in the MYP. Which phase should they be in?",
      answer:
        "Complete beginners start in phase 1, and students can join at any phase, depending on what they already know. Your child's school will tell you which phase they follow, and the free trial class shows us where your child is in Spanish.",
    },
    {
      question: "Is the MYP on-screen exam compulsory?",
      answer:
        "No, it is optional. Students who want MYP course results for language acquisition sit an on-screen exam and a speaking exam. Ask your child's school whether it takes part.",
    },
    {
      question: "Do you use real IB exam papers?",
      answer:
        "No. We build practice around the formats the IB uses, and we never use or predict real exam material. Nobody can honestly guarantee a grade, but we can make sure students practise the right skills.",
    },
    languageFaq,
    feesFaq,
    trialFaq,
  ],
  sources: {
    title: "Sources",
    intro:
      "The course facts above come from the IB's own published course guides and subject brief. The IB updates its guides from time to time, so check your school's current guide.",
    ids: ["ibMypLanguage", "ibMypBrief", "ibLanguageBGuide", "ibAbInitioGuide"],
  },
  cta: {
    eyebrow: "_¡Empecemos!_",
    title: "Find the right IB Spanish class for your child",
    text: "Tell us your child's IB course and level, and we will suggest the best way to start.",
    primary: { label: "Book a free trial class", href: contactPath },
  },
  labels: labels("IB Spanish"),
};

// ─────────────────────────────────────────────────────────────────────────────
// IGCSE and OxfordAQA International GCSE Spanish
// ─────────────────────────────────────────────────────────────────────────────
const igcse: LandingPageContent = {
  id: "igcse",
  path: "/igcse-spanish-classes",
  shortName: "IGCSE Spanish",
  seo: {
    title: "IGCSE Spanish Classes Online",
    description:
      "Live online Spanish classes for Cambridge IGCSE Spanish (0530) and OxfordAQA International GCSE Spanish (9269). One-to-one or small groups, with a free trial class.",
    keywords: [
      "IGCSE Spanish classes online",
      "IGCSE Spanish tutor",
      "IGCSE Spanish tutor India",
      "Cambridge IGCSE Spanish 0530",
      "OxfordAQA International GCSE Spanish",
      "OxfordAQA Spanish 9269",
      "IGCSE Spanish speaking test",
    ],
    shareImage: {
      title: "IGCSE Spanish classes online",
      subtitle: "Cambridge IGCSE · OxfordAQA International GCSE",
      alt: "IGCSE and International GCSE Spanish classes online by Espanoria Learning",
    },
  },
  hero: {
    eyebrow: "_Español para el IGCSE_",
    title: "IGCSE Spanish classes online",
    lead: "Live Spanish classes for Cambridge IGCSE and OxfordAQA International GCSE students, built around the four skills each exam tests: listening, speaking, reading and writing.",
  },
  explainerButton: "How the two exams work",
  overview: {
    title: "Two exams, four skills",
    paragraphs: [
      "Two of the Spanish exams that students at international schools can take are Cambridge IGCSE Spanish (Foreign Language, 0530) and OxfordAQA International GCSE Spanish (9269). Both test listening, speaking, reading and writing, and each skill is worth 25% of the grade.",
      "They differ in how they are graded and examined, so it helps to know which one your child's school uses. Our classes follow the exam your child will sit.",
    ],
    asideTitle: "At a glance",
    aside: [
      "Cambridge IGCSE Spanish (0530), graded A* to G",
      "OxfordAQA International GCSE Spanish (9269), graded 9 to 1",
      "Four skills, 25% each, in both exams",
      "Live online, one-to-one or in small groups",
      "A free trial class before you start",
    ],
  },
  explainer: {
    eyebrow: "_Los exámenes_",
    title: "How each exam works",
    intro:
      "A short guide based on each board's own syllabus. Exam boards update their syllabuses from time to time, and we teach the version your child will sit.",
    columns: 3,
    items: [
      {
        eyebrow: "Cambridge IGCSE (0530)",
        title: "Level and topics",
        text: "The syllabus aims at CEFR level A2, with some B1 elements. It covers five topic areas: everyday activities; personal and social life; the world around us; the world of work; and the international world.",
        sources: ["cambridge0530"],
      },
      {
        eyebrow: "Cambridge IGCSE (0530)",
        title: "The four papers",
        text: "Listening (about 50 minutes), Reading (1 hour), Speaking (about 10 minutes after 10 minutes of preparation: a role play and two topic conversations) and Writing (1 hour). Dictionaries are not allowed, and written answers are in Spanish.",
        sources: ["cambridge0530"],
      },
      {
        eyebrow: "Cambridge IGCSE (0530)",
        title: "Exam series and the 2028 syllabus",
        text: "Exams are held in June and November, with a March series in India. A revised syllabus applies from 2028 and includes digital exams.",
        sources: ["cambridge0530", "cambridge0530New"],
      },
      {
        eyebrow: "OxfordAQA (9269)",
        title: "Level and themes",
        text: "Written for international schools, with no previous learning requirements, and built around three themes: identity and culture; local, national, international and global areas of interest; and current and future study and employment.",
        sources: ["oxfordaqa9269", "oxfordaqa9269Spec"],
      },
      {
        eyebrow: "OxfordAQA (9269)",
        title: "The four papers",
        text: "Listening (50 minutes, including 5 minutes of reading time), Speaking (10 minutes after 10 minutes of supervised preparation: a photo card and a general conversation), Reading (1 hour 15 minutes, with a translation from Spanish into English) and Writing (1 hour 15 minutes, with a translation from English into Spanish). Dictionaries are not allowed.",
        sources: ["oxfordaqa9269Spec"],
      },
      {
        eyebrow: "OxfordAQA (9269)",
        title: "Grading and entry",
        text: "Graded from 9 to 1, with all exams sat at the end of the course, in May/June or November. Students are entered through an approved OxfordAQA centre, so ask your child's school.",
        sources: ["oxfordaqa9269", "oxfordaqa9269Spec"],
      },
    ],
  },
  help: {
    eyebrow: "_Cómo te ayudamos_",
    title: "How our classes help IGCSE students",
    columns: 3,
    items: [
      {
        title: "All four skills, every week",
        text: "Listening, reading, writing and speaking each get regular practice, because each one is worth a quarter of the grade.",
      },
      {
        title: "Speaking practice that feels familiar",
        text: "Role plays and conversation for Cambridge, and photo cards, conversation and unexpected questions for OxfordAQA.",
      },
      {
        title: "Translation in both directions",
        text: "For OxfordAQA, students practise translating from Spanish into English and from English into Spanish.",
      },
      {
        title: "Understanding, not just memorising",
        text: "We teach how Spanish works, with its sounds, patterns and structure, so students can build their own sentences. This matters most when dictionaries are not allowed.",
      },
      {
        title: "A teacher of international curricula",
        text: "Astha teaches students of the IB, Cambridge, OxfordAQA and ICSE curricula, and plans each class around the skills the board assesses.",
      },
      {
        title: "A starting point that fits",
        text: "The free trial class shows Astha your child's level of Spanish (A1, A2, B1 or B2), so lessons begin in the right place.",
      },
    ],
  },
  facts: onlineFacts,
  faq: [
    {
      question: "What is the difference between Cambridge IGCSE Spanish and OxfordAQA International GCSE Spanish?",
      answer:
        "Both test listening, speaking, reading and writing, with each skill worth 25%. Cambridge IGCSE Spanish (0530) is graded A* to G and aims at CEFR level A2 with some B1; its speaking test has a role play and two topic conversations. OxfordAQA International GCSE Spanish (9269) is graded 9 to 1, its speaking test uses a photo card and a general conversation, and it includes translation in both directions.",
    },
    {
      question: "How do I know which exam my child is taking?",
      answer:
        "Ask your child's school. The code is 0530 for Cambridge IGCSE Spanish and 9269 for OxfordAQA International GCSE Spanish.",
    },
    {
      question: "How many hours of study does IGCSE Spanish need?",
      answer:
        "Cambridge suggests about 130 guided learning hours for IGCSE Spanish, and OxfordAQA suggests 120 to 140 hours for its International GCSE. These figures are guidance only, and every student learns at a different pace.",
    },
    {
      question: "Are dictionaries allowed in the exam?",
      answer:
        "No. Dictionaries are not allowed in either exam, so students need to know the words and patterns themselves. That is why our classes build understanding and memory, not look-up habits.",
    },
    {
      question: "Who conducts the speaking test?",
      answer:
        "In both exams the speaking test is conducted by the student's teacher or an examiner. For Cambridge IGCSE it is marked by the teacher or examiner and moderated by Cambridge, and for OxfordAQA it is recorded and marked by OxfordAQA.",
    },
    {
      question: "Do you use past exam papers?",
      answer:
        "We build practice around the format of each paper, and we never use or predict real exam material. Nobody can honestly guarantee a grade, but we can make sure students practise the right skills.",
    },
    languageFaq,
    feesFaq,
    trialFaq,
  ],
  sources: {
    title: "Sources",
    intro:
      "The exam facts above come from each board's own published syllabus or specification. Boards update them from time to time, so check the version your child's school enters them for.",
    ids: ["cambridge0530", "cambridge0530New", "oxfordaqa9269", "oxfordaqa9269Spec"],
  },
  cta: {
    eyebrow: "_¡Empecemos!_",
    title: "Find the right IGCSE Spanish class for your child",
    text: "Tell us which exam your child is taking and their level, and we will suggest the best way to start.",
    primary: { label: "Book a free trial class", href: contactPath },
  },
  labels: labels("IGCSE Spanish"),
};

// ─────────────────────────────────────────────────────────────────────────────
// DELE preparation
// ─────────────────────────────────────────────────────────────────────────────
const dele: LandingPageContent = {
  id: "dele",
  path: "/dele-exam-preparation",
  shortName: "DELE preparation",
  seo: {
    title: "DELE Exam Preparation Online (Ages 14+)",
    description:
      "Online preparation for the DELE, the official Spanish diplomas from Instituto Cervantes, for students aged 14 and above, with a teacher who holds the DELE C1.",
    keywords: [
      "DELE preparation online",
      "DELE preparation India",
      "DELE exam coaching",
      "DELE Escolar preparation",
      "DELE A2 B1 preparation",
      "Instituto Cervantes DELE exam",
      "Spanish diploma exam preparation",
    ],
    shareImage: {
      title: "DELE exam preparation online",
      subtitle: "Official Spanish diplomas from Instituto Cervantes",
      alt: "DELE exam preparation online by Espanoria Learning",
    },
  },
  hero: {
    eyebrow: "_Diplomas DELE_",
    title: "DELE exam preparation online",
    lead: "Live online preparation for the DELE, the official Spanish diplomas from Instituto Cervantes, for students aged 14 and above, with a teacher who holds the DELE C1 and B1 herself.",
  },
  explainerButton: "How the DELE works",
  overview: {
    title: "What is the DELE?",
    paragraphs: [
      "The DELE (Diplomas de Español como Lengua Extranjera) are the official Spanish-language qualifications issued by Instituto Cervantes on behalf of Spain's Ministry of Education. They are recognised around the world and, once earned, they do not expire.",
      "The DELE is a Spanish-language diploma. It is not the D.El.Ed, the Indian teacher-education diploma, which is a different qualification.",
    ],
    asideTitle: "At a glance",
    aside: [
      "Six levels, from A1 to C2",
      "DELE Escolar for school students aged 11 to 17",
      "Written and oral parts",
      "For students aged 14 and above",
      "Live online, one-to-one or in small groups",
    ],
  },
  explainer: {
    eyebrow: "_El examen_",
    title: "How the DELE works",
    intro:
      "A short guide based on Instituto Cervantes and the Spanish Ministry of Education. For dates, centres and registration, always check the official Instituto Cervantes exams website.",
    columns: 3,
    items: [
      {
        title: "Six levels",
        text: "The DELE follows the Common European Framework of Reference (CEFR), with a diploma at each level: A1, A2, B1, B2, C1 and C2.",
        sources: ["deleMinistry", "deleLaw"],
      },
      {
        title: "DELE Escolar",
        text: "A version of the exams for school students aged 11 to 17 when they enrol, including DELE A1 and DELE A2/B1.",
        sources: ["deleEscolar"],
      },
      {
        title: "Written and oral parts",
        text: "Every DELE exam has written and oral parts, and candidates are told the venue, dates and times of both before the exam.",
        sources: ["deleTerms"],
      },
      {
        title: "When and where",
        text: "The exams are held several times a year at more than 1,000 centres worldwide, including Instituto Cervantes centres and other authorised centres. Dates, centres and registration are on the official Instituto Cervantes exams website, examenes.cervantes.es.",
        sources: ["deleMinistry", "deleTerms"],
      },
      {
        title: "Registering",
        text: "Parents, tutors or legal representatives register students who are minors. Espanoria prepares students for the exam; registration is done through Instituto Cervantes or an authorised exam centre.",
        sources: ["deleTerms"],
      },
      {
        title: "If a student does not pass",
        text: "A student who does not pass registers again and sits every part of the exam again. A pass in one part is not carried over.",
        sources: ["deleTerms"],
      },
    ],
  },
  help: {
    eyebrow: "_Cómo te preparamos_",
    title: "How we prepare students for the DELE",
    columns: 3,
    items: [
      {
        title: "A teacher who holds the DELE",
        text: "Astha earned the DELE C1 (2023) and the DELE B1 (2019) at Instituto Cervantes, New Delhi, so she knows these exams as a candidate.",
      },
      {
        title: "For students aged 14 and above",
        text: "DELE preparation is for senior students (14+), taught live online, one-to-one or in small groups.",
      },
      {
        title: "A starting point that fits",
        text: "The free trial class shows Astha your child's level of Spanish (A1, A2, B1 or B2), so we can suggest which DELE level to aim for.",
      },
      {
        title: "The written and the spoken parts",
        text: "Preparation covers both the written and the oral parts of the exam, so nothing comes as a surprise on the day.",
      },
      {
        title: "Understanding, not just memorising",
        text: "We teach how Spanish works, with its sounds, patterns and structure, so students can build their own sentences and use the language in the exam.",
      },
      {
        title: "Honest about results",
        text: "Nobody can guarantee a pass, and we never promise one. We build real Spanish and make the exam format familiar.",
      },
    ],
  },
  facts: onlineFacts,
  faq: [
    {
      question: "What is the DELE?",
      answer:
        "The DELE (Diplomas de Español como Lengua Extranjera) are the official Spanish-language qualifications issued by Instituto Cervantes on behalf of Spain's Ministry of Education. They cover six levels, A1 to C2, and they do not expire.",
    },
    {
      question: "Is the DELE the same as the D.El.Ed?",
      answer:
        "No. The DELE is a Spanish-language diploma from Instituto Cervantes. The D.El.Ed is an Indian teacher-education diploma and has nothing to do with Spanish.",
    },
    {
      question: "What is DELE Escolar, and who can take it?",
      answer:
        "DELE Escolar is a version of the exams for school students aged 11 to 17 when they enrol, including DELE A1 and DELE A2/B1. Check the official Instituto Cervantes exams website for the levels available now.",
    },
    {
      question: "Which DELE level should my child take?",
      answer:
        "It depends on how much Spanish your child has. The levels run from A1 to C2 on the CEFR scale. The free trial class shows us where your child is, and we can suggest a level to aim for. Our Spanish classes cover levels A1 to B2, so tell us which DELE level your child wants and we will say whether we can prepare them.",
    },
    {
      question: "Does the DELE expire?",
      answer: "No. A DELE diploma does not expire once it has been earned.",
    },
    {
      question: "Where and when can my child take the exam?",
      answer:
        "The DELE is held several times a year at more than 1,000 centres worldwide, including Instituto Cervantes centres and other authorised centres. Dates, centres and registration are on the official Instituto Cervantes exams website, examenes.cervantes.es.",
    },
    {
      question: "Who registers my child for the exam?",
      answer:
        "Parents, tutors or legal representatives register students who are minors. Espanoria prepares students for the exam, and registration is done through Instituto Cervantes or an authorised exam centre.",
    },
    {
      question: "What happens if my child does not pass?",
      answer:
        "They register again and sit every part of the exam again. A pass in one part is not carried over to the next attempt.",
    },
    {
      question: "Do you prepare younger children for the DELE?",
      answer: "Our DELE preparation is for students aged 14 and above.",
    },
    languageFaq,
    feesFaq,
    trialFaq,
  ],
  sources: {
    title: "Sources",
    intro:
      "The facts about the exams come from Instituto Cervantes' own terms and Spain's Ministry of Education and laws. Always check the official Instituto Cervantes exams website for current dates, centres and registration.",
    ids: ["dele", "deleMinistry", "deleLaw", "deleEscolar", "deleTerms"],
  },
  cta: {
    eyebrow: "_¡Empecemos!_",
    title: "Start preparing for the DELE",
    text: "Tell us your child's age, their Spanish so far and the DELE level they have in mind, and we will suggest the best way to start.",
    primary: { label: "Book a free trial class", href: contactPath },
  },
  labels: labels("DELE preparation"),
};

// ─────────────────────────────────────────────────────────────────────────────
// Spanish for kids
// ─────────────────────────────────────────────────────────────────────────────
const kids: LandingPageContent = {
  id: "kids",
  path: "/spanish-classes-for-kids",
  shortName: "Spanish for kids",
  seo: {
    title: "Spanish Classes for Kids Online",
    description:
      "Live online Spanish classes for children and school students in India: games, songs, stories and real conversation, one-to-one or in small groups.",
    keywords: [
      "Spanish classes for kids online",
      "Spanish classes for kids India",
      "online Spanish for children",
      "learn Spanish for kids",
      "Spanish tutor for kids",
      "kids Spanish class free trial",
    ],
    shareImage: {
      title: "Spanish classes for kids, online",
      subtitle: "Games, songs and real conversation, live",
      alt: "Live online Spanish classes for kids by Espanoria Learning",
    },
  },
  hero: {
    eyebrow: "_Español para niños_",
    title: "Spanish classes for kids, online",
    lead: "Live Spanish classes where children speak from the very first lesson, through games, songs and stories, with a patient teacher and a free trial class.",
  },
  explainerButton: "What a class feels like",
  overview: {
    title: "A place for your child to learn Spanish",
    paragraphs: [
      "If you are looking for a place for your child to learn Spanish properly, live online classes bring the teacher to your home. Your child speaks, listens and plays with Spanish from the very first lesson, and every lesson is taught by Astha herself.",
      "Classes are one-to-one or in small groups of up to 6, so every child has time to speak. They are taught mainly in English, or in Hindi if your child is more comfortable in it.",
    ],
    asideTitle: "At a glance",
    aside: [
      "Live online on {onlineClasses.platform}",
      "One-to-one, or groups of 2 to 6",
      "Taught in English or Hindi",
      "A free trial class first",
      "A parent–teacher meeting every month",
    ],
  },
  explainer: {
    eyebrow: "_Así son las clases_",
    title: "What a class feels like",
    intro: "Every class is live, so children speak, ask questions and get feedback in the moment.",
    columns: 3,
    items: [
      {
        title: "Speaking from day one",
        text: "Children start speaking in the first lesson, with simple greetings and everyday words, and build up step by step.",
      },
      {
        title: "Games, songs and stories",
        text: "Lessons use games, songs and stories, not just tables to copy, so learning feels like play and the words stay in memory.",
      },
      {
        title: "Understanding, too",
        text: "We also show children why Spanish works the way it does, such as how verbs change, so they can build their own sentences.",
      },
      {
        title: "Mistakes are welcome",
        text: "Mistakes are how everyone learns, and nobody is put on the spot.",
      },
      {
        title: "Beginners are welcome",
        text: "Levels run from A1 (first steps) to B2. The free trial class shows where your child should start, including complete beginners.",
      },
      {
        title: "Parents stay in the picture",
        text: "Every month, you hear about your child's progress in a parent–teacher meeting (PTM) and in conversations with Astha.",
      },
    ],
  },
  evidence: {
    eyebrow: "_Por qué empezar_",
    title: "Why learn Spanish while young?",
    intro: "What research says, in plain words. Each card links to its source at the bottom of the page.",
    columns: 3,
    items: fromHome([
      "A head start for multilingual children",
      "A sharper sense of how language works",
      "Read it as it is written",
      "Sounds many Indian learners already know",
      "Many words your child can already guess",
      "Among the most approachable languages for English speakers",
    ]),
  },
  help: {
    eyebrow: "_Cómo funciona_",
    title: "One-to-one or in a small group?",
    columns: 3,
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
    ],
  },
  facts: onlineFacts,
  faq: [
    {
      question: "What age can my child start?",
      answer:
        "Our classes are for school students. Tell us your child's age and their Spanish so far, and we will suggest the right class. Our holiday camps start at age {summerCamp.ages}.",
    },
    {
      question: "Does my child need to know any Spanish already?",
      answer: "No. Complete beginners are welcome. Levels start at A1, and the free trial class shows where to begin.",
    },
    {
      question: "Will my child enjoy learning online?",
      answer:
        "Classes are live and interactive: children speak, play and get feedback in the moment. The free trial class lets your child find out before you decide.",
    },
    {
      question: "What do we need at home?",
      answer:
        "A laptop or tablet with a camera and microphone, a stable internet connection and a quiet space. Headphones help.",
    },
    {
      question: "Should my child take one-to-one classes or join a group?",
      answer:
        "One-to-one classes are fully personalised. Groups of 2 or 3 give close attention and plenty of speaking, and groups of 4 to 6 add peers at a similar level. Tell us about your child and we will suggest what fits.",
    },
    languageFaq,
    {
      question: "How will I know how my child is doing?",
      answer: "Every month, you hear about your child's progress in a parent–teacher meeting (PTM) and in conversations with Astha.",
    },
    feesFaq,
    trialFaq,
    {
      question: "Do you have holiday camps for children?",
      answer:
        "Yes. We run a Summer Camp and a Winter Camp, in person and online, for students aged {summerCamp.ages}. See the camp pages for the details.",
    },
  ],
  sources: {
    title: "Sources",
    intro: "The research behind the cards above, and where to read it.",
    ids: ["cenoz2003", "hirosh2018", "adesope2010", "bialystok2012", "seymour2003", "hualde2005", "lubliner2011", "fsi"],
  },
  cta: {
    eyebrow: "_¡Empecemos!_",
    title: "Let your child try a free class",
    text: "Tell us your child's age and their Spanish so far, and we will suggest the best way to start.",
    primary: { label: "Book a free trial class", href: contactPath },
  },
  labels: labels("Spanish for kids"),
};

export const landingPages = { ib, igcse, dele, kids } as const;

export type LandingPageId = keyof typeof landingPages;
