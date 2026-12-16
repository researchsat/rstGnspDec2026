import type { Metadata } from "next";
import { FlightHeritageClient } from "@/components/FlightHeritageClient";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, flightHeritageSchema } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta(
  "flight-heritage",
  "Explore ResearchSat’s three completed suborbital campaigns: ADI-Alpha, MAPHEUS-14 and the ResearchSat–Ablano materials experiment. Real missions, engineering experience and published research.",
  "/flight-heritage",
  ["ResearchSat flight heritage", "ADI-Alpha", "MAPHEUS-14", "SubOrbital Express 5", "npj Microgravity"]
);

export default function FlightHeritagePage() {
  return (
    <>
      <JsonLd data={flightHeritageSchema()} />
      <JsonLd
        data={breadcrumbSchema([
          ["Home", "/"],
          ["Flight Heritage", "/flight-heritage"]
        ])}
      />
      <FlightHeritageClient />
    </>
  );
}
