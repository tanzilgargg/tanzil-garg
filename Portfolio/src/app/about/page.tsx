import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Download } from "lucide-react";
import { about } from "@/content/about";
import { site } from "@/content/site";
import { isDev, pad } from "@/lib/content";
import { Split } from "@/components/Split";
import { Cover } from "@/components/Cover";

export const metadata: Metadata = {
  title: "About",
  description: `About ${site.fullName} — a London-based multidisciplinary creative working across HCI, design, code and games.`,
};

export default function AboutPage() {
  const showApproach = isDev || !about.approach.todo;
  return (
    <>
      <header className="page-head wrap">
        <p className="mono muted" style={{ marginBottom: "1.5rem" }}>
          (About)
        </p>
        <div className="about-hero grid">
          <h1 className="about-hero__title h-xl display">
            <Split text={about.headline} />
          </h1>
          <figure className={`about-portrait${isDev && about.portraitIsPlaceholder ? " is-todo" : ""}`} data-reveal="clip">
            <Cover visual={about.portrait} seed="portrait" sizes="(max-width: 900px) 420px, 33vw" priority />
          </figure>
        </div>
      </header>

      <section className="wrap" aria-label="Introduction">
        <div className="grid">
          <div className="about-intro">
            {about.intro.map((p, i) => (
              <p key={i} data-reveal="">
                {p}
              </p>
            ))}
          </div>
        </div>
        <div className="grid" style={{ marginTop: "3rem" }}>
          <div style={{ gridColumn: "4 / -1", display: "flex", gap: "1rem", flexWrap: "wrap" }} data-reveal="">
            <a href={site.cv} className="btn btn--solid" download>
              Download CV <Download aria-hidden="true" />
            </a>
            {site.socials.map((s) => (
              <a key={s.label} href={s.href} className="btn" target="_blank" rel="noopener noreferrer">
                {s.label} <ArrowUpRight aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="section wrap" aria-labelledby="edu-title">
        <div className="section-head">
          <h2 id="edu-title" className="h-l">
            Studies
          </h2>
          <span className="mono muted">({pad(about.timeline.length)})</span>
        </div>
        <ol className="timeline">
          {about.timeline.map((t) => (
            <li key={t.title} data-reveal="">
              <span className="mono muted">{t.place.split(",")[0]}</span>
              <div>
                <h3>{t.title}</h3>
                <p>{t.place}</p>
              </div>
              <span className="when mono">{t.when}</span>
            </li>
          ))}
        </ol>
      </section>

      {showApproach && (
        <section className={`wrap${about.approach.todo ? " is-todo" : ""}`} aria-labelledby="approach-title" style={{ paddingBlock: "2rem" }}>
          <div className="section-head">
            <h2 id="approach-title" className="h-l">
              How I <em className="accent">work</em>
            </h2>
          </div>
          <div className="cols-3">
            {about.approach.items.map((a, i) => (
              <div key={a.title} className="panel" data-reveal="" style={{ ["--d" as string]: i }}>
                <span className="mono accent">{pad(i + 1)}</span>
                <h3>{a.title}</h3>
                <p>{a.text}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="section wrap" aria-labelledby="interest-title">
        <div className="section-head">
          <h2 id="interest-title" className="h-l">
            Interested in
          </h2>
        </div>
        <ul className="wordcloud" data-reveal="">
          {about.interests.map((w) => (
            <li key={w}>{w}</li>
          ))}
        </ul>
        <div className="grid" style={{ marginTop: "clamp(3rem, 6vw, 5rem)", rowGap: "2rem" }}>
          <p className="h-m" style={{ gridColumn: "1 / span 7" }} data-reveal="">
            {about.outside.text}
          </p>
          <div style={{ gridColumn: "9 / span 4" }} data-reveal="">
            <Link href="/playground" className="u-link mono">
              See the playground <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="wrap" aria-labelledby="kit-title" style={{ paddingBottom: "2rem" }}>
        <div className="section-head">
          <h2 id="kit-title" className="h-l">
            Toolkit
          </h2>
        </div>
        <dl className="facts grid" style={{ marginTop: 0, borderTop: 0 }}>
          {about.toolkit.map((t) => (
            <div key={t.label} data-reveal="">
              <dt className="mono muted">{t.label}</dt>
              <dd>{t.value}</dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}
