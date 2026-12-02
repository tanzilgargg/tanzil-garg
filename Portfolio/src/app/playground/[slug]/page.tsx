import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { getExperiment, getExperiments, pad } from "@/lib/content";
import { Sketch } from "@/components/sketches";
import { Cover } from "@/components/Cover";
import { Split } from "@/components/Split";

type Params = { params: Promise<{ slug: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return getExperiments().map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const e = getExperiment(slug);
  return e ? { title: `${e.title} · Playground`, description: e.description } : {};
}

export default async function ExperimentPage({ params }: Params) {
  const { slug } = await params;
  const e = getExperiment(slug);
  if (!e) notFound();
  const all = getExperiments();
  const i = all.findIndex((x) => x.slug === slug);
  const next = all[(i + 1) % all.length];

  return (
    <article>
      <header className="p-hero wrap" style={{ paddingBottom: "2rem" }}>
        <div className="p-crumbs mono">
          <Link href="/playground" className="u-link">
            <ArrowLeft size={14} aria-hidden="true" /> Playground
          </Link>
          <span className="muted">
            Experiment {pad(i + 1)}/{pad(all.length)}
          </span>
        </div>
        <h1 className="p-title">
          <Split text={e.title} />
        </h1>
        <div className="p-meta grid">
          <div>
            <span className="mono muted">Kind</span>
            <span>{e.kind}</span>
          </div>
          <div>
            <span className="mono muted">Year</span>
            <span>{e.year}</span>
          </div>
          <div>
            <span className="mono muted">Status</span>
            <span>
              <span className="status-dot" aria-hidden="true" /> {e.status}
            </span>
          </div>
          <div>
            <span className="mono muted">Tags</span>
            <span className="p-tags">
              {e.tags.map((t) => (
                <span key={t} className="tag">
                  {t}
                </span>
              ))}
            </span>
          </div>
        </div>
      </header>

      {e.demo ? (
        <div className="sketch-full" style={{ position: "relative" }} data-cursor="Play">
          <Sketch demo={e.demo} full />
          {e.notes?.[0] && <p className="sketch-hint mono muted">{e.notes[e.notes.length - 1]}</p>}
        </div>
      ) : e.visual ? (
        <div className="wrap">
          <Cover visual={e.visual} seed={e.slug} ratio="16 / 9" sizes="100vw" />
        </div>
      ) : null}

      <div className="wrap">
        <section className="block grid block--flush">
          <div className="block__kicker mono muted">
            <span className="accent">01</span>
            <span>Notes</span>
          </div>
          <div className="block__body">
            <p className="h-m" style={{ color: "var(--ivory)" }}>
              {e.description}
            </p>
            {e.notes && (
              <ul className="lab__notes">
                {e.notes.map((n) => (
                  <li key={n}>{n}</li>
                ))}
              </ul>
            )}
            {e.links && (
              <div className="p-links">
                {e.links.map((l) => (
                  <a key={l.href} href={l.href} className="btn" target="_blank" rel="noopener noreferrer">
                    {l.label} ↗
                  </a>
                ))}
              </div>
            )}
          </div>
        </section>
      </div>
      <nav className="p-pager wrap mono" aria-label="More experiments">
        <Link href="/playground" className="u-link">
          <ArrowLeft size={14} aria-hidden="true" /> All experiments
        </Link>
        {next && next.slug !== e.slug && (
          <Link href={`/playground/${next.slug}`} className="u-link">
            {next.title} <ArrowRight size={14} aria-hidden="true" />
          </Link>
        )}
      </nav>
    </article>
  );
}
