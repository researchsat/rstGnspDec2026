import type { Metadata } from "next";
import Link from "next/link";
import { SectionPlain } from "@/components/Section";
import { Accordion } from "@/components/Accordion";
import { CTABand } from "@/components/CTABand";
import { pageMeta } from "@/lib/seo";
import { Masthead } from "@/components/Masthead";
import { Media } from "@/components/Media";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, faqListSchema } from "@/lib/schema";

const FIRST_MISSION_FAQS = [
  { q: "Do I need a space background?", a: "No. You bring the material and the question. We bring the flight and microgravity science." },
  { q: "Is this just for big pharma?", a: "No. Several of the results on our Evidence page came from start-ups, including LambdaVision and Flawless Photonics." },
  { q: "What if the result is negative?", a: "You get a documented, controlled answer that stops you spending on a dead end. That is a result." },
  { q: "Can I fly just for marketing?", a: "We will help you find a real question first. If there is none, we will tell you, because a mission with no data does not help your credibility." },
  { q: "How long does a first program take?", a: "A MagRise screen takes weeks. An orbital mission depends on the flight schedule, typically months." }
];

export const metadata: Metadata = pageMeta(
  "first-mission",
  "Curious about space research? Start with a question, not a rocket. A guide for first-time innovators to fly for the data, with the controls and hypotheses that make a mission worth it.",
  "/first-mission"
);

export default function FirstMissionPage() {
  return (
    <div className="page-enter">
      <JsonLd data={breadcrumbSchema([["Home", "/"], ["First Mission", "/first-mission"]])} />
      <JsonLd data={faqListSchema(FIRST_MISSION_FAQS)} />
      <Masthead
        kicker="For first-time innovators"
        title="Curious about space research? Start with a question, not a rocket."
        titleWidth="19ch"
        lede="You have seen the headlines about drugs, stem cells and fibres made in orbit. You suspect it could matter for your company, but you are not sure why, how or what you would get. This page is for you."
      >
        <div className="hero-ctas">
          <Link className="btn btn--primary" href="/contact">Plan my first mission</Link>
        </div>
      </Masthead>

      <SectionPlain>
        <Media
          image="/images/site/researchsat-payload-components-layout.jpeg"
          alt="ADI-Lab payload components laid out on a bench before integration"
          caption="A good first mission is settled on the bench, long before launch."
          ratio="4 / 5"
        >
            <h2 style={{ maxWidth: "22ch" }}>Why most first missions disappoint, and how to avoid it</h2>
            <p className="body measure mt-3">
              First missions usually fail in the same three ways. None of them is a launch failure.
            </p>
            <div className="numlist mt-4">
              {[
                ["No hypothesis", "A sample flown “to see what happens” returns with nothing to compare it to and nothing to conclude."],
                ["No ground controls", "Without identical samples kept on Earth on the same timeline, any difference could come from the trip, the temperature or the time, not microgravity."],
                ["No plan for the result", "If nobody decided in advance what a positive or negative result would change, the data sits in a drawer."]
              ].map(([t, d], i) => (
                <div className="numrow" key={t}>
                  <div className="n">{String(i + 1).padStart(2, "0")}</div>
                  <div>
                    <div className="t">{t}</div>
                    <div className="d">{d}</div>
                  </div>
                </div>
              ))}
            </div>
            <p className="body measure mt-4">
              A good first mission fixes all three before anything leaves the ground. That is what our feasibility and MagRise stages are for.
            </p>
        </Media>
      </SectionPlain>

      <SectionPlain band>
        <div className="gutter">
          <div className="gutter-label"><span className="num">02</span>Brief</div>
          <div>
            <div className="row-between mb-4">
              <h2>Your mission brief, in five questions</h2>
              <span className="chip chip--ghost">Template shared on feasibility call</span>
            </div>
            <div style={{ display: "grid", gap: "1px", background: "var(--rule)", border: "1px solid var(--rule)" }}>
              {[
                ["What do you think gravity is doing to your material?", "Settling, stirring, wall contact or mechanical loading. Name one."],
                ["What would you measure to know?", "A number you can measure before and after: particle size, viscosity, crystal form, gene expression, grain size."],
                ["What change would matter?", "The smallest difference that would change a decision."],
                ["What will you do with each answer?", "Write down the action for “yes” and for “no”."],
                ["Who needs to believe the result?", "Your R&D team, a partner, a regulator later, an investor. This sets the rigour."]
              ].map(([q, d], i) => (
                <div key={q} style={{ background: "var(--band)", padding: "1.4rem 1.35rem", display: "grid", gridTemplateColumns: "2.2rem minmax(0,1fr)", gap: "1rem" }}>
                  <span className="mono" style={{ fontSize: "0.65rem", color: "var(--teal)", paddingTop: "0.3rem" }}>{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 style={{ fontSize: "1.1rem", marginBottom: "0.3rem" }}>{q}</h3>
                    <p style={{ margin: 0, fontSize: "0.9rem", color: "var(--ink-70)", lineHeight: 1.55 }}>{d}</p>
                  </div>
                </div>
              ))}
            </div>
            <p className="body mt-3" style={{ fontSize: "0.88rem", color: "var(--slate)" }}>
              Can’t answer all five? That is normal. The feasibility call works through them with you.
            </p>
          </div>
        </div>
      </SectionPlain>

      <SectionPlain>
        <div className="gutter">
          <div className="gutter-label"><span className="num">03</span>Output</div>
          <div>
            <h2 style={{ maxWidth: "24ch" }}>What you can show your board, partners and investors</h2>
            <div className="card card--fill mt-4" style={{ display: "grid", gap: "0.85rem" }}>
              {[
                "A written hypothesis and study design, dated before flight",
                "Matched ground controls and a MagRise reference dataset",
                "Raw data and a statistical comparison with effect sizes",
                "A ground-to-orbit comparison showing how well ground tests predict orbit for your material",
                "A decision memo: what you will do next and why",
                "Where justified: a patent filing strategy, a conference abstract or paper, a grant application"
              ].map((t, i) => (
                <div key={i} style={{ display: "flex", gap: "0.7rem", alignItems: "baseline" }}>
                  <svg width="13" height="10" viewBox="0 0 13 10" aria-hidden="true" style={{ flex: "none" }}><path d="M1 5.2l3.4 3.3L12 1.4" stroke="var(--teal)" strokeWidth="1.6" fill="none" /></svg>
                  <span style={{ fontSize: "0.95rem", lineHeight: 1.55, color: "var(--ink-70)" }}>{t}</span>
                </div>
              ))}
            </div>
            <p className="body measure mt-4">
              This is what turns a space mission from a press release into an asset that survives due diligence.
            </p>
          </div>
        </div>
      </SectionPlain>

      <SectionPlain band>
        <div className="gutter">
          <div className="gutter-label"><span className="num">04</span>Path</div>
          <div>
            <h2 className="mb-4">A typical first path</h2>
            <div className="tbl-wrap">
              <table className="tbl">
                <thead><tr><th>Step</th><th>What happens</th><th>What you get</th><th>Can you stop here?</th></tr></thead>
                <tbody>
                  <tr><td><strong>Feasibility call</strong></td><td>We test your idea against the physics</td><td>A yes, a no, or a sharper question</td><td>Yes, free</td></tr>
                  <tr><td><strong>MagRise screen</strong></td><td>Ground test of the hypothesis</td><td>Dataset, effect size, Gate 1 memo</td><td>Yes</td></tr>
                  <tr><td><strong>Flight design</strong></td><td>Conditions, controls and analytics for orbit</td><td>Flight plan and expected-value estimate</td><td>Yes</td></tr>
                  <tr><td><strong>ADI-Lab mission</strong></td><td>Orbital run with matched controls</td><td>Orbital dataset and final recommendation</td><td>End of program</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </SectionPlain>

      <SectionPlain>
        <div className="split">
          <div>
            <p className="eyebrow mb-3">Communications</p>
            <h2 className="mb-3" style={{ maxWidth: "18ch" }}>We help you talk about it accurately</h2>
            <p className="body">
              A space mission is a strong story. It is stronger when every claim in it can be checked. We help you draft announcements, investor updates and abstracts that say what the data shows and no more, so the story still stands when a technical reviewer reads it.
            </p>
            <p style={{ fontSize: "0.82rem", color: "var(--slate)", marginTop: "0.9rem" }}>
              Joint announcements are agreed in writing before release.
            </p>
          </div>
          <div>
            <div className="card card--mint">
              <span className="honesty-kicker" style={{ color: "var(--teal)" }}>Funding</span>
              <h3 className="mb-2" style={{ fontSize: "1.3rem" }}>Non-dilutive funding may cover part of the cost</h3>
              <p style={{ margin: 0, fontSize: "0.92rem", color: "var(--ink-70)", lineHeight: 1.6 }}>
                Australian and international programs fund research and commercialisation. We can point you to programs your project may be eligible for and supply the technical sections of an application.
              </p>
              <p style={{ margin: "0.75rem 0 0", fontSize: "0.88rem", color: "var(--ink-70)", lineHeight: 1.6 }}>Examples include the Australian Government’s R&amp;D Tax Incentive and Industry Growth Program, and South Australian Space Industry Centre grants, which co-fund our own microgravity digital-twin platform.</p>
            </div>
          </div>
        </div>
      </SectionPlain>

      <SectionPlain band>
        <div className="gutter">
          <div className="gutter-label"><span className="num">05</span>Questions</div>
          <div>
            <h2 className="mb-4">For first-timers</h2>
            <Accordion name="fm" items={FIRST_MISSION_FAQS} />
          </div>
        </div>
      </SectionPlain>

      <CTABand line="Bring the idea. We will help you turn it into a question worth flying." button="Plan my first mission" />
    </div>
  );
}
