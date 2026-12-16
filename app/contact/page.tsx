import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta(
  "contact",
  "Tell us what you are trying to decide. A scientist reads every enquiry and replies within two business days. The first feasibility call is free.",
  "/contact"
);

export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([["Home", "/"], ["Contact", "/contact"]])} />
      <ContactForm />
    </>
  );
}
