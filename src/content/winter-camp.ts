/**
 * Winter Camp page wording.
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

export const winterCamp: CampPageContent = {
  path: "/spanish-winter-camp",
  shortName: "Winter Camp",
  seo: {
    title: "Spanish Winter Camp for School Students",
    description:
      "A Spanish winter camp for school students in India: learn to understand and speak Spanish through stories, songs and games, with festive traditions.",
    keywords: [
      "Spanish winter camp",
      "Spanish winter camp India",
      "winter camp for kids Spanish",
      "Spanish winter break classes",
      "Christmas Spanish camp",
      "learn Spanish in the winter holidays",
      "Spanish camp for IB students",
    ],
    shareImage: {
      title: "Spanish Winter Camp",
      subtitle: "Learn Spanish this winter through stories, songs and games",
      alt: "Spanish Winter Camp by Espanoria Learning",
    },
  },
  hero: {
    eyebrow: "_Campamento de invierno_",
    title: "Spanish Winter Camp",
    lead: "Spend the winter break learning Spanish: speaking, words and grammar through stories, songs and games, with a taste of the season's traditions and real learning built into every day. _¡Felices fiestas!_",
  },
  overview: {
    title: "A winter break that builds real Spanish",
    paragraphs: [
      "Our Winter Camp keeps students learning Spanish over the break. The main focus is the language itself: understanding Spanish, speaking it and using it with confidence, through stories, songs, games and creative projects.",
      "Behind the fun is a clear plan: each day brings back and builds on what came before, so the Spanish your child learns over the holidays has the best chance of still being there when school starts again. Beginners and students who already learn Spanish are both welcome, in person or online.",
      "Culture is part of the camp too: students discover how the Spanish-speaking world celebrates _Navidad_, _Nochevieja_ and _el Día de Reyes_, and use these traditions to practise their Spanish.",
      "Students are grouped by age, with {winterCamp.seats} seats in each group: a junior group (ages 6–9), a middle group (10–14) and a senior group (14+).",
    ],
  },
  facts: [
    { label: "Ages", value: "{winterCamp.ages}" },
    { label: "Age groups", value: "Junior 6–9 · Middle 10–14 · Senior 14+" },
    { label: "Dates", value: "23 December – 5 January" },
    { label: "Duration", value: "14 days" },
    { label: "Daily timings", value: "To be announced soon" },
    { label: "Mode", value: "In person and online" },
    { label: "In-person venue", value: "Ask us on WhatsApp or by email", href: "/contact" },
    { label: "Seats", value: "{winterCamp.seats} in each age group" },
    { label: "Fees", value: "{winterCamp.fees} per student, for the full camp, including taxes" },
  ],
  audience: {
    title: "Who it is for",
    intro: "The camp is designed for school students aged {winterCamp.ages}. It suits:",
    points: [
      "Beginners who want a friendly first taste of Spanish",
      "Students who learn Spanish at school and want to keep it fresh over the break",
      "Students preparing for the next term's Spanish lessons or assessments",
      "Children who love stories, music, games and festivals",
    ],
  },
  activities: {
    title: "What your child will do",
    intro: "Every day is built around purposeful Spanish practice, with winter traditions to bring it to life. A typical camp includes:",
    items: [
      {
        eyebrow: "_Conversación_",
        title: "Speaking every day",
        text: "Role-plays and partner tasks, such as planning a celebration, describing gifts or talking about the holidays.",
      },
      {
        eyebrow: "_Patrones_",
        title: "How Spanish works",
        text: "One clear pattern at a time, with plenty of practice, so students understand what they are saying.",
      },
      {
        eyebrow: "_Juegos_",
        title: "Language games",
        text: "Quick recall games that bring back earlier words and patterns, so they stay in long-term memory.",
      },
      {
        eyebrow: "_Villancicos y cuentos_",
        title: "Carols and stories",
        text: "Seasonal songs and short stories that make new words and phrases easy to remember.",
      },
      {
        eyebrow: "_Tradiciones_",
        title: "Winter traditions",
        text: "How Spain and Latin America celebrate the season, from _las doce uvas_ at midnight on New Year's Eve to _los Reyes Magos_ on 6 January.",
      },
      {
        eyebrow: "_Proyectos_",
        title: "Creative projects",
        text: "Students make something to share, such as a greetings card, a festive recipe card or a short presentation.",
      },
    ],
  },
  outcomes: {
    title: "What students work towards",
    items: [
      "Words and phrases for celebrations, family, food, weather and the holidays",
      "The confidence to take part in short conversations in Spanish",
      "A clear understanding of key patterns, building on what they already know",
      "An appreciation of winter traditions across the Spanish-speaking world",
      "A simple plan to keep practising when school starts again",
    ],
  },
  schedule: {
    title: "A day at camp",
    intro: "An example of how a camp day is structured. The daily timings and the time of each part of the day will be announced soon.",
    slots: [
      {
        title: "_¡Buenos días!_ Welcome circle",
        text: "Greetings, the plan for the day and a quick recall game from yesterday.",
      },
      {
        title: "Pattern of the day",
        text: "One short, clear explanation, followed by guided practice.",
      },
      {
        title: "Traditions and stories",
        text: "A story or a winter celebration from the Spanish-speaking world, explored in Spanish.",
      },
      { title: "Break", text: "A short rest." },
      {
        title: "Speaking challenge",
        text: "Role-plays and partner tasks using the new language.",
      },
      {
        title: "Project time",
        text: "Work on the camp project, in Spanish.",
      },
      {
        title: "_¡Hasta mañana!_",
        text: "A quick recap from memory before going home.",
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
      answer: "The camp runs for 14 days, from 23 December to 5 January, both in person and online. The daily timings will be announced soon. For the in-person venue, please ask us on WhatsApp or by email.",
      href: "/contact",
    },
    {
      question: "How much does it cost?",
      answer: "The fee is {winterCamp.fees} per student for the full camp, including taxes, and is the same in person or online. What else the fee includes will be finalised soon.",
    },
    {
      question: "How many seats are there?",
      answer:
        "Each age group has {winterCamp.seats} seats: junior (6–9), middle (10–14) and senior (14+). Students learn with others their own age.",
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
    title: "Registration for the Winter Camp opens soon",
    text: "Tell us about your child now, and we will let you know as soon as registration opens.",
    primary: { label: "Enquire about Winter Camp", href: "/contact" },
  },
};
