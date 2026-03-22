import Link from "next/link";

import { SiteNav } from "@/components/layout/site-nav";
import { Container } from "@/components/primitives/container";
import { siteConfig } from "@/content/site";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-parchment/90 shadow-shell backdrop-blur-xl">
      <Container>
        <div className="relative flex items-center justify-between gap-4 py-3 sm:py-4 md:flex-row md:items-center md:justify-between">
          <Link
            href="/"
            className="max-w-[16rem] font-display text-[1.55rem] leading-tight tracking-[0.08em] text-ink no-underline sm:text-[1.8rem] md:max-w-xs md:text-[1.95rem]"
          >
            Bianca <span className="whitespace-nowrap">von Oppell</span>
          </Link>
          <SiteNav items={siteConfig.navigation} ariaLabel="Primary navigation" variant="header" />
        </div>
      </Container>
    </header>
  );
}
