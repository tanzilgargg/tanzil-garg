"use client";

import { useRef } from "react";
import { useCanvas } from "./useCanvas";

/** Two bodies on separate paths; hold to pull them together. */
export function Orbit() {
  const s = useRef({ pull: 0, a: 0, b: 2.4, trail: [] as { x: number; y: number; k: number }[] });
  const ref = useCanvas(({ ctx, w, h, dt, pointer }) => {
    const st = s.current;
    st.pull += ((pointer.down ? 1 : 0) - st.pull) * 0.04;
    st.a += dt * 0.0011 * (1 - st.pull * 0.6);
    st.b += dt * 0.0008 * (1 - st.pull * 0.6);
    const cx = w / 2, cy = h / 2;
    const m = Math.min(w, h);
    const r1 = m * (0.38 - st.pull * 0.3);
    const r2 = m * (0.26 - st.pull * 0.18);
    const p1 = { x: cx + Math.cos(st.a) * r1 * 1.25, y: cy + Math.sin(st.a) * r1 * 0.7 };
    const p2 = { x: cx + Math.cos(-st.b) * r2, y: cy + Math.sin(-st.b) * r2 * 1.1 };

    ctx.fillStyle = "rgba(9,9,9,0.22)";
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "rgba(233,231,225,0.08)";
    for (let i = 1; i < 5; i++) {
      ctx.beginPath();
      ctx.arc(cx, cy, (m * i) / 9, 0, Math.PI * 2);
      ctx.stroke();
    }
    const d = Math.hypot(p1.x - p2.x, p1.y - p2.y);
    ctx.setLineDash([2, 6]);
    ctx.strokeStyle = `rgba(166,154,131,${Math.max(0.15, 1 - d / m)})`;
    ctx.beginPath();
    ctx.moveTo(p1.x, p1.y);
    ctx.lineTo(p2.x, p2.y);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = "#E9E7E1";
    ctx.beginPath();
    ctx.arc(p1.x, p1.y, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#A69A83";
    ctx.beginPath();
    ctx.arc(p2.x, p2.y, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "rgba(143,140,133,1)";
    ctx.font = "11px 'JetBrains Mono Variable', monospace";
    ctx.fillText(`DISTANCE ${Math.round(d).toString().padStart(4, "0")}`, 16, h - 16);
  });
  return <canvas ref={ref} aria-label="Two orbiting dots; press and hold to bring them together" role="img" />;
}
