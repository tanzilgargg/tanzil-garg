"use client";

import { useRef } from "react";
import { useCanvas, type Ctx } from "./useCanvas";

type Block = { x: number; w: number; c: string };
const COLORS = ["#A69A83", "#E9E7E1", "#6F6556", "#8E5B45", "#5D6B5A", "#4A5566"];

/** A tiny timing game: drop the moving block onto the tower. */
export function Stack() {
  const g = useRef({ blocks: [] as Block[], mx: 0, dir: 1, mw: 0, over: false, best: 0, init: false, cam: 0 });

  const reset = (w: number) => {
    const st = g.current;
    const bw = Math.min(260, w * 0.45);
    st.blocks = [{ x: w / 2 - bw / 2, w: bw, c: COLORS[0] }];
    st.mw = bw;
    st.mx = 0;
    st.dir = 1;
    st.over = false;
    st.init = true;
    st.cam = 0;
  };

  const drop = (c: Ctx) => {
    const st = g.current;
    if (st.over) return reset(c.w);
    const top = st.blocks[st.blocks.length - 1];
    const l = Math.max(top.x, st.mx);
    const r = Math.min(top.x + top.w, st.mx + st.mw);
    if (r - l <= 2) {
      st.over = true;
      st.best = Math.max(st.best, st.blocks.length - 1);
      return;
    }
    st.blocks.push({ x: l, w: r - l, c: COLORS[st.blocks.length % COLORS.length] });
    st.mw = r - l;
    st.mx = st.dir > 0 ? 0 : c.w - st.mw;
  };

  const ref = useCanvas(
    (c) => {
      const { ctx, w, h, dt } = c;
      const st = g.current;
      if (!st.init) reset(w);
      const bh = Math.max(18, h / 18);
      if (!st.over) {
        st.mx += st.dir * dt * (0.18 + st.blocks.length * 0.012) * (w / 600);
        if (st.mx + st.mw > w) {
          st.mx = w - st.mw;
          st.dir = -1;
        }
        if (st.mx < 0) {
          st.mx = 0;
          st.dir = 1;
        }
      }
      const targetCam = Math.max(0, st.blocks.length * bh - h * 0.55);
      st.cam += (targetCam - st.cam) * 0.1;
      ctx.fillStyle = "#090909";
      ctx.fillRect(0, 0, w, h);
      const base = h - 24 + st.cam;
      st.blocks.forEach((b, i) => {
        ctx.fillStyle = b.c;
        ctx.fillRect(b.x, base - (i + 1) * bh, b.w, bh - 3);
      });
      if (!st.over) {
        ctx.fillStyle = COLORS[st.blocks.length % COLORS.length];
        ctx.fillRect(st.mx, base - (st.blocks.length + 1) * bh, st.mw, bh - 3);
      }
      ctx.fillStyle = "#8F8C85";
      ctx.font = "11px 'JetBrains Mono Variable', monospace";
      ctx.fillText(`HEIGHT ${String(st.blocks.length - 1).padStart(2, "0")}   BEST ${String(st.best).padStart(2, "0")}`, 16, 24);
      if (st.over) {
        ctx.fillStyle = "#E9E7E1";
        ctx.font = `500 ${Math.round(Math.min(w, h) / 9)}px 'Space Grotesk Variable', sans-serif`;
        ctx.textAlign = "center";
        ctx.fillText("Toppled.", w / 2, h / 2);
        ctx.font = "11px 'JetBrains Mono Variable', monospace";
        ctx.fillStyle = "#A69A83";
        ctx.fillText("CLICK / TAP / SPACE TO RESTART", w / 2, h / 2 + 32);
        ctx.textAlign = "start";
      }
    },
    {
      onDown: drop,
      onKey: (e) => {
        if (e.code === "Space" || e.key === "Enter") {
          e.preventDefault();
          const cv = ref.current!;
          const r = cv.getBoundingClientRect();
          drop({ ctx: cv.getContext("2d")!, w: r.width, h: r.height, t: 0, dt: 16, pointer: { x: 0, y: 0, down: false, inside: false } });
        }
      },
    }
  );
  return <canvas ref={ref} tabIndex={0} aria-label="Stack: a timing game. Press Space or tap to drop the block." />;
}
