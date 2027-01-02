"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Folder, House, Mail, Menu, User } from "lucide-react";
import { navigation, sectionNavigation } from "@/data/navigation";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";
import { MobileMenu } from "./MobileMenu";

const routeIcons = {
  "/": House,
  "/about": User,
  "/projects": Folder,
  "/contact": Mail,
} as const;

/** Targets for the guided cursor tour (src/data/tour.ts). */
const routeGuides: Record<string, string> = {
  "/": "nav-home",
  "/about": "nav-about",
  "/projects": "nav-projects",
  "/contact": "nav-contact",
};

const sectionGuides: Record<string, string> = {
  "/#work": "nav-work",
  "/#experience": "nav-experience",
  "/#stack": "nav-stack",
};

function isActiveRoute(pathname: string, href: string, exact?: boolean): boolean {
  if (exact) return pathname === href;
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const closeMenu = useCallback(() => {
    setOpen(false);
    menuButtonRef.current?.focus();
  }, []);

  // Lock scroll while the menu is open.
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  return (
    <>
      {/* Page-wide halftone backdrop */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0">
        <div className="halftone halftone-wide mask-tr absolute right-0 top-0 h-[70vh] w-[65vw] opacity-[0.16]" />
        <div className="halftone mask-bl absolute bottom-0 left-0 h-[60vh] w-[55vw] opacity-[0.13]" />
      </div>

      {/* Sidebar (lg+) */}
      <nav
        aria-label="Primary"
        data-guide="sidebar"
        className="site-nav fixed inset-y-0 z-50 hidden w-56 flex-col px-7 py-8 lg:flex"
      >
        <Link
          href="/"
          className="shrink-0 font-pixel text-[15px] leading-none hover:opacity-60"
        >
          {site.name}
        </Link>

        <div className="mt-9 flex flex-1 flex-col gap-4 overflow-y-auto font-mono text-[13px]">
          <div className="flex flex-col gap-2.5">
            {navigation.map((item) => {
              const active = isActiveRoute(pathname, item.href, item.exact);
              const Icon = routeIcons[item.href as keyof typeof routeIcons];
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  data-guide={routeGuides[item.href]}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative inline-flex w-fit items-center gap-2.5 hover:text-ink",
                    active ? "text-ink" : "text-g500",
                  )}
                >
                  {active ? (
                    <span aria-hidden="true" className="w-[15px] text-center">
                      →
                    </span>
                  ) : Icon ? (
                    <Icon aria-hidden="true" size={15} strokeWidth={1.5} className="shrink-0" />
                  ) : null}
                  {item.label}
                </Link>
              );
            })}
          </div>

          <div className="nav-rule" aria-hidden="true" />

          <div className="flex flex-col gap-2.5">
            {sectionNavigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                data-guide={sectionGuides[item.href]}
                className="relative inline-flex w-fit items-center gap-2.5 text-g500 hover:text-ink"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-6 flex shrink-0 flex-col gap-3.5">
          <div className="nav-rule" aria-hidden="true" />
          <div>
            {site.availability ? (
              <p className="flex items-center gap-2 font-mono text-[12px] text-g500">
                <span
                  aria-hidden="true"
                  className="pulse-dot inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                />
                {site.availability}
              </p>
            ) : null}
            {site.location ? (
              <p className="mt-1.5 font-mono text-[10px] uppercase tracking-wider text-g400">
                {site.location}
              </p>
            ) : null}
          </div>
          <div>
            <p className="text-[12px] leading-relaxed text-g400">
              For work, collabs &amp; everything else, reach me at
            </p>
            {site.email ? (
              <a
                href={`mailto:${site.email}`}
                data-guide="email"
                className="mt-1.5 inline-flex w-fit items-center gap-2 font-mono text-[12.5px] text-ink hover:text-g500"
              >
                <Mail aria-hidden="true" size={14} strokeWidth={1.5} />
                {site.email}
              </a>
            ) : (
              <p className="mt-1.5 font-mono text-[12px] text-g400">Email pending</p>
            )}
          </div>
        </div>
      </nav>

      {/* Mobile top bar (<lg) */}
      <header className="sticky top-0 z-50 border-b border-g200/70 bg-white/90 backdrop-blur-md lg:hidden">
        <div className="mx-auto flex max-w-2xl items-center justify-between px-6 py-3">
          <Link href="/" className="font-pixel text-[14px] leading-none">
            {site.name}
          </Link>
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="-mr-1 inline-flex h-8 w-8 items-center justify-center p-1 text-g700 hover:text-ink"
          >
            <Menu aria-hidden="true" size={20} strokeWidth={1.5} />
          </button>
        </div>
      </header>

      <MobileMenu
        open={open}
        pathname={pathname}
        onClose={closeMenu}
      />
    </>
  );
}
