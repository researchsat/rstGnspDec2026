import type { Metadata } from "next";
import Link from "next/link";
import { ENVIRONMENTS } from "@/lib/environments";
import { EnvDiagram } from "@/components/EnvDiagram";
import { SectionPlain } from "@/components/Section";
import { Honesty } from "@/components/Honesty";
import { CTABand } from "@/components/CTABand";
import { pageMeta } from "@/lib/seo";
import { Masthead } from "@/components/Masthead";
import { Media } from "@/components/Media";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = pageMeta(
  "why-space",
  "Five conditions low Earth orbit gives you — no convection, no sedimentation, container-free processing, vacuum at scale and mechanical unloading — what each is worth, and the evidence behind it.",
  "/why-space"
);

export default function WhySpacePage() {
  return (
    <div className="page-enter">
      <JsonLd data={breadcrumbSchema([["Home", "/"], ["Why Space", "/why-space"]])} />
      <Masthead
        kicker="Five conditions of low Earth orbit"
        title="Why space? Because some variables can only be switched off in orbit."
        titleWidth="20ch"
        lede="Microgravity is the headline, but the value sits in what it removes. Here are the five conditions low Earth orbit gives you, what each is worth, and where the evidence comes from."
      >
        <div className="hero-ctas">
          <Link className="btn btn--primary" href="/evidence">See the evidence</Link>
        </div>
      </Masthead>

      <section className="section">
        <div className="wrap">
          <Media
            image="/images/site/protein-structure-earth-orbit-illustration.jpg"
            alt="A protein structure shown beside Earth from orbit"
            caption="Remove the density-driven motion and what remains is diffusion and chemistry. Illustration."
            ratio="16 / 10"
          >
            <h2 style={{ maxWidth: "16ch" }}>Gravity acts on density, not on molecules.</h2>
            <div className="prose body">
              <p>
                Gravity does not act on a molecule directly in any way that matters. It acts on density differences. Wherever a fluid holds particles, solutes or temperature gradients, gravity turns those differences into motion: sinking, rising and stirring.
              </p>
              <p>
                Remove gravity and that motion stops. What remains is the process itself, driven by diffusion and chemistry. That is the condition scientists want to see, and it is the condition manufacturers want to learn from.
              </p>
            </div>
          </Media>
        </div>
      </section>

      <div className="wrap"><hr className="hair" /></div>

      {ENVIRONMENTS.map((e) => (
        <section key={e.id} id={e.id} className="section--tight" style={{ paddingTop: "3.5rem", paddingBottom: "3.5rem", scrollMarginTop: "5.5rem" }}>
          <div className="wrap">
            <div className="gutter">
              <div className="gutter-label">
                <span className="num">{e.num}</span>
                Condition
              </div>
              <div>
                <div className="split" style={{ gap: "2.5rem" }}>
                  <div>
                    <h2 style={{ fontSize: "clamp(1.6rem, 2.6vw, 2.2rem)", marginBottom: "1.4rem" }}>{e.title}</h2>
                    <div style={{ display: "grid", gap: "1rem" }}>
                      <div>
                        <span className="case-field-k">On Earth</span>
                        <p className="body" style={{ margin: 0, fontSize: "0.95rem" }}>{e.earth}</p>
                      </div>
                      <div>
                        <span className="case-field-k">In orbit</span>
                        <p className="body" style={{ margin: 0, fontSize: "0.95rem" }}>{e.orbit}</p>
                      </div>
                      <div>
                        <span className="case-field-k">What it’s worth</span>
                        <p className="body" style={{ margin: 0, fontSize: "0.95rem" }}>{e.worth}</p>
                      </div>
                    </div>
                  </div>
                  <div style={{ display: "grid", gap: "1.5rem", alignContent: "start" }}>
                    <div style={{ border: "1px solid var(--rule)", padding: "1.1rem", background: "var(--band)" }}>
                      <EnvDiagram kind={e.id} />
                    </div>
                    <div>
                      <span className="case-field-k">Ground alternatives</span>
                      <p className="body" style={{ margin: 0, fontSize: "0.87rem" }}>{e.ground}</p>
                    </div>
                    <div>
                      <span className="case-field-k">Best evidence</span>
                      <div className="chip-row">
                        {e.evidence.map(([label, id]) => (
                          <Link key={label} href={"/evidence?id=" + id} className="chip chip--teal" style={{ cursor: "pointer" }}>
                            {label}
                          </Link>
                        ))}
                      </div>
                    </div>
                    <div>
                      <span className="case-field-k">Availability</span>
                      <p className="body" style={{ margin: 0, fontSize: "0.87rem" }}>
                        {e.avail}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="wrap" style={{ marginTop: "2.5rem" }}><hr className="hair" style={{ background: "var(--rule-soft)" }} /></div>
        </section>
      ))}

      <SectionPlain band>
        <div className="gutter">
          <div className="gutter-label">Summary</div>
          <div>
            <h2 className="mb-4">Five conditions, one comparison</h2>
            <div className="tbl-wrap">
              <table className="tbl">
                <thead>
                  <tr><th>Condition</th><th>What it fixes</th><th>Typical client outcome</th><th>ResearchSat route</th></tr>
                </thead>
                <tbody>
                  <tr><td><strong>No convection</strong></td><td>Uneven, pulsed growth</td><td>Uniform crystals, clean solidification data</td><td className="num-cell">MagRise → ADI-Lab</td></tr>
                  <tr><td><strong>No sedimentation</strong></td><td>Size sorting, mixed ageing effects</td><td>Narrow size distribution, true stability data</td><td className="num-cell">MagRise → ADI-Lab</td></tr>
                  <tr><td><strong>No container</strong></td><td>Wall contamination, early nucleation</td><td>Thermophysical data, metastable phases</td><td className="num-cell">Partner facilities</td></tr>
                  <tr><td><strong>Vacuum at scale</strong></td><td>Outgassing, limited pumping</td><td>Large-area thin films</td><td className="num-cell">Not offered</td></tr>
                  <tr><td><strong>Mechanical unloading</strong></td><td>Slow disease models, flat cell culture</td><td>Faster in-vivo models, 3D tissue</td><td className="num-cell">ADI-Lab</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </SectionPlain>

      <SectionPlain>
        <Honesty kicker="The limit" title="What space does not do">
          Space does not make a weak molecule a good drug, or a poor process a good one. It removes variables so you can see your system clearly. The value lies in what you learn and carry back to Earth, so every program we run ends with ground-side recommendations.
        </Honesty>
      </SectionPlain>

      <CTABand line="Not sure which of these affects your process? That is what the feasibility call is for." button="Book a feasibility call" />
    </div>
  );
}
