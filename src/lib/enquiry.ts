import { brand, contact } from "@/content/site";
import { isLocale } from "@/i18n/locales";

/**
 * What each page is about, worded for the teacher who reads the WhatsApp
 * message. It is always in English (the teacher teaches in English and Hindi),
 * and the visitor can edit the text before sending it.
 */
const topics: Readonly<Record<string, string>> = {
  "/online-spanish-classes": "online Spanish classes",
  "/spanish-summer-camp": "the Spanish Summer Camp",
  "/spanish-winter-camp": "the Spanish Winter Camp",
  "/ib-spanish-classes": "IB Spanish classes",
  "/igcse-spanish-classes": "IGCSE Spanish classes",
  "/icse-spanish-classes": "ICSE Spanish classes",
  "/cbse-spanish-classes": "Spanish classes for a CBSE student",
  "/dele-exam-preparation": "DELE exam preparation",
  "/spanish-classes-for-kids": "Spanish classes for kids",
  "/spanish-classes-gurugram": "Spanish classes in Gurugram",
  "/online-spanish-tutor": "an online Spanish tutor",
  "/spanish-classes-for-beginners": "Spanish classes for beginners",
  "/spanish-class-fees": "Spanish class fees",
};

/** "/hi/spanish-winter-camp" becomes "/spanish-winter-camp"; the home page is "/". */
function pathWithoutLanguage(pathname: string): string {
  const [, first, ...rest] = pathname.split("/");
  const path = first && isLocale(first) ? `/${rest.join("/")}` : pathname;
  return path.replace(/\/+$/, "") || "/";
}

/**
 * The WhatsApp link that opens a chat with the teacher, with a ready-to-send
 * message so visitors do not face an empty box. When the page is about
 * something specific (a camp, an exam), the message says which one. Nothing is
 * sent until the visitor presses send.
 */
export function whatsappEnquiryHref(pathname?: string): string {
  const topic = pathname ? topics[pathWithoutLanguage(pathname)] : undefined;
  const teacher = brand.founder.name.split(" ")[0];
  const message = `Hello ${teacher}, I found ${brand.displayName} online and would like to know more${topic ? ` about ${topic}` : ""}.`;
  return `${contact.whatsapp.href}?text=${encodeURIComponent(message)}`;
}
