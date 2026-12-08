import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, type LegalSection } from "@/components/LegalPage";
import { CONTACT } from "@/lib/data";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta(
  "terms",
  "The terms that apply when you use the ResearchSat website, including intellectual property, enquiries and liability.",
  "/terms"
);

const mail = <a href={"mailto:" + CONTACT.email}>{CONTACT.email}</a>;

const SECTIONS: LegalSection[] = [
  {
    id: "about",
    title: "About these terms",
    body: (
      <p>
        This website is operated by {CONTACT.legalName} (ABN {CONTACT.abn}) (“ResearchSat”, “we”, “us”). These terms apply when you use the website. By using it, you agree to them. If you do not agree, please do not use the site.
      </p>
    )
  },
  {
    id: "information",
    title: "Information only, not professional advice",
    body: (
      <>
        <p>
          The website gives general information about microgravity research and our services. It is not scientific, regulatory, financial or investment advice, and it does not take your circumstances into account. Get advice that fits your situation before acting on it.
        </p>
        <p>
          We summarise published research and cite our sources, but results from past studies, including our own flights, do not guarantee any outcome for your material or process. Figures such as costs, timelines and mission dates are indicative and may change.
        </p>
      </>
    )
  },
  {
    id: "services",
    title: "Our services",
    body: (
      <p>
        Nothing on the website is an offer to supply services. Ground screening, payload integration, flight and analysis services are provided only under a written proposal or agreement signed by both parties. If that agreement conflicts with these terms, the agreement applies. Mission dates and payload allocations depend on launch providers and are not confirmed until set out in a signed agreement.
      </p>
    )
  },
  {
    id: "ip",
    title: "Intellectual property",
    body: (
      <>
        <p>
          We, or our licensors, own the copyright and other intellectual property in the website, including its text, graphics, photographs, diagrams, logos and software. The names ResearchSat, ADI-Lab and MagRise and our logos are our brands. Other names, logos and images belong to their owners and appear for identification or with permission.
        </p>
        <p>
          You may view, download and print pages for your own information or internal business use, as long as you keep any copyright notices. You must not otherwise copy, republish, modify, sell or use the content, including to train machine-learning models, without our written permission, except as permitted by the <em>Copyright Act 1968</em> (Cth).
        </p>
      </>
    )
  },
  {
    id: "use",
    title: "Acceptable use",
    body: (
      <>
        <p>When using the website, you must not:</p>
        <ul>
          <li>break any law, or infringe anyone’s rights;</li>
          <li>try to gain unauthorised access to the website, its servers or connected systems;</li>
          <li>introduce viruses or harmful code, or disrupt the website’s operation;</li>
          <li>use automated tools to scrape or bulk-download content; or</li>
          <li>send false or misleading information, or impersonate anyone.</li>
        </ul>
      </>
    )
  },
  {
    id: "enquiries",
    title: "Enquiries and confidential information",
    body: (
      <p>
        Please do not send confidential information, formulations, trade secrets or unpublished data through the contact form or by unsolicited email. Unless we have signed a confidentiality agreement with you, sending us information does not create a duty of confidence. We are happy to sign a mutual confidentiality agreement before any detailed technical discussion. We handle personal information as set out in our <Link href="/privacy">Privacy Policy</Link>.
      </p>
    )
  },
  {
    id: "links",
    title: "Links to other websites",
    body: (
      <p>
        The website links to journals, agencies and other third-party sites so you can check our sources. We do not control those sites and are not responsible for their content, availability or privacy practices. A link is not an endorsement.
      </p>
    )
  },
  {
    id: "acl",
    title: "Australian Consumer Law",
    body: (
      <p>
        Nothing in these terms excludes, restricts or changes any consumer guarantee, right or remedy under the Australian Consumer Law or any other law that cannot be excluded. Where we are allowed to limit our liability for breaching a consumer guarantee, our liability is limited, at our option, to supplying the services again or paying the cost of having them supplied again.
      </p>
    )
  },
  {
    id: "liability",
    title: "Limitation of liability",
    body: (
      <>
        <p>
          We take care to keep the website accurate and available, but we provide it “as is”. To the extent permitted by law, we do not guarantee that it will be uninterrupted, error-free, free of harmful code, or that its content is complete or current.
        </p>
        <p>
          To the extent permitted by law, we are not liable for any loss or damage, including indirect or consequential loss, loss of profit or loss of data, arising from your use of the website or your reliance on its content.
        </p>
      </>
    )
  },
  {
    id: "changes",
    title: "Changes",
    body: (
      <p>
        We may change the website or these terms at any time. The current terms will always be on this page with the date they were last updated. Continuing to use the website after a change means you accept the updated terms.
      </p>
    )
  },
  {
    id: "law",
    title: "Governing law",
    body: (
      <p>
        These terms are governed by the laws of South Australia, Australia. You and we submit to the non-exclusive jurisdiction of the courts of South Australia and the courts that hear appeals from them. If any part of these terms is invalid or unenforceable, the rest continues to apply.
      </p>
    )
  },
  {
    id: "contact",
    title: "Contact us",
    body: (
      <address className="legal-addr">
        {CONTACT.legalName}<br />
        {CONTACT.street}, {CONTACT.locality}<br />
        {mail}
      </address>
    )
  }
];

export default function TermsPage() {
  return (
    <LegalPage
      kicker="Legal"
      title="Terms of Use"
      updated="8 December 2026"
      intro={
        <p>
          These terms cover your use of this website. Our research services are provided under a separate written agreement. Questions? See <Link href="#contact">contact us</Link>.
        </p>
      }
      sections={SECTIONS}
    />
  );
}
