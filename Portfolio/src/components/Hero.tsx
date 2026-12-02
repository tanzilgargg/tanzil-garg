"use client";

import { useEffect, useRef } from "react";
import { site } from "@/content/site";
import { pad } from "@/lib/content";
import { DotField } from "./sketches/DotField";

const LETTERS = (site.wordmark + ".").split("");

/**
 * The wordmark responds to attention: letters closest to the pointer get
 * heavier (Space Grotesk's variable weight axis). On touch / idle the
 * weight drifts across the word on its own.
 */
export function Hero() {
  const markRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const mark = markRef.current;
    if (!mark) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cells = Array.from(mark.querySelectorAll<HTMLSpanElement>(".ch"));
    const inners = cells.map((c) => c.firstElementChild as HTMLSpanElement);

    // 1. Lock each letter's width at its heaviest weight so nothing reflows,
    //    and size the word to fill the container exactly.
    const fit = () => {
      inners.forEach((s) => (s.style.fontVariationSettings = `"wght" 700`));
      cells.forEach((c) => (c.style.width = "auto"));
      mark.style.fontSize = "100px";
      const fs = 100;
      const widths = cells.map((c) => c.getBoundingClientRect().width / fs);
      const total = widths.reduce((a, b) => a + b, 0);
      const parent = mark.parentElement!;
      const ps = getComputedStyle(parent);
      const avail = parent.clientWidth - parseFloat(ps.paddingLeft) - parseFloat(ps.paddingRight);
      const size = Math.min((avail * 0.995) / total, window.innerHeight * 0.42);
      mark.style.fontSize = `${size}px`;
      cells.forEach((c, i) => (c.style.width = `${widths[i]}em`));
      inners.forEach((s) => (s.style.fontVariationSettings = ""));
    };

    let raf = 0;
    let px = -1;
    let last = 0;
    let cur = cells.map(() => 500);

    const loop = (t: number) => {
      const rect = mark.getBoundingClientRect();
      if (rect.bottom < 0) {
        raf = requestAnimationFrame(loop);
        return;
      }
      const idle = px < 0 || t - last > 3000;
      const focus = idle ? rect.left + rect.width * (0.5 + 0.5 * Math.sin(t * 0.0006)) : px;
      cells.forEach((c, i) => {
        const r = c.getBoundingClientRect();
        const d = Math.abs(r.left + r.width / 2 - focus) / rect.width;
        const target = 300 + 400 * Math.exp(-(d * d) / 0.018);
        cur[i] += (target - cur[i]) * 0.09;
        c.style.setProperty("--w", cur[i].toFixed(1));
      });
      raf = requestAnimationFrame(loop);
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      px = e.clientX;
      last = performance.now();
    };

    const start = () => {
      fit();
      if (!reduce) raf = requestAnimationFrame(loop);
    };
    document.fonts?.ready.then(start) ?? start();
    const ro = new ResizeObserver(() => fit());
    ro.observe(mark.parentElement!);
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <section className="hero" aria-labelledby="hero-title">
      <DotField className="hero__field" />
      <div className="hero__glow" aria-hidden="true" />

      <div className="hero__meta wrap mono muted">
        <span>(Portfolio ©{new Date().getFullYear()})</span>
        <span>
          <span className="status-dot" aria-hidden="true" /> {site.location}
        </span>
        <span>People × Design × Technology</span>
      </div>

      <div className="wrap">
        <h1 id="hero-title" className="hero__mark" ref={markRef}>
          <span className="sr-only">TANZIL. — {site.fullName}, multidisciplinary creative</span>
          {LETTERS.map((l, i) => (
            <span
              key={i}
              aria-hidden="true"
              className={`ch ${l === "." ? "ch--dot" : ""}`}
              style={{ ["--i" as string]: i }}
            >
              <span>{l}</span>
            </span>
          ))}
        </h1>

        <div className="hero__bottom grid">
          <p className="hero__lead">
            Exploring the space between <em>people</em>, <em>design</em> &amp; <em>technology</em>.
          </p>
          <ul className="hero__disc mono" aria-label="Disciplines">
            {site.disciplines.map((d, i) => (
              <li key={d}>
                <span>{pad(i + 1)}</span>
                <span>{d}</span>
              </li>
            ))}
          </ul>
          <a href="#work" className="hero__scroll mono" data-cursor="Scroll">
            <span className="scroll-line" aria-hidden="true" />
            <span>
              Scroll
              <br />
              <span className="muted">to selected work</span>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
