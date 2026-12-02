"use client";

import type { Experiment } from "@/content/types";
import { DotField } from "./DotField";
import { Pressure } from "./Pressure";
import { Orbit } from "./Orbit";
import { Stack } from "./Stack";

/** Register live sketches here, then reference them by key in experiments.ts. */
export function Sketch({ demo, full = false }: { demo: NonNullable<Experiment["demo"]>; full?: boolean }) {
  switch (demo) {
    case "field":
      return <DotField spacing={full ? 34 : 26} radius={full ? 220 : 140} />;
    case "pressure":
      return <Pressure full={full} />;
    case "orbit":
      return <Orbit />;
    case "stack":
      return <Stack />;
  }
}
