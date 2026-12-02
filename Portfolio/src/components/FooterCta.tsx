"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { site } from "@/content/site";
import { CopyEmail } from "./CopyEmail";
import { Split } from "./Split";

/** Closing call-to-action at the end of every page (except Contact itself). */
export function FooterCta() {
  const pathname = usePathname();
  if (pathname === "/contact") return null;
  return (
    <section className="cta wrap" aria-labelledby="cta-title">
      <p className="mono muted" style={{ marginBottom: "1.5rem" }}>
        (Say hello)
      </p>
      <h2 id="cta-title" className="cta__title">
        <Split text="Got a curious *idea?*" />
      </h2>
      <div className="cta__row">
        <div style={{ display: "grid", gap: "0.5rem" }}>
          <a href={`mailto:${site.email}`} className="big-email u-link" data-cursor="Email">
            {site.email}
          </a>
          <CopyEmail email={site.email} className="muted" />
        </div>
        <Link href="/contact" className="btn">
          Start a conversation <ArrowUpRight aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
