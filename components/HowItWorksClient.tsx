"use client";

import { useState } from "react";
import Link from "next/link";
import { CTABand } from "./CTABand";
import { Honesty } from "./Honesty";
import { SectionPlain } from "./Section";
import { Masthead } from "./Masthead";

type Gate = { q: string; yes: string; no: string };
type Stage = {
  n: string;
  name: string;
  title: string;
  happens: string;
  receive: string;
  duration: string;
  gate: Gate | null;
};

const STAGES: Stage[] = [
  {
    n: "01", name: "Stage one", title: "Feasibility call",
    happens: "We review your process, existing data and goals, and test the idea against the physics.",
    receive: "A yes, a no, or a sharper hypothesis.",
    duration: "Free. Written assessment within 2 business days",
    gate: { q: "Is there a gravity-sensitive mechanism?", yes: "Proceed to a MagRise screen.", no: "Stop. No charge beyond the call." }
  },
  {
    n: "02", name: "Stage two", title: "MagRise screen",
    happens: "Your material runs under reduced effective gravity alongside 1 g controls.",
    receive: "Dataset, effect sizes, Gate 1 memo.",
    duration: "Typically weeks — scoped to study design",
    gate: { q: "Does reduced effective gravity change the result?", yes: "Design a flight case.", no: "Stop, or redesign the hypothesis. The dataset is yours." }
  },
  {
    n: "03", name: "Stage three", title: "Flight design",
    happens: "We choose the conditions to fly, the controls and the analytics, and estimate expected value.",
    receive: "Flight plan, sample stability plan, go/no-go estimate.",
    duration: "Scoped to mission and stability plan",
    gate: { q: "Is the predicted orbital effect large enough to change a decision?", yes: "Book a flight slot.", no: "Stay on the ground; use the MagRise data." }
  },
  {
    n: "04", name: "Stage four", title: "ADI-Lab mission",
    happens: "Samples fly with identical ground controls on the same timeline.",
    receive: "Recovered samples, on-orbit logs.",
    duration: "6 minutes (sub-orbital) to 9 months (ISS)",
    gate: { q: "Is the orbital signal real and large enough to act on?", yes: "Proceed to the decision package.", no: "Record the negative; recommend ground alternatives." }
  },
  {
    n: "05", name: "Stage five", title: "Decision package",
    happens: "Flight vs. ground analysis, concordance and agreement statistics, interpretation.",
    receive: "Report, raw data, recommendation, optional publication support.",
    duration: "Following sample recovery and laboratory analysis",
    gate: null
  }
];

export function HowItWorksClient() {
  const [open, setOpen] = useState(0);

  return (
    <div className="page-enter">
      <Masthead
        kicker="Staged programme"
        title="Five stages. Four gates. You can stop at any of them."
        lede="Every ResearchSat program is staged so that each step costs less than the one after it, and each gate asks one question before you spend more."
        image="/images/site/researchsat-payload-integration-test-bench.webp"
        alt="ADI-Lab payload on the integration test bench, wired to test electronics"
        caption="ADI-Lab payload on the integration test bench"
        focus="65% 50%"
      >
        <div className="hero-ctas">
          <Link className="btn btn--primary" href="/contact">Start with a feasibility call</Link>
        </div>
      </Masthead>

      <SectionPlain rule>
        <div className="gutter">
          <div className="gutter-label"><span className="num">Map</span>Programme</div>
          <div>
            <div className="row-between mb-4">
              <h2>How a ResearchSat program runs</h2>
              <span className="caption">5 stages · 4 gates</span>
            </div>
            <div className="timeline timeline--h">
              {STAGES.slice(0, 5).map((s, i) => (
                <div className="stage" key={s.n}>
                  <div className="stage-rail">
                    <div className="stage-dot">{s.n}</div>
                    {i < 4 ? <div className="stage-line" /> : null}
                  </div>
                  <div className="stage-body">
                    <span className="stage-name">{s.name}</span>
                    <h3 className="stage-title">{s.title}</h3>
                    {s.gate ? (
                      <div className="gate">
                        <span className="gate-d" />
                        <span className="gate-txt">Gate {i} · {s.gate.q}</span>
                      </div>
                    ) : (
                      <div className="gate"><span className="gate-txt" style={{ color: "var(--slate)" }}>Ends with a recommendation</span></div>
                    )}
                  </div>
                </div>
              ))}
            </div>
            <p className="body mt-4" style={{ fontSize: "0.94rem", maxWidth: "64ch" }}>
              Only a “yes” at each gate moves a program forward; every “no” ends it with a dataset and a written recommendation.
            </p>
          </div>
        </div>
      </SectionPlain>

      <SectionPlain band>
        <div className="gutter">
          <div className="gutter-label"><span className="num">Detail</span>Stage by stage</div>
          <div>
            <h2 className="mb-4">What happens, what you receive</h2>
            <div className="acc">
              {STAGES.map((s, i) => (
                <div className="acc-item" key={s.n} data-open={open === i}>
                  <button className="acc-q" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
                    <span style={{ display: "flex", alignItems: "baseline", gap: "0.9rem" }}>
                      <span className="mono" style={{ fontSize: "0.65rem", color: "var(--slate)" }}>{s.n}</span>
                      <span>{s.title}</span>
                    </span>
                    <span className="acc-icon" aria-hidden="true" />
                  </button>
                  <div className="acc-a">
                    <div className="acc-a-inner">
                      <div style={{ display: "grid", gap: "0.9rem", paddingBottom: "1.4rem" }}>
                        <div>
                          <span className="case-field-k">What happens</span>
                          <p style={{ margin: 0, fontSize: "0.94rem", color: "var(--ink-70)", lineHeight: 1.6, maxWidth: "66ch" }}>{s.happens}</p>
                        </div>
                        <div>
                          <span className="case-field-k">You receive</span>
                          <p style={{ margin: 0, fontSize: "0.94rem", color: "var(--ink-70)", lineHeight: 1.6 }}>{s.receive}</p>
                        </div>
                        <div>
                          <span className="case-field-k">Typical duration</span>
                          <p style={{ margin: 0, fontSize: "0.94rem", color: "var(--ink-70)" }}>
                            {s.duration}
                          </p>
                        </div>
                        {s.gate ? (
                          <div style={{ borderTop: "1px solid var(--rule-soft)", paddingTop: "0.9rem", display: "grid", gap: "0.5rem" }}>
                            <div style={{ display: "flex", gap: "0.6rem", alignItems: "baseline" }}>
                              <span className="gate-d" style={{ marginTop: "0.3rem" }} />
                              <span style={{ fontSize: "0.88rem", color: "var(--ink)" }}><strong style={{ fontWeight: 600 }}>Gate.</strong> {s.gate.q}</span>
                            </div>
                            <div style={{ display: "grid", gap: "0.35rem", paddingLeft: "1.1rem" }}>
                              <p style={{ margin: 0, fontSize: "0.85rem", color: "var(--teal)" }}>Yes → {s.gate.yes}</p>
                              <p style={{ margin: 0, fontSize: "0.85rem", color: "var(--slate)" }}>No → {s.gate.no}</p>
                            </div>
                          </div>
                        ) : null}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </SectionPlain>

      <SectionPlain>
        <div className="split">
          <div>
            <p className="eyebrow mb-3">Working together</p>
            <h2 className="mb-4" style={{ maxWidth: "16ch" }}>How we work with you</h2>
            <div className="numlist">
              {[
                ["One scientific lead", "From the first call to the final report."],
                ["Confidentiality first", "NDA before technical detail. Confidentiality and IP ownership are set in a written agreement before any work starts."],
                ["Agreed in advance", "The hypothesis, the measurement and what counts as a meaningful change are written down before any run."],
                ["Regular updates", "At every stage, and a gate meeting before each spend decision."]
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
          </div>
          <div>
            <p className="eyebrow mb-3">From you</p>
            <h2 className="mb-4" style={{ maxWidth: "16ch" }}>What we need from you</h2>
            <div className="card card--fill" style={{ display: "grid", gap: "0.85rem" }}>
              {[
                "A clear question, or a problem we can shape into one.",
                "Enough material for the screen and controls (we will specify quantities).",
                "Your existing characterisation data and the analytics you trust.",
                "A named decision-maker for each gate."
              ].map((t, i) => (
                <div key={i} style={{ display: "flex", gap: "0.7rem", alignItems: "baseline" }}>
                  <svg width="12" height="10" viewBox="0 0 12 10" aria-hidden="true" style={{ flex: "none" }}><path d="M1 5l3.2 3.2L11 1.5" stroke="var(--teal)" strokeWidth="1.5" fill="none" /></svg>
                  <span style={{ fontSize: "0.92rem", lineHeight: 1.55, color: "var(--ink-70)" }}>{t}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </SectionPlain>

      <SectionPlain tight>
        <Honesty kicker="From R&D to earthbound GMP" title="How microgravity data transfers to terrestrial manufacturing">
          ResearchSat produces decision-grade R&amp;D datasets rather than GMP release tests. Following the Merck pembrolizumab precedent, teams use microgravity to identify optimal crystallisation, particle-size or stability conditions and transfer those parameters back into existing terrestrial GMP manufacturing lines — while retaining ownership of samples, pre-existing IP and study-specific data under the signed agreement.
        </Honesty>
      </SectionPlain>

      <CTABand line="The first gate is a conversation. It costs nothing." button="Start with a feasibility call" />
    </div>
  );
}
