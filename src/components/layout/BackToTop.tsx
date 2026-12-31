"use client";

import { ArrowUp } from "lucide-react";

export function BackToTop() {
  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="group inline-flex items-center gap-2 text-sm text-on-dark-muted transition-colors hover:text-on-dark"
    >
      Back to top
      <ArrowUp
        aria-hidden="true"
        size={16}
        strokeWidth={1.5}
        className="transition-transform duration-200 group-hover:-translate-y-0.5"
      />
    </button>
  );
}
