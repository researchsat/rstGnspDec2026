import type { Metadata } from "next";
import { FaqClient } from "@/components/FaqClient";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, faqPageSchema } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta(
  "faq",
  "Straight answers on the science, the process, the data and the commercials of microgravity research — from why gravity matters to what a programme costs.",
  "/faq"
);

export default function FaqPage() {
  return (
    <>
      <JsonLd data={faqPageSchema()} />
      <JsonLd data={breadcrumbSchema([["Home", "/"], ["FAQ", "/faq"]])} />
      <FaqClient />
    </>
  );
}
