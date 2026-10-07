import "server-only";
import { content, type Content } from "@/content";
import { facts } from "@/content/facts";
import { contact } from "@/content/site";
import { defaultLocale, type Locale, type TranslatedLocale } from "./locales";
import { untranslatedKeys, type Dictionary, type Localized } from "./types";

export type SiteContent = Localized<Content>;

const dictionaryLoaders: Record<TranslatedLocale, () => Promise<{ default: Dictionary }>> = {
  hi: () => import("./translations/hi"),
  bn: () => import("./translations/bn"),
  mr: () => import("./translations/mr"),
  te: () => import("./translations/te"),
  ta: () => import("./translations/ta"),
  gu: () => import("./translations/gu"),
  kn: () => import("./translations/kn"),
  ml: () => import("./translations/ml"),
  pa: () => import("./translations/pa"),
  or: () => import("./translations/or"),
  as: () => import("./translations/as"),
  ur: () => import("./translations/ur"),
};

/** Values for {group.name} tokens: the details in facts.ts plus contact details. */
const tokenValues = new Map<string, string>([
  ...Object.entries(facts).flatMap(([group, values]) =>
    Object.entries(values).map(([name, value]): [string, string] => [`${group}.${name}`, value]),
  ),
  ["contact.email", contact.email],
  ["contact.phone", contact.phone.display],
]);

const TOKEN = /\{([a-zA-Z]+\.[a-zA-Z]+)\}/g;
const skippedKeys = new Set<string>(untranslatedKeys);

function lookup(text: string, dictionary: Dictionary): string {
  return Object.hasOwn(dictionary, text) ? (dictionary[text] ?? text) : text;
}

/** Translates one text and fills in its {facts}; untranslated text stays in English. */
function translateText(text: string, dictionary: Dictionary): string {
  return lookup(text, dictionary).replace(TOKEN, (token, name: string) => {
    const value = tokenValues.get(name);
    return value === undefined ? token : lookup(value, dictionary);
  });
}

function localizeValue(value: unknown, dictionary: Dictionary): unknown {
  if (typeof value === "string") return translateText(value, dictionary);
  if (Array.isArray(value)) return value.map((item) => localizeValue(item, dictionary));
  if (value !== null && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [
        key,
        skippedKeys.has(key) ? item : localizeValue(item, dictionary),
      ]),
    );
  }
  return value;
}

const cache = new Map<Locale, Promise<SiteContent>>();

async function buildContent(locale: Locale): Promise<SiteContent> {
  const dictionary = locale === defaultLocale ? {} : (await dictionaryLoaders[locale]()).default;
  return localizeValue(content, dictionary) as SiteContent;
}

/** All of the site's wording in one language (computed once per language). */
export function getContent(locale: Locale): Promise<SiteContent> {
  let result = cache.get(locale);
  if (!result) {
    result = buildContent(locale);
    cache.set(locale, result);
  }
  return result;
}
