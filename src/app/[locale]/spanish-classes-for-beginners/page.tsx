import { LandingPage, landingMetadata } from "@/components/pages/landing-page";
import { localeParam } from "@/i18n/params";

export async function generateMetadata({ params }: PageProps<"/[locale]/spanish-classes-for-beginners">) {
  return landingMetadata(await localeParam(params), "beginners");
}

export default async function Page({ params }: PageProps<"/[locale]/spanish-classes-for-beginners">) {
  return <LandingPage locale={await localeParam(params)} id="beginners" />;
}
