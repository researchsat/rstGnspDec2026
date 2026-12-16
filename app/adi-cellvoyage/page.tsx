import type { Metadata } from "next";
import { AdiCellVoyageClient } from "@/components/AdiCellVoyageClient";
import { JsonLd } from "@/components/JsonLd";
import { ADI_CELLVOYAGE_FAQS } from "@/lib/adi-cellvoyage-faq";
import { breadcrumbSchema, faqListSchema, serviceSchema } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta(
  "adi-cellvoyage",
  "Explore sample-based research on ResearchSat’s planned August 2027 ISS mission. Plan your first microgravity experiment, compare sample formats, study pathways and indicative base pricing, and share a study idea.",
  "/adi-cellvoyage",
  ["ADI-CellVoyage", "ISS biological research", "microgravity CRO", "ResearchSat", "August 2027 ISS mission"]
);

export default function AdiCellVoyagePage() {
  return (
    <>
      <JsonLd
        data={serviceSchema(
          "ADI-CellVoyage",
          "A flight service for focused biological research aboard the International Space Station, targeting a planned August 2027 mission.",
          "/adi-cellvoyage"
        )}
      />
      <JsonLd data={faqListSchema(ADI_CELLVOYAGE_FAQS)} />
      <JsonLd
        data={breadcrumbSchema([
          ["Home", "/"],
          ["ADI-CellVoyage", "/adi-cellvoyage"]
        ])}
      />
      <AdiCellVoyageClient />
    </>
  );
}
