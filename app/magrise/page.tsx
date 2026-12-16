import type { Metadata } from "next";
import Link from "next/link";
import { SectionPlain } from "@/components/Section";
import { SpecTable } from "@/components/SpecTable";
import { SourceChip } from "@/components/SourceChip";
import { Honesty } from "@/components/Honesty";
import { CTABand } from "@/components/CTABand";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, serviceSchema } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";
import { Masthead } from "@/components/Masthead";
import { MagRiseDiagram } from "@/components/MagRiseDiagram";
import { MagRiseSpecForm } from "@/components/MagRiseSpecForm";

export const metadata: Metadata = pageMeta(
  "magrise",
  "MagRise uses ground-based microgravity simulation to reduce the effective gravity on your sample — the fastest, lowest-cost way to test whether gravity is shaping your process, before any flight.",
  "/magrise"
);

export default function MagRisePage() {
  return (
    <div className="page-enter">
      <JsonLd
        data={serviceSchema(
          "MagRise",
          "Ground-based reduced-gravity screening that lowers effective gravity on a sample to test whether gravity is shaping a process, before committing to orbit.",
          "/magrise"
        )}
      />
      <JsonLd
        data={breadcrumbSchema([
          ["Home", "/"],
          ["MagRise", "/magrise"]
        ])}
      />
      <Masthead
        kicker="Ground stage · Available now"
        title="Find out on the ground whether orbit is worth it."
        lede="MagRise uses magnetic levitation to reduce the effective gravity acting on your sample. It is the fastest, lowest-cost way to test whether gravity is shaping your process, and the first stage of every ResearchSat program."
        image="/images/generated/gen-protein-crystals-macro.jpg"
        alt="Faceted crystals under magnification"
        caption="Crystallisation is where MagRise screens earn their keep. Illustration."
        focus="50% 45%"
      >
        <div className="hero-ctas">
          <Link className="btn btn--primary" href="/contact">Request a MagRise screen</Link>
          <Link className="btn btn--ghost" href="/how-it-works">How MagRise feeds a flight <span className="arw">→</span></Link>
        </div>
      </Masthead>

      <section className="section">
        <div className="wrap">
          <div className="media">
            <figure className="media-fig">
              <MagRiseDiagram />
              <figcaption className="media-cap">Schematic of the method, not a hardware drawing.</figcaption>
            </figure>
            <div className="media-body">
              <h2 style={{ maxWidth: "15ch" }}>Levitation, explained in one paragraph</h2>
              <div className="prose body">
                <p>
                  Water, proteins and most organic materials are weakly repelled by a strong magnetic field. Inside a field with a steep gradient, that repulsion can be tuned to balance the sample’s weight. Gravity is still there, but its effect on the fluid is cancelled, so convection slows and particles stop settling.
                </p>
                <p>
                  Researchers have used this approach to damp, stop and even reverse convection during protein crystal growth<SourceChip id="R16" />, and to grow high-quality protein crystals under quasi-microgravity on Earth<SourceChip id="R16" />.
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="wrap" style={{ marginTop: "3.5rem" }}>
          <div style={{ display: "grid", gap: "1px", background: "var(--rule)", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))" }}>
            {[
              ["01", "Field gradient", "A steep magnetic gradient is applied across the bore."],
              ["02", "Diamagnetic lift", "Weak repulsion opposes the sample’s weight."],
              ["03", "Cancelled effect", "Convection slows. Particles stop settling."],
              ["04", "Measured against 1 g", "Identical material, same lab, same analytics."]
            ].map(([n, t, d]) => (
              <div key={n} style={{ background: "var(--paper)", padding: "1.25rem" }}>
                <span className="mono" style={{ fontSize: "0.6rem", color: "var(--slate)", letterSpacing: "0.1em" }}>{n}</span>
                <h3 style={{ fontSize: "1.05rem", margin: "0.5rem 0 0.35rem" }}>{t}</h3>
                <p style={{ fontSize: "0.86rem", color: "var(--ink-70)", lineHeight: 1.55, margin: 0 }}>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SectionPlain band>
        <div className="gutter">
          <div className="gutter-label"><span className="num">Scope</span>What you can test</div>
          <div>
            <h2 className="mb-4">Four material classes, one screening stage</h2>
            <div className="numlist">
              {[
                ["High-concentration antibody and protein formulations", "Aggregation, viscosity, sub-visible particles, phase behaviour."],
                ["Protein and small-molecule crystallisation", "Size distribution, habit, yield, polymorph outcome."],
                ["Colloids, emulsions and suspensions", "Coarsening, creaming, sedimentation-free stability."],
                ["Crystallisation conditions shortlisted for an ADI-Lab flight", "The same sample, carried from screen to orbital design."]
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
        </div>
      </SectionPlain>

      <SectionPlain>
        <div className="gutter">
          <div className="gutter-label"><span className="num">Spec</span>Platform</div>
          <div>
            <div className="row-between mb-4">
              <h2>Specifications</h2>
            </div>
            <SpecTable rows={[
              ["Simulated gravity range", "Simulated microgravity (< 10⁻³ g) and adjustable partial gravity from 10⁻³ g to 0.9 g (e.g., Lunar and Martian profiles)"],
              ["Motion modes", "Dual-axis random positioning, clinostat and partial-g modes with pole-bias protection algorithms"],
              ["Experiment volume & mass", "Up to < 15 × 15 × 15 cm payload volume and up to 1.5 kg experiment mass"],
              ["Instrument footprint", "< 38 × 31 × 35 cm, 7.5 kg — compact desktop design engineered to fit inside standard laboratory incubators"],
              ["Temperature & environment", "Regulated by the host laboratory incubator (temperature, CO₂ and relative humidity configured per protocol)"],
              ["Interfaces & software", "Integrated power and data interfaces on the rotating platform deck; PC software for rotational profiles and real-time average g-level monitoring"],
              ["Controls included", "1 g controls in the same laboratory, same material, same analytics"]
            ]} />
            <p className="body measure mt-4">
              Run duration, parallel sample capacity, vessel fixtures and in-situ sensing depend on your experiment design. Request tailored specifications for your application below.
            </p>
            <MagRiseSpecForm />
          </div>
        </div>
      </SectionPlain>

      <SectionPlain band>
        <div className="gutter">
          <div className="gutter-label"><span className="num">Output</span>Deliverable</div>
          <div>
            <h2 className="mb-4" style={{ maxWidth: "22ch" }}>Every MagRise program ends with a decision document</h2>
            <div className="numlist mt-4">
              {[
                "Study design and hypothesis, agreed before any run.",
                "Raw and processed data for every sample and control.",
                "Statistical comparison against 1 g controls, with effect sizes and confidence intervals.",
                "A Gate 1 recommendation: stop, redesign, or proceed to a flight case.",
                "If you proceed: a flight design, the conditions to fly and the predicted effect."
              ].map((t, i) => (
                <div className="numrow" key={i}>
                  <div className="n">{String(i + 1).padStart(2, "0")}</div>
                  <div className="d" style={{ color: "var(--ink-70)" }}>{t}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </SectionPlain>

      <SectionPlain>
        <div className="gutter">
          <div className="gutter-label"><span className="num">Options</span>Programme</div>
          <div>
            <h2 className="mb-4">Three ways to structure a screen</h2>
            <div className="tbl-wrap">
              <table className="tbl">
                <thead><tr><th>Option</th><th>Best for</th><th>Scope</th><th>Timeline</th></tr></thead>
                <tbody>
                  <tr>
                    <td><strong>Screen</strong></td>
                    <td>Testing one hypothesis on one material</td>
                    <td>Small condition set vs. 1 g controls</td>
                    <td className="num-cell">Scoped per study</td>
                  </tr>
                  <tr>
                    <td><strong>Study</strong></td>
                    <td>Mapping a formulation or crystallisation space</td>
                    <td>Larger design of experiments, several materials</td>
                    <td className="num-cell">Scoped per study</td>
                  </tr>
                  <tr>
                    <td><strong>Bridge</strong></td>
                    <td>Teams planning an orbital mission</td>
                    <td>MagRise study plus flight design and ground-control plan</td>
                    <td className="num-cell">Scoped with flight plan</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </SectionPlain>

      <SectionPlain tight>
        <Honesty kicker="The limit" title="Where MagRise is not a fair stand-in for orbit">
          Strong magnetic fields can affect living systems in their own right. One study found that the field itself masked the effects seen in real microgravity in single-celled organisms that sense gravity<SourceChip id="R17" />. MagRise is strongest for physical systems: formulations, crystallisation and colloids. For cell and tissue work we use RPM-based ground simulation or go straight to orbit, and we will tell you why.
        </Honesty>
      </SectionPlain>

      <SectionPlain rule>
        <div className="gutter">
          <div className="gutter-label"><span className="num">Rationale</span>Ground first</div>
          <div>
            <h2 className="mb-3" style={{ maxWidth: "20ch" }}>Why ground-first protects your budget</h2>
            <p className="body measure" style={{ fontSize: "1.02rem" }}>
              An orbital slot is scarce and slow to schedule. MagRise lets you discard weak conditions and fly only the ones with a signal. When you do fly, the MagRise data becomes the ground reference that your orbital results are compared against, using concordance and agreement statistics, so you know how far the ground simulation can be trusted for future work.
            </p>
          </div>
        </div>
      </SectionPlain>

      <CTABand line="Tell us the material and the question. We will tell you whether MagRise can answer it." button="Request a MagRise screen" />
    </div>
  );
}
