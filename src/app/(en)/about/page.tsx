import { AboutPage, aboutMetadata } from "@/components/pages/about-page";

export function generateMetadata() {
  return aboutMetadata("en");
}

export default function Page() {
  return <AboutPage locale="en" />;
}
