"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { Folder, House, Mail, User, X } from "lucide-react";
import { navigation, sectionNavigation } from "@/data/navigation";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

const routeIcons = {
  "/": House,
  "/about": User,
  "/projects": Folder,
  "/contact": Mail,
} as const;

interface MobileMenuProps {
  open: boolean;
  pathname: string;
  onClose: () => void;
}

export function MobileMenu({ open, pathname, onClose }: MobileMenuProps) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const panel = panelRef.current;
    const focusable = panel?.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled])',
    );
    focusable?.[0]?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      if (event.key !== "Tab" || !panel) return;

      const items = panel.querySelectorAll<HTMLElement>('a[href], button:not([disabled])');
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      ref={panelRef}
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      className="fixed inset-0 z-[60] flex flex-col bg-white lg:hidden"
    >
      <div className="flex shrink-0 items-center justify-between border-b border-g200 px-6 py-3">
        <Link href="/" onClick={onClose} className="font-pixel text-[14px] leading-none">
          {site.name}
        </Link>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close menu"
          className="-mr-1 inline-flex h-8 w-8 items-center justify-center p-1 text-g700 hover:text-ink"
        >
          <X aria-hidden="true" size={20} strokeWidth={1.5} />
        </button>
      </div>

      <nav
        aria-label="Mobile"
        className="flex flex-1 flex-col overflow-y-auto px-7 py-8 font-mono text-[16px]"
      >
        <div className="flex flex-col gap-4">
          {navigation.map((item) => {
            const active = item.exact
              ? pathname === item.href
              : pathname === item.href || pathname.startsWith(`${item.href}/`);
            const Icon = routeIcons[item.href as keyof typeof routeIcons];
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative inline-flex w-fit items-center gap-3 hover:text-ink",
                  active ? "text-ink" : "text-g700",
                )}
              >
                {active ? (
                  <span aria-hidden="true" className="w-[17px] text-center">
                    →
                  </span>
                ) : Icon ? (
                  <Icon aria-hidden="true" size={17} strokeWidth={1.5} className="shrink-0" />
                ) : null}
                {item.label}
              </Link>
            );
          })}
        </div>

        <div className="my-6 h-px bg-g200" aria-hidden="true" />

        <div className="flex flex-col gap-4">
          {sectionNavigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              className="relative inline-flex w-fit items-center gap-3 text-g700 hover:text-ink"
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="mt-auto pt-10">
          {site.availability ? (
            <p className="flex items-center gap-2 text-[13px] text-g500">
              <span
                aria-hidden="true"
                className="pulse-dot inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
              />
              {site.availability}
            </p>
          ) : null}
          {site.location ? (
            <p className="mt-1.5 text-[11px] uppercase tracking-wider text-g400">
              {site.location}
            </p>
          ) : null}
          <p className="mt-6 text-[12px] leading-relaxed text-g400">
            For work, collabs &amp; everything else, reach me at
          </p>
          {site.email ? (
            <a
              href={`mailto:${site.email}`}
              className="mt-1.5 inline-flex w-fit items-center gap-2 text-[13px] text-ink hover:text-g500"
            >
              <Mail aria-hidden="true" size={15} strokeWidth={1.5} />
              {site.email}
            </a>
          ) : null}
        </div>
      </nav>
    </div>
  );
}
