/**
 * A translation file: each key is an English sentence exactly as written in
 * src/content, and its value is that sentence in the other language.
 */
export type Dictionary = Readonly<Record<string, string>>;

/**
 * Fields that are never translated: addresses, ids, sources, search keywords,
 * the (English-only) share pictures and Spanish or Hindi example words.
 */
export const untranslatedKeys = [
  "id",
  "href",
  "path",
  "src",
  "status",
  "sources",
  "cultureSources",
  "keywords",
  "shareImage",
  "spanishName",
  "infinitive",
  "stem",
  "person",
  "ending",
  "phrase",
] as const;

type UntranslatedKey = (typeof untranslatedKeys)[number];

/** The shape of content after translation: same structure, every text is a plain string. */
export type Localized<T> = T extends string
  ? string
  : T extends readonly (infer Item)[]
    ? readonly Localized<Item>[]
    : T extends object
      ? { readonly [Key in keyof T]: Key extends UntranslatedKey ? T[Key] : Localized<T[Key]> }
      : T;
