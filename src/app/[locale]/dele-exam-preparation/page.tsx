import { LandingPage, landingMetadata } from "@/components/pages/landing-page";
import { localeParam } from "@/i18n/params";

export async function generateMetadata({ params }: PageProps<"/[locale]/dele-exam-preparation">) {
  return landingMetadata(await localeParam(params), "dele");
}

export default async function Page({ params }: PageProps<"/[locale]/dele-exam-preparation">) {
  return <LandingPage locale={await localeParam(params)} id="dele" />;
}
