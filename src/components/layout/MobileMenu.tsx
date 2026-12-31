"use client";

import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import Link from "next/link";
import { navigation } from "@/data/navigation";

interface MobileMenuProps {
  open: boolean;
  activeHref: string | null;
  onClose: () => void;
  onNavigate: (href: string) => void;
}

export function MobileMenu({ open, activeHref, onClose, onNavigate }: MobileMenuProps) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const panel = panelRef.current;
    const focusable = panel?.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled])',
    );
    focusable?.[0]?.focus();

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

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
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      ref={panelRef}
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      className="fixed inset-0 z-50 flex flex-col bg-paper lg:hidden"
    >
      <div className="container-ed flex h-20 shrink-0 items-center justify-between">
        <span className="font-serif text-2xl tracking-tight">Dexter Miranda</span>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close menu"
          className="inline-flex h-11 w-11 items-center justify-center rounded-sm text-ink transition-colors hover:bg-accent-soft"
        >
          <X aria-hidden="true" size={22} strokeWidth={1.5} />
        </button>
      </div>

      <nav aria-label="Mobile" className="container-ed flex flex-1 flex-col justify-center">
        <ul className="flex flex-col">
          {navigation.map((item, index) => {
            const isActive = activeHref === item.href;
            return (
              <li key={item.href} className="border-t border-rule last:border-b">
                <Link
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => {
                    onNavigate(item.href);
                    onClose();
                  }}
                  className="flex items-baseline gap-5 py-5 font-serif text-4xl leading-none tracking-tight transition-colors hover:text-accent"
                >
                  <span className="text-label text-ink-muted" aria-hidden="true">
                    0{index + 1}
                  </span>
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="container-ed pb-10">
        <p className="text-label text-ink-muted">Software Developer / Creative Builder</p>
      </div>
    </div>
  );
}
