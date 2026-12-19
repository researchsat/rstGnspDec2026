import type { Metadata } from "next";
import { CellVoyageExplorer } from "@/components/CellVoyageExplorer";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta(
  "cellvoyage-explorer",
  "Interactive 3D viewer for seven conceptual 75 × 25 mm borosilicate glass microfluidic slide architectures developed for ResearchSat’s ADI-CellVoyage program.",
  "/adi-cellvoyage/explorer",
  [
    "CellVoyage 3D explorer",
    "microfluidic chip concepts",
    "ADI-CellVoyage",
    "ResearchSat",
    "ISS biology microfluidics"
  ]
);

export default function CellVoyageExplorerPage() {
  return (
    <div className="page-enter">
      <JsonLd
        data={breadcrumbSchema([
          ["Home", "/"],
          ["ADI-CellVoyage", "/adi-cellvoyage"],
          ["3D Chip Explorer", "/adi-cellvoyage/explorer"]
        ])}
      />
      <CellVoyageExplorer variant="page" />
    </div>
  );
}
