"use client";

import { useEffect } from "react";

/**
 * First-visit intro. Pure CSS animation (see .loader in globals.css);
 * this component only remembers that the visitor has seen it this session.
 */
export function Loader() {
  useEffect(() => {
    const a = setTimeout(() => {
      try {
        sessionStorage.setItem("tz-seen", "1");
      } catch {}
    }, 1200);
    // after every intro animation has finished, later page loads skip the delay
    const b = setTimeout(() => document.documentElement.classList.add("ready"), 3600);
    return () => {
      clearTimeout(a);
      clearTimeout(b);
    };
  }, []);
  return (
    <div className="loader" aria-hidden="true">
      <span className="loader__mark">
        TANZIL<span>.</span>
      </span>
      <span className="loader__count" />
    </div>
  );
}
