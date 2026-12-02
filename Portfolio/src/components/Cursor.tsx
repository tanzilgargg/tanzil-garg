"use client";

import { useEffect, useRef } from "react";

/**
 * Dot + ring cursor. Only on devices with a fine pointer that can hover,
 * and never when the visitor prefers reduced motion.
 * Add data-cursor="Label" to any element to show a label in the ring.
 */
export function Cursor() {
  const root = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce || !root.current) return;
    document.documentElement.classList.add("has-cursor");

    let x = -100, y = -100, rx = -100, ry = -100, raf = 0;
    const el = root.current;

    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      el.classList.remove("is-hidden");
      const t = (e.target as Element | null)?.closest?.("a, button, [data-cursor], label, summary, input, textarea");
      const text = t?.getAttribute("data-cursor") ?? "";
      el.classList.toggle("has-label", !!text);
      el.classList.toggle("is-link", !!t && !text && !t.matches("input, textarea"));
      if (label.current && text) label.current.textContent = text;
    };
    const loop = () => {
      rx += (x - rx) * 0.18;
      ry += (y - ry) * 0.18;
      if (dot.current) dot.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      if (ring.current) ring.current.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    const leave = () => el.classList.add("is-hidden");
    const down = () => el.classList.add("is-down");
    const up = () => el.classList.remove("is-down");

    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      document.documentElement.classList.remove("has-cursor");
    };
  }, []);

  return (
    <div ref={root} className="cursor is-hidden" aria-hidden="true">
      <div ref={ring} className="cursor__ring" style={{ left: 0, top: 0 }}>
        <span ref={label} className="cursor__label" />
      </div>
      <div ref={dot} className="cursor__dot" />
    </div>
  );
}
