import { CampPage, campMetadata } from "@/components/templates/camp-page";

export function generateMetadata() {
  return campMetadata("en", "summerCamp");
}

export default function Page() {
  return <CampPage locale="en" camp="summerCamp" />;
}
