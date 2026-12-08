"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { RichPart } from "@/lib/data";
import { Rich } from "./Rich";
import { Tbc } from "./Tbc";
import { CTABand } from "./CTABand";
import { Masthead } from "./Masthead";
import { Plate } from "./Media";

type AppDef = {
  id: string;
  num: string;
  label: string;
  title: string;
  body: RichPart[][];
  questions: string[];
  measures: [string, boolean][];
  evidence: [string, string][];
  ground?: string;
  good: string;
  poor: string;
  image: [src: string, alt: string, caption: string];
};

const APPLICATIONS: AppDef[] = [
  {
    id: "biologics", num: "01", label: "Biologics formulation",
    title: "High-concentration antibodies and proteins",
    body: [
      [["Moving an antibody from intravenous infusion to a subcutaneous injection means packing a large dose into about 1 mL. At high concentration, viscosity climbs and aggregation risk grows", "R18"], [" Crystalline suspensions are one route around this, and Merck showed that orbit can reveal crystallisation conditions that ground work then captures.", "R1"]]
    ],
    questions: [
      "Can this molecule form a uniform crystalline suspension?",
      "Which conditions narrow the particle-size distribution?",
      "How much of the aggregation we see is gravity-driven?",
      "Is the formulation’s behaviour on the ground a fair predictor of its intrinsic stability?"
    ],
    measures: [["Particle-size distribution, crystal habit and yield, monomer content, sub-visible particles, turbidity, viscosity.", true]],
    evidence: [["Merck pembrolizumab", "merck-pembrolizumab"]],
    good: "Antibodies, fusion proteins or enzymes with a concentration or viscosity problem; programs considering crystalline suspensions; teams that need to separate gravity effects from intrinsic instability.",
    poor: "Molecules whose instability is clearly chemical (oxidation, deamidation); programs where a standard excipient screen has not yet been run.",
    image: ["/images/generated/gen-vial-still-life.jpg", "A glass vial of a biologic formulation on a dark bench", "High-concentration formulations: where viscosity and aggregation meet gravity. Illustration."]
  },
  {
    id: "small-molecule", num: "02", label: "Small-molecule solid state",
    title: "Polymorphs, crystal size and form control",
    body: [
      [["A drug’s crystal form decides its solubility, stability and patent position. Convection and settling change how crystals start and grow, so removing them can shift size, habit and sometimes which form appears.", "R5"]]
    ],
    questions: [
      "Does reduced gravity change the form, size or habit we get?",
      "Can we grow larger, cleaner single crystals for structure determination?",
      "Does a metastable form survive the trip and stay stable on return?"
    ],
    measures: [["XRPD, DSC, microscopy, particle size and, through partners, single-crystal diffraction.", true]],
    evidence: [["Varda ritonavir", "varda-ritonavir"], ["JAXA H-PGDS", "jaxa-hpgds"]],
    good: "Compounds with a crowded or unstable form landscape; structure-based design programs stuck on crystal quality; lifecycle teams exploring new forms.",
    poor: "Compounds with a single, robust form and no structure bottleneck.",
    image: ["/images/generated/gen-protein-crystals-macro.jpg", "Faceted crystals under magnification", "Crystal form decides solubility, stability and patent position. Illustration."]
  },
  {
    id: "cell-tissue", num: "03", label: "Cell and tissue models",
    title: "3D tissues, stem cells and disease models",
    body: [
      [["Without gravity loading, many cell types lift off the dish and form 3D spheroids and organoids on their own. Research groups have used this to model tumours and metastasis", "R13"], [", and early ISS work suggests stem-cell-derived heart cells can proliferate more in orbit.", "R13"]]
    ],
    questions: [
      "Does our cell type form better 3D structures without gravity?",
      "Does microgravity change proliferation, differentiation or drug response?",
      "Is a faster bone or muscle-loss model useful for our candidate?"
    ],
    measures: [["Imaging, viability, gene expression and other assays agreed per program.", true]],
    evidence: [["Stem cells and cardiomyocytes", "stem-cells"], ["Amgen bone", "amgen-bone"]],
    ground: "Magnetic levitation is not always a fair simulation for living cells. For cell work we may recommend a random positioning machine on the ground or go straight to orbit.",
    good: "3D model development, mechanobiology, musculoskeletal and cardiovascular targets.",
    poor: "Assays that need constant medium exchange or handling that cannot be automated.",
    image: ["/images/site/researchsat-microfluidic-chip-assembly.webp", "A ResearchSat microfluidic chip assembly for cell experiments in flight", "ResearchSat microfluidic chip assembly for automated cell experiments."]
  },
  {
    id: "materials", num: "04", label: "Advanced materials",
    title: "Alloys, glasses, fibres, colloids and films",
    body: [
      [["In melts and suspensions, gravity stirs the fluid, sorts particles by weight and forces contact with containers. Removing those effects produces benchmark data that improves casting and additive-manufacturing models, and in some cases a better material.", "R11"]]
    ],
    questions: [
      "How does our alloy really solidify without melt flow?",
      "What are its true liquid properties?",
      "Does our glass or fibre crystallise less in microgravity?",
      "How stable is our colloid without settling?"
    ],
    measures: [["Microstructure (grain size and morphology), solidification parameters, thermophysical properties via partner facilities, colloid structure and ageing.", true]],
    evidence: [["ESA CETSOL", "esa-cetsol"], ["ESA ISS-EML", "esa-eml"], ["ZBLAN fibre", "zblan-fibre"], ["P&G colloids", "pg-colloids"]],
    good: "Alloy developers calibrating solidification models; specialty-glass and fibre makers; consumer-product formulators with shelf-life problems.",
    poor: "Bulk structural production where ground processes already meet spec.",
    image: ["/images/site/molecular-structures-earth-microgravity-comparison.jpg", "Molecular structures formed on Earth compared with structures formed in microgravity", "Structure formed at 1 g (left) and in microgravity (right). Illustration."]
  }
];

export function ApplicationsClient() {
  const [active, setActive] = useState("biologics");
  const a = APPLICATIONS.find((x) => x.id === active)!;

  // Deep links from the home page: /applications#cell-tissue
  useEffect(() => {
    const pick = () => {
      const id = window.location.hash.slice(1);
      if (APPLICATIONS.some((x) => x.id === id)) setActive(id);
    };
    pick();
    window.addEventListener("hashchange", pick);
    return () => window.removeEventListener("hashchange", pick);
  }, []);

  return (
    <div className="page-enter">
      <Masthead
        kicker="Biologics · small molecules · cells · materials"
        title="Four places where gravity gets in the way."
        lede="Each application below lists the questions we can help answer, what we measure, and how to tell whether your project is a good fit."
        compact
      />

      <div className="wrap">
        <div className="filterbar" style={{ gap: "0.4rem" }}>
          {APPLICATIONS.map((x) => (
            <button
              key={x.id}
              className="fbtn"
              data-on={active === x.id}
              style={{ fontSize: "0.7rem", padding: "0.5rem 0.75rem" }}
              onClick={() => {
                setActive(x.id);
                history.replaceState(null, "", "#" + x.id);
              }}
            >
              {x.label}
            </button>
          ))}
        </div>
      </div>

      <section className="section--tight" style={{ paddingTop: "2.5rem" }}>
        <div className="wrap">
          <div className="gutter" key={a.id}>
            <div className="gutter-label"><span className="num">{a.num}</span>{a.label}</div>
            <div className="page-enter">
              <h2 style={{ maxWidth: "22ch" }}>{a.title}</h2>
              <p className="lede mt-3" style={{ maxWidth: "56ch", fontSize: "1.12rem" }}>
                <Rich parts={a.body[0]} />
              </p>

              <div className="split mt-5" style={{ gap: "3rem" }}>
                <div>
                  <span className="case-field-k">Questions we help answer</span>
                  <div style={{ display: "grid", gap: "0.6rem", marginTop: "0.5rem" }}>
                    {a.questions.map((q, i) => (
                      <div key={i} style={{ display: "grid", gridTemplateColumns: "1.6rem minmax(0,1fr)", gap: "0.5rem", alignItems: "baseline" }}>
                        <span className="mono" style={{ fontSize: "0.6rem", color: "var(--slate)" }}>{String(i + 1).padStart(2, "0")}</span>
                        <span style={{ fontSize: "0.94rem", lineHeight: 1.55, color: "var(--ink-70)" }}>{q}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-5">
                    <span className="case-field-k">What we measure</span>
                    <p style={{ margin: 0, fontSize: "0.92rem", lineHeight: 1.6, color: "var(--ink-70)" }}>
                      {a.measures[0][0]} {a.measures[0][1] ? <Tbc>in-house vs. partner</Tbc> : null}
                    </p>
                  </div>

                  <div className="mt-4">
                    <span className="case-field-k">Evidence</span>
                    <div className="chip-row" style={{ marginTop: "0.4rem" }}>
                      {a.evidence.map(([label, id]) => (
                        <Link key={label} className="chip chip--teal" href={"/evidence?id=" + id}>
                          {label} →
                        </Link>
                      ))}
                    </div>
                  </div>

                  {a.ground ? (
                    <div className="mt-4" style={{ borderLeft: "2px solid var(--mint)", paddingLeft: "0.85rem" }}>
                      <span className="case-field-k">Ground stage note</span>
                      <p style={{ margin: 0, fontSize: "0.88rem", lineHeight: 1.55, color: "var(--ink-55)" }}>
                        {a.ground} <Tbc>RPM service status</Tbc>
                      </p>
                    </div>
                  ) : null}
                </div>

                <div>
                  <div className="mb-3">
                    <Plate image={a.image[0]} alt={a.image[1]} caption={a.image[2]} ratio="16 / 10" sizes="(min-width: 960px) 45vw, 100vw" />
                  </div>
                  <div style={{ display: "grid", gap: "1px", background: "var(--rule)", border: "1px solid var(--rule)" }}>
                    <div style={{ background: "var(--paper)", padding: "1.25rem" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.6rem" }}>
                        <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><circle cx="6" cy="6" r="5.4" fill="none" stroke="#107E7D" strokeWidth="1" /><path d="M3.6 6.1l1.7 1.7L8.6 4.4" stroke="#107E7D" strokeWidth="1.3" fill="none" /></svg>
                        <span className="case-field-k" style={{ margin: 0, color: "var(--teal)" }}>Good fit</span>
                      </div>
                      <p style={{ margin: 0, fontSize: "0.9rem", lineHeight: 1.6, color: "var(--ink-70)" }}>{a.good}</p>
                    </div>
                    <div style={{ background: "var(--band)", padding: "1.25rem" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.6rem" }}>
                        <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><circle cx="6" cy="6" r="5.4" fill="none" stroke="#687E7C" strokeWidth="1" /><path d="M3.8 3.8l4.4 4.4M8.2 3.8L3.8 8.2" stroke="#687E7C" strokeWidth="1.2" /></svg>
                        <span className="case-field-k" style={{ margin: 0 }}>Poor fit</span>
                      </div>
                      <p style={{ margin: 0, fontSize: "0.9rem", lineHeight: 1.6, color: "var(--ink-55)" }}>{a.poor}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTABand line="Not sure which category you fit? Tell us the problem, not the category." button="Talk to a scientist" />
    </div>
  );
}
