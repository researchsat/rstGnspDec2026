import type { Metadata } from "next";
import { HowItWorksClient } from "@/components/HowItWorksClient";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta(
  "how-it-works",
  "Every ResearchSat programme runs in five stages with four go/no-go gates, so each step costs less than the one after it and you can stop at any gate.",
  "/how-it-works"
);

export default function HowItWorksPage() {
  return <HowItWorksClient />;
}
