import type { Project } from "./types";

/**
 * PROJECTS
 * ------------------------------------------------------------------
 * Add, edit, remove or reorder projects here.
 *  - `order` controls the sequence (lower first).
 *  - `featured: true` puts a project in "Selected work" on the homepage.
 *  - `cover.image` → drop a file in /public/images/<slug>/ and point to it.
 *    Without an image, a generative artwork (`cover.art`) is drawn instead.
 *  - Sections with `todo: true` are placeholders: visible (outlined) in
 *    development, hidden in production. Replace them with your own words.
 *
 * Only facts Tanzil has stated are written as real content. Anything about
 * results, findings or process detail that wasn't provided is a `todo`.
 */

export const projects: Project[] = [
  {
    slug: "cycora",
    title: "CYCORA",
    categories: ["games", "digital-products"],
    year: "2026",
    status: "Released",
    summary:
      "An educational typing game where every lesson helps you build a sustainable restaurant.",
    intro:
      "CYCORA turns typing practice into running a restaurant. Across seven worlds, players work towards their Restaurant Licence one keystroke at a time — and pick up English, sustainability and circular-business ideas along the way.",
    cover: { art: "keys", alt: "Abstract keyboard composition with the letters of CYCORA highlighted" },
    facts: [
      { label: "Role", value: "Independent — design & development" },
      { label: "Built with", value: "HTML, CSS, vanilla JavaScript" },
      { label: "Platform", value: "Browser · itch.io" },
      { label: "Recognition", value: "Featured on OMNI News · Showcased at GradEx 111" },
    ],
    tags: ["Game design", "Educational", "Sustainability", "Vanilla JS"],
    links: [{ label: "Play on itch.io", href: "https://tanzilgargg.itch.io/cycora" }],
    featured: true,
    order: 1,
    sections: [
      {
        type: "text",
        kicker: "The idea",
        heading: "Typing practice, but you're building something.",
        body: [
          "Most typing tutors measure speed and stop there. CYCORA gives every lesson a reason: each one moves your restaurant forward, and the restaurant is built around sustainable, circular choices.",
          "It's a game about learning three things at once — typing, English, and how a business can waste less — without feeling like homework.",
        ],
      },
      {
        type: "list",
        kicker: "Mechanics",
        heading: "Seven worlds, one licence.",
        items: [
          { title: "Seven worlds, 42 lessons", text: "Lessons are grouped into seven themed worlds that open up as you progress." },
          { title: "Restaurant Licence mode", text: "The goal that ties every lesson together." },
          { title: "Progress that sticks", text: "Saved in the browser with localStorage, so players can come back without an account." },
        ],
      },
      {
        type: "gallery",
        layout: "wide",
        todo: true,
        items: [
          { art: "keys", alt: "Placeholder — add a screenshot of a CYCORA world", caption: "Add gameplay screenshots in /public/images/cycora/" },
        ],
      },
      {
        type: "text",
        kicker: "Development",
        heading: "Built by hand, kept light.",
        body: [
          "I designed and developed CYCORA on my own, in plain HTML, CSS and JavaScript so it runs straight in the browser. A backend and multiplayer are possibilities for later — the first version had to be playable by anyone with a link.",
        ],
      },
      {
        type: "text",
        kicker: "Creative direction",
        heading: "How the restaurant looks and feels",
        todo: true,
        body: ["Placeholder — describe the visual style, the characters/food, and how the worlds differ."],
      },
      {
        type: "text",
        kicker: "Outcome",
        heading: "Out in the world.",
        body: [
          "CYCORA launched publicly in November 2026 on itch.io as a browser game. It was featured on OMNI News and showcased at GradEx 111.",
        ],
      },
      {
        type: "text",
        kicker: "Reflection",
        heading: "What I'd do next",
        todo: true,
        body: ["Placeholder — what you learned from building and launching it solo."],
      },
    ],
  },

  {
    slug: "museum-visitors",
    title: "Museum Visitors",
    categories: ["research-design"],
    year: "2026",
    status: "MSc team project",
    summary:
      "A team research project on how people experience Tate Modern — from raw observations to affinity maps and personas.",
    intro:
      "Part of my MSc in Human-Computer Interaction Design: a team study of visitors at Tate Modern. My part of the story was synthesis — pulling scattered observations into patterns the whole team could design from.",
    cover: { art: "clusters", alt: "Abstract affinity map: small notes gathered into clusters" },
    facts: [
      { label: "Context", value: "MSc HCI Design · City St George's, University of London" },
      { label: "My part", value: "Affinity mapping synthesis & presenting it" },
      { label: "Methods", value: "Affinity mapping · Personas" },
      { label: "Team", value: "Group project" },
    ],
    tags: ["UX research", "Synthesis", "Affinity mapping", "Personas"],
    featured: true,
    order: 2,
    sections: [
      {
        type: "text",
        kicker: "Context",
        heading: "A museum is full of small decisions.",
        body: [
          "Where to go first, how long to stay, what to skip, when to leave. Our team set out to understand the people making those decisions at Tate Modern.",
        ],
      },
      {
        type: "text",
        kicker: "My contribution",
        heading: "Making the mess make sense.",
        body: [
          "I led the affinity mapping synthesis and presented it to the group — taking individual notes and observations and clustering them into themes the team could build personas and ideas on.",
        ],
      },
      {
        type: "text",
        kicker: "Research",
        heading: "How the data was gathered",
        todo: true,
        body: ["Placeholder — methods, number of participants/observations, where and when."],
      },
      {
        type: "gallery",
        layout: "pair",
        todo: true,
        items: [
          { art: "clusters", alt: "Placeholder — photo of the affinity map", caption: "Affinity map (replace with photo)" },
          { art: "field", alt: "Placeholder — persona sheet", caption: "Persona (replace with image)" },
        ],
      },
      {
        type: "list",
        kicker: "Insights",
        heading: "What we found",
        todo: true,
        items: [{ title: "Placeholder", text: "Add the real themes from your synthesis — don't leave these invented." }],
      },
      {
        type: "text",
        kicker: "Reflection",
        heading: "What synthesis taught me",
        todo: true,
        body: ["Placeholder — your reflection on the project and on presenting the synthesis."],
      },
    ],
  },

  {
    slug: "ujecsa",
    title: "UJECSA",
    categories: ["games"],
    year: "2026",
    status: "In development",
    summary:
      "My own tower-of-blocks board game — coloured layers, bought sections, nervous hands — now becoming a 3D multiplayer browser game.",
    intro:
      "UJECSA started as a board game I designed: a Jenga-style tower of coloured blocks where players buy sections of the tower. I'm now rebuilding it as a browser-based 3D multiplayer game, with real physics deciding who knocks it over.",
    cover: { art: "tower", alt: "A tower of coloured blocks with one block sliding out" },
    facts: [
      { label: "Role", value: "Game designer & developer" },
      { label: "Stack", value: "Next.js · React Three Fiber · Rapier · Socket.IO · Supabase" },
      { label: "Platforms", value: "Desktop, tablet, mobile browsers" },
      { label: "Status", value: "In development" },
    ],
    tags: ["Board game", "3D", "Multiplayer", "Physics"],
    featured: true,
    order: 3,
    sections: [
      {
        type: "text",
        kicker: "Concept",
        heading: "A tower you can own pieces of.",
        body: [
          "In UJECSA the tower isn't just something to survive — players buy sections of it, which changes what every pull means.",
        ],
      },
      {
        type: "list",
        kicker: "Rules",
        heading: "How a round plays",
        todo: true,
        items: [{ title: "Placeholder", text: "Summarise the core rules, scoring and how sections are bought." }],
      },
      {
        type: "text",
        kicker: "Going digital",
        heading: "From the table to the browser.",
        body: [
          "The digital version runs in 3D with React Three Fiber and Rapier physics, so the tower wobbles and falls for real. Socket.IO handles real-time play and Supabase handles accounts and data.",
          "I'm building it in stages — rules first, then a working 3D tower prototype, then multiplayer — rather than trying to ship everything at once.",
        ],
      },
      {
        type: "list",
        kicker: "Planned features",
        heading: "What the full version needs.",
        items: [
          { title: "Local multiplayer", text: "Pass-and-play on one device." },
          { title: "Private online rooms", text: "Invite friends with a link." },
          { title: "Server-authoritative sync", text: "One source of truth for every block." },
          { title: "Automatic scoring", text: "Winner calculated from the rules, plus a leaderboard." },
        ],
      },
      {
        type: "gallery",
        layout: "trio",
        todo: true,
        items: [
          { art: "tower", alt: "Placeholder — physical prototype photo", caption: "Physical game (replace)" },
          { art: "tower", alt: "Placeholder — 3D prototype", caption: "3D prototype (replace)" },
          { art: "field", alt: "Placeholder — UI sketch", caption: "Interface (replace)" },
        ],
      },
    ],
  },

  {
    slug: "hci-dimension",
    title: "HCI Dimension",
    categories: ["creative-technology", "experiments"],
    year: "2026",
    status: "Exploration",
    summary:
      "An earlier, more futuristic take on this portfolio: a conversational hero and four floating islands in Three.js.",
    intro:
      "Before TANZIL. there was HCI DIMENSION — a portfolio concept built in phases with HTML, CSS and vanilla JavaScript, where you'd meet an illustrated version of me and then travel between floating islands.",
    cover: { art: "islands", alt: "Four floating islands at different heights" },
    facts: [
      { label: "Role", value: "Concept, design & code" },
      { label: "Built with", value: "HTML · CSS · JavaScript · Three.js" },
      { label: "Status", value: "Exploration — evolved into this site" },
    ],
    tags: ["Three.js", "Interactive", "Portfolio concept"],
    order: 5,
    sections: [
      {
        type: "list",
        kicker: "Phases",
        heading: "Built one dimension at a time.",
        items: [
          { title: "Phase 1 — Meet me", text: "A conversational hero with a character of me that would follow your cursor." },
          {
            title: "Phase 2 — My dimensions",
            text: "Floating islands in Three.js, one for each side of my work: Logic / Programming, Creative / Art, Play / Game Design and Human / HCID.",
          },
        ],
      },
      {
        type: "statement",
        text: "The four islands were the first time I tried to show all of my interests in one place instead of picking one.",
        todo: true,
      },
      {
        type: "text",
        kicker: "Reflection",
        heading: "Why it changed",
        todo: true,
        body: ["Placeholder — what you kept from HCI Dimension and why you moved to TANZIL."],
      },
    ],
  },

  {
    slug: "rewritten-world",
    title: "Rewritten World",
    categories: ["passion-projects", "games"],
    year: "2026",
    status: "Ongoing",
    summary: "A personal game world and 3D art, made in Blender and Godot.",
    intro:
      "Placeholder — introduce this project in your own words. (Title taken from your notes; confirm or rename it.)",
    cover: { art: "terrain", alt: "Low-poly wireframe landscape" },
    facts: [
      { label: "Tools", value: "Blender · Godot" },
      { label: "Type", value: "Personal project" },
    ],
    tags: ["3D", "Blender", "Godot", "Worldbuilding"],
    order: 6,
    draft: true,
    sections: [
      {
        type: "text",
        kicker: "Concept",
        heading: "The world",
        todo: true,
        body: ["Placeholder — what is this world, and what does the player do in it?"],
      },
      {
        type: "gallery",
        layout: "wide",
        todo: true,
        items: [{ art: "terrain", alt: "Placeholder — render", caption: "Add Blender renders / Godot captures" }],
      },
    ],
  },
];
