import type { Metadata } from "next";
import { EvidenceBoard } from "@/components/EvidenceBoard";
import { JsonLd } from "@/components/JsonLd";
import { CASES } from "@/lib/data";
import { articleSchema, breadcrumbSchema } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta(
  "evidence",
  "Eleven sourced case studies from NASA, ESA, JAXA, Merck, Amgen, P&G, Varda and others — what was removed, what changed, and what it did not prove.",
  "/evidence"
);

export default function EvidencePage() {
  return (
    <>
      <JsonLd data={CASES.map((c) => articleSchema(c))} />
      <JsonLd data={breadcrumbSchema([["Home", "/"], ["Evidence", "/evidence"]])} />
      <EvidenceBoard />
    </>
  );
}
