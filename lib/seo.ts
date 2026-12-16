import type { Metadata } from "next";
import { ROUTE_TITLES, SITE, type Route } from "./data";

/** Normalize route path to match Next.js `trailingSlash: true` static export. */
export function canonicalPath(path: string): string {
  if (!path || path === "/") return "/";
  const withLeading = path.startsWith("/") ? path : "/" + path;
  return withLeading.endsWith("/") ? withLeading : withLeading + "/";
}

/** Build per-page metadata: full title, description, canonical, OG/Twitter. */
export function pageMeta(
  route: Route,
  description: string,
  path: string,
  keywords?: string[]
): Metadata {
  const title = ROUTE_TITLES[route];
  const canonical = canonicalPath(path);
  return {
    title,
    description,
    ...(keywords?.length ? { keywords } : {}),
    alternates: { canonical },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: SITE.name,
      locale: "en_AU",
      type: "website",
      images: [
        {
          url: "/og-image.jpg",
          width: 1200,
          height: 630,
          alt: `${SITE.name} — ${title}`
        }
      ]
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/og-image.jpg"]
    }
  };
}
