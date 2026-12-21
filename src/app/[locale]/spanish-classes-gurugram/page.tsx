import { LandingPage, landingMetadata } from "@/components/pages/landing-page";
import { localeParam } from "@/i18n/params";

export async function generateMetadata({ params }: PageProps<"/[locale]/spanish-classes-gurugram">) {
  return landingMetadata(await localeParam(params), "gurugram");
}

export default async function Page({ params }: PageProps<"/[locale]/spanish-classes-gurugram">) {
  return <LandingPage locale={await localeParam(params)} id="gurugram" />;
}
