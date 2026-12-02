import type { Section } from "@/content/types";
import { pad } from "@/lib/content";
import { Cover } from "./Cover";

/** Renders a project's flexible content blocks. */
export function ProjectSections({ sections, seed }: { sections: Section[]; seed: string }) {
  let n = 0;
  return (
    <>
      {sections.map((s, i) => {
        const todo = s.todo ? " is-todo" : "";
        if (s.type === "statement") {
          return (
            <section key={i} className={`block grid${todo}`}>
              <p className="block-statement" data-reveal="">
                “{s.text}”
              </p>
            </section>
          );
        }
        if (s.type === "gallery") {
          const layout = s.layout ?? "wide";
          return (
            <section key={i} className={`block${todo}`} aria-label="Gallery">
              <div className={`block-gallery block-gallery--${layout}`}>
                {s.items.map((v, j) => (
                  <figure key={j} data-reveal="" style={{ ["--d" as string]: j }}>
                    <Cover
                      visual={v}
                      seed={`${seed}-${i}-${j}`}
                      ratio={layout === "wide" ? "16 / 9" : undefined}
                      sizes={layout === "wide" ? "100vw" : layout === "pair" ? "50vw" : "33vw"}
                    />
                    {v.caption && <figcaption className="mono muted">{v.caption}</figcaption>}
                  </figure>
                ))}
              </div>
            </section>
          );
        }
        n += 1;
        const id = `s-${seed}-${i}`;
        return (
          <section key={i} className={`block grid${todo}`} aria-labelledby={id}>
            <div className="block__kicker mono muted" data-reveal="">
              <span className="accent">{pad(n)}</span>
              <span>{s.kicker}</span>
            </div>
            <div className="block__body">
              <h2 id={id} className="block__heading" data-reveal="">
                {s.heading}
              </h2>
              {s.type === "text" &&
                s.body.map((para, j) => (
                  <p key={j} data-reveal="">
                    {para}
                  </p>
                ))}
              {s.type === "list" && (
                <>
                  {s.intro && <p data-reveal="">{s.intro}</p>}
                  <ol className="block-list">
                    {s.items.map((it, j) => (
                      <li key={j} data-reveal="" style={{ ["--d" as string]: j }}>
                        <span className="mono muted">{pad(j + 1)}</span>
                        <div>
                          <strong>{it.title}</strong>
                          {it.text && <p>{it.text}</p>}
                        </div>
                      </li>
                    ))}
                  </ol>
                </>
              )}
            </div>
          </section>
        );
      })}
    </>
  );
}
