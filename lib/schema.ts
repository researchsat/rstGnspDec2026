import { CONTACT, OFFICIAL_DOMAINS, SITE, type CaseStudy } from "./data";
import { FAQ_GROUPS } from "./faq";
import { canonicalPath } from "./seo";

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": SITE.url + "/#organization",
    name: SITE.name,
    legalName: SITE.legalName,
    alternateName: [
      "ResearchSat Pty Ltd",
      "ResearchSat Australia",
      "researchsat.space",
      "researchsat.com.au",
      "researchsat.org",
      "researchsat.com"
    ],
    url: SITE.url,
    description: SITE.description,
    foundingDate: CONTACT.founded,
    foundingLocation: { "@type": "Place", name: "Adelaide, South Australia" },
    email: CONTACT.email,
    logo: SITE.url + "/images/logo-mark-ink.svg",
    sameAs: [CONTACT.linkedin, ...OFFICIAL_DOMAINS],
    knowsAbout: [
      "Microgravity CRO and CDMO",
      "Protein crystallisation in microgravity",
      "In-space biomanufacturing and formulation stability",
      "Random Positioning Machine (RPM) simulated microgravity (MagRise)",
      "ISS biological research (ADI-CellVoyage)",
      "Suborbital sounding rocket payloads (ADI-Lab)",
      "Biologics and CMC formulation stability"
    ],
    contactPoint: {
      "@type": "ContactPoint",
      email: CONTACT.email,
      contactType: "scientific enquiries",
      areaServed: "Worldwide",
      availableLanguage: "English"
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: CONTACT.street,
      postalCode: "5000",
      addressLocality: "Adelaide",
      addressRegion: "South Australia",
      addressCountry: "AU"
    }
  };
}

export function webSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": SITE.url + "/#website",
    name: SITE.name,
    alternateName: ["researchsat.space", "researchsat.com.au", "researchsat.org", "researchsat.com"],
    url: SITE.url,
    sameAs: [...OFFICIAL_DOMAINS],
    publisher: { "@id": SITE.url + "/#organization" },
    inLanguage: "en-AU"
  };
}

export function breadcrumbSchema(items: [name: string, path: string][]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map(([name, path], idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name,
      item: SITE.url + canonicalPath(path)
    }))
  };
}

export function serviceSchema(name: string, description: string, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    serviceType: "Microgravity research and development",
    provider: { "@id": SITE.url + "/#organization", "@type": "Organization", name: SITE.name, url: SITE.url },
    areaServed: "Worldwide",
    url: SITE.url + canonicalPath(path)
  };
}

export function faqListSchema(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((i) => ({
      "@type": "Question",
      name: i.q,
      acceptedAnswer: { "@type": "Answer", text: i.a }
    }))
  };
}

export function faqPageSchema() {
  return faqListSchema(FAQ_GROUPS.flatMap((g) => g.items));
}

export function flightHeritageSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": SITE.url + "/flight-heritage/#page",
        name: "Flight Heritage | ResearchSat",
        url: SITE.url + "/flight-heritage/",
        about: { "@id": SITE.url + "/#organization" }
      },
      {
        "@type": "ScholarlyArticle",
        headline:
          "Effects of extreme acceleration, microgravity, and deceleration on Bacillus subtilis onboard a suborbital space flight",
        datePublished: "2025-10-06",
        isPartOf: { "@type": "Periodical", name: "npj Microgravity" },
        sameAs: "https://doi.org/10.1038/s41526-025-00526-4",
        url: "https://doi.org/10.1038/s41526-025-00526-4",
        author: [
          { "@type": "Organization", name: "ResearchSat", url: SITE.url },
          { "@type": "Organization", name: "RMIT University" }
        ]
      }
    ]
  };
}

export function articleSchema(c: CaseStudy) {
  const description = c.result.map(([t]) => t).join("");
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: c.title,
    about: c.org,
    articleSection: c.industry,
    description,
    author: { "@type": "Organization", name: SITE.name, url: SITE.url },
    publisher: { "@type": "Organization", name: SITE.name, url: SITE.url },
    mainEntityOfPage: { "@type": "WebPage", "@id": SITE.url + "/evidence/?id=" + c.id }
  };
}
