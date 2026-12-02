"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { LayoutGrid, List } from "lucide-react";
import type { Project } from "@/content/types";
import { categoryLabel } from "@/content/categories";
import { pad } from "@/lib/content";
import { Cover } from "./Cover";

type Cat = { slug: string; label: string; short?: string; count: number };
type View = "index" | "gallery";

export function WorkIndex({ projects, categories }: { projects: Project[]; categories: Cat[] }) {
  const [active, setActive] = useState<string>("all");
  const [view, setView] = useState<View>("index");
  const [hover, setHover] = useState<string | null>(null);
  const previewRef = useRef<HTMLDivElement>(null);

  // read ?c= and ?view= on load (keeps the page statically rendered)
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const c = q.get("c");
    if (c && categories.some((x) => x.slug === c)) setActive(c);
    if (q.get("view") === "gallery") setView("gallery");
  }, [categories]);

  const sync = useCallback((c: string, v: View) => {
    const q = new URLSearchParams();
    if (c !== "all") q.set("c", c);
    if (v !== "index") q.set("view", v);
    const s = q.toString();
    window.history.replaceState(null, "", s ? `?${s}` : window.location.pathname);
  }, []);

  const choose = (c: string) => {
    setActive(c);
    sync(c, view);
  };
  const switchView = (v: View) => {
    setView(v);
    sync(active, v);
  };

  const list = useMemo(
    () => (active === "all" ? projects : projects.filter((p) => p.categories.includes(active))),
    [active, projects]
  );

  // floating preview follows the pointer (desktop only via CSS)
  useEffect(() => {
    let x = 0, y = 0, cx = 0, cy = 0, raf = 0;
    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
    };
    const loop = () => {
      cx += (x - cx) * 0.14;
      cy += (y - cy) * 0.14;
      if (previewRef.current) previewRef.current.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("pointermove", move, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
    };
  }, []);

  const hovered = projects.find((p) => p.slug === hover);
  const label = active === "all" ? "All work" : categoryLabel(active);

  return (
    <>
      <div className="toolbar wrap">
        <div className="filters" role="group" aria-label="Filter projects by category">
          <button type="button" className="chip" aria-pressed={active === "all"} onClick={() => choose("all")}>
            All <sup>{pad(projects.length)}</sup>
          </button>
          {categories.map((c) => (
            <button
              key={c.slug}
              type="button"
              className="chip"
              aria-pressed={active === c.slug}
              disabled={c.count === 0}
              onClick={() => choose(c.slug)}
              title={c.label}
            >
              {c.short ?? c.label} <sup>{pad(c.count)}</sup>
            </button>
          ))}
        </div>
        <div className="view-toggle" role="group" aria-label="Layout">
          <button type="button" aria-pressed={view === "index"} onClick={() => switchView("index")} aria-label="Index view">
            <List aria-hidden="true" />
          </button>
          <button type="button" aria-pressed={view === "gallery"} onClick={() => switchView("gallery")} aria-label="Gallery view">
            <LayoutGrid aria-hidden="true" />
          </button>
        </div>
      </div>

      <p className="sr-only" aria-live="polite">
        {label}: {list.length} project{list.length === 1 ? "" : "s"}
      </p>

      <div className="wrap" key={`${active}-${view}`}>
        {list.length === 0 ? (
          <p className="empty muted">Nothing here yet — check back soon.</p>
        ) : view === "index" ? (
          <ul className="index-list" onPointerLeave={() => setHover(null)}>
            {list.map((p, i) => (
              <li key={p.slug} className="index-row" style={{ ["--i" as string]: i }}>
                <Link
                  href={`/work/${p.slug}`}
                  onPointerEnter={() => setHover(p.slug)}
                  onFocus={() => setHover(null)}
                  data-cursor="View"
                >
                  <span className="index-row__no mono muted">{pad(i + 1)}</span>
                  <span className="index-row__thumb" aria-hidden="true">
                    <Cover visual={p.cover} seed={p.slug} ratio="16 / 9" sizes="100vw" />
                  </span>
                  <span className="index-row__title">{p.title}</span>
                  <span className="index-row__cats mono muted">
                    {p.categories.map((c) => categoryLabel(c, true)).join(" · ")}
                  </span>
                  <span className="index-row__status mono muted">{p.status}</span>
                  <span className="index-row__year mono">{p.year}</span>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <ul className="gallery-grid">
            {list.map((p, i) => (
              <li key={p.slug} className="card" style={{ ["--i" as string]: i }}>
                <Link href={`/work/${p.slug}`} data-cursor="View">
                  <Cover visual={p.cover} seed={p.slug} sizes="(max-width: 900px) 100vw, 50vw" />
                  <span className="card__meta mono muted">
                    <span>{p.categories.map((c) => categoryLabel(c, true)).join(" · ")}</span>
                    <span>{p.year}</span>
                  </span>
                  <span className="card__title">{p.title}</span>
                  <span className="card__summary">{p.summary}</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div ref={previewRef} className={`preview ${hovered && view === "index" ? "is-on" : ""}`} aria-hidden="true">
        <div className="preview__inner">
          {hovered && <Cover visual={hovered.cover} seed={hovered.slug} ratio="4 / 3" sizes="420px" />}
        </div>
      </div>
    </>
  );
}
