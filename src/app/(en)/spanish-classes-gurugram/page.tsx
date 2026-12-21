import { LandingPage, landingMetadata } from "@/components/pages/landing-page";

export function generateMetadata() {
  return landingMetadata("en", "gurugram");
}

export default function Page() {
  return <LandingPage locale="en" id="gurugram" />;
}
