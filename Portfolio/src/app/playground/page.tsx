import type { Metadata } from "next";
import { Lab } from "@/components/Lab";
import { Split } from "@/components/Split";
import { getExperiments, pad } from "@/lib/content";

export const metadata: Metadata = {
  title: "Playground",
  description: "Creative coding sketches, interactive prototypes, game concepts and unfinished ideas by Tanzil Garg.",
};

export default function PlaygroundPage() {
  const list = getExperiments();
  return (
    <>
      <header className="page-head wrap">
        <p className="mono muted" style={{ marginBottom: "1.5rem" }}>
          (The lab — everything here runs live)
        </p>
        <h1 className="page-head__title">
          <Split text="Playground" />
          <sup>{pad(list.length)}</sup>
        </h1>
        <p className="h-m muted" style={{ maxWidth: "34ch", marginTop: "2rem" }} data-reveal="">
          Sketches, prototypes and loose ends. Nothing here has to be <em className="accent">finished</em> to be worth
          keeping.
        </p>
      </header>
      <section className="wrap" aria-label="Experiments" style={{ paddingBottom: "clamp(4rem, 8vw, 8rem)" }}>
        <Lab experiments={list} />
      </section>
    </>
  );
}
