import type { Visual } from "./types";

/**
 * ABOUT PAGE CONTENT
 * Only facts Tanzil has shared are written as real content.
 * `todo: true` items are visible (outlined) in development and hidden in production.
 */

export const about = {
  /** Replace with your photo: put it in /public/images/about/ and set `image`. */
  portrait: { art: "field", alt: "Abstract dot field — placeholder for a portrait" } as Visual,
  portraitIsPlaceholder: true,

  headline: "Curious about how *people* and *technology* meet.",

  intro: [
    "I'm Tanzil Garg, a designer and maker based in London. I trained in design at OCAD University in Toronto, and I'm now studying Human-Computer Interaction Design at City St George's, University of London.",
    "My work moves between research, interfaces, code and games. Sometimes that's a team study of museum visitors; sometimes it's a typing game about running a sustainable restaurant. The thread is the same: how people experience things, and how to make those experiences better — or just more fun.",
  ],

  timeline: [
    {
      title: "MSc Human-Computer Interaction Design with Placement",
      place: "City St George's, University of London",
      when: "2026 — 2028",
    },
    {
      title: "BDes Digital Futures (Honours)",
      place: "OCAD University, Toronto",
      when: "2022 — 2026",
    },
  ],

  approach: {
    todo: true,
    items: [
      { title: "Start with people", text: "Placeholder — how you begin a project (observing, asking, sketching?)." },
      { title: "Make it to understand it", text: "Placeholder — the role prototyping and code play in how you think." },
      { title: "Stay playful", text: "Placeholder — why games and experiments matter to your practice." },
    ],
  },

  interests: ["HCI", "interaction", "games", "creative code", "3D worlds", "sustainability", "research"],

  outside: {
    text: "Away from the screen: dance, baking, exploring new places and volunteering. I also build game worlds and 3D art in Blender and Godot.",
  },

  toolkit: [
    { label: "Research & design", value: "Affinity mapping, personas, UX research" },
    { label: "Build", value: "HTML, CSS, JavaScript, TypeScript, React, Next.js, Three.js" },
    { label: "3D & games", value: "Blender, Godot, React Three Fiber" },
    { label: "Languages", value: "English (professional), Hindi (native)" },
    { label: "Community", value: "Google Product Experts — Bronze" },
  ],
};
