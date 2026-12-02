import Link from "next/link";
import { nav, site } from "@/content/site";
import { pad } from "@/lib/content";
import { Clock } from "./Clock";
import { FooterCta } from "./FooterCta";
import { BackToTop } from "./BackToTop";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <FooterCta />
      <div className="footer__grid grid wrap">
        <div className="footer__col">
          <p className="mono muted">(TANZIL.)</p>
          <p style={{ maxWidth: "30ch" }}>{site.tagline}</p>
          <a href={site.cv} className="u-link mono" download>
            Download CV ↓
          </a>
        </div>
        <div className="footer__col">
          <p className="mono muted">Index</p>
          <ul>
            {[{ href: "/", label: "Home" }, ...nav].map((n, i) => (
              <li key={n.href}>
                <Link href={n.href}>
                  <span className="mono muted">{pad(i + 1)}</span> {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="footer__col">
          <p className="mono muted">Elsewhere</p>
          <ul>
            {site.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer">
                  {s.label} <span className="muted" aria-hidden="true">↗</span>
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
            ))}
            <li>
              <a href={`mailto:${site.email}`}>Email</a>
            </li>
          </ul>
        </div>
        <div className="footer__col">
          <p className="mono muted">Local time</p>
          <div>
            {site.clocks.map((c) => (
              <Clock key={c.city} city={c.city} tz={c.tz} />
            ))}
          </div>
        </div>
      </div>
      <div className="footer__base wrap">
        <p className="mono muted">
          © {year} {site.fullName}
        </p>
        <BackToTop />
      </div>
      <div className="footer__giant" aria-hidden="true">
        TANZIL<span>.</span>
      </div>
    </footer>
  );
}
