import type { Metadata } from "next";
import { WorkIndex } from "@/components/WorkIndex";
import { Split } from "@/components/Split";
import { getCategoryCounts, getProjects, pad } from "@/lib/content";

export const metadata: Metadata = {
  title: "Work",
  description: "Research, digital products, games, creative technology, passion projects and experiments by Tanzil Garg.",
};

export default function WorkPage() {
  const projects = getProjects();
  const categories = getCategoryCounts();
  return (
    <>
      <header className="page-head wrap">
        <p className="mono muted" style={{ marginBottom: "1.5rem" }}>
          (Index of work)
        </p>
        <h1 className="page-head__title">
          <Split text="Work" />
          <sup>{pad(projects.length)}</sup>
        </h1>
        <p className="h-m muted" style={{ maxWidth: "30ch", marginTop: "2rem" }} data-reveal="">
          Research, products, games and things made out of <em className="accent">curiosity</em>.
        </p>
      </header>
      <WorkIndex projects={projects} categories={categories} />
      <div style={{ height: "clamp(4rem, 8vw, 8rem)" }} />
    </>
  );
}
