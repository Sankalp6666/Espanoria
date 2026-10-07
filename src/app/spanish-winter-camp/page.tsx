import { winterCamp } from "@/content/winter-camp";
import { CampPage } from "@/components/templates/camp-page";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: winterCamp.seo.title,
  description: winterCamp.seo.description,
  keywords: winterCamp.seo.keywords,
  path: winterCamp.path,
});

export default function WinterCampPage() {
  return <CampPage content={winterCamp} programmeId="winter-camp" />;
}
