"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav, site } from "@/content/site";
import { Clock } from "./Clock";
import { pad } from "@/lib/content";

export function Wordmark() {
  return (
    <Link href="/" className="wordmark" aria-label="TANZIL. — home">
      {site.wordmark}
      <span className="dot">.</span>
    </Link>
  );
}

export function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const btnRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  // close menu on route change
  useEffect(() => setOpen(false), [pathname]);

  // hide on scroll down, show on scroll up
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setHidden(y > 160 && y > last + 2);
      if (y < last - 2) setHidden(false);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // menu: lock scroll, trap focus, Esc to close
  useEffect(() => {
    const main = document.getElementById("main");
    const footer = document.querySelector("footer");
    if (open) {
      window.__lenis?.stop();
      document.body.style.overflow = "hidden";
      main?.setAttribute("inert", "");
      footer?.setAttribute("inert", "");
      const first = menuRef.current?.querySelector<HTMLElement>("a");
      setTimeout(() => first?.focus(), 50);
    } else {
      window.__lenis?.start();
      document.body.style.overflow = "";
      main?.removeAttribute("inert");
      footer?.removeAttribute("inert");
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) {
        setOpen(false);
        btnRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header className={`nav ${hidden && !open ? "is-hidden" : ""}`}>
        <Wordmark />
        <nav aria-label="Primary" className="nav__links">
          {nav.map((item, i) => (
            <Link
              key={item.href}
              href={item.href}
              className="nav__link"
              aria-current={isActive(item.href) ? "page" : undefined}
            >
              {item.label}
              <sup>{pad(i + 1)}</sup>
            </Link>
          ))}
        </nav>
        <div className="nav__meta">
          <Clock city="London" tz="Europe/London" compact />
          <button
            ref={btnRef}
            className="nav__menu-btn"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? "Close" : "Menu"}
            <span className="burger" aria-hidden="true" />
          </button>
        </div>
      </header>

      <div
        id="mobile-menu"
        ref={menuRef}
        className={`menu ${open ? "is-open" : ""}`}
        aria-hidden={!open}
        data-lenis-prevent=""
      >
        <nav aria-label="Mobile">
          <ul className="menu__links">
            {[{ href: "/", label: "Home" }, ...nav].map((item, i) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  tabIndex={open ? 0 : -1}
                  aria-current={pathname === item.href ? "page" : undefined}
                  style={{ ["--i" as string]: i }}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                  <span className="mono muted">{pad(i)}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="menu__foot">
          <a className="mono" href={`mailto:${site.email}`} tabIndex={open ? 0 : -1}>
            {site.email}
          </a>
          <div style={{ display: "flex", gap: "1.25rem", flexWrap: "wrap" }}>
            {site.socials.map((s) => (
              <a key={s.label} className="mono muted" href={s.href} target="_blank" rel="noopener noreferrer" tabIndex={open ? 0 : -1}>
                {s.label} ↗
              </a>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
