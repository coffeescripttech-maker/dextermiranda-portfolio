"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";

export function CopyEmail({ email }: { email: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setStatus("idle"), 2200);
  }

  const label =
    status === "copied"
      ? "Email address copied"
      : status === "failed"
        ? "Could not copy. Select the address instead."
        : "Copy email address";

  return (
    <button
      type="button"
      onClick={copy}
      className="inline-flex min-h-11 items-center gap-2 rounded-[2px] border border-rule px-4 text-sm font-medium text-ink transition-colors hover:border-ink hover:bg-paper-elevated"
    >
      {status === "copied" ? (
        <Check aria-hidden="true" size={16} strokeWidth={1.5} className="text-accent" />
      ) : (
        <Copy aria-hidden="true" size={16} strokeWidth={1.5} />
      )}
      {label}
      <span aria-live="polite" className="sr-only">
        {status === "copied" ? "Email address copied to clipboard." : ""}
      </span>
    </button>
  );
}
