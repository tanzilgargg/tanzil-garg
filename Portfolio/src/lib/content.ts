import { projects as allProjects } from "@/content/projects";
import { experiments as allExperiments } from "@/content/experiments";
import { categories } from "@/content/categories";
import type { Project, Experiment, Section } from "@/content/types";

export const isDev = process.env.NODE_ENV !== "production";

/** Projects visible in this environment, sorted by `order`. */
export function getProjects(): Project[] {
  return allProjects
    .filter((p) => isDev || !p.draft)
    .sort((a, b) => a.order - b.order);
}

export function getFeaturedProjects(): Project[] {
  return getProjects().filter((p) => p.featured);
}

export function getProject(slug: string): Project | undefined {
  return getProjects().find((p) => p.slug === slug);
}

/** Previous / next with wrap-around. */
export function getAdjacent(slug: string) {
  const list = getProjects();
  const i = list.findIndex((p) => p.slug === slug);
  if (i === -1) return { prev: undefined, next: undefined, index: -1, total: list.length };
  return {
    prev: list[(i - 1 + list.length) % list.length],
    next: list[(i + 1) % list.length],
    index: i,
    total: list.length,
  };
}

export function visibleSections(sections: Section[]): Section[] {
  return sections.filter((s) => isDev || !s.todo);
}

export function getCategoryCounts() {
  const list = getProjects();
  return categories.map((c) => ({
    ...c,
    count: list.filter((p) => p.categories.includes(c.slug)).length,
  }));
}

export function getExperiments(): Experiment[] {
  return allExperiments
    .filter((e) => isDev || !e.draft)
    .sort((a, b) => a.order - b.order);
}

export function getExperiment(slug: string) {
  return getExperiments().find((e) => e.slug === slug);
}

export const pad = (n: number) => String(n).padStart(2, "0");
