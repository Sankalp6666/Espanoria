import { OnlineClassesPage, onlineClassesMetadata } from "@/components/pages/online-classes-page";

export function generateMetadata() {
  return onlineClassesMetadata("en");
}

export default function Page() {
  return <OnlineClassesPage locale="en" />;
}
