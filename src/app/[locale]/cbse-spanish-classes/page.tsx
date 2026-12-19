import { LandingPage, landingMetadata } from "@/components/pages/landing-page";
import { localeParam } from "@/i18n/params";

export async function generateMetadata({ params }: PageProps<"/[locale]/cbse-spanish-classes">) {
  return landingMetadata(await localeParam(params), "cbse");
}

export default async function Page({ params }: PageProps<"/[locale]/cbse-spanish-classes">) {
  return <LandingPage locale={await localeParam(params)} id="cbse" />;
}
