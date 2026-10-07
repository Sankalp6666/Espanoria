import { ContactPage, contactMetadata } from "@/components/pages/contact-page";

export function generateMetadata() {
  return contactMetadata("en");
}

export default async function Page({ searchParams }: PageProps<"/contact">) {
  const { interest } = await searchParams;
  return <ContactPage locale="en" interest={interest} />;
}
