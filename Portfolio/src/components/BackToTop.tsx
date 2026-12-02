"use client";

import { ArrowUp } from "lucide-react";

export function BackToTop() {
  return (
    <button
      type="button"
      className="mono"
      onClick={() => {
        if (window.__lenis) window.__lenis.scrollTo(0);
        else window.scrollTo({ top: 0, behavior: "smooth" });
        document.querySelector<HTMLElement>(".wordmark")?.focus({ preventScroll: true });
      }}
    >
      Back to top <ArrowUp size={14} aria-hidden="true" />
    </button>
  );
}
