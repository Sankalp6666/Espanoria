import { PrivacyPage, privacyMetadata } from "@/components/pages/privacy-page";

export function generateMetadata() {
  return privacyMetadata("en");
}

export default function Page() {
  return <PrivacyPage locale="en" />;
}
