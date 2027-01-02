"use client";

export function BackToTop() {
  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="group inline-flex w-fit items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-g500 hover:text-ink"
    >
      Back to top
      <span aria-hidden="true" className="transition-transform group-hover:-translate-y-0.5">
        ↑
      </span>
    </button>
  );
}
