import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/content/types";
import { categoryLabel } from "@/content/categories";
import { pad } from "@/lib/content";
import { Cover } from "./Cover";

const VARIANTS = ["a", "b", "c", "d"] as const;

/** Projects laid out like features in a publication — each one composed differently. */
export function FeaturedWork({ projects }: { projects: Project[] }) {
  return (
    <div>
      {projects.map((p, i) => {
        const v = VARIANTS[i % VARIANTS.length];
        return (
          <article key={p.slug} className={`feature feature--${v} grid`} aria-labelledby={`f-${p.slug}`}>
            <Link
              href={`/work/${p.slug}`}
              className="feature__media"
              data-cursor="View"
              data-reveal="clip"
              tabIndex={-1}
              aria-hidden="true"
            >
              <Cover visual={p.cover} seed={p.slug} sizes={v === "c" ? "100vw" : "(max-width: 900px) 100vw, 60vw"} />
            </Link>
            <div className="feature__meta" data-reveal="">
              <div className="feature__top mono muted">
                <span>
                  ({pad(i + 1)}/{pad(projects.length)})
                </span>
                <span>{p.categories.map((c) => categoryLabel(c, true)).join(" · ")}</span>
                <span>{p.year}</span>
              </div>
              <h3 id={`f-${p.slug}`} className="feature__title">
                <Link href={`/work/${p.slug}`}>{p.title}</Link>
              </h3>
              <div style={{ display: "grid", gap: "1.25rem" }}>
                <p className="feature__summary">{p.summary}</p>
                <Link href={`/work/${p.slug}`} className="u-link mono" aria-label={`View project: ${p.title}`}>
                  View project <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
