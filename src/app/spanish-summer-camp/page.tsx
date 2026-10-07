import { summerCamp } from "@/content/summer-camp";
import { CampPage } from "@/components/templates/camp-page";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: summerCamp.seo.title,
  description: summerCamp.seo.description,
  keywords: summerCamp.seo.keywords,
  path: summerCamp.path,
});

export default function SummerCampPage() {
  return <CampPage content={summerCamp} programmeId="summer-camp" />;
}
