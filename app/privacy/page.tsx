import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, type LegalSection } from "@/components/LegalPage";
import { CONTACT } from "@/lib/data";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta(
  "privacy",
  "How ResearchSat collects, uses, stores and protects personal information, in line with the Australian Privacy Principles.",
  "/privacy"
);

const mail = <a href={"mailto:" + CONTACT.email}>{CONTACT.email}</a>;

const SECTIONS: LegalSection[] = [
  {
    id: "who",
    title: "Who we are",
    body: (
      <>
        <p>
          This policy explains how {CONTACT.legalName} (ABN {CONTACT.abn}) (“ResearchSat”, “we”, “us”) handles personal information. We handle personal information in line with the Australian Privacy Principles (APPs) in the <em>Privacy Act 1988</em> (Cth).
        </p>
        <p>It covers this website, enquiries you send us, and our dealings with clients, partners and suppliers.</p>
      </>
    )
  },
  {
    id: "collect",
    title: "What we collect",
    body: (
      <>
        <p>We only collect personal information that we need. Depending on how you deal with us, this may include:</p>
        <ul>
          <li><strong>Enquiry details:</strong> your name, organisation, role, email address, and what you tell us about your project, interests and timeline.</li>
          <li><strong>Business contact details:</strong> for clients, partners, suppliers and their staff, including phone numbers and postal addresses.</li>
          <li><strong>Correspondence:</strong> emails, meeting notes and other records of our communications with you.</li>
          <li><strong>Technical information:</strong> our hosting provider automatically records standard server logs, such as IP address, browser type, the pages requested and the time of the request, for security and to keep the site running.</li>
        </ul>
        <p>
          This website does not use advertising cookies, tracking pixels or third-party analytics. If that changes, we will update this policy first.
        </p>
        <p>
          You can browse the site without telling us who you are. If you prefer to deal with us anonymously or under a pseudonym, tell us and we will do so where practical, although we usually need a name and email address to reply.
        </p>
      </>
    )
  },
  {
    id: "how",
    title: "How we collect it",
    body: (
      <p>
        We collect personal information directly from you: when you complete our contact form, email or call us, meet us at an event, or work with us. Occasionally we receive it from someone else, such as a colleague who introduces you or a public professional profile. Where we collect it from a third party, we take reasonable steps to let you know.
      </p>
    )
  },
  {
    id: "use",
    title: "How we use it",
    body: (
      <>
        <p>We use personal information to:</p>
        <ul>
          <li>respond to your enquiry and assess whether we can help;</li>
          <li>prepare proposals and provide our ground-screening, payload and analysis services;</li>
          <li>manage our relationship with clients, partners, suppliers and flight providers;</li>
          <li>run our business, including invoicing, record-keeping and protecting our systems; and</li>
          <li>meet our legal and regulatory obligations.</li>
        </ul>
        <p>
          We will only send you news or marketing if you have agreed to it or would reasonably expect it, and every message will include a simple way to unsubscribe, as required by the <em>Spam Act 2003</em> (Cth). We do not sell personal information.
        </p>
      </>
    )
  },
  {
    id: "sensitive",
    title: "Sensitive information",
    body: (
      <p>
        We do not ask for sensitive information, such as health information, through this website. Please do not include it in an enquiry. Where a research program involves human-derived samples or associated data, it is handled under a separate written agreement and applicable ethics and regulatory requirements, not through this website.
      </p>
    )
  },
  {
    id: "disclose",
    title: "Who we share it with",
    body: (
      <>
        <p>We only share personal information where it is needed for the purposes above, including with:</p>
        <ul>
          <li>service providers who host our website, deliver form submissions and email, or store our files, under obligations to protect it;</li>
          <li>research, laboratory and flight partners, but only where needed for your program and with your agreement;</li>
          <li>our professional advisers, such as accountants, lawyers and insurers; and</li>
          <li>government agencies, regulators or others where the law requires or permits it.</li>
        </ul>
      </>
    )
  },
  {
    id: "overseas",
    title: "Overseas storage and disclosure",
    body: (
      <p>
        Some of our service providers store data on servers outside Australia, including in the United States and Europe. Some programs also involve partners overseas, such as launch providers in Sweden. Before we disclose personal information overseas, we take reasonable steps to make sure the recipient handles it consistently with the APPs.
      </p>
    )
  },
  {
    id: "confidential",
    title: "Confidential and commercial information",
    body: (
      <p>
        Information about your materials, processes or research is usually commercial rather than personal information, and we treat it in confidence. Please do not send formulations, trade secrets or unpublished data through the contact form. We will put a confidentiality agreement in place before any detailed technical discussion.
      </p>
    )
  },
  {
    id: "security",
    title: "Security and retention",
    body: (
      <>
        <p>
          We take reasonable steps to protect personal information from misuse, interference, loss, and unauthorised access, change or disclosure. These include access controls, encrypted connections to this website, and using reputable service providers.
        </p>
        <p>
          We keep personal information only for as long as we need it for the purposes above or as the law requires, for example tax and company records. After that we delete it or remove identifying details. If a data breach is likely to cause serious harm, we will notify you and the Office of the Australian Information Commissioner (OAIC) as the Notifiable Data Breaches scheme requires.
        </p>
      </>
    )
  },
  {
    id: "access",
    title: "Access and correction",
    body: (
      <p>
        You can ask to see the personal information we hold about you, or ask us to correct it, by emailing {mail}. We will respond within 30 days. If we cannot give you access or make a correction, we will tell you why in writing and how to complain.
      </p>
    )
  },
  {
    id: "complaints",
    title: "Complaints",
    body: (
      <>
        <p>
          If you think we have mishandled your personal information, please email {mail} with the details. We will acknowledge your complaint, look into it and respond in writing within 30 days.
        </p>
        <p>
          If you are not satisfied with our response, you can complain to the Office of the Australian Information Commissioner at{" "}
          <a href="https://www.oaic.gov.au" target="_blank" rel="noopener noreferrer">oaic.gov.au</a> or on 1300 363 992.
        </p>
      </>
    )
  },
  {
    id: "changes",
    title: "Changes to this policy",
    body: <p>We may update this policy from time to time. The current version will always be on this page, with the date it was last updated.</p>
  },
  {
    id: "contact",
    title: "Contact us",
    body: (
      <address className="legal-addr">
        Privacy Officer, {CONTACT.legalName}<br />
        {CONTACT.street}, {CONTACT.locality}<br />
        {mail}
      </address>
    )
  }
];

export default function PrivacyPage() {
  return (
    <LegalPage
      kicker="Legal"
      title="Privacy Policy"
      updated="8 December 2026"
      intro={
        <p>
          The short version: we collect only what we need to reply to you and work with you, we do not sell it, we do not track you with advertising cookies, and you can ask to see or correct it at any time. Questions? See <Link href="#contact">contact us</Link>.
        </p>
      }
      sections={SECTIONS}
    />
  );
}
