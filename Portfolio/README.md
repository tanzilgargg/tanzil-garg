# TANZIL. — portfolio

Next.js 16 · TypeScript · plain CSS · Lenis (smooth scroll) · Lucide icons. Fonts are self-hosted (Space Grotesk, Instrument Serif, JetBrains Mono).

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start   # production check
```

Deploy: push to GitHub and import the repo on Vercel (zero config).

## Edit your content — everything lives in `src/content/`

| File | What's in it |
|---|---|
| `site.ts` | Name, email, social links, CV path, clocks, disciplines, optional form endpoint |
| `projects.ts` | All projects: title, slug, categories, year, summary, cover, facts, tags, links, `featured`, `order`, and flexible page `sections` |
| `categories.ts` | Work categories — append one to add a new category; filters and counts update automatically |
| `experiments.ts` | Playground entries (live sketch, image/video, links) |
| `about.ts` | About page copy, studies, toolkit, interests |

### Placeholders
- In `npm run dev`, a **Placeholders** badge (bottom-right) lists everything still to replace.
- Project sections marked `todo: true` show with a dashed outline in dev and are **hidden in production**, so placeholder copy never goes live.
- Projects/experiments marked `draft: true` are hidden in production too (e.g. *Rewritten World*).
- Must-replace before publishing: email, LinkedIn/GitHub URLs, `url` in `site.ts`, and `public/cv/tanzil-garg-cv.pdf`.

### Adding images
Put files in `public/images/<project-slug>/` and set `cover: { image: "/images/cycora/cover.jpg", alt: "…" }`.
Videos: `cover: { video: "/images/x/loop.mp4", image: "/images/x/poster.jpg", alt: "…" }`.
Without an image, each project shows its own generative artwork (`art: "keys" | "tower" | "orbit" | "clusters" | "islands" | "terrain" | "field"`).

### Project page sections
Mix `text`, `list`, `gallery` (`wide` / `pair` / `trio`) and `statement` blocks in any order — a research project and a game can tell different stories.

### Contact form
Without a backend it opens the visitor's email app pre-filled. To receive messages directly, create a Formspree form and paste its URL into `formEndpoint` in `site.ts`.

## Structure
```
src/app/            routes: / · /work · /work/[slug] · /playground · /playground/[slug] · /about · /contact
src/components/     Hero, Nav, Footer, Cursor, WorkIndex (filters), Cover + Art (generative covers), Lab, sketches/
src/app/globals.css design system: tokens, type, layout, components, responsive, reduced motion
```

Accessibility: skip link, keyboard-operable filters/menu (Esc closes, focus moves in), visible focus, aria-live filter results, `prefers-reduced-motion` respected everywhere (no loader, no smooth scroll, no cursor, still frames for sketches).
