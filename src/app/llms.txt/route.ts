import { facts } from "@/content/facts";
import { brand, contact } from "@/content/site";
import { getContent } from "@/i18n/content";
import { locales, localeInfo, localizeHref } from "@/i18n/locales";
import { plainText } from "@/lib/text";
import { absoluteUrl, allowIndexing } from "@/lib/site-config";

export const dynamic = "force-static";

/**
 * /llms.txt: a short, plain-text summary of the site for AI assistants and
 * search tools. Built from the same content as the pages (so it can never
 * disagree with them), and only served while indexing is switched on.
 */
export async function GET() {
  if (!allowIndexing) return new Response("Not found", { status: 404 });

  const t = await getContent("en");
  const pages = [
    { name: "Home", path: "/", summary: t.home.seo.description },
    { name: t.onlineClasses.hero.title, path: t.onlineClasses.path, summary: t.onlineClasses.seo.description },
    { name: t.summerCamp.hero.title, path: t.summerCamp.path, summary: t.summerCamp.seo.description },
    { name: t.winterCamp.hero.title, path: t.winterCamp.path, summary: t.winterCamp.seo.description },
    ...Object.values(t.landingPages).map((page) => ({ name: page.hero.title, path: page.path, summary: page.seo.description })),
    { name: "About Astha Sachdeva", path: t.about.path, summary: t.about.seo.description },
    { name: "Contact", path: t.contactPage.path, summary: t.contactPage.seo.description },
  ] as const;

  const lines = [
    `# ${brand.name}`,
    "",
    `> ${plainText(t.site.description)}`,
    "",
    "## Pages",
    ...pages.map((page) => `- [${plainText(page.name)}](${absoluteUrl(localizeHref("en", page.path))}): ${plainText(page.summary)}`),
    "",
    "## Key facts",
    `- Every class is taught by ${brand.founder.name}, the founder, who holds the DELE C1 from Instituto Cervantes.`,
    `- Online classes: one-to-one ${facts.onlineClasses.oneToOneFees} for 16 classes; groups of 2 or 3 ${facts.onlineClasses.smallGroupFees} per student; groups of 4 to 6 ${facts.onlineClasses.groupFees} per student (all fees include taxes).`,
    `- Summer Camp: ${facts.summerCamp.fees} per student for the full camp (includes taxes). Winter Camp: ${facts.winterCamp.fees} per student for the full camp (includes taxes).`,
    "- Registration for the camps opens soon. For the in-person camp venue and any other detail, contact us.",
    "",
    "## Contact",
    `- Email: ${contact.email}`,
    `- Phone and WhatsApp: ${contact.phone.display} (${contact.whatsapp.href})`,
    "",
    "## Other languages",
    `The website is also available in ${locales
      .filter((locale) => locale !== "en")
      .map((locale) => `${localeInfo[locale].nativeName} (${absoluteUrl(localizeHref(locale, "/"))})`)
      .join(", ")}.`,
    "",
  ];

  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
