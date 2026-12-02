import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { categoryLabel } from "@/content/categories";
import { getAdjacent, getProject, getProjects, pad, visibleSections } from "@/lib/content";
import { Cover } from "@/components/Cover";
import { Parallax } from "@/components/Parallax";
import { Split } from "@/components/Split";
import { ProjectSections } from "@/components/ProjectSections";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getProjects().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.summary,
    openGraph: { title: `${p.title} — TANZIL.`, description: p.summary, images: p.cover.image ? [p.cover.image] : undefined },
  };
}

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();
  const { prev, next, index, total } = getAdjacent(slug);
  const sections = visibleSections(p.sections);

  return (
    <article>
      <header className="p-hero wrap">
        <div className="p-crumbs mono">
          <Link href="/work" className="u-link">
            <ArrowLeft size={14} aria-hidden="true" /> All work
          </Link>
          <span className="muted">
            Project {pad(index + 1)}/{pad(total)}
          </span>
        </div>
        <h1 className="p-title">
          <Split text={p.title} />
        </h1>
        <div className="p-meta grid">
          <div>
            <span className="mono muted">Category</span>
            <span>{p.categories.map((c) => categoryLabel(c)).join(", ")}</span>
          </div>
          <div>
            <span className="mono muted">Year</span>
            <span>{p.year}</span>
          </div>
          {p.status && (
            <div>
              <span className="mono muted">Status</span>
              <span>
                <span className="status-dot" aria-hidden="true" /> {p.status}
              </span>
            </div>
          )}
          <div>
            <span className="mono muted">Tags</span>
            <span className="p-tags">
              {p.tags.map((t) => (
                <span key={t} className="tag">
                  {t}
                </span>
              ))}
            </span>
          </div>
        </div>
        <div className="grid">
          <p className="p-lead" data-reveal="">
            {p.intro}
          </p>
        </div>
      </header>

      <div className="p-cover" data-reveal="clip">
        <Parallax amount={0.08}>
          <Cover visual={p.cover} seed={p.slug} priority sizes="100vw" />
        </Parallax>
      </div>

      <div className="wrap">
        {p.facts && (
          <dl className="facts grid">
            {p.facts.map((f) => (
              <div key={f.label} data-reveal="">
                <dt className="mono muted">{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
        )}
        {p.links && p.links.length > 0 && (
          <div className="p-links" style={{ marginTop: "2rem" }}>
            {p.links.map((l) => (
              <a key={l.href} href={l.href} className="btn" target="_blank" rel="noopener noreferrer">
                {l.label} <ArrowUpRight aria-hidden="true" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            ))}
          </div>
        )}
      </div>

      <div className="wrap" style={{ marginTop: "clamp(3rem, 6vw, 5rem)" }}>
        <ProjectSections sections={sections} seed={p.slug} />
      </div>

      <nav aria-label="More projects">
        {next && next.slug !== p.slug && (
          <Link href={`/work/${next.slug}`} className="next-project wrap" data-cursor="Next">
            <span className="mono muted">(Next project)</span>
            <span className="next-project__title" style={{ display: "block" }}>
              {next.title}
            </span>
            <span className="next-project__thumb" aria-hidden="true">
              <Cover visual={next.cover} seed={next.slug} ratio="4 / 3" sizes="360px" />
            </span>
          </Link>
        )}
        <div className="p-pager wrap mono">
          {prev && prev.slug !== p.slug ? (
            <Link href={`/work/${prev.slug}`} className="u-link">
              <ArrowLeft size={14} aria-hidden="true" /> {prev.title}
            </Link>
          ) : (
            <span />
          )}
          <Link href="/work" className="u-link">
            Back to work
          </Link>
          {next && next.slug !== p.slug ? (
            <Link href={`/work/${next.slug}`} className="u-link">
              {next.title} <ArrowRight size={14} aria-hidden="true" />
            </Link>
          ) : (
            <span />
          )}
        </div>
      </nav>
    </article>
  );
}
