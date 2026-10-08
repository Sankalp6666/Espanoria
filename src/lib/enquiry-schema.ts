/**
 * Enquiry form rules, shared by the browser (instant feedback) and the
 * server (the final, trusted check). The wording (labels, messages) is in
 * src/content/contact.ts.
 */
import { z } from "zod";

// Zod's faster mode builds code with `new Function`, which the site's Content
// Security Policy (rightly) forbids; use the plain mode everywhere.
z.config({ jitless: true });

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

export const curriculumOptions = ["ib", "cambridge", "oxfordaqa", "icse", "other"] as const;

export const interestOptions = ["summer-camp", "winter-camp", "online-classes"] as const;

export type GradeValue = (typeof gradeOptions)[number];
export type CurriculumValue = (typeof curriculumOptions)[number];
export type InterestValue = (typeof interestOptions)[number];

/** Every problem the form can report; the wording for each is in src/content/contact.ts. */
export const enquiryErrorCodes = [
  "nameRequired",
  "nameTooLong",
  "nameInvalid",
  "emailInvalid",
  "emailTooLong",
  "phoneInvalid",
  "gradeRequired",
  "curriculumRequired",
  "curriculumOtherRequired",
  "curriculumOtherTooLong",
  "curriculumOtherInvalid",
  "interestsRequired",
  "messageTooLong",
  "messageInvalid",
  "consentRequired",
  "invalid",
] as const;

export type EnquiryErrorCode = (typeof enquiryErrorCodes)[number];

function isErrorCode(value: string): value is EnquiryErrorCode {
  return (enquiryErrorCodes as readonly string[]).includes(value);
}

export function isInterestValue(value: unknown): value is InterestValue {
  return typeof value === "string" && (interestOptions as readonly string[]).includes(value);
}

/** Indian mobile numbers: optional +91 / 91 / 0, then 10 digits starting 6–9. */
const INDIAN_MOBILE = /^(?:\+91|91|0)?([6-9]\d{9})$/;
// Letters (any script, with their vowel signs and joiners), spaces and the
// punctuation found in real names.
const NAME_CHARACTERS = /^[\p{L}\p{M}][\p{L}\p{M}\u200C\u200D .,'’()&/-]*$/u;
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
    .min(2, { error: "nameRequired" })
    .max(80, { error: "nameTooLong" })
    .regex(NAME_CHARACTERS, { error: "nameInvalid" }),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .max(254, { error: "emailTooLong" })
    .pipe(z.email({ error: "emailInvalid" })),
  phone: z
    .string()
    .trim()
    .refine((value) => INDIAN_MOBILE.test(stripPhoneSeparators(value)), { error: "phoneInvalid" })
    .transform(formatIndianMobile),
  grade: z.enum(gradeOptions, { error: "gradeRequired" }),
  curriculum: z.enum(curriculumOptions, { error: "curriculumRequired" }),
  curriculumOther: z
    .string()
    .trim()
    .max(80, { error: "curriculumOtherTooLong" })
    .refine((value) => !LOOKS_LIKE_LINK.test(value), { error: "curriculumOtherInvalid" }),
  interests: z
    .array(z.enum(interestOptions, { error: "interestsRequired" }))
    .min(1, { error: "interestsRequired" })
    .max(interestOptions.length, { error: "interestsRequired" })
    .transform((values) => [...new Set(values)]),
  message: z
    .string()
    .trim()
    .max(1500, { error: "messageTooLong" })
    .refine((value) => !CONTROL_CHARACTERS.test(value), { error: "messageInvalid" }),
  consent: z.literal("yes", { error: "consentRequired" }),
});

const enquirySchema = baseSchema.refine(
  (data) => data.curriculum !== "other" || data.curriculumOther.length >= 2,
  {
    error: "curriculumOtherRequired",
    path: ["curriculumOther"],
    // Check this even when other fields still have errors, so every problem shows at once.
    when: (payload) =>
      baseSchema.pick({ curriculum: true, curriculumOther: true }).safeParse(payload.value).success,
  },
);

type EnquiryInput = z.input<typeof enquirySchema>;
export type Enquiry = z.output<typeof enquirySchema>;
export type EnquiryField = keyof EnquiryInput;
export type EnquiryFieldErrors = Partial<Record<EnquiryField, EnquiryErrorCode>>;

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
  // Browsers send line breaks as CRLF; count each as one character, as the text box does.
  return typeof value === "string" ? value.replace(/\r\n?/g, "\n").slice(0, maxLength) : "";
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
      .slice(0, interestOptions.length),
    message: field(formData, "message", 3000),
    consent: field(formData, "consent", 10),
  };
}

/** Validates submitted values and returns either the clean enquiry or one problem per field. */
export function validateEnquiry(
  values: EnquiryValues,
): { success: true; data: Enquiry } | { success: false; fieldErrors: EnquiryFieldErrors } {
  const result = enquirySchema.safeParse(values);
  if (result.success) return { success: true, data: result.data };

  const fieldErrors: EnquiryFieldErrors = {};
  for (const issue of result.error.issues) {
    const key = issue.path[0];
    if (typeof key === "string" && key in values && !(key in fieldErrors)) {
      fieldErrors[key as EnquiryField] = isErrorCode(issue.message) ? issue.message : "invalid";
    }
  }
  return { success: false, fieldErrors };
}

/** What the enquiry action reports back to the form. */
export type EnquiryState =
  | { status: "idle" }
  | { status: "success" }
  | { status: "invalid"; fieldErrors: EnquiryFieldErrors; values: EnquiryValues }
  | { status: "error"; reason: "send-failed" | "rate-limited" | "network"; values: EnquiryValues };

export const initialEnquiryState: EnquiryState = { status: "idle" };
