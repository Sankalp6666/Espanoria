/**
 * Enquiry form rules, shared by the browser (instant feedback) and the
 * server (the final, trusted check). Edit option labels here.
 */
import { z } from "zod";

export const gradeOptions = [
  "Below Grade 1",
  "Grade 1",
  "Grade 2",
  "Grade 3",
  "Grade 4",
  "Grade 5",
  "Grade 6",
  "Grade 7",
  "Grade 8",
  "Grade 9",
  "Grade 10",
  "Grade 11",
  "Grade 12",
  "University / adult learner",
] as const;

export const curriculumOptions = [
  { value: "ib", label: "IB (PYP / MYP / DP)" },
  { value: "cambridge", label: "Cambridge (IGCSE / A Level)" },
  { value: "oxfordaqa", label: "OxfordAQA" },
  { value: "icse", label: "ICSE / ISC" },
  { value: "other", label: "Other" },
] as const;

export const interestOptions = [
  { value: "summer-camp", label: "Summer Camp" },
  { value: "winter-camp", label: "Winter Camp" },
  { value: "online-classes", label: "Online Classes" },
] as const;

export type CurriculumValue = (typeof curriculumOptions)[number]["value"];
export type InterestValue = (typeof interestOptions)[number]["value"];

const curriculumValues = curriculumOptions.map((option) => option.value) as [
  CurriculumValue,
  ...CurriculumValue[],
];
const interestValues = interestOptions.map((option) => option.value) as [
  InterestValue,
  ...InterestValue[],
];

export function isInterestValue(value: unknown): value is InterestValue {
  return typeof value === "string" && (interestValues as readonly string[]).includes(value);
}

/** Indian mobile numbers: optional +91 / 91 / 0, then 10 digits starting 6–9. */
const INDIAN_MOBILE = /^(?:\+91|91|0)?([6-9]\d{9})$/;
// Letters (any script), spaces and the punctuation found in real names.
const NAME_CHARACTERS = /^[\p{L}\p{M}][\p{L}\p{M} .,'’()&/-]*$/u;
const LOOKS_LIKE_LINK = /(https?:|www\.|<|>)/i;
// Control characters (other than ordinary line breaks and tabs) are never valid.
const CONTROL_CHARACTERS = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/;

function stripPhoneSeparators(value: string): string {
  return value.replace(/[\s().-]/g, "");
}

/** Formats a valid Indian mobile number as "+91 98765 43210". */
function formatIndianMobile(value: string): string {
  const digits = INDIAN_MOBILE.exec(stripPhoneSeparators(value))?.[1];
  return digits ? `+91 ${digits.slice(0, 5)} ${digits.slice(5)}` : value;
}

const baseSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, { error: "Please enter your name." })
    .max(80, { error: "Please keep the name under 80 characters." })
    .regex(NAME_CHARACTERS, { error: "Please use letters only for the name (no numbers or links)." }),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .max(254, { error: "Please check the email address." })
    .pipe(z.email({ error: "Please enter a valid email address, e.g. name@example.com." })),
  phone: z
    .string()
    .trim()
    .refine((value) => INDIAN_MOBILE.test(stripPhoneSeparators(value)), {
      error: "Please enter a valid Indian mobile number, e.g. +91 98765 43210.",
    })
    .transform(formatIndianMobile),
  grade: z.enum(gradeOptions, { error: "Please choose the student's grade." }),
  curriculum: z.enum(curriculumValues, { error: "Please choose the school curriculum." }),
  curriculumOther: z
    .string()
    .trim()
    .max(80, { error: "Please keep this under 80 characters." })
    .refine((value) => !LOOKS_LIKE_LINK.test(value), { error: "Please enter the board's name only." }),
  interests: z
    .array(z.enum(interestValues))
    .min(1, { error: "Please choose at least one programme." })
    .max(interestValues.length)
    .transform((values) => [...new Set(values)]),
  message: z
    .string()
    .trim()
    .max(1500, { error: "Please keep your message under 1,500 characters." })
    .refine((value) => !CONTROL_CHARACTERS.test(value), { error: "Your message contains invalid characters." }),
  consent: z.literal("yes", {
    error: "Please confirm you are a parent or guardian, or a student aged 18 or over.",
  }),
});

const enquirySchema = baseSchema.refine(
  (data) => data.curriculum !== "other" || data.curriculumOther.length >= 2,
  {
    error: "Please tell us the name of the education board.",
    path: ["curriculumOther"],
    // Check this even when other fields still have errors, so every problem shows at once.
    when: (payload) =>
      baseSchema.pick({ curriculum: true, curriculumOther: true }).safeParse(payload.value).success,
  },
);

type EnquiryInput = z.input<typeof enquirySchema>;
export type Enquiry = z.output<typeof enquirySchema>;
export type EnquiryField = keyof EnquiryInput;
export type EnquiryFieldErrors = Partial<Record<EnquiryField, string>>;

/** The raw values a form submission contains (also used to refill the form). */
export type EnquiryValues = {
  name: string;
  email: string;
  phone: string;
  grade: string;
  curriculum: string;
  curriculumOther: string;
  interests: string[];
  message: string;
  consent: string;
};

function field(formData: FormData, name: string, maxLength: number): string {
  const value = formData.get(name);
  return typeof value === "string" ? value.slice(0, maxLength) : "";
}

/** Reads the form fields from a submission, capping lengths defensively. */
export function readEnquiryValues(formData: FormData): EnquiryValues {
  return {
    name: field(formData, "name", 200),
    email: field(formData, "email", 300),
    phone: field(formData, "phone", 40),
    grade: field(formData, "grade", 60),
    curriculum: field(formData, "curriculum", 30),
    curriculumOther: field(formData, "curriculumOther", 200),
    interests: formData
      .getAll("interests")
      .filter((value): value is string => typeof value === "string")
      .slice(0, interestValues.length),
    message: field(formData, "message", 3000),
    consent: field(formData, "consent", 10),
  };
}

/** Validates submitted values and returns either the clean enquiry or one message per field. */
export function validateEnquiry(
  values: EnquiryValues,
): { success: true; data: Enquiry } | { success: false; fieldErrors: EnquiryFieldErrors } {
  const result = enquirySchema.safeParse(values);
  if (result.success) return { success: true, data: result.data };

  const fieldErrors: EnquiryFieldErrors = {};
  for (const issue of result.error.issues) {
    const key = issue.path[0];
    if (typeof key === "string" && key in values && !(key in fieldErrors)) {
      fieldErrors[key as EnquiryField] = issue.message;
    }
  }
  return { success: false, fieldErrors };
}

/** What the enquiry action reports back to the form. */
export type EnquiryState =
  | { status: "idle" }
  | { status: "success" }
  | { status: "invalid"; fieldErrors: EnquiryFieldErrors; values: EnquiryValues }
  | { status: "error"; message: string; values: EnquiryValues };

export const initialEnquiryState: EnquiryState = { status: "idle" };

export function interestLabel(value: InterestValue): string {
  return interestOptions.find((option) => option.value === value)?.label ?? value;
}

export function curriculumLabel(value: CurriculumValue): string {
  return curriculumOptions.find((option) => option.value === value)?.label ?? value;
}
