"use client";

import Link from "next/link";
import { useState } from "react";
import { Maximize2 } from "lucide-react";
import type { Experiment } from "@/content/types";
import { pad } from "@/lib/content";
import { Sketch } from "./sketches";
import { Cover } from "./Cover";

function Stage({ e }: { e: Experiment }) {
  return (
    <div className="lab__screen">
      {e.demo ? (
        <Sketch demo={e.demo} key={e.slug} />
      ) : e.visual ? (
        <Cover visual={e.visual} seed={e.slug} ratio="4 / 3" />
      ) : null}
    </div>
  );
}

/** The playground as a lab bench: pick an experiment, it runs live on the stage. */
export function Lab({ experiments }: { experiments: Experiment[] }) {
  const [active, setActive] = useState(experiments[0]?.slug);
  const current = experiments.find((e) => e.slug === active) ?? experiments[0];
  if (!current) return null;

  return (
    <div className="lab">
      <div className="lab__stage" aria-live="polite">
        <Stage e={current} />
        <div className="lab__bar mono">
          <span className="muted">
            {current.title} — {current.kind}
          </span>
          <Link href={`/playground/${current.slug}`} className="u-link">
            Open <Maximize2 size={12} aria-hidden="true" />
          </Link>
        </div>
      </div>

      <ul className="lab__list">
        {experiments.map((e, i) => {
          const on = e.slug === current.slug;
          return (
            <li key={e.slug} className={`lab__item ${on ? "is-active" : ""}`}>
              <h3>
                <button
                  type="button"
                  className="lab__btn"
                  aria-expanded={on}
                  aria-controls={`lab-${e.slug}`}
                  onClick={() => setActive(e.slug)}
                >
                  <span className="mono muted">{pad(i + 1)}</span>
                  <span className="lab__title">{e.title}</span>
                  <span className="tag">
                    {e.status === "Live" && <span className="status-dot" aria-hidden="true" />}
                    {e.status}
                  </span>
                </button>
              </h3>
              <div className="lab__detail" id={`lab-${e.slug}`}>
                <div>
                  <div className="lab__detail-inner">
                    {on && (
                      <div className="lab__inline-stage">
                        <Stage e={e} />
                      </div>
                    )}
                    <p className="mono muted">
                      {e.kind} · {e.year}
                    </p>
                    <p>{e.description}</p>
                    {e.notes && (
                      <ul className="lab__notes">
                        {e.notes.map((n) => (
                          <li key={n}>{n}</li>
                        ))}
                      </ul>
                    )}
                    <div style={{ display: "flex", gap: "1.25rem", flexWrap: "wrap" }}>
                      <Link href={`/playground/${e.slug}`} className="u-link mono" tabIndex={on ? 0 : -1}>
                        Full screen ↗
                      </Link>
                      {e.links?.map((l) => (
                        <a key={l.href} href={l.href} className="u-link mono" target="_blank" rel="noopener noreferrer" tabIndex={on ? 0 : -1}>
                          {l.label} ↗
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
