import Link from "next/link";
import { enquireLink, primaryNav } from "@/content/site";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { Logo } from "@/components/brand/logo";
import { Wordmark } from "@/components/brand/wordmark";
import { MobileMenu } from "./mobile-menu";
import { NavLinks } from "./nav-links";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-cream-200/80 bg-cream-50/95 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between gap-3 sm:h-20">
        <Link href="/" className="flex min-w-0 items-center gap-2.5 sm:gap-3">
          <Logo size={44} />
          <Wordmark />
          <span className="sr-only">, home page</span>
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <NavLinks items={primaryNav} layout="bar" />
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden sm:block">
            <ButtonLink href={enquireLink.href} size="sm">
              {enquireLink.label}
            </ButtonLink>
          </div>
          <MobileMenu items={primaryNav} />
        </div>
      </Container>
    </header>
  );
}
