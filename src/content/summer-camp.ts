/**
 * Summer Camp page wording.
 * Ages, seats and fees are filled in once in facts.ts. Registration opens soon.
 * The daily timings and sample-day times are "To be announced soon". For the
 * in-person venue, families are asked to contact us on WhatsApp or by email
 * (the venue row and the "When and where" answer link to the Contact page).
 * What else the fee includes is "will be finalised soon" (in the fee answer).
 * All fees include taxes.
 * The activity, schedule and outcome lists are draft suggestions — edit them
 * to match your plan.
 *
 * The camps' main focus is learning the Spanish language (understanding it,
 * speaking it and using it). Culture from the Spanish-speaking world is one
 * part of the camp, never the main focus: keep the wording that way.
 */
import type { CampPageContent } from "./types";

export const summerCamp: CampPageContent = {
  path: "/spanish-summer-camp",
  shortName: "Summer Camp",
  seo: {
    title: "Spanish Summer Camp for School Students",
    description:
      "A Spanish summer camp for school students in India: learn to understand and speak Spanish through games, songs and stories, with a taste of culture.",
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
      subtitle: "Learn Spanish this summer through games, songs and stories",
      alt: "Spanish Summer Camp by Espanoria Learning",
    },
  },
  hero: {
    eyebrow: "_Campamento de verano_",
    title: "Spanish Summer Camp",
    lead: "A summer of learning Spanish your child will actually remember: speaking, words and grammar through games, songs and stories, with a taste of culture and real progress built into every day. _¡Vamos!_",
  },
  overview: {
    title: "A summer camp that builds real Spanish",
    paragraphs: [
      "Our Spanish Summer Camp turns the long holiday into a joyful head start in the Spanish language. Students learn through play, conversation and creative projects, and every activity is planned around how memory works: what they learn is revisited and built on day by day, so it has the best chance of lasting well beyond the camp.",
      "The main focus is learning the language itself: understanding Spanish, speaking it and using it with confidence. Culture from the Spanish-speaking world is part of the camp too, explored in Spanish.",
      "Complete beginners and students who already learn Spanish at school are both welcome, in person or online. Students are grouped by age, with {summerCamp.seats} seats in each group: a junior group (ages 6–9), a middle group (10–14) and a senior group (14+).",
    ],
  },
  facts: [
    { label: "Ages", value: "{summerCamp.ages}" },
    { label: "Age groups", value: "Junior 6–9 · Middle 10–14 · Senior 14+" },
    { label: "Dates", value: "1–20 June" },
    { label: "Duration", value: "20 days" },
    { label: "Daily timings", value: "To be announced soon" },
    { label: "Mode", value: "In person and online" },
    { label: "In-person venue", value: "Ask us on WhatsApp or by email", href: "/contact" },
    { label: "Seats", value: "{summerCamp.seats} in each age group" },
    { label: "Fees", value: "{summerCamp.fees} per student, for the full camp, including taxes" },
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
    intro: "An example of how a camp day is structured. The daily timings and the time of each part of the day will be announced soon.",
    slots: [
      {
        title: "_¡Hola!_ Welcome circle",
        text: "Greetings, the plan for the day and a quick game that brings back yesterday's Spanish.",
      },
      {
        title: "Pattern of the day",
        text: "One short, clear explanation, followed by guided practice.",
      },
      {
        title: "Games and songs",
        text: "Active games and music using the day's language.",
      },
      { title: "Break", text: "A short rest." },
      {
        title: "Speaking challenge",
        text: "Role-plays and partner tasks that use the new language for real.",
      },
      {
        title: "Culture and project time",
        text: "Explore a festival, a story or a place, or work on the camp project.",
      },
      {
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
      answer: "The camp runs for 20 days, from 1 to 20 June, both in person and online. The daily timings will be announced soon. For the in-person venue, please ask us on WhatsApp or by email.",
      href: "/contact",
    },
    {
      question: "How much does it cost?",
      answer: "The fee is {summerCamp.fees} per student for the full camp, including taxes, and is the same in person or online. What else the fee includes will be finalised soon.",
    },
    {
      question: "How many seats are there?",
      answer:
        "Each age group has {summerCamp.seats} seats: junior (6–9), middle (10–14) and senior (14+). Students learn with others their own age.",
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
        "Registration opens soon. In the meantime, email, call or message us on WhatsApp, and we will share the next steps as soon as it opens.",
    },
    {
      question: "What is the cancellation and refund policy?",
      answer:
        "Cancellations are accepted if you let us know at least one week before the camp starts. Refunds are given when a valid reason is provided.",
    },
  ],
  cta: {
    eyebrow: "_¡Muy pronto!_",
    title: "Registration for the Summer Camp opens soon",
    text: "Tell us about your child now, and we will let you know as soon as registration opens.",
    primary: { label: "Enquire about Summer Camp", href: "/contact" },
  },
};
