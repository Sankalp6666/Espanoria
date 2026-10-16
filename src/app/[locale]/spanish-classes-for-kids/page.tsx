import { LandingPage, landingMetadata } from "@/components/pages/landing-page";
import { localeParam } from "@/i18n/params";

export async function generateMetadata({ params }: PageProps<"/[locale]/spanish-classes-for-kids">) {
  return landingMetadata(await localeParam(params), "kids");
}

export default async function Page({ params }: PageProps<"/[locale]/spanish-classes-for-kids">) {
  return <LandingPage locale={await localeParam(params)} id="kids" />;
}
