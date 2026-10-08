import { HomePage, homeMetadata } from "@/components/pages/home-page";
import { localeParam } from "@/i18n/params";

export async function generateMetadata({ params }: PageProps<"/[locale]">) {
  return homeMetadata(await localeParam(params));
}

export default async function Page({ params }: PageProps<"/[locale]">) {
  return <HomePage locale={await localeParam(params)} />;
}
