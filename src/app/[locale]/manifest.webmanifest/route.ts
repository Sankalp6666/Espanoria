import { translatedLocales } from "@/i18n/locales";
import { localeParam } from "@/i18n/params";
import { manifestResponse } from "@/lib/manifest";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return translatedLocales.map((locale) => ({ locale }));
}

export async function GET(_request: Request, { params }: RouteContext<"/[locale]/manifest.webmanifest">) {
  return manifestResponse(await localeParam(params));
}
