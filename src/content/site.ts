import { siteManifest } from "@/content/assets";
import type { NavItem, RouteHref, SiteConfig } from "@/types/content";

const routeByLabel: Record<string, RouteHref> = {
  Home: "/",
  About: "/about",
  Repertoire: "/repertoire",
  Gallery: "/gallery",
  "Private Events": "/private-events",
  Contact: "/contact"
};

function buildNavigation(labels: string[]): NavItem[] {
  return labels.flatMap((label) => {
    const href = routeByLabel[label];

    return href ? [{ label, href }] : [];
  });
}

function insertAfter(items: NavItem[], matchLabel: string, nextItem: NavItem): NavItem[] {
  if (items.some((item) => item.href === nextItem.href)) {
    return items;
  }

  const index = items.findIndex((item) => item.label === matchLabel);

  if (index === -1) {
    return [...items, nextItem];
  }

  return [...items.slice(0, index + 1), nextItem, ...items.slice(index + 1)];
}

const repertoireNavItem: NavItem = { label: "Repertoire", href: "/repertoire" };
const mainNavigation = insertAfter(buildNavigation(siteManifest.navigation), "About", repertoireNavItem);
const footerNavigation = insertAfter(buildNavigation(siteManifest.footer_navigation), "About", repertoireNavItem);

export const siteConfig: SiteConfig = {
  siteName: siteManifest.site_name,
  siteUrl: siteManifest.site_url,
  titleTemplate: "%s | Bianca von Oppell",
  description:
    "Public-facing rebuild scaffold for Bianca von Oppell with local assets and data-driven page structure.",
  navigation: mainNavigation,
  footerNavigation,
  credentialsLine: "LRSM BA (Hons) IGP",
  externalLinks: siteManifest.external_links
};
