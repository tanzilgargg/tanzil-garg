import { site } from "@/content/site";
import { projects } from "@/content/projects";
import { experiments } from "@/content/experiments";

/** Development-only reminder of everything still marked as a placeholder. */
export function PlaceholderBadge() {
  const items: string[] = [];
  if (site.emailIsPlaceholder) items.push("site.ts → email");
  if (site.cvIsPlaceholder) items.push("public/cv/tanzil-garg-cv.pdf → your CV");
  if (site.url.includes("example")) items.push("site.ts → url (after deploying)");
  site.socials.forEach((s) => "placeholder" in s && s.placeholder && items.push(`site.ts → ${s.label} URL`));
  items.push("About page → portrait photo + 'How I work' copy (todo)");
  projects.forEach((p) => {
    if (p.draft) items.push(`${p.title} → whole project is a draft`);
    const n = p.sections.filter((s) => s.todo).length;
    if (n) items.push(`${p.title} → ${n} placeholder section${n > 1 ? "s" : ""}`);
  });
  experiments.forEach((e) => e.draft && items.push(`Playground → ${e.title}`));
  return (
    <details className="ph-badge">
      <summary>Placeholders · {items.length}</summary>
      <ul>
        {items.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
    </details>
  );
}
