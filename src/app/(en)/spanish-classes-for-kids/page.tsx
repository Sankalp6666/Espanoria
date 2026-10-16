import { LandingPage, landingMetadata } from "@/components/pages/landing-page";

export function generateMetadata() {
  return landingMetadata("en", "kids");
}

export default function Page() {
  return <LandingPage locale="en" id="kids" />;
}
