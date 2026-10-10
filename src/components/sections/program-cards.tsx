import Link from "next/link";
import type { Programme } from "@/content/programmes";
import type { SiteContent } from "@/i18n/content";
import { localizeHref, type Locale } from "@/i18n/locales";
import { IconArrowRight, IconLaptop, IconSnowflake, IconSun } from "@/components/ui/icons";
import { CardSpotlight } from "@/components/motion/card-spotlight";
import { RichText } from "@/components/ui/rich-text";

const programmeIcons: Record<Programme["id"], typeof IconSun> = {
  "summer-camp": IconSun,
  "winter-camp": IconSnowflake,
  "online-classes": IconLaptop,
};

type ProgramCardsProps = {
  locale: Locale;
  programmes: SiteContent["programmes"];
  exclude?: Programme["id"];
};

/** The three programme cards. The whole card is clickable. */
export function ProgramCards({ locale, programmes, exclude }: ProgramCardsProps) {
  const items = programmes.filter((programme) => programme.id !== exclude);

  return (
    <ul className={items.length === 3 ? "grid gap-6 md:grid-cols-3" : "grid gap-6 md:grid-cols-2"}>
      {items.map((programme) => {
        const Icon = programmeIcons[programme.id];
        return (
          <li
            key={programme.id}
            className="reveal card-premium group flex flex-col rounded-[1.75rem] border border-line bg-card shadow-card has-[a:focus-visible]:outline-3 has-[a:focus-visible]:outline-offset-4 has-[a:focus-visible]:outline-focus"
          >
            <CardSpotlight />
            <div
              className={`bg-programme-${programme.id} flex items-center justify-between rounded-t-[calc(1.75rem-1px)] px-6 py-5 text-white`}
            >
              <span className="font-serif text-lg text-white italic" lang="es">
                {programme.spanishName}
              </span>
              <Icon className="size-7" />
            </div>
            <div className="flex flex-1 flex-col p-6">
              <h3 className="text-2xl font-semibold">
                <Link
                  href={localizeHref(locale, programme.href)}
                  className="after:absolute after:inset-0 focus-visible:outline-none"
                >
                  {programme.name}
                </Link>
              </h3>
              <p className="mt-3 text-ink">
                <RichText text={programme.summary} />
              </p>
              <p className="mt-4 text-sm font-semibold text-ink-muted">
                <RichText text={programme.details} />
              </p>
              <span className="mt-auto inline-flex items-center gap-2 pt-6 font-semibold text-accent group-hover:underline group-hover:underline-offset-4">
                {programme.linkLabel}
                <IconArrowRight className="size-5 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none rtl:-scale-x-100 rtl:group-hover:-translate-x-1" />
              </span>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
