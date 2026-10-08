import { CampPage, campMetadata } from "@/components/templates/camp-page";
import { localeParam } from "@/i18n/params";

export async function generateMetadata({ params }: PageProps<"/[locale]/spanish-summer-camp">) {
  return campMetadata(await localeParam(params), "summerCamp");
}

export default async function Page({ params }: PageProps<"/[locale]/spanish-summer-camp">) {
  return <CampPage locale={await localeParam(params)} camp="summerCamp" />;
}
