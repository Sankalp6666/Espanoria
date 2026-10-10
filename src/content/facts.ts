/**
 * Details that are the same in every language: ages, group sizes, fees, names.
 *
 * Camp registration opens soon. In the camp wording files, the dates, daily
 * timings and sample-day times are "To be announced soon", and the duration,
 * in-person venue and fees are "To be finalised soon" until they are decided.
 *
 * Fill each one in ONCE here and every language version of the website
 * updates. In the wording files they appear as {tokens}, for example
 * "Group class fees: {onlineClasses.groupFees}." Keep the square brackets until you have the
 * real detail: bracketed text is shown on the site as a highlighted placeholder.
 *
 * Tip: write values that read well in any language, e.g. "1–12 June 2027",
 * "₹12,000" or "9:30 am – 12:30 pm". If a value contains English words
 * (e.g. "10 days"), its translation can be added to each file in
 * src/i18n/translations/ like any other sentence.
 */
export const facts = {
  teacher: {
    /** "Over 5 years of academic experience" in Astha's CV; written so it reads the same in every language. */
    yearsOfExperience: "5+",
  },
  summerCamp: {
    /** Junior 6–9, middle 10–14 and senior 14+ groups (named in the page wording). */
    ages: "6+",
    /** Students learn in groups of this many. */
    groupSize: "9",
  },
  winterCamp: {
    /** Junior 6–9, middle 10–14 and senior 14+ groups (named in the page wording). */
    ages: "6+",
    /** Students learn in groups of this many. */
    groupSize: "9",
  },
  onlineClasses: {
    platform: "Google Meet",
    groupFees: "[GROUP CLASS FEES]",
    oneToOneFees: "[1-ON-1 FEES]",
  },
} as const;
