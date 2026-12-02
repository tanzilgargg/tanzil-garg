/**
 * SITE SETTINGS
 * ------------------------------------------------------------------
 * Everything personal that appears across the site lives here.
 * Values marked `// PLACEHOLDER` need replacing before you publish.
 * In development a small "Placeholders" badge (bottom-left) lists
 * anything still marked as a placeholder.
 */

export type SocialLink = {
  label: string;
  href: string;
  /** true = this URL is a stand-in and must be replaced */
  placeholder?: boolean;
};

export const site = {
  wordmark: "TANZIL",
  fullName: "Tanzil Garg",
  tagline:
    "A multidisciplinary creative exploring the relationship between people, design and technology.",
  description:
    "Portfolio of Tanzil Garg: a London-based multidisciplinary creative working across HCI research, interaction design, digital products, creative coding and games.",
  location: "London, UK",

  /** Public URL once deployed — used for SEO metadata + sitemap. */
  url: "https://tanzil.example", // PLACEHOLDER

  email: "tanzilgarg14@gmail.com",
  emailIsPlaceholder: false,

  /** Path to your CV in /public. Replace the file at public/cv/tanzil-garg-cv.pdf */
  cv: "/cv/tanzil-garg-cv.pdf",
  cvIsPlaceholder: false,

  /**
   * Optional form endpoint (e.g. a Formspree URL). When empty, the contact
   * form opens the visitor's email app with the message pre-filled.
   */
  formEndpoint: "",

  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/tanzilgarg" },
    { label: "GitHub", href: "https://github.com/tanzilgargg" },
    { label: "itch.io", href: "https://tanzilgargg.itch.io/" },
  ] satisfies SocialLink[],

  /** Clocks shown in the footer. */
  clocks: [
    { city: "London", tz: "Europe/London" },
    { city: "Toronto", tz: "America/Toronto" },
  ],

  disciplines: [
    "HCI & UX research",
    "Interaction design",
    "Information architecture",
    "Digital products",
    "Creative coding",
    "Game design",
  ],
} as const;

export const nav = [
  { href: "/work", label: "Work" },
  { href: "/playground", label: "Playground" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;
