"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { filterActivePublicNavItems } from "@/components/layout/public-nav-items";
import type { NavItem } from "@/types/content";

type SiteNavProps = {
  items: NavItem[];
  ariaLabel: string;
  variant?: "header" | "footer";
};

function isActiveRoute(pathname: string, href: string) {
  if (href === "/") {
    return pathname === href;
  }

  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteNav({ items, ariaLabel, variant = "header" }: SiteNavProps) {
  const pathname = usePathname();
  const navItems = filterActivePublicNavItems(items);

  const navClassName =
    variant === "footer" ? undefined : "nav-scrollbar-hidden -mx-1 overflow-x-auto pb-1 md:mx-0 md:overflow-visible md:pb-0";
  const listClassName =
    variant === "footer"
      ? "flex flex-wrap gap-x-5 gap-y-3 text-sm uppercase tracking-[0.2em] text-stone-600"
      : "flex w-max min-w-full flex-nowrap gap-2 text-[0.72rem] uppercase tracking-[0.18em] text-stone-700 sm:text-xs md:min-w-0 md:flex-wrap md:justify-end md:gap-x-3 md:gap-y-2 md:text-sm md:tracking-[0.22em]";

  return (
    <nav aria-label={ariaLabel} className={navClassName}>
      <ul className={listClassName}>
        {navItems.map((item) => {
          const isActive = isActiveRoute(pathname, item.href);
          const linkClassName = [
            "inline-flex items-center justify-center whitespace-nowrap rounded-full border px-3.5 py-2 no-underline transition md:px-4",
            isActive
              ? "border-bronze bg-bronze text-parchment"
              : "border-transparent bg-transparent text-inherit hover:border-bronze/30 hover:bg-white/70 hover:text-ink"
          ].join(" ");

          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={linkClassName}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
