/**
 * The "answer one question for one kind of family" pages: IB Spanish, IGCSE
 * Spanish, ICSE Spanish, CBSE Spanish, DELE preparation, Spanish for kids and
 * Spanish classes in Gurugram, plus three pages for what parents search for: an
 * online Spanish tutor, Spanish for beginners and class fees.
 * They share one template.
 *
 * Every statement about an exam is taken from the exam board's or Instituto
 * Cervantes' own published documents (see references.ts), and the wording is
 * kept to what those documents say. Everything about Espanoria's classes comes
 * from the business facts on the other pages (fees and the platform are in
 * facts.ts). No dates, results, reviews or numbers of students are claimed, and
 * no web address is typed into the text (the links are in references.ts).
 *
 * Every sentence was checked by three independent reviewers (facts, owner rules
 * and advertising norms, search quality); their fixes are applied here.
 */
import type { Route } from "next";
import { home } from "./home";
import { onlineClasses } from "./online-classes";
import type { FaqItem, LandingCard, LandingPageContent } from "./types";

/** Picks cited cards that already exist on the home page, by title, so the wording and sources stay identical. */
function fromHome(titles: readonly string[]): readonly LandingCard[] {
  const all: readonly LandingCard[] = [...home.whyLanguages.items, ...home.whySpanish.items];
  return titles.map((title) => {
    const card = all.find((item) => item.title === title);
    if (!card) throw new Error(`Home page card not found: ${title}`);
    return card;
  });
}

/** Picks a question and answer that already exist on the home page, so the wording is identical. */
function faqFromHome(question: string): FaqItem {
  const item = home.parentQuestions.items.find((entry) => entry.question === question);
  if (!item) throw new Error(`Home page question not found: ${question}`);
  return item;
}

const contactPath: Route = "/contact";

/** The same class details and fees as on the Online Classes page. */
const onlineFacts = {
  eyebrow: onlineClasses.labels.practicalitiesEyebrow,
  title: onlineClasses.practicalities.title,
  items: onlineClasses.practicalities.facts,
} as const;

/** Questions and answers that are word for word the same as on the Online Classes page. */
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
  shortName: "IB Spanish classes",
  seo: {
    title: "IB Spanish Classes & Tutor Online in India (MYP, DP)",
    description:
      "IB Spanish classes and tuition online in India for MYP, DP Spanish B (SL, HL) and ab initio. A clear course guide, one-to-one or small groups, and a free trial class.",
    keywords: [
      "IB Spanish classes online",
      "IB Spanish tutor",
      "IB Spanish tutor India",
      "IB Spanish tuition",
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
    lead: "Live online Spanish classes and tuition for IB students anywhere in India, from the Middle Years Programme (MYP) to Diploma Spanish B and ab initio. Your child learns with Astha Sachdeva, who has taught Spanish full-time at an IB school.",
  },
  explainerButton: "How the IB courses work",
  overview: {
    title: "Spanish in the IB, in plain words",
    paragraphs: [
      "In the International Baccalaureate (IB) Middle Years Programme (MYP, for students aged 11 to 16), students learn an additional language in a subject called Language Acquisition. It is compulsory in every year, except for bilingual students who study more than one language in the language and literature group. If a school offers Spanish, this is where it is taught. In the two-year Diploma Programme (DP, for students aged 16 to 19), students learning Spanish as an additional language take Spanish B, for students who already have some Spanish, or Spanish ab initio, for complete beginners.",
      "Whichever course your child follows, the IB assesses the same four skills: listening, reading, speaking and writing. Our classes build all four, in the formats the IB uses, so that students understand the language instead of only memorising it for a test.",
    ],
    asideTitle: "At a glance",
    aside: [
      "MYP Language Acquisition (Spanish)",
      "DP Spanish B, Standard Level (SL) and Higher Level (HL)",
      "DP Spanish ab initio, Standard Level (SL) only",
      "Live online, one-to-one or in small groups",
      "A free trial class before you start",
    ],
  },
  explainer: {
    eyebrow: "_Los cursos_",
    title: "How the IB Spanish courses work",
    intro:
      "A short guide based on the IB's own course guides: the MYP Language acquisition guide (2020) and the Diploma Programme Language B and ab initio guides (published 2018, first assessed in 2020). Your school confirms exactly which course and level your child follows, and the IB updates its course guides from time to time.",
    items: [
      {
        eyebrow: "MYP, ages 11 to 16",
        title: "Language Acquisition",
        text: "Students learn through six phases, grouped into three levels: emergent (phases 1 and 2), capable (phases 3 and 4) and proficient (phases 5 and 6). Complete beginners start in phase 1, students can join at any phase, and the phases are not tied to a particular age or MYP year.",
        sources: ["ibMypGuide", "ibMypBrief"],
      },
      {
        eyebrow: "MYP assessment",
        title: "Four skills, equal weight",
        text: "Listening, reading, speaking and writing each have their own criterion, marked out of 8. Some students also work towards MYP course results. This is optional, and the IB offers it in only a limited range of languages, so ask your school whether it covers Spanish. Those students sit an on-screen exam of about 1 hour 45 minutes and a speaking exam of 15 to 17 minutes, which includes preparation time.",
        sources: ["ibMypGuide", "ibMypBrief"],
      },
      {
        eyebrow: "DP, ages 16 to 19",
        title: "Spanish B (SL and HL)",
        text: "For students who already have some Spanish. Paper 1 tests writing (25%) and Paper 2 tests listening and reading (50%). The individual oral (25%) is a speaking exam, marked by the student's teacher and then moderated (checked) by the IB. At Higher Level, students also study two literary works originally written in Spanish.",
        sources: ["ibLanguageBGuide"],
      },
      {
        eyebrow: "DP, ages 16 to 19",
        title: "Spanish ab initio (SL only)",
        text: "For complete beginners, or students with very limited experience of Spanish. It has the same three parts and weights as Spanish B (writing 25%, listening and reading 50%, individual oral 25%), with 20 set topics, four for each of the five themes.",
        sources: ["ibAbInitioGuide", "ibLanguageBGuide"],
      },
      {
        eyebrow: "DP, speaking",
        title: "The individual oral",
        text: "At Standard Level, the Spanish B oral lasts 12 to 15 minutes, after 15 minutes of preparation. It is based on a visual prompt, and the student chooses one of two. At Higher Level, the oral also lasts 12 to 15 minutes, after 20 minutes of preparation, and is based on an extract from one of the literary works studied. The ab initio oral lasts 7 to 10 minutes.",
        sources: ["ibLanguageBGuide", "ibAbInitioGuide"],
      },
      {
        eyebrow: "DP, the five themes",
        title: "The five course themes",
        text: "Both DP courses are built around the same five themes: identities, experiences, human ingenuity, social organization and sharing the planet.",
        sources: ["ibLanguageBGuide", "ibAbInitioGuide"],
      },
    ],
    columns: 3,
  },
  compare: {
    eyebrow: "_¿Cuál elegir?_",
    title: "IB Spanish ab initio or Spanish B? How to choose",
    intro: "The IB's guidance is simple: the right course depends on how much Spanish a student already has.",
    columns: [
      {
        title: "Ab initio is a good fit if…",
        items: [
          "Your child is a complete beginner, or has had very limited contact with Spanish.",
          "Your child is happy to study at Standard Level, the only level offered for ab initio.",
          "Your child likes a clear, set list of topics to prepare.",
        ],
      },
      {
        title: "Spanish B is a good fit if…",
        items: [
          "Your child already has some Spanish.",
          "Your child can already understand and respond to spoken and written Spanish on a range of common topics.",
          "Your child is comfortable with Standard Level or, if the school offers it, Higher Level.",
          "At Higher Level, your child is ready to read two literary works as well.",
        ],
      },
    ],
    note: "Not sure? Our free trial class shows where your child's Spanish stands. Talk it through with your school's IB coordinator too.",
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
        text: "We teach how Spanish works, with its sounds, patterns and structure. In the Standard Level Spanish B oral, for example, students choose between two visual prompts during their preparation time, so they need to build their own sentences, not repeat memorised lines.",
      },
      {
        title: "A starting point that fits",
        text: "The free trial class shows Astha your child's level of Spanish on the CEFR scale (the Common European Framework of Reference), from A1 (first steps) to B2 (upper intermediate), so lessons begin in the right place.",
      },
      {
        title: "Monthly progress updates",
        text: "Every month, parents hear about their child's progress in a parent–teacher meeting (PTM) and in conversations with Astha.",
      },
    ],
  },
  facts: onlineFacts,
  faq: [
    {
      question: "What is the difference between IB Spanish ab initio and Spanish B?",
      answer:
        "Ab initio is for complete beginners, or students with very limited experience of Spanish, and is offered at Standard Level only. Spanish B is for students who already have some Spanish, and is normally offered at both Standard Level and Higher Level, but your school confirms which levels it offers. Both have three parts (writing 25%, listening and reading 50%, individual oral 25%) and the same five themes, but ab initio has 20 set topics and Spanish B lets teachers choose the topics.",
    },
    {
      question: "What is the difference between Spanish B Standard Level (SL) and Higher Level (HL)?",
      answer:
        "Higher Level (HL) asks for more than Standard Level (SL). HL students study two literary works originally written in Spanish, write a longer Paper 1 task (450 to 600 words instead of 250 to 400) and sit a longer Paper 2 (2 hours instead of 1 hour 45 minutes). The HL individual oral is based on an extract from one of the literary works, with 20 minutes of preparation instead of 15.",
    },
    {
      question: "Can you help with the IB Spanish individual oral?",
      answer:
        "Yes. Practice for the individual oral is part of our Spanish B classes. The oral is worth 25% of the course and is marked by the student's own teacher. At Standard Level it is based on a visual prompt, and at Higher Level on an extract from a literary work studied in class. Ab initio students also take an individual oral, of 7 to 10 minutes, so tell us which course your child follows.",
    },
    {
      question: "Can you help with Paper 1 and Paper 2 in IB Spanish?",
      answer:
        "Yes. Paper 1 tests writing and Paper 2 tests listening and reading, in both Spanish B and ab initio. Our classes include timed writing and unseen listening and reading practice in the formats the IB uses. We never use or predict real exam material.",
    },
    {
      question: "Do you teach both Standard Level and Higher Level Spanish B?",
      answer: "Yes. Classes follow the course and level your child studies at school.",
    },
    {
      question: "My child is in the MYP. Which phase should they be in?",
      answer:
        "Your child's school will tell you which phase they follow. Complete beginners start in phase 1, and students can join at any phase, depending on what they already know. The free trial class shows us where your child is in Spanish, so lessons start in the right place.",
    },
    {
      question: "Is the MYP on-screen exam compulsory?",
      answer:
        "No, it is optional, and the IB offers it in only a limited range of languages. Students who want MYP course results for language acquisition sit an on-screen exam and a speaking exam. Ask your child's school whether it takes part and whether Spanish is included.",
    },
    {
      question: "Can my child switch between Spanish ab initio and Spanish B?",
      answer:
        "That is for your child and their school to decide, so please speak to your child's IB coordinator first. If you want a clearer picture of your child's Spanish before that conversation, the free trial class shows where they stand.",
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
      "The course facts above come from the IB's MYP Language acquisition guide and subject brief (2020) and the Diploma Programme Language B and Language ab initio guides (first assessment 2020). The IB updates its guides from time to time, so check your school's current guide.",
    ids: ["ibMypGuide", "ibMypBrief", "ibLanguageBGuide", "ibAbInitioGuide"],
  },
  cta: {
    eyebrow: "_¡Empecemos!_",
    title: "Find the right IB Spanish class for your child",
    text: "Tell us your child's IB course and level, and we will suggest the right way to start.",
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
  shortName: "IGCSE Spanish classes",
  seo: {
    title: "IGCSE Spanish Classes & Tuition Online in India",
    description:
      "Live online IGCSE Spanish classes and tuition in India for Cambridge (0530) and OxfordAQA International GCSE (9269). One-to-one or small groups, with a free trial class.",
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
    lead: "Live online Spanish classes and tuition in India for students taking Cambridge IGCSE Spanish or OxfordAQA International GCSE Spanish. Every lesson is built around the four skills the exam tests: listening, speaking, reading and writing.",
  },
  explainerButton: "How the two exams work",
  overview: {
    title: "Cambridge IGCSE and OxfordAQA Spanish: two exams, four skills",
    paragraphs: [
      "Cambridge IGCSE Spanish (Foreign Language, 0530) and OxfordAQA International GCSE Spanish (9269) are two Spanish exams that international schools offer. Both test listening, speaking, reading and writing, and each skill is worth 25% of the grade.",
      "They differ in how they are graded and examined, so it helps to know which one your child's school uses. Astha Sachdeva, the founder of Españoria Learning, teaches every class herself, live online, and plans each class around the skills the board assesses. You can choose one-to-one lessons or a small group of up to 6 students.",
    ],
    asideTitle: "At a glance",
    aside: [
      "Cambridge IGCSE Spanish (0530), graded A* (highest) to G",
      "OxfordAQA International GCSE Spanish (9269), graded 9 (highest) to 1",
      "Four skills, 25% each, in both exams",
      "Live online, one-to-one or in small groups",
      "A free trial class before you start",
    ],
  },
  explainer: {
    eyebrow: "_Los exámenes_",
    title: "How each exam works",
    intro:
      "A short guide based on each board's own syllabus. Exam boards update their syllabuses from time to time, so ask your child's school which version applies.",
    columns: 3,
    items: [
      {
        eyebrow: "Cambridge IGCSE (0530)",
        title: "Cambridge IGCSE: level and topics",
        text: "Cambridge designs this syllabus for students learning Spanish as a foreign language. It aims at level A2 (basic user) of the CEFR, the Common European Framework of Reference scale for language levels, with some elements of B1 (independent user). It covers five topic areas: everyday activities; personal and social life; the world around us; the world of work; and the international world.",
        sources: ["cambridge0530"],
      },
      {
        eyebrow: "Cambridge IGCSE (0530)",
        title: "Cambridge IGCSE: the four papers (2025 to 2027)",
        text: "There are four papers. Listening takes about 50 minutes on paper and Reading takes 1 hour. Speaking takes about 10 minutes after 10 minutes of preparation, and has a role play and two topic conversations. Writing takes 1 hour. Dictionaries are not allowed, and written answers must be in Spanish.",
        sources: ["cambridge0530"],
      },
      {
        eyebrow: "Cambridge IGCSE (0530)",
        title: "Cambridge IGCSE: exam series and the 2028 syllabus",
        text: "Exams are held in June and November, with a March series in India. A revised syllabus applies to exams from 2028. In it, the Listening paper can be taken on screen or on paper, and the Reading paper becomes all multiple-choice.",
        sources: ["cambridge0530", "cambridge0530New"],
      },
      {
        eyebrow: "OxfordAQA (9269)",
        title: "OxfordAQA: who it is for and the themes",
        text: "It is written for international schools outside the UK and has no set previous learning requirements, although schools may set their own. Its content is built around three themes: identity and culture; local, national, international and global areas of interest; and current and future study and employment.",
        sources: ["oxfordaqa9269", "oxfordaqa9269Spec"],
      },
      {
        eyebrow: "OxfordAQA (9269)",
        title: "OxfordAQA: the four papers",
        text: "There are four papers. Listening takes 50 minutes, including 5 minutes of reading time. Speaking takes 10 minutes after 10 minutes of supervised preparation, and has a photo card and a general conversation. Reading takes 1 hour 15 minutes and includes a translation from Spanish into English. Writing takes 1 hour 15 minutes and includes a translation from English into Spanish. Dictionaries are not allowed.",
        sources: ["oxfordaqa9269Spec"],
      },
      {
        eyebrow: "OxfordAQA (9269)",
        title: "OxfordAQA: grading and entry",
        text: "Graded from 9 (highest) to 1. All exams are sat at the end of the course, in May/June or November. Students are entered through an approved OxfordAQA centre, not through Españoria, so ask your child's school.",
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
        title: "All four skills get regular practice",
        text: "Listening, reading, writing and speaking each get regular practice, because each one is worth a quarter of the grade.",
      },
      {
        title: "Speaking practice that feels familiar",
        text: "Students rehearse the role play and topic conversations used in the Cambridge test. For OxfordAQA, they rehearse photo cards and conversation, including unexpected questions.",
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
        title: "A qualified teacher who knows what each board asks",
        text: "Astha holds the DELE C1 (an official Spanish diploma from Instituto Cervantes) and two teaching degrees (a B.Ed. and an M.Ed.), and has {teacher.yearsOfExperience} years of teaching experience. She teaches students of the IB, Cambridge, OxfordAQA and ICSE curricula, and plans each class around the skills the board assesses.",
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
      question: "What is IGCSE Spanish?",
      answer:
        "Cambridge IGCSE Spanish (0530) is a Spanish exam for students learning Spanish as a foreign language. Cambridge describes the IGCSE as the most popular international qualification for 14 to 16 year olds, although other ages can take it. It is graded A* (highest) to G and tests listening, speaking, reading and writing, each worth 25%.",
    },
    {
      question: "What is the difference between Cambridge IGCSE Spanish and OxfordAQA International GCSE Spanish?",
      answer:
        "They differ mainly in grading and in the speaking test. Cambridge IGCSE Spanish (0530) is graded A* (highest) to G, and its speaking test has a role play and two topic conversations. OxfordAQA International GCSE Spanish (9269) is graded 9 (highest) to 1, its speaking test has a photo card and a general conversation, and it also includes translation in both directions. Both test listening, speaking, reading and writing, with each skill worth 25%.",
    },
    {
      question: "How do I know which exam my child is taking?",
      answer:
        "Ask your child's school. The code is 0530 for Cambridge IGCSE Spanish (Foreign Language) and 9269 for OxfordAQA International GCSE Spanish. If your child's school uses a different code, tell us when you enquire.",
    },
    {
      question: "How many guided learning hours does IGCSE Spanish involve?",
      answer:
        "Cambridge designs its IGCSE syllabuses around about 130 guided learning hours (hours of study guided by a teacher) for each subject, and OxfordAQA gives 120 to 140 guided learning hours for its International GCSE. Both boards say these figures are guidance only. The hours a student needs vary with the school and with their earlier experience of Spanish.",
    },
    {
      question: "Are dictionaries allowed in the exam?",
      answer:
        "No. Dictionaries are not allowed in either exam, so students need to know the words and patterns themselves. That is why our classes focus on understanding how Spanish works and remembering it, not on looking words up.",
    },
    {
      question: "How can my child prepare for IGCSE Spanish?",
      answer:
        "Practise all four skills regularly, because each is worth 25% of the grade. Learn how Spanish works instead of only memorising words, because dictionaries are not allowed. For OxfordAQA, also practise translating in both directions. In our live online classes, Astha plans this practice around the format of each paper.",
    },
    {
      question: "Who conducts the speaking test?",
      answer:
        "Your child's teacher or an examiner conducts it, not us. For Cambridge IGCSE, they also mark it, and Cambridge then checks (moderates) the marking. For OxfordAQA, the teacher records the test and OxfordAQA marks it. We help your child prepare for it.",
    },
    {
      question: "Do you enter students for the exam?",
      answer:
        "No. Españoria prepares students for the exam but does not enter them. Entry goes through an exam centre; for OxfordAQA it must be an approved OxfordAQA centre, so ask your child's school.",
    },
    {
      question: "Do you use past exam papers?",
      answer:
        "No. We build practice around the format of each paper, and we never use or predict real exam material. Nobody can honestly guarantee a grade, but we can make sure students practise the right skills.",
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
    text: "Tell us which exam your child is taking and their level, and we will suggest the right way to start.",
    primary: { label: "Book a free trial class", href: contactPath },
  },
  labels: labels("IGCSE Spanish"),
};

// ─────────────────────────────────────────────────────────────────────────────
// ICSE Spanish
//
// Written from CISCE's own documents: the ICSE Year 2027 Regulations and the
// Modern Foreign Languages Group-I booklets for the Year 2027 and Year 2028
// examinations (see references.ts). The Spanish syllabus differs between those
// two booklets, so the page presents both and says so. Only Spanish (36), the
// Group I Second Language syllabus, is described; the Group II and Group III
// booklets are mentioned but not summarised. The CISCE site could not be read
// from here, so the copies hosted elsewhere are cited as copies.
//
// Things the documents do NOT say, and which must not be added: marks for each
// section of the Year 2027 paper; that Creative Writing was "dropped" in Year
// 2028 (the 2028 text just does not mention it); which class sits which exam
// year; any equivalence between ICSE Spanish and the DELE; exam dates.
// ─────────────────────────────────────────────────────────────────────────────

const icse: LandingPageContent = {
  id: "icse",
  path: "/icse-spanish-classes",
  shortName: "ICSE Spanish classes",
  seo: {
    title: "ICSE Spanish Classes & Tuition Online in India",
    description:
      "Live online ICSE Spanish classes and tuition in India, with a free trial class. A plain-English guide to the CISCE Spanish syllabus for the 2027 and 2028 exams.",
    keywords: [
      "ICSE Spanish classes online",
      "ICSE Spanish tutor",
      "ICSE Spanish tutor India",
      "ICSE Spanish syllabus",
      "CISCE Spanish syllabus",
      "ICSE Class 10 Spanish",
      "ICSE Spanish (36)",
      "Spanish as a second language ICSE",
    ],
    shareImage: {
      title: "ICSE Spanish classes online",
      subtitle: "CISCE · Classes IX and X",
      alt: "ICSE Spanish classes online by Espanoria Learning",
    },
  },
  hero: {
    eyebrow: "_Español para el ICSE_",
    title: "ICSE Spanish classes online",
    lead: "Live online Spanish classes and tuition in India for students who take Spanish for the ICSE, the CISCE examination at the end of Class X. Every class is planned around the skills the syllabus assesses.",
  },
  explainerButton: "How ICSE Spanish works",
  overview: {
    title: "ICSE Spanish in plain words",
    paragraphs: [
      "The Council for the Indian School Certificate Examinations (CISCE) conducts the ICSE (Indian Certificate of Secondary Education), the examination students take at the end of Class X, after the two-year course of Classes IX and X. Spanish is one of the Modern Foreign Languages that CISCE lists under Group I, the compulsory group of ICSE subjects (English, a Second Language, and History, Civics and Geography). Spanish can be taken as that Second Language. The written paper lasts three hours and carries 80 marks, with a further 20 marks of internal assessment that the school conducts and records.",
      "CISCE publishes a separate syllabus booklet for each examination year, and the Spanish syllabus changed between the Year 2027 and Year 2028 booklets, so check which one applies to your child. The exam is taken through your child's school, which enters its own candidates; Españoria does not enter students. Astha Sachdeva, the founder of Españoria Learning, teaches every class herself, live online. You can choose one-to-one lessons or a small group of up to 6 students.",
    ],
    asideTitle: "At a glance",
    aside: [
      "Spanish (36), a Second Language option in Group I",
      "One three-hour paper (80 marks) plus 20 marks of internal assessment",
      "The syllabus changed between the Year 2027 and Year 2028 booklets",
      "Entered through your child's school, not through Españoria",
      "Live online, one-to-one or in small groups",
      "A free trial class before you start",
    ],
  },
  explainer: {
    eyebrow: "_El examen_",
    title: "How the ICSE Spanish exam works",
    intro:
      "A short guide based on CISCE's own syllabus booklets for the Year 2027 and Year 2028 examinations. CISCE updates its syllabuses, so ask your child's school which examination year applies.",
    columns: 3,
    items: [
      {
        eyebrow: "Both syllabus versions",
        title: "Where Spanish sits, and who enters your child",
        text: "In both booklets, Spanish (36) appears under Group I. The Year 2027 regulations list Spanish among the foreign languages a school can offer as a Second Language, provided the school has the required infrastructure and experienced teachers or resource persons. They also say that candidates are entered only by the school they attend, and that private candidates are not permitted.",
        sources: ["cisceRegs2027", "cisceSpanish2027", "cisceSpanish2028"],
      },
      {
        eyebrow: "Year 2027 syllabus",
        title: "Year 2027: the written paper",
        text: "One paper of three hours carries 80 marks. It has five sections: a short composition in Spanish; a formal or informal letter, where the layout is part of the assessment; comprehension of an unseen passage of about 150 words, answered in Spanish; grammar, tested through vocabulary, syntax and idiom; and translation and/or dialogue writing, with a passage from Spanish into English, a passage from English into Spanish, and a dialogue of around 150 words. The syllabus text does not state marks for each section.",
        sources: ["cisceSpanish2027"],
      },
      {
        eyebrow: "Year 2027 syllabus",
        title: "Year 2027: internal assessment",
        text: "Schools assess listening, speaking and creative writing for 20 marks: listening 5, speaking 5 and creative writing 10. Class IX has three assessments in the year and Class X has two. For listening, a passage of about 300 words is read aloud twice. For speaking, a candidate gives an oral presentation of about two minutes, followed by about three minutes of discussion. The subject teacher and an external examiner each assess the candidate and give 10 of the 20 marks.",
        sources: ["cisceSpanish2027"],
      },
      {
        eyebrow: "Year 2028 syllabus",
        title: "Year 2028: the written paper",
        text: "It is still one paper of three hours and 80 marks, but the sections are different. Composition is 15 marks (about 100 to 120 words in Spanish). Email writing is 15 marks (80 to 100 words, informal or semi-formal). Comprehension is 30 marks (3 to 4 reading tasks on short texts about daily life). Grammar is 20 marks (short, focused tasks on accuracy and range).",
        sources: ["cisceSpanish2028"],
      },
      {
        eyebrow: "Year 2028 syllabus",
        title: "Year 2028: internal assessment",
        text: "Internal assessment is still 20 marks, but it covers listening and speaking only, 10 marks each. Classes IX and X each have four assessments in the year, and the fourth one in Class X is done by an External Examiner at the end of the year. The speaking test has three tasks and lasts 6 to 8 minutes per candidate. For listening, 2 to 3 short audio clips of 1 to 2 minutes may be used, each played twice.",
        sources: ["cisceSpanish2028"],
      },
      {
        eyebrow: "Both syllabus versions",
        title: "Topics and grammar",
        text: "Both booklets list topics to build into the lessons. In Year 2027 they are Myself; Holiday Time & Travel; and Work & Lifestyle, and they can be covered from any book used for teaching. In Year 2028 they are Identity & Culture; Holidays, Tourism & Travel; Health, Education & Technology; and The World Around. Each booklet has its own grammar list. Year 2027 names, among other things, the gender of nouns, _ser_ and _estar_, _por_ and _para_, and the present subjunctive. Year 2028 names, among other things, the present tense, three past tenses (_pretérito perfecto_, _pretérito indefinido_ and _pretérito imperfecto_), verbs like _gustar_, and _ir a_ + infinitive for the immediate future.",
        sources: ["cisceSpanish2027", "cisceSpanish2028"],
      },
    ],
  },
  help: {
    eyebrow: "_Cómo te ayudamos_",
    title: "How our classes help ICSE students",
    columns: 3,
    items: [
      {
        title: "All four skills get regular practice",
        text: "Both syllabus versions aim to develop listening, speaking, reading and writing, so each of the four skills gets regular practice.",
      },
      {
        title: "Speaking from the first class",
        text: "Students speak Spanish from day one. Mistakes are welcome: they are how everyone learns, and nobody is put on the spot.",
      },
      {
        title: "Practice for the school's internal assessments",
        text: "Your child's school runs the internal assessments, not us. In class, students practise listening to Spanish and speaking it, which both syllabus versions assess, and writing in Spanish, which the Year 2027 version also assesses as creative writing.",
      },
      {
        title: "Understanding, not just memorising",
        text: "We teach how Spanish works, with its sounds, patterns and structure, so students can build their own sentences. That helps in the composition and the letter or email, where students write their own Spanish, and in the grammar section, where they apply the patterns they have learned.",
      },
      {
        title: "A qualified teacher who knows what each board asks",
        text: "Astha holds the DELE C1 (an official Spanish diploma from Instituto Cervantes) and two teaching degrees (a B.Ed. and an M.Ed.), and has {teacher.yearsOfExperience} years of teaching experience. She teaches students of the IB, Cambridge, OxfordAQA and ICSE curricula, and plans each class around the skills the board assesses.",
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
      question: "What is ICSE Spanish?",
      answer:
        "Spanish (36) is one of the Modern Foreign Languages that CISCE lists under Group I of the ICSE (the compulsory group: English, a Second Language, and History, Civics and Geography), where it can be taken as a Second Language. There is one written paper of three hours carrying 80 marks, plus 20 marks of internal assessment that the school conducts. The Class X paper is set on the entire syllabus.",
    },
    {
      question: "Which version of the syllabus does my child follow?",
      answer:
        "CISCE publishes a syllabus booklet for each examination year, and its Year 2027 regulations make it mandatory for Heads of Schools to ensure that registered candidates download the Regulations and Syllabuses for the year of the examination in which they are appearing. The Spanish syllabus changed between the Year 2027 and Year 2028 booklets, so ask your child's school which examination year applies. This page covers only the Year 2027 and Year 2028 Spanish (36) syllabuses, so for any other year, check the CISCE booklet for that year.",
    },
    {
      question: "What changed between the Year 2027 and Year 2028 Spanish syllabus?",
      answer:
        "The Year 2028 booklet (January 2026) gives marks for four written sections: composition 15, email writing 15, comprehension 30 and grammar 20. The Year 2027 text lists five sections (composition, letter, comprehension, grammar, and translation and/or dialogue writing) without marks for each. Internal assessment is listening 5, speaking 5 and creative writing 10 in the Year 2027 booklet, and listening 10 and speaking 10 in the Year 2028 booklet. The topics and grammar lists differ too.",
    },
    {
      question: "How are the 80 marks divided?",
      answer:
        "It depends on the year. The Year 2028 booklet gives composition 15, email writing 15, comprehension 30 and grammar 20, which add up to 80. The Year 2027 text does not state marks for each section. The 20 internal marks are separate.",
    },
    {
      question: "Can my child take ICSE Spanish if their school does not teach it?",
      answer:
        "ICSE Spanish has to be taken through your child's school. CISCE's Year 2027 regulations say that candidates are entered only by the school they attend, that private candidates are not permitted, and that a school may not enter candidates for a subject it makes no provision to teach. A foreign language can be offered only if the school has the required infrastructure and experienced teachers or resource persons. So ask your child's school first. Españoria cannot enter students.",
    },
    {
      question: "Can my child start ICSE Spanish in Class X, or switch to it after Class IX has begun?",
      answer:
        "CISCE's Year 2027 regulations say that candidates cannot opt in Class X for a subject unless they were registered for it and studied it in Class IX. They also say that subject changes are not permitted after 15 September of the year of registration in Class IX. Rules can change from year to year, so ask your child's school, and check CISCE's regulations for your child's examination year.",
    },
    {
      question: "Who conducts the internal assessments?",
      answer:
        "Your child's school does, not us. In the Year 2027 text, the subject teacher and an external examiner each assess the candidate and give 10 of the 20 marks, and the external examiner may be a teacher nominated by the school's Head who does not teach the language in that class. In the Year 2028 text, the Subject Teacher or a teacher nominated by the Head assesses all but the last Class X assessment, which an External Examiner does. We help your child prepare.",
    },
    {
      question: "What level of Spanish does the ICSE course aim for?",
      answer:
        "The Year 2028 booklet describes what learners can do at the end of the course as competencies at level A2 of the CEFR (the Common European Framework of Reference for Languages). The Year 2027 text does not name a CEFR level. The free trial class shows Astha your child's level (A1, A2, B1 or B2), so lessons begin in the right place.",
    },
    {
      question: "Is Spanish offered in Group II or Group III as well?",
      answer:
        "ICSE subjects are arranged in three groups. CISCE's Year 2027 Modern Foreign Languages booklets for Group II and Group III also list Spanish. This page describes Spanish (36), the Group I Second Language syllabus. If your child's school offers Spanish in another group, ask which syllabus applies, and tell us when you enquire.",
    },
    {
      question: "How can my child prepare for ICSE Spanish?",
      answer:
        "Practise all four skills regularly, because the syllabus aims to develop listening, speaking, reading and writing. Learn how Spanish works instead of only memorising words, so your child can write their own compositions, letters or emails. Speak Spanish as often as possible, because the internal assessments in both booklets test listening and speaking (the Year 2027 booklet also tests creative writing). In our live online classes, Astha plans this practice around what the syllabus assesses.",
    },
    {
      question: "Do you enter students for the exam?",
      answer:
        "No. Españoria prepares students for ICSE Spanish but does not enter them. The school enters its own candidates, so ask your child's school.",
    },
    {
      question: "Do you use past exam papers?",
      answer:
        "No. We build practice around the format of the written paper, and we never use or predict real exam material. Nobody can honestly guarantee a grade, but we can make sure students practise the right skills.",
    },
    languageFaq,
    feesFaq,
    trialFaq,
  ],
  sources: {
    title: "Sources",
    intro:
      "The exam facts above come from CISCE's own documents: the ICSE Year 2027 Regulations, the Modern Foreign Languages Group-I booklets for the Year 2027 and Year 2028 examinations, and the Year 2027 Group-II and Group-III booklets, which are the basis for saying that those groups also list Spanish. We could read them only as copies hosted on other websites, so please check the original on the CISCE website for the version your child's school uses.",
    ids: ["cisceRegs2027", "cisceSpanish2027", "cisceSpanish2028", "cisceMflGroup2Y2027", "cisceMflGroup3Y2027"],
  },
  cta: {
    eyebrow: "_¡Empecemos!_",
    title: "Find the right ICSE Spanish class for your child",
    text: "Tell us your child's class and the exam year their school confirms, and we will suggest the right way to start.",
    primary: { label: "Book a free trial class", href: contactPath },
  },
  labels: labels("ICSE Spanish"),
};

// ─────────────────────────────────────────────────────────────────────────────
// CBSE Spanish
// ─────────────────────────────────────────────────────────────────────────────

const cbse: LandingPageContent = {
  id: "cbse",
  path: "/cbse-spanish-classes",
  shortName: "Spanish classes for IB, CBSE, IGCSE, ICSE and OxfordAQA",
  seo: {
    title: "CBSE Spanish Third Language: Rules and Classes",
    description:
      "Can Spanish be your child's CBSE third language? A plain-English guide to the July 2026 circular and the Code 096 syllabus, plus live online Spanish classes.",
    keywords: [
      "CBSE Spanish third language",
      "Spanish as third language CBSE",
      "CBSE three language policy Spanish",
      "CBSE Spanish syllabus",
      "CBSE Spanish code 096",
      "CBSE Class 9 Spanish",
      "CBSE Class 10 Spanish",
      "CBSE R3 language Spanish",
      "CBSE Spanish classes online",
      "Spanish classes online India",
    ],
    shareImage: {
      title: "Online Spanish classes and the CBSE rules",
      subtitle: "An independent guide · Three-language scheme",
      alt: "Online Spanish classes and the CBSE rules, by Espanoria Learning",
    },
  },
  hero: {
    eyebrow: "_Español en el CBSE_",
    title: "Online Spanish classes and the CBSE rules",
    lead: "Under CBSE's July 2026 circular, Spanish can be a student's third language (R3) provided the other two are Bhartiya Bhashas (Indian languages such as Hindi or Tamil), with some relaxations and exemptions. Below: the rules class by class, and our live online Spanish classes in India for school students.",
  },
  explainerButton: "Spanish and the CBSE rules",
  overview: {
    title: "Spanish as a third language in CBSE, in plain words",
    paragraphs: [
      "The Central Board of Secondary Education (CBSE) is an autonomous organisation under the Ministry of Education, Government of India. In its circular of 10 July 2026 (Acad-49/2026), CBSE set out a three-language scheme for schools from the 2026-27 session. Two of the three languages must be Bhartiya Bhashas, which CBSE calls native Indian languages, such as Hindi, Tamil or Sanskrit. Here, native means native to India, not necessarily your child's mother tongue. A non-native language can be the third language, called R3, provided that the other two are Bhartiya Bhashas. The circular lists English, French, German, Arabic and Spanish as examples of non-native languages, and it also gives some relaxations and exemptions.",
      "CBSE also publishes a Spanish syllabus (subject code 096) for Classes IX and X (Classes 9 and 10). Which languages your child studies at school, and in which combination, depends on the school and on CBSE's circulars, so ask your school first. The circular is about the languages a school teaches. It does not mention classes outside school, and classes outside school do not change what your child's school requires. Españoria is an independent provider. It is not affiliated with, authorised or endorsed by CBSE, and it does not enter students for any exam. Astha Sachdeva, the founder of Españoria Learning, teaches every class herself, live online. You can choose one-to-one lessons or a small group of up to 6 students.",
    ],
    asideTitle: "At a glance",
    aside: [
      "Circular Acad-49/2026 (10 July 2026): three languages, at least two of them Bhartiya Bhashas",
      "Spanish is one of the circular's examples of a non-native language",
      "A non-native language can be the third language (R3), provided the other two are Bhartiya Bhashas, with some relaxations and exemptions",
      "CBSE publishes a Spanish syllabus (code 096) for Classes IX and X",
      "Your child's school decides what it offers",
      "Live online classes, one-to-one or in small groups",
      "A free trial class before you start",
    ],
  },
  explainer: {
    eyebrow: "_Las reglas_",
    title: "What CBSE says about Spanish",
    intro:
      "A short guide based on CBSE's own documents. It is general information, not school or legal advice. Rules can change, so ask your child's school how they apply in 2026-27.",
    columns: 3,
    items: [
      {
        eyebrow: "The three-language scheme",
        title: "The rule",
        text: "From 2026-27, the scheme asks for three languages (Class X in 2026-27 is not affected), and at least two of them must be Bhartiya Bhashas. A non-native language can be the third language (R3), provided the other two are Bhartiya Bhashas. The circular's examples of Bhartiya Bhashas include Hindi, Sanskrit, Tamil, Telugu, Kannada, Malayalam, Marathi, Bengali, Punjabi, Gujarati, Odia and Assamese. Its examples of non-native languages include English, French, German, Arabic and Spanish. The next cards explain the relaxations and exemptions.",
        sources: ["cbseCircular2026"],
      },
      {
        eyebrow: "By class, in 2026-27",
        title: "Who is affected",
        text: "Class X (Class 10): no change. Students continue with two languages, and no third language is required. Class IX (Class 9): every student studies three languages, continuing the combination they studied in Class VIII. At least two must be Bhartiya Bhashas, subject to the relaxation and exemptions below, and one of the three is R3. Classes VII and VIII (Classes 7 and 8): students will study three languages in Classes IX and X, two of them Bhartiya Bhashas. Class VI (Class 6) and later batches: two of the three languages are Bhartiya Bhashas.",
        sources: ["cbseCircular2026"],
      },
      {
        eyebrow: "A relaxation in 2026-27",
        title: "Two non-native languages already",
        text: "A student who is in Class IX in 2026-27 and already studies two non-native languages (the circular's example is English and French) may continue with them, and must add one Bhartiya Bhasha as the third language (R3). Students who are in Classes VII and VIII in 2026-27 and have already selected and started studying two non-native languages need to study one Bhartiya Bhasha and continue it until Class X.",
        sources: ["cbseCircular2026"],
      },
      {
        eyebrow: "Assessment",
        title: "How the third language is assessed",
        text: "For students who are in Classes IX, VII and VIII in 2026-27, the school assesses R3 through internal, school-based assessment only, and there is no CBSE Board examination in R3 when they reach Class X. They must still clear R3 in the school-based assessment in Class X to receive the Secondary School Examination pass certificate. A Class IX student who does not qualify in R3 is still promoted to Class X, but must clear the Class IX R3 assessment there. For students who are in Class VI in 2026-27, and later batches, the circular says they will take the Board examination of R3 when they reach Class X.",
        sources: ["cbseCircular2026"],
      },
      {
        eyebrow: "Exemptions",
        title: "Who is exempt",
        text: "The circular lists three exempted categories: children with special needs (relaxations and exemptions as per the RPwD Act, 2016), schools outside India (full exemption from a native Indian language as the third language), and foreign students returning to India (also exempt from studying a native Indian language as the third language). The circular does not say who counts as a foreign student returning to India, so ask your school. Separately, if parents or guardians move to another state, the student may continue in Class IX with the combination of languages they chose as R3 in the Middle Stage (Classes VI to VIII).",
        sources: ["cbseCircular2026"],
      },
      {
        eyebrow: "What schools may offer",
        title: "Spanish as a school's choice",
        text: "CBSE's 2026-27 curriculum document says that schools may choose any language from CBSE's list of subjects, which includes Spanish, provided that at least two of the three languages (R1, R2 and R3) are native Indian languages. It also says that schools may offer a foreign language as part of the three-language formula along with two native Indian languages, or as a fourth additional language.",
        sources: ["cbseCurriculum2026"],
      },
      {
        eyebrow: "CBSE Spanish syllabus (code 096)",
        title: "What the syllabus aims for",
        text: "CBSE's Spanish syllabus for Classes IX and X (2026-27 edition) introduces the basic elements of the Spanish language and culture. It aims to develop receptive, productive and interactive skills, so that students can respond in a defined range of everyday situations at a basic level, and it says that speaking and listening are assessed as part of practical learning. Each class has four parts: reading, writing, applied grammar, and culture, civilisation and literature.",
        sources: ["cbseSpanish2026"],
      },
      {
        eyebrow: "CBSE Spanish syllabus (code 096)",
        title: "Class IX and Class X",
        text: "Class IX asks students to read and understand short everyday texts, write short compositions and dialogues, and learn a grammar list that includes personal pronouns, regular _-ar_, _-er_ and _-ir_ verbs, _ser_ and _estar_, and _tener_ and _hacer_, and ends with an introduction to the _pretérito indefinido_. Class X strengthens these basics. Students read simple texts, follow the argument and pick out key points, write short compositions on everyday life, such as family, friends, festivals and the city, and study more grammar, including the reflexive and impersonal _se_, _por_ and _para_, three past tenses (_pretérito perfecto_, _pretérito indefinido_ and _pretérito imperfecto_), object pronouns, an idea of the subjunctive, and the simple conditional. Both classes ask for elementary familiarity with the culture of Spain and Latin American countries, and with selected authors from Spanish-speaking countries.",
        sources: ["cbseSpanish2026"],
      },
      {
        eyebrow: "CBSE Spanish syllabus (code 096)",
        title: "The exam structure in the syllabus",
        text: "The syllabus gives a written paper of 80 marks for Classes IX and X in four sections: reading comprehension 15 marks, written expression 15, applied grammar 35, and culture, civilisation and literature 15. Internal assessment carries 20 marks: periodic tests 10, notebook 5, and a subject enrichment activity 5 that covers listening and speaking. All questions and answers are in Spanish. CBSE's 2026-27 curriculum document also lists Spanish with 80 marks for the written paper and 20 for internal assessment. The syllabus does not mention R3 or the three-language scheme, and the circular says the school alone assesses R3 for students in Classes IX, VII and VIII in 2026-27, so ask your school how Spanish is assessed.",
        sources: ["cbseSpanish2026", "cbseCurriculum2026"],
      },
    ],
  },
  help: {
    eyebrow: "_Cómo te ayudamos_",
    title: "How our classes can help your child",
    columns: 3,
    items: [
      {
        title: "Class days agreed with you",
        text: "Class days are customised for each student, and finalised in a conversation between parents and Astha.",
      },
      {
        title: "Speaking from the first class",
        text: "Students speak Spanish from day one. Mistakes are welcome: they are how everyone learns, and nobody is put on the spot.",
      },
      {
        title: "Understanding, not just memorising",
        text: "We teach how Spanish works, with its sounds, patterns and structure, so students can build their own sentences and use the verbs and patterns they have learned.",
      },
      {
        title: "Your school stays in charge",
        text: "Your child's school decides which languages it offers and runs the school-based assessments, within CBSE's rules, and we do not replace that. We teach Spanish in live classes, one-to-one or in small groups.",
      },
      {
        title: "A qualified, specialist teacher",
        text: "Astha holds the DELE C1 from Instituto Cervantes, a B.Ed. and an M.Ed., has {teacher.yearsOfExperience} years of teaching experience, and has taught Spanish full-time at an IB school.",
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
      question: "Can my child study Spanish as the third language in CBSE?",
      answer:
        "Under CBSE's circular Acad-49/2026 (10 July 2026), a non-native language can be a student's third language (R3), provided that the other two languages are Bhartiya Bhashas. The circular lists Spanish among its examples of non-native languages, and CBSE's list of subjects includes Spanish. The circular gives a relaxation to students who are in Classes VII to IX in 2026-27 and already study two non-native languages: they add one Bhartiya Bhasha. It also gives exemptions, for example to CBSE schools outside India and to foreign students returning to India. Whether your child's school offers Spanish, and in which combination of languages, is for the school to confirm.",
    },
    {
      question: "My child studies English and Hindi. Can Spanish be the third language?",
      answer:
        "The circular's example for a student who studies one Bhartiya Bhasha and one non-native language (Tamil and English) says that they can choose any Bhartiya Bhasha as the third language (R3). It does not give Spanish as an R3 option in that example. CBSE's 2026-27 curriculum document says that schools may also offer a foreign language as a fourth additional language. Ask your school what it offers.",
    },
    {
      question: "Is Spanish a Bhartiya Bhasha?",
      answer:
        "No. The circular lists Spanish among its examples of non-native languages, which include English, French, German and Arabic. Its examples of Bhartiya Bhashas include Hindi, Sanskrit, Tamil, Telugu, Kannada, Malayalam, Marathi, Bengali, Punjabi, Gujarati, Odia and Assamese.",
    },
    {
      question: "Does the three-language scheme apply to my child in Class X (Class 10) in 2026-27?",
      answer:
        "The circular says there is no change for students in Class X during 2026-27. They continue with the old system of two languages, and no third language is required for that batch.",
    },
    {
      question: "Will CBSE hold a Board exam in the third language?",
      answer:
        "For students who are in Classes IX, VII and VIII in 2026-27, the school assesses R3 through internal, school-based assessment only, and there is no CBSE Board examination in R3 when they reach Class X. They must still clear R3 in the school-based assessment to receive the pass certificate. The circular says that students who are in Class VI in 2026-27, and later batches, will take the Board examination of R3 when they reach Class X.",
    },
    {
      question: "What happens if my child does not qualify in the third language?",
      answer:
        "The circular says that a Class IX student who does not qualify in the school-based assessment of R3 is still promoted to Class X, but must clear the Class IX R3 assessment while studying in Class X. Students who are unable to qualify in R3 in Class X are reassessed by their school before the Class X result is declared. Students need to clear R3 to receive the CBSE Secondary School Examination pass certificate.",
    },
    {
      question: "Does CBSE have a Spanish syllabus? What is Code 096?",
      answer:
        "Yes. CBSE publishes a Spanish syllabus (subject code 096) for Classes IX and X. The 2026-27 edition says that the course introduces the basic elements of the Spanish language and culture, so that students can respond in everyday situations at a basic level, and it has four parts: reading, writing, applied grammar, and culture, civilisation and literature. It names the Aula Internacional textbooks (levels 1 and 2), from the publisher Difusión, as its prescribed books, and says that relevant chapters may be used. The syllabus does not mention the July 2026 circular, so ask your school which books it uses, and how Spanish is offered and assessed for your child in 2026-27.",
    },
    {
      question: "How is the Spanish paper structured in the CBSE syllabus?",
      answer:
        "In the syllabus, the written paper for Classes IX and X carries 80 marks in four sections: reading comprehension 15, written expression 15, applied grammar 35, and culture, civilisation and literature 15. Internal assessment carries 20 marks: periodic tests 10, notebook 5, and a subject enrichment activity 5 that covers listening and speaking. All questions and answers are in Spanish. The syllabus does not mention R3 or the three-language scheme, so ask your school how Spanish is assessed for your child in 2026-27, especially if it is taught as the third language.",
    },
    {
      question: "Can my child learn Spanish outside school with Españoria?",
      answer:
        "Yes. Españoria teaches live online Spanish classes outside school, one-to-one or in small groups. Classes with us are separate from school: they do not change which languages your child's school requires, or how it assesses them. Tell us your child's class and what your school's Spanish course covers, and Astha will tell you honestly whether our lessons fit.",
    },
    {
      question: "Do you enter students for CBSE exams?",
      answer:
        "No. Españoria is not an exam centre and does not enter students for any exam. Ask your child's school how Spanish is assessed. We never use or predict real exam material, and nobody can honestly guarantee a grade.",
    },
    {
      question: "Is Españoria connected to CBSE?",
      answer:
        "No. Españoria Learning is an independent provider and is not affiliated with, authorised or endorsed by CBSE. CBSE's name is used only to say which board this page is about.",
    },
    languageFaq,
    feesFaq,
    trialFaq,
  ],
  sources: {
    title: "Sources",
    intro:
      "The CBSE facts above come from three CBSE documents: Circular Acad-49/2026 (10 July 2026) on the three-language scheme, the Spanish (Code 096) syllabus for Classes IX and X, 2026-27 edition, and the Introduction to the Secondary Curriculum, Part 1 (2026-27). CBSE can change its rules, so please check CBSE's website for the current versions, and ask your child's school how they apply.",
    ids: ["cbseCircular2026", "cbseSpanish2026", "cbseCurriculum2026"],
  },
  cta: {
    eyebrow: "_¡Empecemos!_",
    title: "Find the right Spanish class for your child",
    text: "Tell us your child's class and what their school offers, and we will suggest the right way to start.",
    primary: { label: "Book a free trial class", href: contactPath },
  },
  labels: labels("Spanish and CBSE"),
};

// ─────────────────────────────────────────────────────────────────────────────
// DELE preparation
// ─────────────────────────────────────────────────────────────────────────────
const dele: LandingPageContent = {
  id: "dele",
  path: "/dele-exam-preparation",
  shortName: "DELE exam preparation",
  seo: {
    title: "DELE Exam Preparation Online India (14+)",
    description:
      "Live online DELE preparation in India for ages 14+, one-to-one or in small groups, with a teacher who holds the DELE C1. Book a free trial class.",
    keywords: [
      "DELE preparation online",
      "DELE preparation India",
      "DELE exam coaching",
      "DELE Escolar preparation",
      "DELE A2 B1 preparation",
      "DELE Spanish diploma online classes",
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
    lead: "Live online DELE preparation in India for students aged 14 and above. The DELE diplomas are the official Spanish qualifications from Instituto Cervantes. Your child's teacher, Astha Sachdeva, holds the DELE C1 and B1 herself.",
  },
  explainerButton: "How the DELE works",
  overview: {
    title: "What is the DELE?",
    paragraphs: [
      "The DELE (Diplomas de Español como Lengua Extranjera, meaning Diplomas of Spanish as a Foreign Language) are the official Spanish-language qualifications issued by Instituto Cervantes on behalf of Spain's Ministry of Education, Vocational Training and Sports. They are internationally recognised and, once earned, they do not expire. In Spain, the law accepts a DELE diploma as proof of Spanish for any study or work that asks for that level.",
      "The DELE is a Spanish-language diploma. It is not the D.El.Ed (Diploma in Elementary Education), the Indian teacher-education diploma, which is a different qualification.",
    ],
    asideTitle: "At a glance",
    aside: [
      "Six levels, from A1 to C2",
      "DELE Escolar for school students aged 11 to 17",
      "Written and oral parts",
      "Our preparation classes are for students aged 14 and above",
      "Our classes are live online, one-to-one or in small groups",
    ],
  },
  explainer: {
    eyebrow: "_El examen_",
    title: "How the DELE works",
    intro:
      "A short guide written by Españoria from information published by Instituto Cervantes and Spain's Ministry of Education. For dates, centres and registration, always check the official Instituto Cervantes exams website, linked under Sources below.",
    columns: 3,
    items: [
      {
        title: "Six levels",
        text: "The DELE follows the Common European Framework of Reference (CEFR), the widely used international scale for language levels. There is a diploma at each of its six levels: A1, A2, B1, B2, C1 and C2.",
        sources: ["deleMinistry", "deleLaw"],
      },
      {
        title: "DELE Escolar",
        text: "A version of the exams for school students aged 11 to 17 when they enrol, including DELE A1 and DELE A2/B1.",
        sources: ["deleEscolar"],
      },
      {
        title: "Written and oral parts",
        text: "Every DELE exam has written and oral parts, and candidates are told the venue, dates and times of both before the exam. The exam criteria and grading scales are published in the official DELE exam guide on the Instituto Cervantes exams website.",
        sources: ["deleTerms"],
      },
      {
        title: "When and where",
        text: "The exams are held several times a year at more than 1,000 centres worldwide, including Instituto Cervantes centres and other authorised centres. Dates, centres and registration are on the official Instituto Cervantes exams website, linked under Sources below.",
        sources: ["dele", "deleMinistry", "deleLaw", "deleTerms"],
      },
      {
        title: "Registering",
        text: "Parents, tutors or legal representatives register students who are minors, through Instituto Cervantes or an authorised exam centre. Españoria prepares students for the exam. We are not an exam centre, and we do not register students, run the exam or issue results or diplomas.",
        sources: ["deleTerms"],
      },
      {
        title: "If a student does not pass",
        text: "Under Instituto Cervantes' registration terms (2024), a student who does not pass registers again and sits every part of the exam again. A pass in one part is not carried over. Check the current terms when you register.",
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
        title: "A teacher who holds the DELE C1 and B1",
        text: "Astha earned the DELE C1 (2023) and the DELE B1 (2019) at Instituto Cervantes, New Delhi, so she has sat DELE exams herself.",
      },
      {
        title: "Monthly progress updates",
        text: "Every month, you hear about your child's progress in a parent–teacher meeting (PTM) and in conversations with Astha.",
      },
      {
        title: "A starting point that fits",
        text: "The free trial class shows Astha your child's level of Spanish (A1, A2, B1 or B2), so we can suggest which DELE level to aim for.",
      },
      {
        title: "The written and the oral parts",
        text: "Every DELE exam has a written part and an oral part, and preparation covers both. Classes are live, so students speak, ask questions and get feedback in the moment, not only practise on paper.",
      },
      {
        title: "Understanding, not just memorising",
        text: "We teach how Spanish works, with its sounds, patterns and structure, so students can build their own sentences and use the language in the exam.",
      },
      {
        title: "Honest about results",
        text: "Nobody can guarantee a pass, and we never promise one. We build real Spanish and make the exam format familiar. Españoria is an independent provider and is not affiliated with Instituto Cervantes.",
      },
    ],
  },
  facts: onlineFacts,
  faq: [
    {
      question: "What is the DELE exam?",
      answer:
        "The DELE is an official way to show how well a person knows Spanish: they sit an exam and earn a diploma. Its full name is Diplomas de Español como Lengua Extranjera, which means Diplomas of Spanish as a Foreign Language. The diplomas are issued by Instituto Cervantes on behalf of Spain's Ministry of Education. They cover six levels, A1 to C2, and they do not expire.",
    },
    {
      question: "Is the DELE the same as the D.El.Ed?",
      answer:
        "No. The DELE is a Spanish-language diploma from Instituto Cervantes. The D.El.Ed (Diploma in Elementary Education) is an Indian teacher-education diploma. It is a different qualification and is not a Spanish-language diploma.",
    },
    {
      question: "What are the DELE levels?",
      answer:
        "There are six DELE levels, following the CEFR (Common European Framework of Reference), an international scale for how well someone knows a language: A1, A2, B1, B2, C1 and C2. A1 is for beginners, A2 is elementary, B1 is intermediate and B2 is upper intermediate, and C1 and C2 are above that.",
    },
    {
      question: "What is DELE Escolar, and who can take it?",
      answer:
        "DELE Escolar is a version of the exams for school students aged 11 to 17 when they enrol, including DELE A1 and DELE A2/B1. Check the official Instituto Cervantes exams website for the levels available now.",
    },
    {
      question: "Which DELE level should my child take?",
      answer:
        "It depends on how much Spanish your child already knows. The free trial class shows us where your child is, and we can suggest a level to aim for. We teach Spanish from A1 to B2, so tell us which DELE level your child wants and we will say honestly whether we can prepare them.",
    },
    {
      question: "Can my child prepare for the DELE online?",
      answer:
        "Yes. Astha teaches DELE preparation live on {onlineClasses.platform}, one-to-one or in small groups, to students aged 14 and above. Lessons start from your child's level, cover both the written and the oral parts of the exam, and give feedback in the moment. The exam itself is registered for and taken through Instituto Cervantes or an authorised exam centre.",
    },
    {
      question: "Do we need a course before taking the DELE?",
      answer:
        "Not necessarily. Instituto Cervantes publishes sample exams and tips, so candidates can prepare on their own as well as with a teacher. Preparation is a choice: we help students build their Spanish and become familiar with the exam format.",
    },
    {
      question: "Does the DELE expire?",
      answer: "No. A DELE diploma does not expire once it has been earned.",
    },
    {
      question: "Where and when can my child take the exam?",
      answer:
        "The DELE is held several times a year at more than 1,000 centres worldwide, including Instituto Cervantes centres and other authorised centres. Current centres, dates and registration are on the official Instituto Cervantes exams website, linked under Sources below.",
    },
    {
      question: "Who registers my child for the exam?",
      answer:
        "Parents, tutors or legal representatives register students who are minors, through Instituto Cervantes or an authorised exam centre. Españoria prepares students for the exam. We are not an exam centre, and we do not register students, run the exam or issue results or diplomas.",
    },
    {
      question: "What happens if my child does not pass?",
      answer:
        "Under Instituto Cervantes' registration terms (2024), they register again and sit every part of the exam again. A pass in one part is not carried over to the next attempt. Check the current terms when you register.",
    },
    {
      question: "Do you prepare younger children for the DELE?",
      answer:
        "No. Our DELE preparation is for students aged 14 and above. Younger children can start with our regular live online Spanish classes, which begin at A1 (first steps), and look at the DELE later.",
    },
    languageFaq,
    feesFaq,
    trialFaq,
  ],
  sources: {
    title: "Sources",
    intro:
      "The facts about the exams come from Instituto Cervantes' website and its 2024 terms, from Spain's Ministry of Education, and from official Spanish legal texts (the Boletín Oficial del Estado). Always check the official Instituto Cervantes exams website for current dates, centres and registration. Españoria Learning is an independent provider and is not affiliated with Instituto Cervantes.",
    ids: ["dele", "deleMinistry", "deleLaw", "deleEscolar", "deleTerms"],
  },
  cta: {
    eyebrow: "_¡Empecemos!_",
    title: "Start preparing for the DELE",
    text: "Tell us your child's age, their Spanish so far and the DELE level they have in mind, and we will suggest the right way to start.",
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
  shortName: "Spanish classes for kids",
  seo: {
    title: "Spanish Classes for Kids Online in India",
    description:
      "Live online Spanish classes for kids in India. Children speak from the first lesson, one-to-one or in small groups of up to 6. Book a free trial class.",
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
      subtitle: "Real conversation, live, from the first lesson",
      alt: "Live online Spanish classes for kids by Espanoria Learning",
    },
  },
  hero: {
    eyebrow: "_Español para niños_",
    title: "Spanish classes for kids, online",
    lead: "Live online Spanish classes where children speak from the very first lesson, in a calm, warm classroom, one-to-one or in small groups, with a free trial class.",
  },
  explainerButton: "What a class feels like",
  overview: {
    title: "Live online Spanish classes for children in India",
    paragraphs: [
      "Españoria Learning teaches live online Spanish classes to school students across India. Your child speaks, listens and practises Spanish from the very first lesson. Every lesson is taught by Astha Sachdeva herself, a qualified Spanish teacher who holds the DELE C1, an official Spanish diploma from Instituto Cervantes.",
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
        text: "Children talk in pairs, small groups and real conversations from the first lesson, not just in prepared speeches.",
      },
      {
        title: "Culture that brings Spanish to life",
        text: "Lessons bring in music, stories, festivals and food from across the Spanish-speaking world.",
      },
      {
        title: "How Spanish works",
        text: "We also show children why Spanish works the way it does, such as how verbs change, so they can build sentences they have never seen.",
      },
      {
        title: "A calm, warm classroom",
        text: "Mistakes are a normal part of learning, and nobody is put on the spot.",
      },
      {
        title: "Little and often",
        text: "New material comes back at spaced intervals, in quick, low-pressure recall activities that strengthen memory.",
      },
      {
        title: "Beginners are welcome",
        text: "Complete beginners are welcome. Levels follow the Common European Framework of Reference (CEFR), a widely used international scale that runs from A1 (beginner) to B2 (upper intermediate), and the free trial class shows where your child should start.",
      },
    ],
  },
  evidence: {
    eyebrow: "_Por qué español_",
    title: "Why Spanish is a good language for children",
    intro:
      "What research says, in plain words. It describes what tends to be true for learners in general, not a promise for any one child or a result of our classes. Each card links to its source at the bottom of the page.",
    columns: 3,
    items: fromHome([
      "A head start for multilingual children",
      "A sharper sense of how language works",
      "Read it as it is written",
      "Sounds many Indian learners already know",
      "Many Spanish words look familiar",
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
        "Our online classes are for school students. Tell us your child's age and their Spanish so far, and we will suggest the right class. Our Summer Camp is for students aged {summerCamp.ages} and our Winter Camp for students aged {winterCamp.ages}.",
    },
    {
      question: "Does my child need to know any Spanish already?",
      answer: "No. Complete beginners are welcome. Levels start at A1, and the free trial class shows where to begin.",
    },
    {
      question: "Do online Spanish classes work for children?",
      answer:
        "They can, when the class is live and interactive. In our classes children speak, ask questions and get feedback in the moment, rather than watching passively. The free trial class lets your child find out before you decide.",
    },
    faqFromHome("Is online learning worth the screen time?"),
    faqFromHome("My child gets nervous about speaking. Will that be a problem?"),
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
    {
      question: "Can classes follow my child's school syllabus?",
      answer:
        "Yes. Lessons are planned around the skills each curriculum assesses: IB MYP and DP, Cambridge IGCSE, OxfordAQA and ICSE.",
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
        "Yes. The Summer Camp is for students aged {summerCamp.ages} and the Winter Camp for students aged {winterCamp.ages}, both in person and online. See the camp pages for the details.",
    },
  ],
  sources: {
    title: "Sources",
    intro: "The research behind the cards above, and where to read it.",
    ids: ["cenoz2003", "hirosh2018", "adesope2010", "bialystok2012", "seymour2003", "hualde2005", "lubliner2011", "fsi"],
  },
  cta: {
    eyebrow: "_¡Empecemos!_",
    title: "Let your child try a free trial class",
    text: "Tell us your child's age and their Spanish so far, and we will suggest the right way to start.",
    primary: { label: "Book a free trial class", href: contactPath },
  },
  labels: labels("Spanish for kids"),
};

// ─────────────────────────────────────────────────────────────────────────────
// Spanish classes in Gurugram
// ─────────────────────────────────────────────────────────────────────────────
/**
 * The owner confirmed on 2026-12-21 that Astha teaches Spanish in Gurugram.
 * The in-person camp venue is not stated anywhere on the site, so this page
 * does not name one either.
 */
const gurugram: LandingPageContent = {
  id: "gurugram",
  path: "/spanish-classes-gurugram",
  shortName: "Spanish classes in Gurgaon",
  seo: {
    title: "Spanish Classes in Gurgaon (Gurugram): Course & Tutor",
    description:
      "Spanish classes in Gurgaon (Gurugram) for school students: a live online Spanish course and tutor, plus holiday camps in person, for IB, IGCSE and ICSE students.",
    keywords: [
      "Spanish classes Gurugram",
      "Spanish classes Gurgaon",
      "Spanish tutor Gurgaon",
      "Spanish tuition Gurugram",
      "Spanish classes for kids Gurgaon",
      "IB Spanish tutor Gurgaon",
      "IGCSE Spanish Gurgaon",
      "Spanish classes Delhi NCR",
    ],
    shareImage: {
      title: "Spanish classes in Gurgaon (Gurugram)",
      subtitle: "Live online classes and holiday camps for school students",
      alt: "Spanish classes in Gurugram by Espanoria Learning",
    },
  },
  hero: {
    eyebrow: "_Español en Gurugram_",
    title: "Spanish classes in Gurgaon (Gurugram)",
    lead: "Spanish classes in Gurgaon (Gurugram) for school students: a live online Spanish course and holiday camps, taught by Astha Sachdeva, who teaches Spanish in Gurugram. Start with a free trial class.",
  },
  explainerButton: "Spanish for your child's curriculum",
  overview: {
    title: "Spanish classes for Gurugram families",
    paragraphs: [
      "Españoria Learning teaches Spanish to school students in Gurgaon (Gurugram) and across Delhi NCR, so families who want to learn Spanish in Gurgaon have a qualified Spanish tutor without the commute. Astha Sachdeva, the founder, teaches Spanish in Gurugram and holds the DELE C1, an official Spanish diploma from Instituto Cervantes. She teaches every class herself.",
      "Regular classes are live online on {onlineClasses.platform}, so your child joins from home, with no travel across the city. You can choose one-to-one lessons or a small group of up to 6 students. Our Summer and Winter Camps run offline (in person) and online; ask us where the in-person camp is held.",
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
    eyebrow: "_Para cada currículo_",
    title: "Spanish for your child's curriculum",
    intro: "Gurugram families follow many curricula. Lessons are planned around the skills your child's curriculum assesses.",
    columns: 3,
    items: [
      {
        title: "IB MYP and DP",
        text: "For MYP Spanish, DP Spanish B and Spanish ab initio, with practice in the IB's formats, including speaking.",
      },
      {
        title: "Cambridge IGCSE and OxfordAQA",
        text: "All four skills get regular practice: listening, reading, speaking and writing.",
      },
      {
        title: "ICSE",
        text: "Practice for the written paper and for the school's internal assessments.",
      },
      {
        title: "CBSE",
        text: "CBSE's July 2026 circular sets out when Spanish can be a third language. Our CBSE guide explains the rules in plain words.",
      },
      {
        title: "DELE",
        text: "Preparation for the DELE, the official Spanish diplomas from Instituto Cervantes, for students aged 14+.",
      },
      {
        title: "Beginners are welcome",
        text: "Complete beginners are welcome. Levels follow the Common European Framework of Reference (CEFR), a widely used international scale that runs from A1 (beginner) to B2 (upper intermediate), and the free trial class shows where your child should start.",
      },
    ],
  },
  help: kids.help,
  facts: onlineFacts,
  faq: [
    {
      question: "Do you teach Spanish in Gurugram?",
      answer:
        "Yes. Astha Sachdeva teaches Spanish in Gurugram. Regular classes are live online, so students anywhere in Gurugram or Delhi NCR can join from home.",
    },
    {
      question: "Are there Spanish classes near me in Gurgaon?",
      answer:
        "Our regular Spanish classes are live online, so your child learns from home anywhere in Gurgaon, with a qualified Spanish tutor and no travel. Start with a free trial class.",
    },
    {
      question: "Are the classes offline (in person) or online?",
      answer:
        "Regular classes are live online on {onlineClasses.platform}, so there is no travel across Gurgaon. Our Summer and Winter Camps run offline (in person) and online. Ask us on WhatsApp or by email where the in-person camp is held.",
    },
    {
      question: "Can Spanish be my child's third language in a CBSE school?",
      answer:
        "It depends on the other two languages your child studies. CBSE's circular of 10 July 2026 allows a non-native language such as Spanish as the third language (R3) provided the other two are Bhartiya Bhashas, with some relaxations and exemptions. Our CBSE guide explains the rules, and your child's school decides what it offers.",
    },
    {
      question: "Can classes follow my child's school syllabus?",
      answer:
        "Yes. Lessons are planned around the skills each curriculum assesses: IB MYP and DP, Cambridge IGCSE, OxfordAQA and ICSE.",
    },
    {
      question: "Does my child need to know any Spanish already?",
      answer: "No. Complete beginners are welcome. Levels start at A1, and the free trial class shows where to begin.",
    },
    languageFaq,
    feesFaq,
    trialFaq,
    {
      question: "Do you have holiday camps for children?",
      answer:
        "Yes. The Summer Camp is for students aged {summerCamp.ages} and the Winter Camp for students aged {winterCamp.ages}, both in person and online. See the camp pages for the details.",
    },
  ],
  sources: {
    title: "Sources",
    intro: "The CBSE facts on this page come from CBSE's own circular. Rules can change, so ask your child's school how they apply.",
    ids: ["cbseCircular2026"],
  },
  cta: {
    eyebrow: "_¡Empecemos!_",
    title: "Let your child try a free trial class",
    text: "Tell us your child's age and their Spanish so far, and we will suggest the right way to start.",
    primary: { label: "Book a free trial class", href: contactPath },
  },
  labels: labels("Spanish in Gurugram"),
};

// ─────────────────────────────────────────────────────────────────────────────
// Shared pieces for the tutor, beginners and fees pages (word for word the same
// as on the Spanish for kids page, so they read the same everywhere).
// ─────────────────────────────────────────────────────────────────────────────
const sharedAside = kids.overview.aside;
const kidsCard = (title: string): LandingCard => {
  const card = kids.explainer.items.find((item) => item.title === title);
  if (!card) throw new Error(`Spanish for kids card not found: ${title}`);
  return card;
};
const kidsFaq = (question: string): FaqItem => {
  const item = kids.faq.find((entry) => entry.question === question);
  if (!item) throw new Error(`Spanish for kids question not found: ${question}`);
  return item;
};

// ─────────────────────────────────────────────────────────────────────────────
// Online Spanish tutor (searches such as "Spanish tutor online")
// ─────────────────────────────────────────────────────────────────────────────
const tutor: LandingPageContent = {
  id: "tutor",
  path: "/online-spanish-tutor",
  shortName: "Online Spanish tutor",
  seo: {
    title: "Online Spanish Tutor for School Students in India",
    description:
      "A qualified online Spanish tutor for school students in India: live one-to-one lessons planned around your child's curriculum, level and pace. Book a free trial class.",
    keywords: [
      "online Spanish tutor",
      "Spanish tutor online India",
      "Spanish tutor for kids",
      "private Spanish tutor",
      "one-to-one Spanish lessons",
      "Spanish tuition online",
      "Spanish teacher online India",
      "Spanish home tutor online",
    ],
    shareImage: {
      title: "Online Spanish tutor",
      subtitle: "One-to-one lessons around your child's curriculum",
      alt: "Online Spanish tutor for school students, Espanoria Learning",
    },
  },
  hero: {
    eyebrow: "_Tu profesora de español_",
    title: "An online Spanish tutor for your child",
    lead: "Live one-to-one Spanish lessons with Astha Sachdeva, a qualified Spanish teacher who holds the DELE C1. Lessons follow your child's curriculum, level and pace. Start with a free trial class.",
  },
  explainerButton: "What one-to-one lessons cover",
  overview: {
    title: "One-to-one Spanish tutoring, live online",
    paragraphs: [
      "Españoria Learning gives school students across India live one-to-one Spanish lessons online. Astha Sachdeva, the founder, teaches every lesson herself. She holds the DELE C1, an official Spanish diploma from Instituto Cervantes, and has taught Spanish full-time at an IB school.",
      "One-to-one lessons are planned around your child alone: their curriculum, their level, the mistakes they keep making and the tests coming up. If your child would rather learn with others, small groups of 2 to 6 are also available.",
    ],
    asideTitle: "At a glance",
    aside: sharedAside,
  },
  explainer: {
    eyebrow: "_Clases individuales_",
    title: "What one-to-one lessons cover",
    intro: "Every class is live, so children speak, ask questions and get feedback in the moment.",
    columns: 3,
    items: [
      {
        title: "School Spanish, explained",
        text: "Help with what your child is learning at school, from grammar to vocabulary, explained until it makes sense.",
      },
      {
        title: "Test and exam practice",
        text: "Practice in the formats of the IB, Cambridge IGCSE, OxfordAQA and ICSE assessments, including speaking.",
      },
      {
        title: "Speaking with confidence",
        text: "Plenty of time to speak in every lesson, with feedback on pronunciation and fluency.",
      },
      kidsCard("How Spanish works"),
      kidsCard("Little and often"),
      kidsCard("Beginners are welcome"),
    ],
  },
  help: kids.help,
  facts: onlineFacts,
  faq: [
    {
      question: "Do you offer one-to-one Spanish tutoring online?",
      answer:
        "Yes. One-to-one lessons are live online on {onlineClasses.platform} and fully personalised around your child's curriculum, goals and pace.",
    },
    {
      question: "Who teaches the lessons?",
      answer:
        "Astha Sachdeva teaches every lesson herself. She holds the DELE C1 from Instituto Cervantes, a B.Ed. and an M.Ed., and has taught Spanish full-time at an IB school.",
    },
    kidsFaq("Should my child take one-to-one classes or join a group?"),
    kidsFaq("Can classes follow my child's school syllabus?"),
    kidsFaq("Does my child need to know any Spanish already?"),
    kidsFaq("What do we need at home?"),
    languageFaq,
    kidsFaq("How will I know how my child is doing?"),
    feesFaq,
    trialFaq,
  ],
  sources: { title: "Sources", intro: "", ids: [] },
  cta: kids.cta,
  labels: labels("Online Spanish tutor"),
};

// ─────────────────────────────────────────────────────────────────────────────
// Spanish classes for beginners (searches such as "Spanish classes for beginners")
// ─────────────────────────────────────────────────────────────────────────────
const beginners: LandingPageContent = {
  id: "beginners",
  path: "/spanish-classes-for-beginners",
  shortName: "Spanish classes for beginners",
  seo: {
    title: "Spanish Classes for Beginners, Online in India",
    description:
      "Live online Spanish classes for school students who are complete beginners, starting at level A1. Your child speaks from the first lesson. One-to-one or small groups, with a free trial class.",
    keywords: [
      "Spanish classes for beginners",
      "online Spanish classes for beginners",
      "learn Spanish for beginners",
      "beginner Spanish course India",
      "Spanish A1 course online",
      "learn Spanish for kids",
    ],
    shareImage: {
      title: "Spanish classes for beginners",
      subtitle: "Start at A1, live online",
      alt: "Online Spanish classes for beginners, Espanoria Learning",
    },
  },
  hero: {
    eyebrow: "_Desde cero_",
    title: "Spanish classes for beginners",
    lead: "Never studied Spanish? Your child starts at level A1 and speaks from the very first lesson, in live online classes with Astha Sachdeva. Start with a free trial class.",
  },
  explainerButton: "What beginners learn first",
  overview: {
    title: "Starting Spanish from zero",
    paragraphs: [
      "Your child doesn't need to know any Spanish to start. Beginners start at A1, the first level of the Common European Framework of Reference (CEFR), and move on to A2, B1 and B2 as they progress.",
      "Beginners learn how Spanish works, not just lists of words, so they can build their own sentences early. Classes are one-to-one or in small groups of up to 6, live online on {onlineClasses.platform}.",
    ],
    asideTitle: "At a glance",
    aside: sharedAside,
  },
  explainer: {
    eyebrow: "_Los primeros pasos_",
    title: "What beginners learn first",
    intro: "The first lessons build the basics your child will use in every lesson after.",
    columns: 3,
    items: [
      {
        title: "Sounds and reading",
        text: "Spanish is largely read as it is written, so beginners learn the sounds early and can read new words aloud.",
      },
      {
        title: "Everyday conversation",
        text: "Greetings, introductions, numbers, family, school and hobbies, practised by speaking from the first lesson.",
      },
      kidsCard("How Spanish works"),
      kidsCard("A calm, warm classroom"),
      kidsCard("Little and often"),
      kidsCard("Speaking from day one"),
    ],
  },
  evidence: kids.evidence,
  help: kids.help,
  facts: onlineFacts,
  faq: [
    kidsFaq("Does my child need to know any Spanish already?"),
    {
      question: "How long does it take to learn Spanish?",
      answer:
        "There is no fixed time. It depends on how often your child has classes and practises between them. Astha follows progress through the CEFR levels, from A1 upwards, and you hear about it every month.",
    },
    kidsFaq("Do online Spanish classes work for children?"),
    kidsFaq("Should my child take one-to-one classes or join a group?"),
    languageFaq,
    feesFaq,
    trialFaq,
  ],
  sources: kids.sources,
  cta: kids.cta,
  labels: labels("Spanish for beginners"),
};

// ─────────────────────────────────────────────────────────────────────────────
// Spanish class fees (searches such as "Spanish course fees")
// ─────────────────────────────────────────────────────────────────────────────
const fees: LandingPageContent = {
  id: "fees",
  path: "/spanish-class-fees",
  shortName: "Spanish class fees",
  seo: {
    title: "Spanish Class & Tuition Fees for Online Classes",
    description:
      "What live online Spanish classes cost at Espanoria Learning: fees for 16 classes, one-to-one or in small groups, including taxes, with a free trial class first.",
    keywords: [
      "Spanish class fees",
      "Spanish course fees",
      "online Spanish classes fees",
      "Spanish tuition fees India",
      "Spanish classes price",
      "Spanish tutor fees",
    ],
    shareImage: {
      title: "Spanish class fees",
      subtitle: "Live online classes, fees including taxes",
      alt: "Spanish class fees at Espanoria Learning",
    },
  },
  hero: {
    eyebrow: "_Precios_",
    title: "Spanish class fees",
    lead: "Fees for live online Spanish classes are for 16 classes and include taxes. Your child takes a free trial class first, so you can decide after seeing a lesson.",
  },
  explainerButton: "Fees by class type",
  overview: {
    title: "What you pay, and what it includes",
    paragraphs: [
      "Every fee covers 16 live online classes on {onlineClasses.platform} and includes taxes. One-to-one classes cost {onlineClasses.oneToOneFees}. In a group, each student pays {onlineClasses.smallGroupFees} in a group of 2 or 3, or {onlineClasses.groupFees} in a group of 4 to 6.",
      "Every class is taught by Astha Sachdeva herself, and you hear about your child's progress every month in a parent–teacher meeting. Our holiday camps are priced separately: {summerCamp.fees} per student for the Summer Camp and {winterCamp.fees} for the Winter Camp.",
    ],
    asideTitle: "At a glance",
    aside: sharedAside,
  },
  explainer: {
    eyebrow: "_Precios por formato_",
    title: "Fees by class type",
    intro: "All fees are for 16 classes and include taxes.",
    columns: 3,
    items: [
      {
        title: "One-to-one classes",
        text: "{onlineClasses.oneToOneFees} for 16 classes. Fully personalised lessons around your child's curriculum, goals and pace.",
      },
      {
        title: "Groups of 2 or 3",
        text: "{onlineClasses.smallGroupFees} per student, for 16 classes. Close individual attention and plenty of speaking practice.",
      },
      {
        title: "Groups of 4 to 6",
        text: "{onlineClasses.groupFees} per student, for 16 classes. Learn with peers at a similar level, with plenty of pair and group speaking.",
      },
    ],
  },
  help: {
    eyebrow: "_Incluido_",
    title: "What every course includes",
    columns: 3,
    items: [
      {
        eyebrow: "_Clase de prueba_",
        title: "A free trial class",
        text: "Before regular classes begin, so your child can try a lesson and Astha can find their level.",
      },
      {
        eyebrow: "_Reuniones_",
        title: "Monthly parent–teacher meetings",
        text: "You hear about your child's progress every month.",
      },
      {
        eyebrow: "_Horario_",
        title: "Class days that suit you",
        text: "Class days are agreed between you and the teacher.",
      },
    ],
  },
  facts: onlineFacts,
  faq: [
    feesFaq,
    {
      question: "Do the fees include taxes?",
      answer: "Yes. Every fee on this page includes taxes.",
    },
    {
      question: "How long is each class?",
      answer: "1 hour or 1½ hours. For groups of 6, classes last 1 hour 45 minutes to 2 hours.",
    },
    trialFaq,
    kidsFaq("Should my child take one-to-one classes or join a group?"),
    languageFaq,
    kidsFaq("Do you have holiday camps for children?"),
  ],
  sources: { title: "Sources", intro: "", ids: [] },
  cta: kids.cta,
  labels: labels("Fees"),
};

export const landingPages = { ib, igcse, icse, cbse, dele, kids, gurugram, tutor, beginners, fees } as const;

export type LandingPageId = keyof typeof landingPages;
