/**
 * Details that are the same in every language: dates, fees, timings, numbers.
 *
 * Fill each one in ONCE here and every language version of the website
 * updates. In the wording files they appear as {tokens}, for example
 * "The fee is {summerCamp.fees}." Keep the square brackets until you have the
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
    /** The languages lessons are taught in, shown on the translated versions of the site. */
    teachingLanguages: "[TEACHING LANGUAGES — e.g. Spanish and English]",
  },
  summerCamp: {
    ages: "[AGES — e.g. 8–14]",
    dates: "[CAMP DATES]",
    duration: "[DURATION]",
    dailyTimings: "[DAILY TIMINGS]",
    location: "[LOCATION / MODE]",
    groupSize: "[BATCH SIZE]",
    fees: "[FEES]",
  },
  winterCamp: {
    ages: "[AGES — e.g. 8–14]",
    dates: "[CAMP DATES]",
    duration: "[DURATION]",
    dailyTimings: "[DAILY TIMINGS]",
    location: "[LOCATION / MODE]",
    groupSize: "[BATCH SIZE]",
    fees: "[FEES]",
  },
  onlineClasses: {
    classTimings: "[CLASS TIMINGS]",
    sessionLength: "[SESSION LENGTH]",
    platform: "[PLATFORM]",
    groupSize: "[GROUP SIZE]",
    groupFees: "[GROUP CLASS FEES]",
    oneToOneFees: "[1-ON-1 FEES]",
  },
  privacy: {
    retentionPeriod: "[RETENTION PERIOD]",
  },
} as const;
