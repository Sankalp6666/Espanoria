/**
 * Checks the translation files against the English wording.
 *
 *   npm run translations:check
 *
 * For each language it lists English sentences that have no translation yet
 * (they are shown in English on that language's pages) and translations whose
 * English sentence no longer exists. It fails if a translation has damaged the
 * special markers: _Spanish_, [PLACEHOLDERS], {tokens}, ~Hindi~ or **bold**.
 */
import { content } from "../src/content/index";
import { translatedLocales, type TranslatedLocale } from "../src/i18n/locales";
import as from "../src/i18n/translations/as";
import bn from "../src/i18n/translations/bn";
import gu from "../src/i18n/translations/gu";
import hi from "../src/i18n/translations/hi";
import kn from "../src/i18n/translations/kn";
import ml from "../src/i18n/translations/ml";
import mr from "../src/i18n/translations/mr";
import or from "../src/i18n/translations/or";
import pa from "../src/i18n/translations/pa";
import ta from "../src/i18n/translations/ta";
import te from "../src/i18n/translations/te";
import ur from "../src/i18n/translations/ur";
import { untranslatedKeys, type Dictionary } from "../src/i18n/types";

const dictionaries: Record<TranslatedLocale, Dictionary> = { hi, bn, mr, te, ta, gu, kn, ml, pa, or, as, ur };

const MARKERS: ReadonlyArray<[string, RegExp]> = [
  ["_Spanish_", /_[^_\n]+_/g],
  ["[PLACEHOLDER]", /\[[^\]]*\]/g],
  ["{token}", /\{[^}]*\}/g],
  ["~Hindi~", /~[^~\n]+~/g],
];

/** Text left once Spanish, placeholders, tokens and Hindi examples are removed. */
function ownWords(text: string): string {
  return MARKERS.reduce((rest, [, pattern]) => rest.replace(pattern, ""), text);
}

/** Every English text on the site that needs translating, in page order. */
function englishTexts(): string[] {
  const skipped = new Set<string>(untranslatedKeys);
  const found = new Set<string>();
  const walk = (value: unknown): void => {
    if (typeof value === "string") {
      if (/\p{L}/u.test(ownWords(value))) found.add(value);
    } else if (Array.isArray(value)) {
      value.forEach(walk);
    } else if (value !== null && typeof value === "object") {
      for (const [key, item] of Object.entries(value)) if (!skipped.has(key)) walk(item);
    }
  };
  walk(content);
  return [...found];
}

function markerProblems(english: string, translation: string): string[] {
  const sorted = (items: readonly string[]) => [...items].sort().join(" | ");
  const problems: string[] = [];
  for (const [name, pattern] of MARKERS) {
    const expected = sorted(english.match(pattern) ?? []);
    const actual = sorted(translation.match(pattern) ?? []);
    if (expected !== actual) problems.push(`${name} changed: expected "${expected}", found "${actual}"`);
  }
  if ((english.match(/\*\*/g) ?? []).length !== (translation.match(/\*\*/g) ?? []).length) {
    problems.push("**bold** markers do not match");
  }
  return problems;
}

const english = englishTexts();
const englishSet = new Set(english);
let broken = 0;

console.log(`${english.length} English texts to translate.\n`);
for (const locale of translatedLocales) {
  const dictionary = dictionaries[locale];
  const missing = english.filter((text) => !Object.hasOwn(dictionary, text));
  const stale = Object.keys(dictionary).filter((text) => !englishSet.has(text));
  const damaged = Object.entries(dictionary).flatMap(([text, translation]) =>
    markerProblems(text, translation).map((problem) => `${JSON.stringify(text.slice(0, 60))}: ${problem}`),
  );
  broken += damaged.length;

  console.log(`${locale}: ${missing.length} missing, ${stale.length} no longer used, ${damaged.length} with damaged markers`);
  for (const text of missing) console.log(`   missing: ${JSON.stringify(text)}`);
  for (const text of stale) console.log(`   no longer used: ${JSON.stringify(text)}`);
  for (const problem of damaged) console.log(`   damaged: ${problem}`);
}

if (broken > 0) {
  console.error(`\n${broken} translation(s) have damaged markers. Fix them before publishing.`);
  process.exit(1);
}
