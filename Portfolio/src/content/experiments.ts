import type { Experiment } from "./types";

/**
 * PLAYGROUND
 * ------------------------------------------------------------------
 * Small things, loose ends, live sketches. Each entry can have:
 *  - a live `demo` (one of the sketches in components/sketches), and/or
 *  - a `visual` (image, video or generative art), and `links`.
 *
 * The four sketches below are starter pieces built into this site — they
 * riff on the visual language of TANZIL. and your projects. Keep, edit,
 * or replace them with your own experiments.
 */

export const experiments: Experiment[] = [
  {
    slug: "dot-field",
    title: "Dot Field",
    year: "2026",
    status: "Live",
    kind: "Creative coding",
    description:
      "A grid of points that leans away from you. The same field sits behind the homepage — people, design and technology as one surface that responds to touch.",
    notes: ["Canvas 2D, no libraries", "Works with mouse and touch", "Falls back to a still frame for reduced motion"],
    demo: "field",
    tags: ["Canvas", "Interaction"],
    order: 1,
  },
  {
    slug: "type-pressure",
    title: "Type Pressure",
    year: "2026",
    status: "Prototype",
    kind: "Experimental interface",
    description:
      "Letters get heavier the closer you get. A test of variable fonts as an interface — what if type responded to attention?",
    notes: ["Space Grotesk variable weight axis", "Distance → weight mapping"],
    demo: "pressure",
    tags: ["Typography", "Variable fonts"],
    order: 2,
  },
  {
    slug: "orbit-for-two",
    title: "Orbit for Two",
    year: "2026",
    status: "WIP",
    kind: "Interaction study",
    description:
      "Two bodies on separate paths that drift closer when you hold down. A motion sketch about distance and closeness.",
    notes: ["Press and hold (or touch) to pull them together"],
    demo: "orbit",
    tags: ["Motion", "Relationships"],
    order: 3,
  },
  {
    slug: "stack",
    title: "Stack",
    year: "2026",
    status: "Prototype",
    kind: "Game concept",
    description:
      "Click to drop a block. Miss the tower and it's gone. A tiny timing game that grew out of thinking about UJECSA's tower.",
    notes: ["Click, tap or press Space to drop", "Simple overlap physics"],
    demo: "stack",
    tags: ["Game", "Timing"],
    order: 4,
  },
  {
    slug: "your-next-experiment",
    title: "Your next experiment",
    year: "—",
    status: "Idea",
    kind: "Placeholder",
    description:
      "Placeholder — add a Godot prototype, a Blender render, an unfinished interface idea. Give it an image or video in /public/images/playground/ and a link.",
    visual: { art: "terrain", alt: "Placeholder artwork" },
    tags: ["Placeholder"],
    order: 99,
    draft: true,
  },
];
