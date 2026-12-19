import type { MetadataRoute } from "next";
import { SITE } from "@/lib/data";
import { canonicalPath } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const routes: [path: string, priority: number][] = [
    ["/", 1.0],
    ["/why-space", 0.9],
    ["/evidence", 0.9],
    ["/adi-cellvoyage", 0.9],
    ["/adi-cellvoyage/explorer", 0.8],
    ["/flight-heritage", 0.8],
    ["/magrise", 0.8],
    ["/roi", 0.8],
    ["/how-it-works", 0.8],
    ["/applications", 0.8],
    ["/first-mission", 0.7],
    ["/about", 0.6],
    ["/faq", 0.7],
    ["/contact", 0.6],
    ["/references", 0.5],
    ["/privacy", 0.2],
    ["/terms", 0.2]
  ];
  return routes.map(([path, priority]) => ({
    url: SITE.url + canonicalPath(path),
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority
  }));
}
