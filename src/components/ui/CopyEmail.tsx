"use client";

import { useEffect, useRef, useState } from "react";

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
    status === "copied" ? "Copied" : status === "failed" ? "Copy failed" : "Copy";

  return (
    <>
      <button
        type="button"
        onClick={copy}
        className="shrink-0 rounded-md bg-ink px-3 py-1.5 text-[12px] font-medium text-white hover:bg-g700"
      >
        {label}
      </button>
      <span aria-live="polite" className="sr-only">
        {status === "copied"
          ? "Email address copied to clipboard."
          : status === "failed"
            ? "Could not copy. Select the address instead."
            : ""}
      </span>
    </>
  );
}
