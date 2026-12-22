/**
 * Home page wording. Edit freely, and keep the `sources` next to any
 * research-based claim. Details such as group sizes live in facts.ts.
 */
import type { ReferenceId } from "./references";
import type { CardContent, FaqItem, SeoContent } from "./types";

export type SourcedCard = CardContent & {
  sources?: readonly ReferenceId[];
};

const homeSeo: SeoContent = {
  title: "Españoria Learning (Espanoria): Online Spanish Classes for IB, IGCSE & ICSE",
  description:
    "Españoria Learning (Espanoria Learning): Live online Spanish classes and summer and winter camps for IB, Cambridge IGCSE, OxfordAQA and ICSE students in India. Taught for understanding, not rote learning.",
  keywords: [
    "Spanish classes for kids India",
    "online Spanish classes India",
    "IB Spanish tutor",
    "IB MYP Spanish",
    "IB DP Spanish B",
    "Spanish ab initio",
    "IGCSE Spanish classes",
    "Cambridge IGCSE Spanish 0530",
    "OxfordAQA International GCSE Spanish",
    "ICSE Spanish",
    "Spanish summer camp India",
    "Spanish winter camp",
    "learn Spanish online",
    "Spanish teacher India",
  ],
  shareImage: {
    title: "Spanish classes & camps for school students",
    subtitle: "For IB, Cambridge IGCSE, OxfordAQA & ICSE students",
    alt: "Espanoria Learning: Spanish classes and camps for school students",
  },
};

const hero = {
  eyebrow: "Españoria Learning · Spanish for IB, IGCSE, OxfordAQA & ICSE students",
  lead: "Live online Spanish classes and holiday camps for school students. We teach how Spanish really works — its sounds, patterns and structure — with one goal: Spanish your child understands, speaks with confidence and remembers long after the test.",
  primaryCta: "Enquire now",
  secondaryCta: "Explore programmes",
  teacherLine:
    "Taught by Astha Sachdeva, an experienced Spanish teacher of international curricula.",
  curriculaLabel: "Spanish for students of",
} as const;

const nameStory = {
  eyebrow: "_Español + Memoria_",
  title: "A name that says what we care about",
  paragraphs: [
    "ESPAÑORIA joins two Spanish words: _español_, the language, and _memoria_, memory. Anyone can cram Spanish for a test. We teach it so that it lasts: in the next lesson, in the exam room and years from now.",
    "A landmark study of 733 people who had learned Spanish at school, tested up to 50 years later, found that much of what had been learned thoroughly was still remembered decades on, even without practice. How well Spanish was learned in the first place mattered most.",
  ],
  sources: ["bahrick1984"] satisfies readonly ReferenceId[],
} as const;

const problems = {
  eyebrow: "_¿Te suena?_ Sound familiar?",
  title: "When Spanish is memorised but not understood",
  items: [
    "Verb tables crammed the night before a test, and gone a week later.",
    "A memorised paragraph that falls apart when the examiner asks one unexpected question.",
    "Pages of vocabulary lists, but not the confidence to say a simple sentence.",
    "Nerves before every speaking test, even when the grammar is ‘learned’.",
  ],
  conclusion:
    "None of this means a child is ‘bad at languages’. It usually means Spanish was memorised instead of understood. Understanding gives memory something to hold on to — and that is where we start.",
} as const;

const comparison = {
  eyebrow: "_Aprender, no solo memorizar_",
  title: "We teach how Spanish works, not just what to memorise",
  intro:
    "Rote learning asks students to store Spanish. We help them understand it, then practise it in the ways memory research shows make learning last.",
  roteLabel: "The rote route",
  ourLabel: "The ESPAÑORIA way",
  rows: [
    {
      rote: "Copy out verb tables",
      ours: "Understand the pattern (stem + ending), then use it with verbs you have never seen",
    },
    {
      rote: "Reread notes and highlight",
      ours: "Recall from memory in quick, no-pressure quizzes, then check",
    },
    {
      rote: "Cram the night before",
      ours: "Come back to Spanish in short, regular sessions spaced over weeks",
    },
    {
      rote: "Memorise a speech for the oral",
      ours: "Practise real, unscripted conversation with follow-up questions",
    },
    {
      rote: "Red-pen corrections",
      ours: "Feedback that names the pattern and helps students fix it themselves",
    },
    {
      rote: "Stay silent until ‘ready’",
      ours: "Speak early, in pairs and small groups, where mistakes are welcome",
    },
  ],
} as const;

const principles = {
  eyebrow: "_La ciencia_ · The research",
  title: "Built on how memory and language learning actually work",
  intro:
    "Every lesson is designed around well-established findings from educational psychology and second-language research. Each claim below links to its source.",
  items: [
    {
      eyebrow: "Spaced practice",
      title: "Little and often beats cramming",
      text: "Spreading practice over days and weeks builds longer-lasting memory than squeezing the same practice into one sitting — one of the most consistently replicated findings in memory research.",
      sources: ["cepeda2006", "dunlosky2013"],
    },
    {
      eyebrow: "Retrieval practice",
      title: "Remembering strengthens memory",
      text: "Pulling an answer out of memory strengthens it more than reading it again, especially for remembering days or weeks later. That is why our quizzes are practice, not exams.",
      sources: ["roediger2006", "karpicke2008"],
    },
    {
      eyebrow: "Learning through meaning",
      title: "Understanding gives memory something to hold",
      text: "Words processed for their meaning are generally remembered better than words processed only for how they look or sound. Students use new Spanish to say things they actually mean, not just to fill in blanks.",
      sources: ["craik1975", "hulstijn2001"],
    },
    {
      eyebrow: "Grammar as a system",
      title: "Clear patterns, then real use",
      text: "When a teacher explains how a part of the grammar works and students then practise it, they tend to learn it better than when the pattern is left unexplained — and the gains held up on later tests.",
      sources: ["norris2000", "spada2010"],
    },
    {
      eyebrow: "Speaking and interaction",
      title: "Students learn to speak by speaking",
      text: "Understanding Spanish is not the same as speaking it. Students improve when they have to say and write things themselves and work out meaning in real conversation.",
      sources: ["swain1985", "mackey2007"],
    },
    {
      eyebrow: "Feedback and a calm classroom",
      title: "Mistakes are part of learning",
      text: "Feedback that prompts students to correct themselves has lasting effects, and anxiety is linked with lower achievement. So corrections are specific and kind, and nobody is put on the spot.",
      sources: ["lyster2010", "teimouri2019"],
    },
  ] satisfies readonly SourcedCard[],
  note: "Research describes what tends to help most learners; it cannot guarantee results for any one child, and no honest teacher would promise that. What it does tell us is which habits make learning last — and we build every lesson around them.",
} as const;

const patternDemo = {
  eyebrow: "_Así funciona_ · See it work",
  title: "Understand one pattern, use hundreds of verbs",
  intro:
    "Spanish verbs follow patterns. A student who understands how one regular -ar verb works can use hundreds of others — even brand-new words like _viralizar_ (to make something go viral) — without memorising each one.",
  verb: { infinitive: "hablar", meaning: "to speak", stem: "habl" },
  forms: [
    { person: "yo", ending: "o", meaning: "I speak" },
    { person: "tú", ending: "as", meaning: "you speak" },
    { person: "él / ella", ending: "a", meaning: "he / she speaks" },
    { person: "nosotros", ending: "amos", meaning: "we speak" },
    { person: "vosotros", ending: "áis", meaning: "you all speak (Spain)" },
    { person: "ellos / ellas", ending: "an", meaning: "they speak" },
  ],
  tense: "present tense",
  columns: { pronoun: "Pronoun", spanish: "Spanish", meaning: "Meaning" },
  sameEndingsTitle: "The same endings work for…",
  sameEndings: [
    "_bailar_ (to dance)",
    "_cantar_ (to sing)",
    "_estudiar_ (to study)",
    "_viajar_ (to travel)",
    "_cocinar_ (to cook)",
  ],
  irregularNote:
    "Frequent irregular verbs such as _ser_, _ir_ and _tener_ are taught as clear exceptions. Knowing the rule is what makes the exceptions easy to spot.",
  agreement: {
    title: "Something your child already knows",
    text: "In Spanish, words like ‘the’ and adjectives change to match the noun. Many Hindi adjectives do something similar, and we use that familiar idea to make the Spanish pattern click.",
    spanishLabel: "Spanish",
    spanish: [
      { phrase: "el libro rojo", meaning: "the red book" },
      { phrase: "la casa roja", meaning: "the red house" },
    ],
    hindiLabel: "Hindi",
    hindi: [
      { phrase: "अच्छा लड़का", meaning: "good boy" },
      { phrase: "अच्छी लड़की", meaning: "good girl" },
    ],
  },
} as const;

const curriculumFit = {
  eyebrow: "_Exámenes_ · Curriculum fit",
  title: "Every major curriculum rewards understanding, so that is what we teach",
  intro:
    "Whatever board your child follows, the Spanish assessments test whether students can understand new material and communicate — not whether they can recite lists.",
  items: [
    {
      eyebrow: "IB Diploma Programme",
      title: "Spanish B and Spanish ab initio",
      text: "Half the grade comes from understanding unseen audio and texts, and a quarter from an individual oral based on a stimulus students do not know in advance. The IB’s guide says the oral ‘must not be rehearsed’, and that pre-learned presentations which do not focus on the stimulus ‘will not score high marks’.",
      sources: ["ibLanguageB"],
    },
    {
      eyebrow: "IB Middle Years Programme",
      title: "Language acquisition",
      text: "Four equally weighted criteria: listening, reading, speaking and writing. Spanish is assessed as a living language, skill by skill.",
      sources: ["ibMypLanguage"],
    },
    {
      eyebrow: "Cambridge",
      title: "IGCSE Spanish (0530)",
      text: "Four papers, worth 25% each. In the speaking test, role-play cards are seen only minutes beforehand and conversation topics are allocated at random.",
      sources: ["cambridge0530"],
    },
    {
      eyebrow: "OxfordAQA",
      title: "International GCSE Spanish (9269)",
      text: "Students must speak spontaneously and respond to unexpected questions, and translate in both directions in the reading and writing papers.",
      sources: ["oxfordaqa9269"],
    },
    {
      eyebrow: "CISCE",
      title: "ICSE Spanish",
      text: "Composition, letter writing and an unseen comprehension passage, with grammar tested through use rather than definitions.",
      sources: ["cisceSpanish"],
    },
  ] satisfies readonly SourcedCard[],
  note: "Assessment details are summarised from each board’s published syllabus for current exams. Boards update their courses from time to time.",
} as const;

const whyLanguages = {
  eyebrow: "_¿Por qué aprender idiomas?_",
  title: "Why learn a second — or third — language?",
  intro:
    "A new language is one of the few school subjects that keeps paying off for life: in the classroom, at university and in every conversation it makes possible.",
  items: [
    {
      title: "A core part of an international education",
      text: "Every IB Diploma student studies two languages, and the IB Middle Years Programme requires the study of at least two languages.",
      sources: ["ibDpLanguage", "ibMypLanguage"],
    },
    {
      title: "Valued by universities abroad",
      text: "Harvard, Princeton and Stanford recommend three to four years of one language at school, and the University of California requires at least two.",
      sources: ["universities"],
    },
    {
      title: "Part of India’s vision for education",
      text: "India’s National Education Policy 2020 names Spanish among the foreign languages to be offered at secondary level, so students can learn about the cultures of the world.",
      sources: ["nep2020"],
    },
    {
      title: "A head start for multilingual children",
      text: "Children who already use more than one language, such as English and Hindi, are experienced language learners. Research reviews find that people who know several languages tend to pick up new ones more readily.",
      sources: ["cenoz2003", "hirosh2018"],
    },
    {
      title: "A sharper sense of how language works",
      text: "Studies of bilingual children link knowing two languages well with a stronger awareness of how language itself works — the very understanding our teaching sets out to build.",
      sources: ["adesope2010", "bialystok2012"],
    },
    {
      title: "People, places and new perspectives",
      text: "Most of all, a language lets your child talk with people they could never otherwise understand, and see the world through someone else’s words.",
    },
  ] satisfies readonly SourcedCard[],
  honestNote: {
    summary: "What about ‘brain benefits’?",
    text: "You may have read that being bilingual makes children smarter or prevents dementia. The strongest current research does not support those claims: large, careful studies find no general boost to attention or problem-solving, and studies that follow people over time find bilingualism does not prevent dementia. We would rather be honest with you. The real rewards are the language itself, the people it connects your child with, and the confidence that comes with it.",
    sources: ["lehtonen2018", "mukadam2017"] satisfies readonly ReferenceId[],
  },
} as const;

const whySpanish = {
  eyebrow: "_¿Por qué español?_",
  title: "Why Spanish? Because it opens up a whole world",
  stats: [
    { value: "520 million", label: "native speakers worldwide", sources: ["cervantes2025"] },
    { value: "630 million+", label: "people who speak or are learning Spanish", sources: ["cervantes2025"] },
    { value: "1 of 6", label: "official languages of the United Nations", sources: ["unLanguages"] },
    { value: "11", label: "Nobel Prizes in Literature for writers in Spanish (1904–2025)", sources: ["nobelUnesco"] },
  ] satisfies ReadonlyArray<{ value: string; label: string; sources: readonly ReferenceId[] }>,
  items: [
    {
      title: "One of the world’s top three mother tongues",
      text: "By the Instituto Cervantes count, only Mandarin and Hindi have more native speakers. If your child speaks Hindi, they already know one global giant — Spanish adds another.",
      sources: ["cervantes2025"],
    },
    {
      title: "Among the most approachable languages for English speakers",
      text: "The US Foreign Service Institute places Spanish in its first category, languages close to English, alongside French, Italian and Portuguese.",
      sources: ["fsi"],
    },
    {
      title: "Read it as it is written",
      text: "Spanish spelling is far more regular than English, so once learners know the letter-sound rules they can sound out almost any new word they see.",
      sources: ["seymour2003"],
    },
    {
      title: "Sounds many Indian learners already know",
      text: "Spanish ‘t’ and ‘d’ are made with the tongue against the teeth, close to ~त~ in ~तुम~ and, at the start of a word, ~द~ in ~दो~, and a single Spanish ‘r’ between vowels is a light tap. We use these familiar sounds as anchors for pronunciation.",
      sources: ["hualde2005"],
    },
    {
      title: "Many Spanish words look familiar",
      text: "English and Spanish share a large Latin-based vocabulary, and many look-alike words follow regular patterns: information becomes _información_, university becomes _universidad_. A study of common and academic English word lists found a substantial number of these cognates.",
      sources: ["lubliner2011"],
    },
    {
      title: "Strong ties with India",
      text: "2026 is the India–Spain Dual Year of Culture, Tourism and AI, marking 70 years of diplomatic relations, and India–Spain trade crossed US$11 billion in 2024.",
      sources: ["meaSpain2026"],
    },
  ] satisfies readonly SourcedCard[],
  culture:
    "And the culture: Gabriela Mistral, Pablo Neruda and Gabriel García Márquez in the original; flamenco, tango and _Día de Muertos_, all recognised by UNESCO as living heritage of humanity. Spanish skills can also be certified internationally through the Instituto Cervantes DELE diplomas, which never expire.",
  cultureSources: ["nobelUnesco", "dele"] satisfies readonly ReferenceId[],
} as const;

const programmesSection = {
  eyebrow: "_Nuestros programas_",
  title: "Choose how your child learns",
  intro: "Holiday camps for a joyful head start, and live online classes for steady progress all year.",
} as const;

/** Links to the pages for each exam and age group (IB, IGCSE, DELE, kids). */
const examsSection = {
  eyebrow: "_Para cada examen_",
  title: "Spanish for your child's exam",
  intro: "Find the page for your child's course, with plain-English guides to what each exam involves.",
} as const;

/** Links from the home page to the pages for Gurgaon families, a tutor, beginners and fees. */
const startSection = {
  eyebrow: "_Para empezar_",
  title: "Spanish classes in Gurgaon, tutoring and fees",
  intro: "Spanish classes for Gurgaon families, a one-to-one online Spanish tutor, classes for complete beginners, and what the classes cost.",
} as const;

const teacher = {
  eyebrow: "_Tu profesora_",
  title: "Meet your teacher",
  /** Her Spanish achievements, shown first; the full list is on the About page. */
  highlights: [
    "DELE C1 from Instituto Cervantes, New Delhi",
    "Achievers Trophy for the top score in the Diploma in Spanish",
    "Two staff awards at an IB school: the All Smiles Award and the Bravo Recognition Award",
    "Eight months as a language and culture assistant at a secondary school in Spain",
  ],
  text: "Astha has {teacher.yearsOfExperience} years of teaching experience and teaches Spanish to students of the IB, Cambridge, OxfordAQA and ICSE curricula. She has taught Spanish full-time at an IB school and holds a B.Ed. and an M.Ed. She founded Españoria Learning so that students learn Spanish they understand, use and remember.",
  cta: "Read Astha’s story",
} as const;

const parentQuestions = {
  eyebrow: "_Preguntas_",
  title: "Questions parents ask",
  items: [
    {
      question: "Is this just more tuition?",
      answer:
        "No cramming here. Lessons are built around understanding, regular spaced practice and plenty of speaking — the habits research links with long-term learning. The aim is Spanish your child can use, not just answers for one test.",
    },
    {
      question: "My child already studies Spanish at school. Why add classes?",
      answer:
        "School lessons share time across a whole class. Our one-to-one classes and small groups of 2 to 6 students give each student more chances to speak, feedback on their own recurring mistakes, and work matched to their curriculum and level.",
    },
    {
      question: "Will it improve my child’s grades?",
      answer:
        "No one can honestly guarantee marks. What we can promise is teaching designed around the skills the IB, Cambridge, OxfordAQA and ICSE assessments reward: understanding unseen texts and audio, writing for a purpose, and speaking spontaneously.",
    },
    {
      question: "My child gets nervous about speaking. Will that be a problem?",
      answer:
        "Not at all. Speaking nerves are common and well documented in language learners (Horwitz et al., 1986). Students practise in pairs and small groups first, mistakes are treated as part of learning, and speaking builds up step by step.",
    },
    {
      question: "Is online learning worth the screen time?",
      answer:
        "Our online classes are live and interactive: students speak, answer and work with others rather than watching passively. Sessions last 1 hour or 1½ hours (1 hour 45 minutes to 2 hours for groups of 6), with short practice tasks to do away from the screen.",
    },
    {
      question: "Is my child too young — or too old — to start?",
      answer:
        "Neither. Research suggests the ability to learn grammar stays strong through the school years, and in classrooms older starters often make faster progress at first (Hartshorne et al., 2018; Muñoz, 2006). What matters most is regular, well-taught practice.",
    },
    {
      question: "What if my child forgets it all after the exam?",
      answer:
        "That is exactly what we design against. A study of 733 people who had learned Spanish at school, tested up to 50 years later, found that much of what had been learned thoroughly was still remembered decades on (Bahrick, 1984). How well it is learned in the first place is what counts, and it is what our lessons are built for.",
    },
    {
      question: "Is it Españoria or Espanoria?",
      answer:
        "Both. We write it Españoria Learning, with the Spanish letter ñ, and you can also type it as Espanoria Learning, without the tilde. The name joins two Spanish words: español and memoria.",
    },
  ] satisfies readonly FaqItem[],
  sources: ["horwitz1986", "hartshorne2018", "munoz2006", "bahrick1984"] satisfies readonly ReferenceId[],
} as const;

const referencesSection = {
  title: "Sources and research",
  intro:
    "Every research-based or factual statement on this page comes from the published sources below. Figures are the latest available as of October 2026.",
} as const;

const finalCta = {
  eyebrow: "_¡Vamos!_",
  title: "Let’s find the right start for your child",
  text: "Tell us a little about your child and we will suggest the right camp or class. No pressure, no obligation — just a friendly conversation about Spanish.",
  primary: "Send an enquiry",
  whatsapp: "WhatsApp us",
} as const;

/** Everything on the home page, in the order it appears. */
export const home = {
  seo: homeSeo,
  hero,
  nameStory,
  problems,
  comparison,
  principles,
  patternDemo,
  curriculumFit,
  whyLanguages,
  whySpanish,
  programmesSection,
  examsSection,
  startSection,
  teacher,
  parentQuestions,
  referencesSection,
  finalCta,
} as const;
