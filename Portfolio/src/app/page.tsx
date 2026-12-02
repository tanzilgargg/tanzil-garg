import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Hero } from "@/components/Hero";
import { FeaturedWork } from "@/components/FeaturedWork";
import { Split } from "@/components/Split";
import { Pressure } from "@/components/sketches/Pressure";
import { getCategoryCounts, getExperiments, getFeaturedProjects, getProjects, pad } from "@/lib/content";

export default function Home() {
  const featured = getFeaturedProjects();
  const total = getProjects().length;
  const cats = getCategoryCounts();
  const experiments = getExperiments();

  return (
    <>
      <Hero />

      {/* Intro */}
      <section className="section wrap" aria-labelledby="intro-label">
        <p id="intro-label" className="mono muted" style={{ marginBottom: "2rem" }} data-reveal="">
          (Hello)
        </p>
        <h2 className="statement">
          <Split text="I'm Tanzil — I study how *people* meet technology, then make things that sit in that gap: research, interfaces, code and *games*." />
        </h2>
        <div className="grid" style={{ marginTop: "clamp(2.5rem, 6vw, 5rem)", rowGap: "1.5rem" }}>
          <p className="muted" style={{ gridColumn: "span 12", maxWidth: "46ch", justifySelf: "end" }} data-reveal="">
            Currently studying Human-Computer Interaction Design in London, after a design degree in Digital Futures in
            Toronto. I like problems that refuse to stay in one discipline.
          </p>
          <div style={{ gridColumn: "span 12", justifySelf: "end", display: "flex", gap: "1rem", flexWrap: "wrap" }} data-reveal="">
            <Link href="/about" className="btn">
              More about me <ArrowUpRight aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Selected work */}
      <section id="work" className="wrap" aria-labelledby="work-title" style={{ scrollMarginTop: "2rem" }}>
        <div className="section-head">
          <h2 id="work-title" className="h-l">
            Selected work
          </h2>
          <div className="mono" style={{ display: "flex", gap: "1.5rem", alignItems: "baseline" }}>
            <span className="muted">
              {pad(featured.length)}/{pad(total)}
            </span>
            <Link href="/work" className="u-link">
              All work <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </div>
        <FeaturedWork projects={featured} />
      </section>

      {/* Practice — categories as an index */}
      <section className="section wrap" aria-labelledby="practice-title">
        <div className="section-head">
          <h2 id="practice-title" className="h-l">
            The <em className="accent">practice</em>
          </h2>
          <span className="mono muted">({pad(cats.length)} fields)</span>
        </div>
        <ul className="practice">
          {cats.map((c, i) => (
            <li key={c.slug} data-reveal="" style={{ ["--d" as string]: i }}>
              <Link href={`/work?c=${c.slug}`} aria-disabled={c.count === 0 ? "true" : undefined} tabIndex={c.count === 0 ? -1 : undefined}>
                <span className="mono muted">{pad(i + 1)}</span>
                <span className="practice__label">
                  {c.label} <sup className="mono muted">{pad(c.count)}</sup>
                </span>
                <span className="practice__blurb">{c.blurb}</span>
                <ArrowUpRight aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Playground teaser */}
      <section className="wrap" aria-labelledby="play-title">
        <div className="section-head">
          <h2 id="play-title" className="h-l">
            Playground
          </h2>
          <Link href="/playground" className="u-link mono">
            Enter the lab <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
        </div>
        <div className="grid" style={{ rowGap: "2rem", alignItems: "end" }}>
          <div style={{ gridColumn: "1 / -1" }} data-reveal="">
            <div className="lab__screen" style={{ aspectRatio: "21 / 9", border: "1px solid var(--line)", minHeight: 260 }} data-cursor="Move">
              <Pressure />
            </div>
          </div>
          <p className="h-m" style={{ gridColumn: "1 / span 7" }} data-reveal="">
            Small experiments, live sketches and <em className="accent">unfinished ideas</em> worth keeping — {experiments.length}{" "}
            so far.
          </p>
          <p className="mono muted" style={{ gridColumn: "9 / span 4", justifySelf: "end" }} data-reveal="">
            ↑ Move over the letters.
          </p>
        </div>
      </section>
    </>
  );
}
