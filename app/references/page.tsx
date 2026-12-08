import type { Metadata } from "next";
import { ReferencesBoard } from "@/components/ReferencesBoard";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta(
  "references",
  "The claim register for every external fact on the site, with 37 numbered sources and the phrasing limits that constrain future copy.",
  "/references"
);

export default function ReferencesPage() {
  return <ReferencesBoard />;
}
