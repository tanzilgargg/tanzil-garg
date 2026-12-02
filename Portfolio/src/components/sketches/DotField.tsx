"use client";

import { useEffect, useRef } from "react";

type Props = { className?: string; spacing?: number; radius?: number; interactive?: boolean };

/**
 * A grid of points that leans away from the pointer (or a slow wandering
 * point on touch / idle). Pauses offscreen; draws one still frame for
 * reduced motion.
 */
export function DotField({ className, spacing = 30, radius = 170, interactive = true }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let w = 0, h = 0, dpr = 1, raf = 0, visible = true;
    let px = -9999, py = -9999, active = false, lastMove = 0;
    let tx = -9999, ty = -9999; // smoothed target

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width;
      h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (reduce) draw(0);
    };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      // idle: a slow lissajous wanderer
      if (!active || t - lastMove > 2500) {
        const ix = w * (0.5 + 0.32 * Math.sin(t * 0.00023));
        const iy = h * (0.5 + 0.28 * Math.sin(t * 0.00031 + 1));
        tx += (ix - tx) * 0.03;
        ty += (iy - ty) * 0.03;
      } else {
        tx += (px - tx) * 0.16;
        ty += (py - ty) * 0.16;
      }
      if (tx < -1000) {
        tx = w / 2;
        ty = h / 2;
      }
      const off = (spacing / 2) | 0;
      for (let y = off; y < h; y += spacing) {
        for (let x = off; x < w; x += spacing) {
          const dx = x - tx;
          const dy = y - ty;
          const d = Math.hypot(dx, dy);
          let ox = 0, oy = 0, s = 1, a = 0.16;
          if (d < radius) {
            const f = 1 - d / radius;
            const e = f * f;
            ox = (dx / (d || 1)) * e * spacing * 0.9;
            oy = (dy / (d || 1)) * e * spacing * 0.9;
            s = 1 + e * 1.6;
            a = 0.16 + e * 0.75;
          }
          ctx.fillStyle = d < radius * 0.55 ? `rgba(166,154,131,${a})` : `rgba(233,231,225,${a})`;
          ctx.beginPath();
          ctx.arc(x + ox, y + oy, 1.1 * s, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    const loop = (t: number) => {
      if (visible && !document.hidden) draw(t);
      raf = requestAnimationFrame(loop);
    };

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      px = e.clientX - r.left;
      py = e.clientY - r.top;
      active = px >= 0 && py >= 0 && px <= r.width && py <= r.height;
      lastMove = performance.now();
    };

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(canvas);
    if (!reduce) {
      if (interactive) window.addEventListener("pointermove", onMove, { passive: true });
      raf = requestAnimationFrame(loop);
    }
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
    };
  }, [spacing, radius, interactive]);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
