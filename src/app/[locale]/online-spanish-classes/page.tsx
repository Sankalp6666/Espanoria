import { OnlineClassesPage, onlineClassesMetadata } from "@/components/pages/online-classes-page";
import { localeParam } from "@/i18n/params";

export async function generateMetadata({ params }: PageProps<"/[locale]/online-spanish-classes">) {
  return onlineClassesMetadata(await localeParam(params));
}

export default async function Page({ params }: PageProps<"/[locale]/online-spanish-classes">) {
  return <OnlineClassesPage locale={await localeParam(params)} />;
}
