/** Contact page and enquiry form wording. Contact details themselves live in site.ts. */
import type { Route } from "next";
import type {
  CurriculumValue,
  EnquiryErrorCode,
  GradeValue,
  InterestValue,
} from "@/lib/enquiry-schema";
import type { SeoContent } from "./types";

const contactPath: Route = "/contact";

const contactSeo: SeoContent = {
  title: "Contact Us — Spanish Classes & Camps Enquiry",
  description:
    "Enquire about Spanish summer camps, winter camps and live online Spanish classes. Email, call or WhatsApp Espanoria Learning, or send the enquiry form.",
  keywords: [
    "contact Espanoria Learning",
    "Spanish classes enquiry",
    "Spanish camp registration",
    "Spanish teacher contact",
    "book Spanish classes",
  ],
  shareImage: {
    title: "Let’s talk Spanish",
    subtitle: "Enquire about Spanish camps and live online classes",
    alt: "Contact Espanoria Learning",
  },
};

const contactHero = {
  eyebrow: "_Contacto_",
  title: "Let's talk Spanish",
  lead: "Tell us about your child and what you are looking for, and we will reply with the right next step. Prefer to chat? Email, call or WhatsApp us.",
} as const;

const formIntro = {
  title: "Send an enquiry",
  text: "It takes about two minutes. We use your details only to reply to you.",
} as const;

const directContact = {
  title: "Or reach us directly",
  emailLabel: "Email",
  phoneLabel: "Phone",
  whatsappLabel: "WhatsApp",
  whatsappText: "Chat with us",
  linkedinLabel: "LinkedIn",
  linkedinText: "Astha Sachdeva",
} as const;

const nextSteps = {
  title: "What happens next?",
  items: [
    "We read every enquiry personally.",
    "We reply by email or phone to understand your child's level, curriculum and goals.",
    "We suggest the camp or class that fits best. There is no obligation.",
  ],
} as const;

const contactLabels = {
  breadcrumb: "Contact",
} as const;

export const contactPage = {
  path: contactPath,
  seo: contactSeo,
  hero: contactHero,
  formIntro,
  directContact,
  nextSteps,
  labels: contactLabels,
} as const;

/** Everything the enquiry form says. The form's rules are in src/lib/enquiry-schema.ts. */
export const enquiryForm = {
  requiredNote: "All fields are required unless marked optional.",
  optional: "(optional)",
  name: { label: "Parent or student name" },
  email: { label: "Email" },
  phone: { label: "Mobile number", hint: "Indian mobile, e.g. +91 98765 43210" },
  grade: { label: "Student's grade", choose: "Choose a grade" },
  curriculum: { legend: "School curriculum" },
  curriculumOther: { label: "Which education board?", placeholder: "e.g. CBSE, IB PYP, state board" },
  interests: { legend: "Interested in", hint: "(choose one or more)" },
  message: {
    label: "Message",
    placeholder: "Tell us about the student, their level of Spanish and what you are looking for.",
  },
  consent: {
    /** {link} becomes a link to the privacy notice, using the words below. */
    label:
      "I am a parent or guardian (or a student aged 18 or over), and I agree that Espanoria Learning may use these details to reply to this enquiry, as described in the {link}.",
    linkText: "privacy notice",
  },
  /** A hidden field that only spam bots fill in. */
  honeypotLabel: "Leave this field empty",
  gradeLabels: {
    "Below Grade 1": "Below Grade 1",
    "Grade 1": "Grade 1",
    "Grade 2": "Grade 2",
    "Grade 3": "Grade 3",
    "Grade 4": "Grade 4",
    "Grade 5": "Grade 5",
    "Grade 6": "Grade 6",
    "Grade 7": "Grade 7",
    "Grade 8": "Grade 8",
    "Grade 9": "Grade 9",
    "Grade 10": "Grade 10",
    "Grade 11": "Grade 11",
    "Grade 12": "Grade 12",
    "University / adult learner": "University / adult learner",
  } satisfies Record<GradeValue, string>,
  curriculumLabels: {
    ib: "IB (PYP / MYP / DP)",
    cambridge: "Cambridge (IGCSE / A Level)",
    oxfordaqa: "OxfordAQA",
    icse: "ICSE / ISC",
    other: "Other",
  } satisfies Record<CurriculumValue, string>,
  interestLabels: {
    "summer-camp": "Summer Camp",
    "winter-camp": "Winter Camp",
    "online-classes": "Online Classes",
  } satisfies Record<InterestValue, string>,
  submit: "Send enquiry",
  sending: "Sending…",
  replyNote: "We usually reply by email or phone.",
  errorSummaryOne: "Please check the highlighted field.",
  /** {count} is replaced with the number of fields. */
  errorSummaryMany: "Please check the {count} highlighted fields.",
  errors: {
    nameRequired: "Please enter your name.",
    nameTooLong: "Please keep the name under 80 characters.",
    nameInvalid: "Please use letters only for the name (no numbers or links).",
    emailInvalid: "Please enter a valid email address, e.g. name@example.com.",
    emailTooLong: "Please check the email address.",
    phoneInvalid: "Please enter a valid Indian mobile number, e.g. +91 98765 43210.",
    gradeRequired: "Please choose the student's grade.",
    curriculumRequired: "Please choose the school curriculum.",
    curriculumOtherRequired: "Please tell us the name of the education board.",
    curriculumOtherTooLong: "Please keep this under 80 characters.",
    curriculumOtherInvalid: "Please enter the board's name only.",
    interestsRequired: "Please choose at least one programme.",
    messageTooLong: "Please keep your message under 1,500 characters.",
    messageInvalid: "Your message contains invalid characters.",
    consentRequired: "Please confirm you are a parent or guardian, or a student aged 18 or over.",
    invalid: "Please check this answer.",
  } satisfies Record<EnquiryErrorCode, string>,
  failures: {
    "send-failed":
      "Sorry, your enquiry could not be sent just now. Please try again in a few minutes, or reach us directly at {contact.email} or on WhatsApp ({contact.phone}).",
    "rate-limited":
      "Too many enquiries have been sent in a short time. Please wait a few minutes and try again, or reach us directly at {contact.email} or on WhatsApp ({contact.phone}).",
    network:
      "We couldn't reach the server. Please check your connection and try again, or contact us at {contact.email} or on WhatsApp ({contact.phone}).",
  },
  success: {
    title: "_¡Gracias!_ Your enquiry has been sent.",
    text: "Thank you for getting in touch. We will reply by email or phone soon. If your question is urgent, message us on WhatsApp.",
    whatsapp: "WhatsApp us",
    again: "Send another enquiry",
  },
} as const;
