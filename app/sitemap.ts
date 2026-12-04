import type { MetadataRoute } from "next";
import { detailServices } from "@/lib/content";
import { absoluteUrl, publishedTowns } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/services",
    "/fuel-mitigation-defensible-space",
    ...detailServices.map((service) => `/${service.slug}`),
    "/service-areas",
    ...publishedTowns.map((town) => `/service-areas/${town.slug}`),
    "/about",
    "/faq",
    "/reviews",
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
