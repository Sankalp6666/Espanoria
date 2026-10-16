/**
 * Details that are the same in every language: ages, group sizes, fees, names.
 *
 * Camp registration opens soon. In the camp wording files, both camps' daily
 * timings and the sample-day times are "To be announced soon", the in-person
 * venue is asked about by WhatsApp or email (with a link to the Contact page),
 * and what else the fee includes "will be finalised soon" until it is decided.
 * All fees include taxes (the wording files say so next to each fee).
 *
 * Fill each one in ONCE here and every language version of the website
 * updates. In the wording files they appear as {tokens}, for example
 * "{onlineClasses.groupFees} per student for 16 classes." Keep the square
 * brackets until you have the real detail: bracketed text is shown on the
 * site as a highlighted placeholder.
 *
 * Write values that read the same in every language, e.g. "₹1,200" or "15".
 * Values with English words (months, "days") belong in the wording files
 * instead, where they are translated like any other sentence.
 */
export const facts = {
  teacher: {
    /** "Over 5 years of academic experience" in Astha's CV; written so it reads the same in every language. */
    yearsOfExperience: "5+",
  },
  summerCamp: {
    /** Junior 6–9, middle 10–14 and senior 14+ groups (named in the page wording). */
    ages: "6+",
    /** Seats in each age group. */
    seats: "15",
    /** Per student, for the full camp (same in person and online). */
    fees: "₹1,200",
  },
  winterCamp: {
    /** Junior 6–9, middle 10–14 and senior 14+ groups (named in the page wording). */
    ages: "6+",
    /** Seats in each age group. */
    seats: "15",
    /** Per student, for the full camp (same in person and online). */
    fees: "₹850",
  },
  onlineClasses: {
    platform: "Google Meet",
    /** Each fee below is for 16 classes. */
    oneToOneFees: "₹2,100",
    /** Per student, groups of 2 or 3. */
    smallGroupFees: "₹2,000",
    /** Per student, groups of 4 to 6. */
    groupFees: "₹1,700",
  },
} as const;
