/**
 * When a person last checked each page's facts or changed what it says, as
 * "YYYY-MM-DD", keyed by the page's English address. It feeds the "Last
 * reviewed" line on the guide, camp and online-class pages, the sitemap and
 * the structured data.
 *
 * Update a page's date whenever you re-check or change it: a wrong date is
 * worse than none, and search engines learn to ignore dates that are not true.
 */
export const pageDates = {
  "/": "2026-12-22",
  "/online-spanish-classes": "2026-12-23",
  "/spanish-summer-camp": "2026-10-16",
  "/spanish-winter-camp": "2026-10-16",
  "/ib-spanish-classes": "2026-12-22",
  "/igcse-spanish-classes": "2026-12-22",
  "/icse-spanish-classes": "2026-12-22",
  "/cbse-spanish-classes": "2026-12-20",
  "/dele-exam-preparation": "2026-10-16",
  "/spanish-classes-for-kids": "2026-12-22",
  "/spanish-classes-gurugram": "2026-12-23",
  "/online-spanish-tutor": "2026-12-21",
  "/spanish-classes-for-beginners": "2026-12-21",
  "/spanish-class-fees": "2026-12-22",
  "/about": "2026-10-16",
  "/contact": "2026-10-16",
  "/privacy": "2026-12-21",
} as const satisfies Record<string, string>;

export type DatedPath = keyof typeof pageDates;

/** The date of a page, or undefined for a page that has none yet. */
export function pageDate(path: string): string | undefined {
  return (pageDates as Record<string, string>)[path];
}
