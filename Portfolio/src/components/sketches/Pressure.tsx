"use client";

import { useEffect, useRef } from "react";

const ROWS = ["PEOPLE", "DESIGN", "TECH"];

/** Letters get heavier as the pointer comes closer. */
export function Pressure({ full = false }: { full?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const spans = Array.from(el.querySelectorAll<HTMLSpanElement>("span"));
    let px = -1, py = -1, raf = 0, last = 0;
    const cur = spans.map(() => 300);

    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      px = e.clientX - r.left;
      py = e.clientY - r.top;
      last = performance.now();
    };
    const loop = (t: number) => {
      const r = el.getBoundingClientRect();
      let fx = px, fy = py;
      if (px < 0 || t - last > 2500) {
        fx = r.width * (0.5 + 0.4 * Math.sin(t * 0.0009));
        fy = r.height * (0.5 + 0.3 * Math.cos(t * 0.0012));
      }
      const reach = Math.max(r.width, r.height) * 0.28;
      spans.forEach((s, i) => {
        const b = s.getBoundingClientRect();
        const d = Math.hypot(b.left - r.left + b.width / 2 - fx, b.top - r.top + b.height / 2 - fy);
        const k = Math.max(0, 1 - d / reach);
        const target = 300 + 400 * k * k;
        cur[i] += (target - cur[i]) * 0.15;
        s.style.fontVariationSettings = `"wght" ${cur[i].toFixed(0)}`;
        s.style.color = k > 0.55 ? "var(--accent)" : "";
      });
      raf = requestAnimationFrame(loop);
    };
    if (!reduce) {
      el.addEventListener("pointermove", onMove);
      raf = requestAnimationFrame(loop);
    }
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <div ref={ref} className={`pressure ${full ? "pressure--full" : ""}`} aria-label="People, design, tech — letters that respond to the pointer" role="img">
      {ROWS.map((row) => (
        <div key={row}>
          {row.split("").map((ch, i) => (
            <span key={i} aria-hidden="true">
              {ch}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}
