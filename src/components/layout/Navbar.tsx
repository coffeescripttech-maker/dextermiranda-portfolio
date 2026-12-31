"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { navigation } from "@/data/navigation";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";
import { MobileMenu } from "./MobileMenu";

function resolveActive(pathname: string, hash: string): string | null {
  if (pathname === "/" && hash === "#experience") return "/#experience";
  const match = navigation.find((item) =>
    item.href.startsWith("/#")
      ? false
      : item.exact
        ? pathname === item.href
        : pathname === item.href || pathname.startsWith(`${item.href}/`),
  );
  return match?.href ?? null;
}

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState<string | null>(() =>
    resolveActive(pathname, ""),
  );
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  // Keep the active link in sync with route and hash changes.
  useEffect(() => {
    const update = () => setActiveHref(resolveActive(pathname, window.location.hash));
    update();
    window.addEventListener("hashchange", update);
    window.addEventListener("popstate", update);
    return () => {
      window.removeEventListener("hashchange", update);
      window.removeEventListener("popstate", update);
    };
  }, [pathname]);

  // Add a hairline under the bar after scroll.
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 8);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  const closeMenu = useCallback(() => {
    setOpen(false);
    menuButtonRef.current?.focus();
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 bg-paper transition-shadow duration-200",
        scrolled && "shadow-nav",
      )}
    >
      <div className="container-ed flex h-20 items-center justify-between gap-6">
        <Link
          href="/"
          className="font-serif text-[1.6rem] leading-none tracking-tight transition-colors hover:text-accent"
        >
          {site.name}
        </Link>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {navigation.map((item) => {
              const isActive = activeHref === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    onClick={() => setActiveHref(item.href)}
                    className={cn(
                      "relative inline-block py-2 text-sm transition-colors hover:text-accent",
                      isActive ? "text-ink" : "text-ink-muted",
                    )}
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute inset-x-0 bottom-0.5 h-px origin-left bg-accent transition-transform duration-200",
                        isActive ? "scale-x-100" : "scale-x-0",
                      )}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <button
          ref={menuButtonRef}
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open menu"
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="inline-flex h-11 w-11 items-center justify-center rounded-sm text-ink transition-colors hover:bg-accent-soft lg:hidden"
        >
          <Menu aria-hidden="true" size={22} strokeWidth={1.5} />
        </button>
      </div>

      <MobileMenu
        open={open}
        activeHref={activeHref}
        onClose={closeMenu}
        onNavigate={setActiveHref}
      />
    </header>
  );
}
