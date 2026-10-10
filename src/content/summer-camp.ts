/**
 * Summer Camp page wording.
 * Dates, fees and other details are filled in once in facts.ts. Replace the
 * remaining [PLACEHOLDERS] here with your own wording. The activity, schedule
 * and outcome lists are draft suggestions — edit them to match your plan.
 */
import type { CampPageContent } from "./types";

export const summerCamp: CampPageContent = {
  path: "/spanish-summer-camp",
  shortName: "Summer Camp",
  seo: {
    title: "Spanish Summer Camp for School Students",
    description:
      "A Spanish summer camp for school students in India: games, songs, stories and culture, taught for real understanding. See dates, timings, fees and how to register.",
    keywords: [
      "Spanish summer camp",
      "Spanish summer camp India",
      "Spanish summer camp for kids",
      "summer camp Spanish language",
      "Spanish holiday camp",
      "learn Spanish this summer",
      "Spanish camp for IB students",
    ],
    shareImage: {
      title: "Spanish Summer Camp",
      subtitle: "Games, songs, stories and culture, taught for real understanding",
      alt: "Spanish Summer Camp by Espanoria Learning",
    },
  },
  hero: {
    eyebrow: "_Campamento de verano_",
    title: "Spanish Summer Camp",
    lead: "A summer of Spanish your child will actually remember: games, songs, stories and culture, with real progress built into every day. _¡Vamos!_",
  },
  overview: {
    title: "A summer camp that builds real Spanish",
    paragraphs: [
      "Our Spanish Summer Camp turns the long holiday into a joyful head start. Students learn through play, conversation and creative projects, and every activity is planned around how memory works: what they learn is revisited and built on day by day, so it has the best chance of lasting well beyond the camp.",
      "Complete beginners and students who already learn Spanish at school are both welcome, in person or online. Students are grouped by age, in groups of {summerCamp.groupSize}: a junior group (ages 6–9), a middle group (10–14) and a senior group (14+).",
    ],
  },
  facts: [
    { label: "Ages", value: "{summerCamp.ages}" },
    { label: "Age groups", value: "Junior 6–9 · Middle 10–14 · Senior 14+" },
    { label: "Dates", value: "{summerCamp.dates}" },
    { label: "Duration", value: "{summerCamp.duration}" },
    { label: "Daily timings", value: "{summerCamp.dailyTimings}" },
    { label: "Mode", value: "In person and online" },
    { label: "In-person venue", value: "{summerCamp.venue}" },
    { label: "Group size", value: "Groups of {summerCamp.groupSize}" },
    { label: "Fees", value: "{summerCamp.fees}" },
  ],
  audience: {
    title: "Who it is for",
    intro: "The camp is designed for school students aged {summerCamp.ages}. It suits:",
    points: [
      "Complete beginners who are curious about Spanish",
      "Students who learn Spanish at school (IB, Cambridge, OxfordAQA, ICSE or another board) and want to stay sharp over the holidays",
      "Children who feel shy about speaking: activities build confidence step by step",
      "Students preparing to start Spanish in the new school year",
    ],
  },
  activities: {
    title: "What your child will do",
    intro: "Every day mixes play with purposeful practice. A typical camp includes:",
    items: [
      {
        eyebrow: "_Juegos_",
        title: "Language games",
        text: "Fast, fun games that bring back yesterday's words and patterns: the kind of no-pressure recall that strengthens memory.",
      },
      {
        eyebrow: "_Canciones y cuentos_",
        title: "Songs and stories",
        text: "Songs, rhymes and short stories that make new language easy to remember and fun to repeat.",
      },
      {
        eyebrow: "_Conversación_",
        title: "Speaking every day",
        text: "Role-plays and partner activities, such as ordering food, asking for directions or interviewing a friend.",
      },
      {
        eyebrow: "_Patrones_",
        title: "How Spanish works",
        text: "Short, clear explanations of one pattern at a time, so students understand what they are saying, not just repeat it.",
      },
      {
        eyebrow: "_Cultura_",
        title: "The Spanish-speaking world",
        text: "Summer festivals, music, art and food from Spain and Latin America, explored in Spanish.",
      },
      {
        eyebrow: "_Proyectos_",
        title: "Creative projects",
        text: "Students create something to share, such as a mini travel guide, a comic or a short presentation.",
      },
    ],
  },
  outcomes: {
    title: "What students work towards",
    items: [
      "Everyday words and phrases to talk about themselves, family, food, hobbies and summer",
      "The confidence to hold short conversations in Spanish",
      "A clear understanding of key patterns, such as how verbs change and how adjectives agree",
      "A first taste of the culture of the Spanish-speaking world",
      "A simple plan to keep practising after the camp ends",
    ],
  },
  schedule: {
    title: "A day at camp",
    intro: "An example of how a camp day is structured. Exact timings ({summerCamp.dailyTimings}) are confirmed with the camp dates.",
    slots: [
      {
        time: "[TIME]",
        title: "_¡Hola!_ Welcome circle",
        text: "Greetings, the plan for the day and a quick game that brings back yesterday's Spanish.",
      },
      {
        time: "[TIME]",
        title: "Pattern of the day",
        text: "One short, clear explanation, followed by guided practice.",
      },
      {
        time: "[TIME]",
        title: "Games and songs",
        text: "Active games and music using the day's language.",
      },
      { time: "[TIME]", title: "Break", text: "A short rest." },
      {
        time: "[TIME]",
        title: "Speaking challenge",
        text: "Role-plays and partner tasks that use the new language for real.",
      },
      {
        time: "[TIME]",
        title: "Culture and project time",
        text: "Explore a festival, a story or a place, or work on the camp project.",
      },
      {
        time: "[TIME]",
        title: "_¡Hasta mañana!_",
        text: "A quick recap from memory, and one thing to tell the family at home.",
      },
    ],
    note: "This sample day is a guide; the final schedule will be shared before the camp starts.",
  },
  faq: [
    {
      question: "Does my child need to know any Spanish already?",
      answer:
        "No. Beginners are very welcome. Students are grouped by age, and activities are planned so that those who already learn Spanish at school also work at the right level.",
    },
    {
      question: "When and where is the camp?",
      answer:
        "The camp runs {summerCamp.dates}, both in person and online. In-person venue: {summerCamp.venue}. Daily timings: {summerCamp.dailyTimings}.",
    },
    {
      question: "How much does it cost?",
      answer: "The fee is {summerCamp.fees}. [WHAT THE FEE INCLUDES].",
    },
    {
      question: "How many students are in each group?",
      answer:
        "Students learn in groups of {summerCamp.groupSize}, grouped by age: junior (6–9), middle (10–14) and senior (14+). Small groups mean every child gets plenty of chances to speak.",
    },
    {
      question: "Can my child take part online?",
      answer: "Yes. The camp is offered both in person and online, so you can choose what suits your family.",
    },
    {
      question: "Which language are lessons taught in?",
      answer:
        "Astha mainly teaches in English. If your child doesn't know English or is more comfortable in Hindi, she can teach in Hindi.",
    },
    {
      question: "How do I register?",
      answer:
        "Send us an enquiry using the form, or message us on WhatsApp. We will confirm availability and share the next steps.",
    },
    {
      question: "What is the cancellation and refund policy?",
      answer:
        "Cancellations are accepted if you let us know at least one week before the camp starts. Refunds are given when a valid reason is provided.",
    },
  ],
  cta: {
    eyebrow: "_¡Inscríbete!_",
    title: "Save a place at the Summer Camp",
    text: "Tell us about your child and we will confirm dates, availability and the next steps.",
    primary: { label: "Enquire about Summer Camp", href: "/contact?interest=summer-camp" },
  },
};
