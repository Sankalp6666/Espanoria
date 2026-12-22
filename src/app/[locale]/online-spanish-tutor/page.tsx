import { LandingPage, landingMetadata } from "@/components/pages/landing-page";
import { localeParam } from "@/i18n/params";

export async function generateMetadata({ params }: PageProps<"/[locale]/online-spanish-tutor">) {
  return landingMetadata(await localeParam(params), "tutor");
}

export default async function Page({ params }: PageProps<"/[locale]/online-spanish-tutor">) {
  return <LandingPage locale={await localeParam(params)} id="tutor" />;
}
