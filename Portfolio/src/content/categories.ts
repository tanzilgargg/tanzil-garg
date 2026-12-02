/**
 * CATEGORIES
 * ------------------------------------------------------------------
 * To add a new category, append an object here. Filters, counts and the
 * "Practice" index on the homepage update automatically.
 * `slug` is what you reference from a project's `categories` array.
 */

export type Category = {
  slug: string;
  label: string;
  /** Short label for tight spaces (chips, list rows). */
  short?: string;
  blurb: string;
};

export const categories: Category[] = [
  {
    slug: "research-design",
    label: "Research & Design",
    short: "Research",
    blurb: "Watching, listening and making sense of how people actually behave.",
  },
  {
    slug: "digital-products",
    label: "Digital Products",
    short: "Products",
    blurb: "Apps and platforms, from first idea to something people can use.",
  },
  {
    slug: "games",
    label: "Games & Interactive Experiences",
    short: "Games",
    blurb: "Rules, play and the feeling of being in control of something.",
  },
  {
    slug: "creative-technology",
    label: "Creative Technology",
    short: "Creative Tech",
    blurb: "Code used as a material, not just a tool.",
  },
  {
    slug: "passion-projects",
    label: "Passion Projects",
    short: "Passion",
    blurb: "Things made purely because I wanted them to exist.",
  },
  {
    slug: "experiments",
    label: "Experiments",
    short: "Experiments",
    blurb: "Small tests, loose ends and ideas worth keeping.",
  },
];

export function getCategory(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

export function categoryLabel(slug: string, short = false): string {
  const c = getCategory(slug);
  if (!c) return slug;
  return short ? c.short ?? c.label : c.label;
}
