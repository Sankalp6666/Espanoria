import type { Metadata } from "next";
import Link from "next/link";
import { primaryNav } from "@/content/site";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { IconArrowRight } from "@/components/ui/icons";
import { Ornament } from "@/components/ui/ornament";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section aria-labelledby="not-found-title" className="bg-azulejo-light bg-cream-100">
      <Container size="narrow" className="py-20 text-center sm:py-28">
        <p className="eyebrow">
          <span lang="es">Error 404 · Página no encontrada</span>
        </p>
        <h1 id="not-found-title" className="mt-4 text-4xl font-semibold sm:text-5xl">
          <span lang="es">¡Ups!</span> We couldn&apos;t find that page.
        </h1>
        <Ornament className="mt-6 justify-center" />
        <p className="mx-auto mt-6 max-w-xl text-lg text-ink">
          The page may have moved, or the address may be mistyped. Let&apos;s get you back on track:{" "}
          <span lang="es">¡vamos!</span>
        </p>
        <div className="mt-8 flex justify-center">
          <ButtonLink href="/">
            Back to the home page
            <IconArrowRight className="size-5" />
          </ButtonLink>
        </div>
        <nav aria-label="Popular pages" className="mt-10">
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-3">
            {primaryNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="font-semibold text-terracotta-700 underline underline-offset-4">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </section>
  );
}
