import { SiteNav } from "@/components/layout/site-nav";
import { Container } from "@/components/primitives/container";
import { siteConfig } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="mt-12 border-t border-line bg-sand/70">
      <Container>
        <div className="flex flex-col gap-8 py-10 sm:py-12">
          <div className="space-y-3">
            <p className="font-display text-2xl text-ink">{siteConfig.siteName}</p>
            <p className="text-sm uppercase tracking-[0.24em] text-stone-600">{siteConfig.credentialsLine}</p>
          </div>
          <SiteNav items={siteConfig.footerNavigation} ariaLabel="Footer navigation" variant="footer" />
        </div>
      </Container>
    </footer>
  );
}
