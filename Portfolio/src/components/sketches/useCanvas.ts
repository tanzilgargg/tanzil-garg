"use client";

import { useEffect, useRef } from "react";

export type Ctx = {
  ctx: CanvasRenderingContext2D;
  w: number;
  h: number;
  t: number;
  dt: number;
  pointer: { x: number; y: number; down: boolean; inside: boolean };
};

/**
 * Small helper for canvas sketches: DPR-aware sizing, pointer state,
 * pausing offscreen, and a single still frame for reduced motion.
 */
export function useCanvas(
  draw: (c: Ctx) => void,
  opts: { onDown?: (c: Ctx) => void; onKey?: (e: KeyboardEvent) => void } = {}
) {
  const ref = useRef<HTMLCanvasElement>(null);
  const drawRef = useRef(draw);
  const optsRef = useRef(opts);
  drawRef.current = draw;
  optsRef.current = opts;

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pointer = { x: -1, y: -1, down: false, inside: false };
    let w = 0, h = 0, raf = 0, prev = performance.now(), visible = true;

    const state = (t: number, dt: number): Ctx => ({ ctx, w, h, t, dt, pointer });
    const resize = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width;
      h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (reduce) drawRef.current(state(0, 16));
    };
    const pos = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      pointer.x = e.clientX - r.left;
      pointer.y = e.clientY - r.top;
    };
    const onMove = (e: PointerEvent) => {
      pos(e);
      pointer.inside = true;
    };
    const onDown = (e: PointerEvent) => {
      pos(e);
      pointer.down = true;
      optsRef.current.onDown?.(state(performance.now(), 16));
      if (reduce) drawRef.current(state(performance.now(), 16));
    };
    const onUp = () => (pointer.down = false);
    const onLeave = () => {
      pointer.inside = false;
      pointer.down = false;
    };
    const onKey = (e: KeyboardEvent) => {
      optsRef.current.onKey?.(e);
      if (reduce) drawRef.current(state(performance.now(), 16));
    };
    const loop = (t: number) => {
      const dt = Math.min(48, t - prev);
      prev = t;
      if (visible && !document.hidden) drawRef.current(state(t, dt));
      raf = requestAnimationFrame(loop);
    };

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(canvas);
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    canvas.addEventListener("pointerleave", onLeave);
    canvas.addEventListener("keydown", onKey);
    if (!reduce) raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      canvas.removeEventListener("pointerleave", onLeave);
      canvas.removeEventListener("keydown", onKey);
    };
  }, []);

  return ref;
}
