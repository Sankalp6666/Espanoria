/**
 * All of the site's wording that is translated, gathered in one place.
 * Pages read it through getContent() in src/i18n/content.ts, which returns
 * it in the visitor's language.
 */
import { about } from "./about";
import { comingSoon } from "./coming-soon";
import { contactPage } from "./contact";
import { home } from "./home";
import { landingPages } from "./landing-pages";
import { onlineClasses } from "./online-classes";
import { privacy } from "./privacy";
import { programmes } from "./programmes";
import { navigation, site } from "./site";
import { summerCamp } from "./summer-camp";
import { ui } from "./ui";
import { whyEspanoria } from "./why-espanoria";
import { winterCamp } from "./winter-camp";

export const content = {
  site,
  navigation,
  ui,
  home,
  summerCamp,
  winterCamp,
  onlineClasses,
  landingPages,
  about,
  contactPage,
  privacy,
  comingSoon,
  programmes,
  whyEspanoria,
} as const;

export type Content = typeof content;
