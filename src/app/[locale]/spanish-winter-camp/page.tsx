import { CampPage, campMetadata } from "@/components/templates/camp-page";
import { localeParam } from "@/i18n/params";

export async function generateMetadata({ params }: PageProps<"/[locale]/spanish-winter-camp">) {
  return campMetadata(await localeParam(params), "winterCamp");
}

export default async function Page({ params }: PageProps<"/[locale]/spanish-winter-camp">) {
  return <CampPage locale={await localeParam(params)} camp="winterCamp" />;
}
