import { AboutPage, aboutMetadata } from "@/components/pages/about-page";
import { localeParam } from "@/i18n/params";

export async function generateMetadata({ params }: PageProps<"/[locale]/about">) {
  return aboutMetadata(await localeParam(params));
}

export default async function Page({ params }: PageProps<"/[locale]/about">) {
  return <AboutPage locale={await localeParam(params)} />;
}
