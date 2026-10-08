import { ContactPage, contactMetadata } from "@/components/pages/contact-page";
import { localeParam } from "@/i18n/params";

export async function generateMetadata({ params }: PageProps<"/[locale]/contact">) {
  return contactMetadata(await localeParam(params));
}

export default async function Page({ params }: PageProps<"/[locale]/contact">) {
  return <ContactPage locale={await localeParam(params)} />;
}
