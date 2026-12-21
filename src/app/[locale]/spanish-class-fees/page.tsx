import { LandingPage, landingMetadata } from "@/components/pages/landing-page";
import { localeParam } from "@/i18n/params";

export async function generateMetadata({ params }: PageProps<"/[locale]/spanish-class-fees">) {
  return landingMetadata(await localeParam(params), "fees");
}

export default async function Page({ params }: PageProps<"/[locale]/spanish-class-fees">) {
  return <LandingPage locale={await localeParam(params)} id="fees" />;
}
