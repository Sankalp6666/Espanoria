import Link from "next/link";
import type { ReactNode } from "react";
import { Container } from "@/components/ui/container";
import { Glow } from "@/components/ui/glow";
import { Ornament } from "@/components/ui/ornament";
import { RichText } from "@/components/ui/rich-text";
import type { Crumb } from "@/lib/structured-data";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  lead: string;
  /** Breadcrumb trail, ending with the current page. */
  breadcrumbs: readonly Crumb[];
  breadcrumbLabel: string;
  children?: ReactNode;
  /** A small line under the buttons, e.g. who wrote the page and when it was last checked. */
  meta?: ReactNode;
};

/** The top band of every inner page. */
export function PageHero({ eyebrow, title, lead, breadcrumbs, breadcrumbLabel, children, meta }: PageHeroProps) {
  const current = breadcrumbs.at(-1);

  return (
    <section aria-labelledby="page-title" className="bg-azulejo-light relative overflow-hidden border-b border-line bg-paper-alt">
      <Glow variant="cool" />
      <Container className="relative py-14 sm:py-20">
        <nav aria-label={breadcrumbLabel}>
          <ol className="flex flex-wrap items-center gap-2 text-sm text-ink-muted">
            {breadcrumbs.map((crumb) => (
              <li key={crumb.path} className="flex items-center gap-2">
                {crumb === current ? (
                  <span aria-current="page" className="font-semibold text-heading">
                    {crumb.name}
                  </span>
                ) : (
                  <>
                    <Link href={crumb.path} className="underline decoration-gold-500/60 underline-offset-4 hover:text-accent">
                      {crumb.name}
                    </Link>
                    <span aria-hidden="true">/</span>
                  </>
                )}
              </li>
            ))}
          </ol>
        </nav>

        <p className="eyebrow section-eyebrow mt-8">
          <RichText text={eyebrow} />
        </p>
        <h1 id="page-title" className="mt-3 max-w-3xl text-4xl font-semibold sm:text-5xl lg:text-[3.6rem]">
          <RichText text={title} />
        </h1>
        <Ornament className="mt-6" />
        <p className="mt-6 max-w-2xl text-lg text-ink sm:text-xl">
          <RichText text={lead} />
        </p>
        {children ? <div className="mt-8 flex flex-wrap gap-3">{children}</div> : null}
        {meta ? <div className={children ? "mt-6" : "mt-8"}>{meta}</div> : null}
      </Container>
    </section>
  );
}
