"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** Gentle scroll parallax for large images. Off for reduced motion. */
export function Parallax({ children, amount = 0.12 }: { children: ReactNode; amount?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const inner = el.firstElementChild as HTMLElement | null;
    if (!inner) return;
    let raf = 0;
    const loop = () => {
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      if (r.bottom > 0 && r.top < vh) {
        const p = (r.top + r.height / 2 - vh / 2) / vh;
        inner.style.transform = `translate3d(0, ${(p * amount * 100).toFixed(2)}px, 0) scale(${1 + amount})`;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [amount]);
  return (
    <div ref={ref} style={{ overflow: "hidden" }}>
      <div className="parallax">{children}</div>
    </div>
  );
}
