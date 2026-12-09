/**
 * Short pieces of wording used by the site's building blocks: the header,
 * footer, menus, buttons and labels that screen readers announce.
 * Words in {curly brackets} are filled in automatically; keep them as they are.
 */
export const ui = {
  skipLink: "Skip to main content",
  /** Read by screen readers after the logo, e.g. "Españoria Learning, home page". */
  homeLinkSuffix: ", home page",
  mainNavLabel: "Main",
  openMenu: "Open menu",
  closeMenu: "Close menu",
  menuLabel: "Menu",
  breadcrumbLabel: "Breadcrumb",
  home: "Home",
  /** Read by screen readers after links that open in a new tab. */
  newTab: "(opens in a new tab)",
  whatsappUs: "WhatsApp us",
  /** Under the call-to-action buttons near the end of a page. */
  ctaNote: "No obligation. Ask us anything by WhatsApp, email or phone.",
  chatWithUs: "Chat with us",
  /** Link under an FAQ answer that points to the Contact page. */
  contactUs: "Contact us",
  chatOnWhatsapp: "Chat with us on WhatsApp",
  quickContact: "Quick contact",
  source: "Source:",
  sourceList: "Sources:",
  logoAlt: "Espanoria Learning logo",
  faqTitle: "Frequently asked questions",
  /** The line under a guide page's heading: who wrote it and when its facts were last checked. */
  byline: {
    author: "Author:",
    reviewed: "Last reviewed:",
  },
  /** Link that opens WhatsApp with this page's title and address ready to send to a friend. */
  shareOnWhatsapp: "Share on WhatsApp",
  theme: {
    /** The light/dark switch. Screen readers also announce whether it is on. */
    darkMode: "Dark mode",
  },
  language: {
    label: "Language",
    menuTitle: "Read this website in",
    /** Shown at the top of every page that is not in English. */
    translatedNotice:
      "This page is translated from our English website. Lessons are mainly taught in English, or in Hindi for students who are more comfortable in it.",
    readInEnglish: "Read in English",
  },
  footer: {
    blurb: "Spanish summer camps, winter camps and live online classes for school students.",
    explore: "Explore",
    contact: "Contact",
    comingSoon: "Coming soon",
    languages: "Languages",
    /** {year} is replaced with the current year. */
    copyright: "© {year} Espanoria Learning. All rights reserved.",
  },
  portrait: {
    placeholder: "Photo of Astha Sachdeva goes here",
    alt: "Astha Sachdeva, founder and Spanish teacher at Espanoria Learning",
  },
  /** Labels on the Summer Camp and Winter Camp pages. */
  camp: {
    detailsButton: "Dates, timings & fees",
    /** Badge at the top of both camp pages. */
    registrationSoon: "Registration opens soon",
    detailsEyebrow: "_De un vistazo_ · At a glance",
    detailsTitle: "Camp details",
    activitiesEyebrow: "_Actividades_",
    scheduleEyebrow: "_El día_ · The day",
    faqEyebrow: "_Preguntas frecuentes_",
    moreEyebrow: "_Más opciones_",
    moreTitle: "Explore our other programmes",
  },
  /** The "explore more" cards at the bottom of the exam and age pages. */
  related: {
    eyebrow: "_Sigue explorando_",
    title: "Explore more",
    linkLabel: "Learn more",
  },
  notFound: {
    title: "Page not found",
    eyebrow: "_Error 404 · Página no encontrada_",
    heading: "_¡Ups!_ We couldn't find that page.",
    text: "The page may have moved, or the address may be mistyped. Let's get you back on track: _¡vamos!_",
    homeLink: "Back to the home page",
    popularPages: "Popular pages",
  },
} as const;
