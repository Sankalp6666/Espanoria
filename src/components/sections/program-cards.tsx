import Link from "next/link";
import { programmes, type Programme } from "@/content/programmes";
import { IconArrowRight, IconLaptop, IconSnowflake, IconSun } from "@/components/ui/icons";
import { RichText } from "@/components/ui/rich-text";

const programmeIcons: Record<Programme["id"], typeof IconSun> = {
  "summer-camp": IconSun,
  "winter-camp": IconSnowflake,
  "online-classes": IconLaptop,
};

/** The three programme cards. The whole card is clickable. */
export function ProgramCards({ exclude }: { exclude?: Programme["id"] }) {
  const items = programmes.filter((programme) => programme.id !== exclude);

  return (
    <ul className={items.length === 3 ? "grid gap-6 md:grid-cols-3" : "grid gap-6 md:grid-cols-2"}>
      {items.map((programme) => {
        const Icon = programmeIcons[programme.id];
        return (
          <li
            key={programme.id}
            className="reveal group relative flex flex-col overflow-hidden rounded-[1.75rem] border border-cream-200 bg-white shadow-card transition-shadow duration-300 hover:shadow-lift has-[a:focus-visible]:outline-3 has-[a:focus-visible]:outline-offset-4 has-[a:focus-visible]:outline-terracotta-600"
          >
            <div className="flex items-center justify-between bg-navy-900 bg-azulejo px-6 py-5 text-gold-400">
              <span className="font-serif text-lg text-cream-50 italic" lang="es">
                {programme.spanishName}
              </span>
              <Icon className="size-7" />
            </div>
            <div className="flex flex-1 flex-col p-6">
              <h3 className="text-2xl font-semibold">
                <Link href={programme.href} className="after:absolute after:inset-0 focus-visible:outline-none">
                  {programme.name}
                </Link>
              </h3>
              <p className="mt-3 text-ink">
                <RichText text={programme.summary} />
              </p>
              <p className="mt-4 text-sm font-semibold text-ink-muted">
                <RichText text={programme.details} />
              </p>
              <span className="mt-auto inline-flex items-center gap-2 pt-6 font-semibold text-terracotta-700 group-hover:underline group-hover:underline-offset-4">
                {programme.linkLabel}
                <IconArrowRight className="size-5 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none" />
              </span>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
