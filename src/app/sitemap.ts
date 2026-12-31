import type { MetadataRoute } from "next";
import { getProjectSlugs } from "@/data/projects";
import { getSiteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl();
  const routes = ["/", "/about", "/projects", "/contact"];
  const projectRoutes = getProjectSlugs().map((slug) => `/projects/${slug}`);

  return [...routes, ...projectRoutes].map((path) => ({
    url: `${base}${path === "/" ? "" : path}`,
    changeFrequency: path === "/" ? ("monthly" as const) : ("yearly" as const),
    priority: path === "/" ? 1 : 0.7,
  }));
}
