import { PrivacyPage, privacyMetadata } from "@/components/pages/privacy-page";
import { localeParam } from "@/i18n/params";

export async function generateMetadata({ params }: PageProps<"/[locale]/privacy">) {
  return privacyMetadata(await localeParam(params));
}

export default async function Page({ params }: PageProps<"/[locale]/privacy">) {
  return <PrivacyPage locale={await localeParam(params)} />;
}
