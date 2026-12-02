/** Generative artwork used when a project has no image yet. */
export type ArtKind =
  | "keys"
  | "tower"
  | "orbit"
  | "clusters"
  | "islands"
  | "terrain"
  | "field";

export type Visual = {
  /** Path to an image in /public (e.g. "/images/cycora/cover.jpg"). Overrides `art`. */
  image?: string;
  /** Optional video in /public — plays muted + looped (not on reduced motion). */
  video?: string;
  /** Generative artwork fallback. */
  art?: ArtKind;
  alt: string;
  caption?: string;
};

export type ProjectLink = { label: string; href: string };

/**
 * Flexible content blocks for a project page.
 * Mix and match — a research project and a game need different stories.
 * Set `todo: true` on anything that still needs your real content:
 * it shows with a dashed outline in development and is HIDDEN in production,
 * so unfinished placeholder copy never goes live.
 */
export type Section =
  | {
      type: "text";
      kicker?: string;
      heading: string;
      body: string[];
      todo?: boolean;
    }
  | {
      type: "list";
      kicker?: string;
      heading: string;
      intro?: string;
      items: { title: string; text?: string }[];
      todo?: boolean;
    }
  | {
      type: "gallery";
      layout?: "wide" | "pair" | "trio";
      items: Visual[];
      todo?: boolean;
    }
  | { type: "statement"; text: string; todo?: boolean };

export type Project = {
  slug: string;
  title: string;
  /** Category slugs from categories.ts — first one is the primary. */
  categories: string[];
  year: string;
  /** e.g. "Released", "In development", "Team project" */
  status?: string;
  /** One-line description used on cards and in metadata. */
  summary: string;
  /** Opening paragraph on the project page. */
  intro: string;
  cover: Visual;
  /** Key facts shown under the hero (Role, Tools, Team…). */
  facts?: { label: string; value: string }[];
  tags: string[];
  links?: ProjectLink[];
  sections: Section[];
  featured?: boolean;
  /** Lower numbers appear first. */
  order: number;
  /** Hide the whole project in production (e.g. still a placeholder). */
  draft?: boolean;
};

export type Experiment = {
  slug: string;
  title: string;
  year: string;
  status: "Live" | "Prototype" | "WIP" | "Archived" | "Idea";
  kind: string;
  description: string;
  notes?: string[];
  /** Key of a live sketch in components/sketches (optional). */
  demo?: "field" | "pressure" | "orbit" | "stack";
  visual?: Visual;
  links?: ProjectLink[];
  tags: string[];
  order: number;
  draft?: boolean;
};
