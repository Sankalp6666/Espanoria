/**
 * Winter Camp page wording.
 * Replace every [PLACEHOLDER] with real details. The activity, schedule and
 * outcome lists are draft suggestions — edit them to match your plan.
 */
import type { CampPageContent } from "./types";

export const winterCamp: CampPageContent = {
  path: "/spanish-winter-camp",
  shortName: "Winter Camp",
  seo: {
    title: "Spanish Winter Camp for School Students",
    description:
      "A festive Spanish winter camp for school students in India: Spanish and Latin American winter traditions, stories, songs and games, taught for real understanding.",
    keywords: [
      "Spanish winter camp",
      "Spanish winter camp India",
      "winter camp for kids Spanish",
      "Spanish winter break classes",
      "Christmas Spanish camp",
      "learn Spanish in the winter holidays",
      "Spanish camp for IB students",
    ],
  },
  hero: {
    eyebrow: "_Campamento de invierno_",
    title: "Spanish Winter Camp",
    lead: "Spend the winter break with Spanish: festive traditions, stories, songs and games, with real learning built into every day. _¡Felices fiestas!_",
  },
  overview: {
    title: "A festive way to keep Spanish alive",
    paragraphs: [
      "The winter break is the perfect moment to discover how the Spanish-speaking world celebrates. Our Winter Camp explores the traditions of _Navidad_, _Nochevieja_ and _el Día de Reyes_ through stories, songs, games and creative projects.",
      "Behind the fun is a clear plan: each day brings back and builds on what came before, so the Spanish your child learns over the holidays has the best chance of still being there when school starts again. Beginners and students who already learn Spanish are both welcome: [GROUPING DETAILS].",
    ],
  },
  facts: [
    { label: "Age group", value: "[AGE GROUP]" },
    { label: "Dates", value: "[CAMP DATES]" },
    { label: "Duration", value: "[DURATION]" },
    { label: "Daily timings", value: "[DAILY TIMINGS]" },
    { label: "Location / mode", value: "[LOCATION / MODE]" },
    { label: "Group size", value: "[BATCH SIZE]" },
    { label: "Fees", value: "[FEES]" },
  ],
  audience: {
    title: "Who it is for",
    intro: "The camp is designed for school students [AGE GROUP]. It suits:",
    points: [
      "Beginners who want a friendly first taste of Spanish",
      "Students who learn Spanish at school and want to keep it fresh over the break",
      "Students preparing for the next term's Spanish lessons or assessments",
      "Children who love stories, music, games and festivals",
    ],
  },
  activities: {
    title: "What your child will do",
    intro: "Every day combines winter traditions with purposeful Spanish practice. A typical camp includes:",
    items: [
      {
        eyebrow: "_Tradiciones_",
        title: "Winter traditions",
        text: "How Spain and Latin America celebrate the season, from _las doce uvas_ at midnight on New Year's Eve to _los Reyes Magos_ on 6 January.",
      },
      {
        eyebrow: "_Villancicos y cuentos_",
        title: "Carols and stories",
        text: "Seasonal songs and short stories that make new words and phrases easy to remember.",
      },
      {
        eyebrow: "_Juegos_",
        title: "Language games",
        text: "Quick recall games that bring back earlier words and patterns, so they stay in long-term memory.",
      },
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
    intro: "An example of how a camp day is structured. Exact timings ([DAILY TIMINGS]) are confirmed with the camp dates.",
    slots: [
      {
        time: "[TIME]",
        title: "_¡Buenos días!_ Welcome circle",
        text: "Greetings, the plan for the day and a quick recall game from yesterday.",
      },
      {
        time: "[TIME]",
        title: "Pattern of the day",
        text: "One short, clear explanation, followed by guided practice.",
      },
      {
        time: "[TIME]",
        title: "Traditions and stories",
        text: "Discover a winter celebration from the Spanish-speaking world.",
      },
      { time: "[TIME]", title: "Break", text: "A short rest." },
      {
        time: "[TIME]",
        title: "Speaking challenge",
        text: "Role-plays and partner tasks using the new language.",
      },
      {
        time: "[TIME]",
        title: "Project time",
        text: "Work on the camp project, in Spanish.",
      },
      {
        time: "[TIME]",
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
        "No. Beginners are very welcome, and activities are planned so that students who already learn Spanish also work at the right level ([GROUPING DETAILS]).",
    },
    {
      question: "When and where is the camp?",
      answer: "The camp runs [CAMP DATES] at [LOCATION / MODE]. Daily timings: [DAILY TIMINGS].",
    },
    {
      question: "How much does it cost?",
      answer: "The fee is [FEES]. [WHAT THE FEE INCLUDES].",
    },
    {
      question: "How many students are in each group?",
      answer: "[BATCH SIZE]. Small groups mean every child gets plenty of chances to speak.",
    },
    {
      question: "How do I register?",
      answer:
        "Send us an enquiry using the form, or message us on WhatsApp. We will confirm availability and share the next steps.",
    },
    {
      question: "What if my child misses a day?",
      answer: "[MISSED DAY POLICY]",
    },
    {
      question: "What is the cancellation and refund policy?",
      answer: "[REFUND POLICY]",
    },
  ],
  cta: {
    eyebrow: "_¡Inscríbete!_",
    title: "Save a place at the Winter Camp",
    text: "Tell us about your child and we will confirm dates, availability and the next steps.",
    primary: { label: "Enquire about Winter Camp", href: "/contact?interest=winter-camp" },
  },
};
