import type { Metadata } from "next";
import { ApplicationsClient } from "@/components/ApplicationsClient";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta(
  "applications",
  "Microgravity applications across biologics formulation, small-molecule solid state, cell and tissue models and advanced materials — with the questions we answer, what we measure and fit criteria.",
  "/applications"
);

export default function ApplicationsPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([["Home", "/"], ["Applications", "/applications"]])} />
      <ApplicationsClient />
    </>
  );
}
