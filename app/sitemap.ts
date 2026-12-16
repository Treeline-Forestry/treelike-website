import type { MetadataRoute } from "next";
import { absoluteUrl, publishedTowns } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/services",
    "/tree-removal",
    "/tree-pruning",
    "/plant-health-care",
    "/cabling-bracing",
    "/tree-risk-assessment",
    "/storm-emergency-tree-service",
    "/arborist-consultation",
    "/fuel-mitigation-defensible-space",
    "/service-areas",
    ...publishedTowns.map((town) => `/service-areas/${town.slug}`),
    "/about",
    "/faq",
    "/contact",
    "/request-service",
  ];
  const lastModified = new Date("2026-12-04");
  return paths.map((path) => ({
    url: absoluteUrl(path),
    lastModified,
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : 0.7,
  }));
}
