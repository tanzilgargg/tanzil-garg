import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { getExperiments, getProjects } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url.replace(/\/$/, "");
  const pages = ["", "/work", "/playground", "/about", "/contact"].map((p) => ({ url: `${base}${p}` }));
  const work = getProjects().map((p) => ({ url: `${base}/work/${p.slug}` }));
  const lab = getExperiments().map((e) => ({ url: `${base}/playground/${e.slug}` }));
  return [...pages, ...work, ...lab];
}
