"use client";

import { usePathname } from "next/navigation";
import { parsePathname } from "@/i18n/locales";
import { RichText } from "@/components/ui/rich-text";
import { useSearch } from "./use-search";

type TranslationNoticeProps = {
  text: string;
  readInEnglish: string;
};

/** A slim note on translated pages, with a link to the same page in English. */
export function TranslationNotice({ text, readInEnglish }: TranslationNoticeProps) {
  const { path } = parsePathname(usePathname());
  const search = useSearch();

  return (
    <div className="border-b border-line bg-paper-alt">
      <p className="mx-auto max-w-6xl px-4 py-2.5 text-sm text-ink-muted sm:px-6 lg:px-8">
        <RichText text={text} />{" "}
        <a href={`${path}${search}`} hrefLang="en-IN" lang="en" className="font-semibold text-accent underline underline-offset-4">
          {readInEnglish}
        </a>
      </p>
    </div>
  );
}
