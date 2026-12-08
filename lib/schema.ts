import { CONTACT, SITE, type CaseStudy } from "./data";
import { FAQ_GROUPS } from "./faq";

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE.name,
    legalName: SITE.legalName,
    url: SITE.url,
    description: SITE.description,
    foundingDate: CONTACT.founded,
    foundingLocation: { "@type": "Place", name: "Adelaide, South Australia" },
    email: CONTACT.email,
    logo: SITE.url + "/images/logo-mark-ink.svg",
    sameAs: [CONTACT.linkedin],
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

export function serviceSchema(name: string, description: string, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    serviceType: "Microgravity research and development",
    provider: { "@type": "Organization", name: SITE.name, url: SITE.url },
    areaServed: "Worldwide",
    url: SITE.url + path
  };
}

export function faqPageSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_GROUPS.flatMap((g) => g.items).map((i) => ({
      "@type": "Question",
      name: i.q,
      acceptedAnswer: { "@type": "Answer", text: i.a }
    }))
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
    mainEntityOfPage: { "@type": "WebPage", "@id": SITE.url + "/evidence?id=" + c.id }
  };
}
