import type { Metadata } from "next";
import { ROUTE_TITLES, SITE, type Route } from "./data";

/** Build per-page metadata: full title, description, canonical, OG/Twitter. */
export function pageMeta(route: Route, description: string, path: string): Metadata {
  const title = ROUTE_TITLES[route];
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: SITE.name,
      locale: "en_AU",
      type: "website",
      images: [{ url: "/og-image.jpg", width: 1200, height: 630 }]
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/og-image.jpg"]
    }
  };
}
