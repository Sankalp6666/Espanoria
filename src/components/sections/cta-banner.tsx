import type { Route } from "next";
import { whatsappEnquiryHref } from "@/lib/enquiry";
import { ButtonAnchor, ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { BackgroundBeams } from "@/components/motion/background-beams";
import { Glow } from "@/components/ui/glow";
import { IconArrowRight, IconWhatsApp } from "@/components/ui/icons";
import { Ornament } from "@/components/ui/ornament";
import { RichText } from "@/components/ui/rich-text";

type CtaBannerProps = {
  id: string;
  eyebrow: string;
  title: string;
  text: string;
  /** Link to the enquiry page, already in the page's language. */
  primary: { label: string; href: Route };
  labels: { whatsapp: string; newTab: string };
  /** Optional reassurance line under the buttons. */
  note?: string;
  /** The page's address in English (for example "/spanish-winter-camp"): the WhatsApp message then says what the visitor asks about. */
  path?: string;
};

/** A navy call-to-action band with an enquiry button and a WhatsApp option. */
export function CtaBanner({ id, eyebrow, title, text, primary, labels, note, path }: CtaBannerProps) {
  return (
    <section aria-labelledby={id} className="theme-dark bg-night relative overflow-hidden">
      <Glow variant="night" />
      <BackgroundBeams />
      <Container className="relative py-16 text-center sm:py-20">
        <p className="eyebrow section-eyebrow">
          <RichText text={eyebrow} />
        </p>
        <h2 id={id} className="mx-auto mt-3 max-w-3xl text-3xl font-semibold sm:text-4xl lg:text-5xl">
          <RichText text={title} />
        </h2>
        <Ornament className="mt-6 justify-center" />
        <p className="mx-auto mt-6 max-w-2xl text-lg">
          <RichText text={text} />
        </p>
        <div className="mt-9 flex flex-col items-stretch justify-center gap-3 xs:flex-row xs:flex-wrap xs:items-center">
          <ButtonLink href={primary.href} variant="gold">
            {primary.label}
            <IconArrowRight className="size-5 rtl:-scale-x-100" />
          </ButtonLink>
          <ButtonAnchor href={whatsappEnquiryHref(path)} variant="outline-light" newTab>
            <IconWhatsApp className="size-5" />
            {labels.whatsapp}
            <span className="sr-only">{labels.newTab}</span>
          </ButtonAnchor>
        </div>
        {note ? <p className="mx-auto mt-6 max-w-2xl text-sm text-navy-200">{note}</p> : null}
      </Container>
    </section>
  );
}
