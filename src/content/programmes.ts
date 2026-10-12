/**
 * The three programmes, as summarised on the home page and in other pages.
 * Each has its own detailed page and content file.
 */
import type { Route } from "next";

export type Programme = {
  id: "summer-camp" | "winter-camp" | "online-classes";
  name: string;
  /** Spanish name, shown above the title. */
  spanishName: string;
  summary: string;
  /** Short facts line; the {details} come from facts.ts. */
  details: string;
  href: Route;
  linkLabel: string;
};

export const programmes: readonly Programme[] = [
  {
    id: "summer-camp",
    name: "Summer Camp",
    spanishName: "Campamento de verano",
    summary:
      "A joyful summer head start in the Spanish language: speaking, words and grammar through games, songs and stories, with a taste of culture.",
    details: "Ages {summerCamp.ages} · 1–20 June · Registration opens soon",
    href: "/spanish-summer-camp",
    linkLabel: "Explore the Summer Camp",
  },
  {
    id: "winter-camp",
    name: "Winter Camp",
    spanishName: "Campamento de invierno",
    summary:
      "Learn Spanish over the winter break through stories, songs and games, with festive traditions from _Navidad_ to _los Reyes Magos_.",
    details: "Ages {winterCamp.ages} · 23 December – 5 January · Registration opens soon",
    href: "/spanish-winter-camp",
    linkLabel: "Explore the Winter Camp",
  },
  {
    id: "online-classes",
    name: "Online Classes",
    spanishName: "Clases en línea",
    summary:
      "Live, interactive lessons matched to IB, Cambridge IGCSE, OxfordAQA and ICSE Spanish, in small groups or one-to-one.",
    details: "1-on-1 & small groups · A1–B2 · {onlineClasses.platform}",
    href: "/online-spanish-classes",
    linkLabel: "Explore Online Classes",
  },
];
