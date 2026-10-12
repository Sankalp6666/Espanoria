/**
 * "Why Espanoria" wording, shared by the Home, Online Classes and camp pages.
 *
 * Every point is a fact Astha has confirmed. Keep it that way: no ratings,
 * student numbers, results or testimonials unless they are real and
 * documented. Points describe what families get with us; they never criticise
 * other teachers or institutes.
 */
import type { CardContent } from "./types";

const bilingualText = "Astha mainly teaches in English, and can teach in Hindi if your child is more comfortable in it.";

const spainCard: CardContent = {
  eyebrow: "_España_",
  title: "Real experience of Spain",
  text: "She spent eight months as a language and culture assistant in a secondary school in Spain, on a Spanish government programme, and brings that everyday Spanish and culture into class.",
};

/** Home (after the programmes) and Online Classes (after the overview). */
const families = {
  eyebrow: "_¿Por qué Espanoria?_",
  title: "Why families choose Espanoria",
  intro: "What your child gets with us, at a glance.",
  items: [
    {
      eyebrow: "_Profesora cualificada_",
      title: "A qualified, specialist teacher",
      text: "Astha holds the DELE C1 from Instituto Cervantes, a B.Ed. and an M.Ed., has {teacher.yearsOfExperience} years of teaching experience, and has taught Spanish full-time at an IB school.",
    },
    {
      eyebrow: "_Tu currículo_",
      title: "Matched to your child's board",
      text: "Lessons follow what IB MYP and DP, Cambridge IGCSE, OxfordAQA and ICSE actually assess, so class time builds towards school assessments and exams.",
    },
    {
      eyebrow: "_Grupos pequeños_",
      title: "Small groups, so every child speaks",
      text: "Online, choose one-to-one classes, groups of 2 or 3, or groups of 4 to 6. Camps have {summerCamp.seats} seats in each age group.",
    },
    {
      eyebrow: "_Clase de prueba_",
      title: "Start with a free trial class",
      text: "Online classes begin with a free trial class. Your child gets a feel for the lessons, and Astha finds their level, so they start in the right place.",
    },
    {
      eyebrow: "_Siempre informados_",
      title: "You always know how it's going",
      text: "In online classes, you hear about your child's progress every month, in a parent–teacher meeting (PTM) and in conversations with Astha.",
    },
    {
      eyebrow: "_Inglés o hindi_",
      title: "Taught in English, or in Hindi",
      text: bilingualText,
    },
  ] satisfies readonly CardContent[],
} as const;

/** Home, before "Meet your teacher". */
const different = {
  eyebrow: "_Lo que nos hace diferentes_",
  title: "What makes Espanoria different",
  intro:
    "Teaching for understanding instead of rote learning is only the start. This is what else your child gets with us.",
  items: [
    {
      eyebrow: "_Siempre con Astha_",
      title: "Every class is taught by Astha herself",
      text: "There are no rotating tutors. The teacher your child meets on the first day is the teacher who teaches them, and she gets to know how they learn.",
    },
    {
      eyebrow: "_Desde dentro_",
      title: "She knows school exams from the inside",
      text: "Astha has taught IB MYP and DP Spanish full-time and invigilated IB exams, and she teaches students of the IB, Cambridge, OxfordAQA and ICSE curricula. She knows what each board asks of students.",
    },
    {
      eyebrow: "_Paso a paso_",
      title: "She learned Spanish the way your child is learning it",
      text: "Astha first learned Spanish as a foreign language in India, step by step, and worked her way up to the DELE C1. She knows the path your child is on, and uses what they already know, including Hindi, as an anchor for new Spanish.",
    },
    spainCard,
    {
      eyebrow: "_Diplomas oficiales_",
      title: "Official diplomas, and DELE preparation",
      text: "Astha holds the DELE C1 and DELE B1 from Instituto Cervantes and trained there as a teacher of Spanish. In online classes, senior students (14+) can prepare with her for the DELE exams.",
    },
    {
      eyebrow: "_Método comprobable_",
      title: "A method you can check",
      text: "Every principle behind our lessons is linked on this website to the research it comes from, so you can read the evidence for yourself.",
    },
  ] satisfies readonly CardContent[],
} as const;

/** Online Classes: a short version of "What makes Espanoria different", beside the overview. DELE preparation is offered in online classes only, not at the camps. */
const differentShort = {
  title: "What makes us different",
  items: [
    "Every class is taught by Astha herself.",
    "She has taught IB MYP and DP Spanish full-time, and invigilated IB exams.",
    "She learned Spanish as a foreign language in India, the way your child is learning it.",
    "She spent eight months as a language and culture assistant in a secondary school in Spain.",
    "DELE exam preparation is available for senior students (14+).",
  ],
} as const;

/** Summer Camp and Winter Camp, after the overview. */
const camp = {
  eyebrow: "_¿Por qué Espanoria?_",
  title: "Why families choose our camps",
  items: [
    {
      eyebrow: "_El idioma primero_",
      title: "Learning Spanish comes first",
      text: "The main focus is the Spanish language: understanding it, speaking it and using it with confidence. Culture from the Spanish-speaking world is part of the camp too.",
    },
    {
      eyebrow: "_Siempre con Astha_",
      title: "Taught by Astha herself",
      text: "Every session is taught by Astha, a qualified Spanish teacher with the DELE C1 from Instituto Cervantes, a B.Ed. and an M.Ed.",
    },
    {
      eyebrow: "_Presencial o en línea_",
      title: "In person or online",
      text: "Join the camp in person, or take part online from home.",
    },
    {
      eyebrow: "_Por edades_",
      title: "Limited seats, grouped by age",
      text: "Students learn with others their own age, in a junior (6–9), middle (10–14) or senior (14+) group, with {summerCamp.seats} seats in each, so every child can take part and speak.",
    },
    {
      eyebrow: "_Memoria_",
      title: "Planned around memory",
      text: "Every day brings back what students learned before, so it has the best chance of lasting well beyond the camp.",
    },
    {
      eyebrow: "_Inglés o hindi_",
      title: "Taught in English, or in Hindi",
      text: bilingualText,
    },
  ] satisfies readonly CardContent[],
} as const;

/** Spoken to the student directly, on the Online Classes and camp pages. */
const forStudents = {
  eyebrow: "_Para ti_ · For students",
  online: {
    title: "What your classes will feel like",
    items: [
      "You speak Spanish from your very first class.",
      "You learn through real conversations, not just tables to copy.",
      "You understand why Spanish works the way it does, so you can build your own sentences.",
      "Mistakes are welcome. They are how everyone learns, and nobody is put on the spot.",
      "You get plenty of time to speak, one-to-one or in a small group.",
      "You practise the kinds of tasks your exams use, so your speaking test feels familiar.",
    ],
  },
  camp: {
    title: "What camp will feel like",
    items: [
      "You speak Spanish from day one.",
      "You learn through games, songs and stories, not just tables to copy.",
      "You understand why Spanish works the way it does, so you can build your own sentences.",
      "Mistakes are welcome. They are how everyone learns, and nobody is put on the spot.",
      "You learn with students your own age.",
      "You make something to share, like a comic or a mini travel guide.",
    ],
  },
} as const;

export const whyEspanoria = {
  families,
  different,
  differentShort,
  camp,
  forStudents,
} as const;
