"use client";

import { useEffect, useId, useState } from "react";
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
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navItems = filterActivePublicNavItems(items);
  const mobileMenuId = useId();
  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isMobileMenuOpen) {
      return;
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsMobileMenuOpen(false);
      }
    }

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [isMobileMenuOpen]);

  useEffect(() => {
    if (!isMobileMenuOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isMobileMenuOpen]);

  if (variant === "footer") {
    return (
      <nav aria-label={ariaLabel}>
        <ul className="flex flex-wrap gap-x-5 gap-y-3 text-sm uppercase tracking-[0.2em] text-stone-600">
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

  return (
    <div className="flex items-center md:block">
      <button
        type="button"
        aria-expanded={isMobileMenuOpen}
        aria-controls={mobileMenuId}
        aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
        className="relative z-50 inline-flex h-12 w-12 items-center justify-center rounded-full border border-bronze/20 bg-white/80 text-ink shadow-sm transition hover:border-bronze/40 hover:bg-white md:hidden"
        onClick={() => setIsMobileMenuOpen((open) => !open)}
      >
        <span className="sr-only">{isMobileMenuOpen ? "Close menu" : "Open menu"}</span>
        <span className="flex flex-col gap-1.5">
          <span
            className={[
              "block h-0.5 w-5 rounded-full bg-current transition",
              isMobileMenuOpen ? "translate-y-2 rotate-45" : ""
            ].join(" ")}
          />
          <span
            className={[
              "block h-0.5 w-5 rounded-full bg-current transition",
              isMobileMenuOpen ? "opacity-0" : ""
            ].join(" ")}
          />
          <span
            className={[
              "block h-0.5 w-5 rounded-full bg-current transition",
              isMobileMenuOpen ? "-translate-y-2 -rotate-45" : ""
            ].join(" ")}
          />
        </span>
      </button>

      <nav aria-label={ariaLabel} className="hidden md:block">
        <ul className="flex w-max min-w-full flex-nowrap gap-2 text-[0.72rem] uppercase tracking-[0.18em] text-stone-700 sm:text-xs md:min-w-0 md:flex-wrap md:justify-end md:gap-x-3 md:gap-y-2 md:text-sm md:tracking-[0.22em]">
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

      {isMobileMenuOpen ? (
        <div className="mobile-nav-panel fixed inset-0 z-40 md:hidden">
          <div
            className="absolute inset-0 bg-[rgba(27,21,18,0.34)]"
            aria-hidden="true"
            onClick={closeMobileMenu}
          />
          <div className="mobile-nav-drawer absolute right-0 top-0 h-screen w-[min(24rem,88vw)]">
            <div className="flex h-screen min-h-screen w-full flex-col overflow-y-auto rounded-l-[2rem] bg-[#f7efe5] px-6 pb-[calc(2rem+env(safe-area-inset-bottom))] pt-[calc(6rem+env(safe-area-inset-top))] shadow-[-18px_0_44px_rgba(33,28,25,0.16)] ring-1 ring-[rgba(58,45,38,0.08)]">
              <nav aria-label={ariaLabel} id={mobileMenuId} className="flex min-h-full flex-1 flex-col">
                <div className="mb-6 text-[0.72rem] uppercase tracking-[0.3em] text-stone-500">MENU</div>

                <ul className="flex flex-col gap-3">
                  {navItems.map((item, index) => {
                    const isActive = isActiveRoute(pathname, item.href);
                    const linkClassName = [
                      "mobile-nav-item inline-flex min-h-14 items-center justify-between rounded-[1.15rem] border px-4 py-4 text-left text-[0.82rem] uppercase tracking-[0.22em] no-underline transition",
                      isActive
                        ? "border-bronze bg-bronze text-parchment"
                        : "border-bronze/14 bg-[#fffaf4] text-ink hover:border-bronze/28 hover:bg-white"
                    ].join(" ");

                    return (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          aria-current={isActive ? "page" : undefined}
                          className={linkClassName}
                          style={{ animationDelay: `${index * 40}ms` }}
                        >
                          <span>{item.label}</span>
                          <span
                            aria-hidden="true"
                            className={[
                              "text-base leading-none transition-transform",
                              isActive ? "rotate-45" : "translate-x-0.5"
                            ].join(" ")}
                          >
                            +
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>

                <div className="mt-auto pt-8 text-[0.72rem] uppercase tracking-[0.22em] text-stone-500">
                  LRSM BA (Hons) IGP
                </div>
              </nav>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
