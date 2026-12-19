"use client";

import { useRef, useState } from "react";
import type { FormEvent, KeyboardEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { Masthead } from "@/components/Masthead";
import { SectionPlain } from "@/components/Section";
import { Plate } from "@/components/Media";
import { Honesty } from "@/components/Honesty";
import { Accordion } from "@/components/Accordion";
import { CellVoyageExplorer } from "@/components/CellVoyageExplorer";
import { CONTACT } from "@/lib/data";
import { ADI_CELLVOYAGE_FAQS } from "@/lib/adi-cellvoyage-faq";

type StudyId = "proteins" | "cells" | "nutrition" | "crystals";

type StudyConcept = {
  id: StudyId;
  tabTitle: string;
  tabSub: string;
  routeChip: string;
  title: string;
  description: string;
  comparison: string;
  measurement: string;
  firstCheck: string;
  image: string;
  alt: string;
  caption: string;
};

const STUDIES: StudyConcept[] = [
  {
    id: "proteins",
    tabTitle: "Proteins & enzymes",
    tabSub: "Activity, recovery, aggregation",
    routeChip: "Sealed vessels may be suitable",
    title: "Does your formulation behave differently after spaceflight?",
    description:
      "Compare residual enzyme activity, soluble protein recovery or aggregate fraction with matched ground specimens using your laboratory assays.",
    comparison:
      "Flight sealed vials versus matched ground-control vials exposed to the same loading, stowage, active-period and return temperature history.",
    measurement:
      "Residual enzymatic activity, soluble protein recovery, monomer-to-aggregate ratio and turbidity using your existing laboratory assays.",
    firstCheck:
      "First check: can the material tolerate the warm operating period and the planned cold-handling / freeze–thaw sequence?",
    image: "/images/generated/gen-vial-still-life.jpg",
    alt: "A glass vial of a biological formulation on a dark laboratory bench",
    caption: "Sealed-vessel protein and enzyme formulations compared against matched ground controls. Illustration."
  },
  {
    id: "cells",
    tabTitle: "Cell-based studies",
    tabSub: "Worked example: cell adhesion",
    routeChip: "Custom microfluidics or sealed short-term culture",
    title: "How do cell adhesion and morphology shift without gravity loading?",
    description:
      "Investigate whether reduced sedimentation and wall contact alter cell attachment, early spheroid assembly or marker expression in a model your lab already benchmarks on Earth.",
    comparison:
      "Flight cultures versus matched ground-control cultures prepared from the same passage, vessel geometry, medium volume and temperature schedule.",
    measurement:
      "Endpoint viability, cell morphology, adhesion markers or gene expression measured after sample recovery or timed fixation.",
    firstCheck:
      "First check: can the cells maintain viability across pre-launch stowage, the active window without continuous medium exchange, or does the protocol require a custom fluidic circuit?",
    image: "/images/site/researchsat-microfluidic-chip-assembly.webp",
    alt: "ResearchSat microfluidic chip assembly prepared for cell experiments",
    caption: "Microfluidic chamber assemblies support protocols requiring defined fluid delivery or timed fixation."
  },
  {
    id: "nutrition",
    tabTitle: "Nutrition-related research",
    tabSub: "Worked example: from ground to flight",
    routeChip: "Sealed vessels or engineered fluidic route",
    title: "Do active bio-compounds or microbial suspensions stay stable over the mission profile?",
    description:
      "Assess whether probiotic viability, nutrient encapsulation or suspension stability changes between matched ground formulations and spaceflight samples.",
    comparison:
      "Flight formulations versus parallel Earth-stored formulations matched by batch, fill volume, headspace and thermal profile.",
    measurement:
      "Viable counts, compound retention, phase separation or particle-size distribution measured in your receiving laboratory after handover.",
    firstCheck:
      "First check: confirm non-infectious status, full ingredient disclosure and stability across +4 °C launch stowage, ~37 °C operations and −20 °C return.",
    image: "/images/site/researchsat-payload-laboratory-workstation.webp",
    alt: "ResearchSat laboratory workstation for payload and sample preparation",
    caption: "Ground rehearsal establishes whether formulation stability survives the complete stowage-to-return sequence."
  },
  {
    id: "crystals",
    tabTitle: "Protein crystallisation",
    tabSub: "Growth and endpoint recovery",
    routeChip: "Sealed vessels or custom chamber",
    title: "Does removing convection and settling change crystal size or habit?",
    description:
      "Screen whether quiescent diffusion-dominated conditions in microgravity shift crystal morphology, size distribution or order compared with identical ground trays.",
    comparison:
      "Flight crystallisation chambers versus synchronised ground-control chambers using identical protein concentration, precipitant ratios and temperature ramp.",
    measurement:
      "Post-flight crystal size distribution, morphology, diffraction quality or polymorph identity in your home or partner synchrotron facility.",
    firstCheck:
      "First check: can crystals remain intact during −20 °C return or does your protocol require an agreed ambient / refrigerated recovery plan?",
    image: "/images/generated/gen-protein-crystals-macro.jpg",
    alt: "Faceted protein crystals viewed under magnification",
    caption: "Diffusion-controlled crystal growth is assessed post-flight against matched 1 g controls. Illustration."
  }
];

type PackageDef = {
  id: string;
  vessel: string;
  count: number;
  priceLabel: string;
  label: string;
};

const PACKAGES: PackageDef[] = [
  { id: "S1", vessel: "0.2 mL", count: 1, priceLabel: "US$3,000", label: "1 × 0.2 mL" },
  { id: "S3", vessel: "0.2 mL", count: 3, priceLabel: "US$5,000", label: "3 × 0.2 mL" },
  { id: "S6", vessel: "0.2 mL", count: 6, priceLabel: "US$8,000", label: "6 × 0.2 mL" },
  { id: "M3", vessel: "0.5 mL", count: 3, priceLabel: "US$7,500", label: "3 × 0.5 mL" },
  { id: "M6", vessel: "0.5 mL", count: 6, priceLabel: "US$13,000", label: "6 × 0.5 mL" },
  { id: "L1", vessel: "2 mL", count: 1, priceLabel: "US$7,000", label: "1 × 2 mL" },
  { id: "L3", vessel: "2 mL", count: 3, priceLabel: "US$17,000", label: "3 × 2 mL" },
  { id: "L6", vessel: "2 mL", count: 6, priceLabel: "US$32,000", label: "6 × 2 mL" }
];

const VESSEL_GROUPS = [
  {
    vessel: "0.2 mL",
    heading: "0.2 mL PCR tubes",
    note: "Compact & pilot allocations",
    items: PACKAGES.filter((p) => p.vessel === "0.2 mL")
  },
  {
    vessel: "0.5 mL",
    heading: "0.5 mL PCR tubes",
    note: "Standard biological volume",
    items: PACKAGES.filter((p) => p.vessel === "0.5 mL")
  },
  {
    vessel: "2 mL",
    heading: "2 mL laboratory vials",
    note: "Larger volume & recovery",
    items: PACKAGES.filter((p) => p.vessel === "2 mL")
  }
];

const JOURNEY_STAGES = [
  {
    n: "01",
    name: "Stage one",
    title: "Assess study fit",
    team: "shares the sample, research question and primary measure.",
    rs: "reviews mission fit and flags support needs or gaps.",
    gate: "Is the study compatible with ADI-CellVoyage?"
  },
  {
    n: "02",
    name: "Stage two",
    title: "Agree scope and interfaces",
    team: "defines the controls and the assay requirements.",
    rs: "proposes the format, review requirements, deliverables and itemised quote.",
    gate: "Scope & itemised quote agreed"
  },
  {
    n: "03",
    name: "Stage three",
    title: "Rehearse on the ground",
    team: "checks that the assay still works after representative handling and preservation.",
    rs: "verifies the agreed interfaces and operating steps.",
    gate: "Ground rehearsal passed"
  },
  {
    n: "04",
    name: "Stage four",
    title: "Integrate and review",
    team: "supplies sample and supporting safety information.",
    rs: "coordinates integration and applicable reviews before flight release.",
    gate: "Flight release approved"
  },
  {
    n: "05",
    name: "Stage five",
    title: "Operate and close out",
    team: "runs the assay and interprets the results.",
    rs: "coordinates contracted operations, delivers the agreed records and arranges sample handover where included.",
    gate: ""
  }
];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function CheckIcon() {
  return (
    <svg width="13" height="10" viewBox="0 0 13 10" aria-hidden="true" style={{ flex: "none" }}>
      <path d="M1 5.2l3.4 3.3L12 1.4" stroke="var(--teal)" strokeWidth="1.6" fill="none" />
    </svg>
  );
}

export function AdiCellVoyageClient() {
  const [activeStudyId, setActiveStudyId] = useState<StudyId>("proteins");
  const studyTabRefs = useRef<Record<StudyId, HTMLButtonElement | null>>({
    proteins: null,
    cells: null,
    nutrition: null,
    crystals: null
  });

  const [selectedPkg, setSelectedPkg] = useState("unsure");
  const [name, setName] = useState("");
  const [organisation, setOrganisation] = useState("");
  const [email, setEmail] = useState("");
  const [sample, setSample] = useState("");
  const [question, setQuestion] = useState("");
  const [handling, setHandling] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [draft, setDraft] = useState<string | null>(null);
  const [copyStatus, setCopyStatus] = useState("You can copy or download the draft and email it to info@researchsat.space.");

  const activeStudy = STUDIES.find((s) => s.id === activeStudyId) ?? STUDIES[0];
  const pkgDef = PACKAGES.find((p) => p.id === selectedPkg);

  const packageNote = pkgDef
    ? `Selected indicative base option: ${pkgDef.label} (${pkgDef.priceLabel} base charge, excluding return and study-specific services).`
    : selectedPkg === "custom"
      ? "Selected option: Custom experiment (quoted for the complete installed configuration)."
      : "You can share an idea before choosing a format.";

  const choosePackage = (pkgId: string) => {
    setSelectedPkg(pkgId);
    document.getElementById("enquire")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const requestSpecification = () => {
    setHandling((prev) =>
      prev.trim() ? prev : "Please share the ADI-CellVoyage Researcher Specification (CV-RS-01 Rev 1.0) and study input checklist."
    );
    document.getElementById("enquire")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const enquireChip = (chipId: string, subtitle: string) => {
    setSelectedPkg("custom");
    setHandling((prev) => {
      const line = `Interested in custom microfluidic concept: CV-${chipId} (${subtitle}).`;
      if (!prev.trim() || prev.startsWith("Interested in custom microfluidic concept:")) return line;
      return `${prev.trim()}\n${line}`;
    });
    document.getElementById("enquire")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const onStudyKeyDown = (e: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    let nextIdx: number | null = null;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") nextIdx = (idx + 1) % STUDIES.length;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") nextIdx = (idx - 1 + STUDIES.length) % STUDIES.length;
    else if (e.key === "Home") nextIdx = 0;
    else if (e.key === "End") nextIdx = STUDIES.length - 1;
    if (nextIdx !== null) {
      e.preventDefault();
      const next = STUDIES[nextIdx];
      setActiveStudyId(next.id);
      studyTabRefs.current[next.id]?.focus();
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (!name.trim()) nextErrors.name = "Please add your name.";
    if (!organisation.trim()) nextErrors.organisation = "Please add your institution or organisation.";
    if (!EMAIL_RE.test(email.trim())) nextErrors.email = "Please check this email address.";
    if (!sample.trim()) nextErrors.sample = "Please describe your model or sample.";
    if (!question.trim()) nextErrors.question = "Please share your research question and main measurement.";
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      const first = document.querySelector<HTMLElement>('#enquire [aria-invalid="true"]');
      first?.focus();
      return;
    }

    const pkgLabel = pkgDef
      ? `${pkgDef.label} (Indicative base: ${pkgDef.priceLabel})`
      : selectedPkg === "custom"
        ? "Custom experiment"
        : "Help me choose";

    const lines = [
      "ADI-CellVoyage Study-Fit Review Enquiry",
      "---------------------------------------",
      `Name: ${name.trim()}`,
      `Institution / Organisation: ${organisation.trim()}`,
      `Email: ${email.trim()}`,
      `Flight option: ${pkgLabel}`,
      "",
      `Model or sample: ${sample.trim()}`,
      "",
      "Research question and main measurement:",
      question.trim(),
      handling.trim() ? `\nEssential support or timing:\n${handling.trim()}` : ""
    ].filter((l) => l !== "");

    setDraft(lines.join("\n"));
    setCopyStatus("You can copy or download the draft and email it to info@researchsat.space.");
  };

  const mailtoUrl = draft
    ? `mailto:${CONTACT.email}?subject=${encodeURIComponent(`ADI-CellVoyage study-fit review: ${organisation.trim()}`)}&body=${encodeURIComponent(draft)}`
    : `mailto:${CONTACT.email}`;

  const copyEnquiry = async () => {
    if (!draft) return;
    try {
      await navigator.clipboard.writeText(draft);
      setCopyStatus("Enquiry copied to clipboard. Paste it into an email to info@researchsat.space.");
    } catch {
      setCopyStatus("Could not access clipboard automatically — select and copy the draft above.");
    }
  };

  const downloadEnquiry = () => {
    if (!draft) return;
    const blob = new Blob([draft], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "adi-cellvoyage-study-fit-enquiry.txt";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setCopyStatus("Downloaded adi-cellvoyage-study-fit-enquiry.txt.");
  };

  return (
    <div className="page-enter">
      <Masthead
        kicker="ADI-CellVoyage · Planned August 2027 ISS mission"
        title="ADI-CellVoyage"
        titleWidth="15ch"
        lede="A flight service for focused biological research aboard the ISS."
        image="/images/site/iss-earth-horizon-nasa.jpg"
        alt="Earth’s blue atmospheric horizon photographed from the International Space Station"
        overlay="/images/site/sample-formats.svg"
        overlayAlt="Illustration of nominal 0.2 mL, 0.5 mL, and 2 mL sealed laboratory vessels"
        caption="Nominal 0.2 mL, 0.5 mL, and 2 mL sample vessels over Earth’s horizon from the ISS · NASA / ISS058-E-26282"
      >
        <p className="body measure mt-3">
          Bring a model and assay your lab already uses. ResearchSat helps assess study fit and coordinates the agreed integration, operations and recovery for eligible non-infectious, non-oncology studies.
        </p>
        <div className="hero-ctas">
          <a className="btn btn--primary" href="#enquire">
            Request a study-fit review
          </a>
          <a className="btn btn--ghost" href="#capabilities">
            Planning limits &amp; specification
          </a>
        </div>
        <p className="hero-proof">
          In development for a planned August 2027 ISS mission. Researcher specification (CV-RS-01 Rev 1.0) available on request.
        </p>
      </Masthead>

      <section className="stat-strip" id="mission" aria-label="Mission at a glance">
        <div className="wrap">
          <div className="stat-strip-grid">
            <div className="stat-strip-item">
              <span className="stat-strip-k">Launch target</span>
              <strong className="stat-strip-v">August 2027</strong>
              <span className="stat-strip-s">Subject to the final manifest</span>
            </div>
            <div className="stat-strip-item">
              <span className="stat-strip-k">Hosted operations</span>
              <strong className="stat-strip-v">~30 days</strong>
              <span className="stat-strip-s">Initial studies assessed for 3–7 active days</span>
            </div>
            <div className="stat-strip-item">
              <span className="stat-strip-k">Standard vessels</span>
              <strong className="stat-strip-v">0.2–2 mL</strong>
              <span className="stat-strip-s">Nominal capacity; fill agreed per study</span>
            </div>
            <div className="stat-strip-item">
              <span className="stat-strip-k">Research setting</span>
              <strong className="stat-strip-v">Inside the ISS</strong>
              <span className="stat-strip-s">Contained, pressurised environment</span>
            </div>
          </div>
        </div>
      </section>

      <SectionPlain id="readiness">
        <div className="gutter">
          <div className="gutter-label">
            <span className="num">01</span>Readiness
          </div>
          <div className="split split--wide-left" style={{ gap: "3rem" }}>
            <div>
              <h2 id="readiness-heading" className="mb-3">
                ADI-CellVoyage readiness and verification
              </h2>
              <p className="lede mb-4" style={{ fontSize: "1.08rem" }}>
                The current design includes a carrier for sealed sample vessels and a separate route for custom experiments using an integrated chamber or chip.
              </p>
              <dl className="facts">
                <div>
                  <dt>ADI-CellVoyage development</dt>
                  <dd style={{ fontWeight: 400, color: "var(--ink-70)" }}>
                    The December 2026 design review checked the proposed layout and identified open engineering interfaces. Representative vessel fit, containment, thermal behaviour and workflow compatibility require ground verification before flight release.
                  </dd>
                </div>
                <div>
                  <dt>Study acceptance</dt>
                  <dd style={{ fontWeight: 400, color: "var(--ink-70)" }}>
                    ResearchSat confirms the applicable integration and safety requirements during scoping. Flight release depends on configuration-specific evidence, applicable approvals and mission acceptance.
                  </dd>
                </div>
                <div>
                  <dt>ResearchSat flight heritage</dt>
                  <dd style={{ fontWeight: 400, color: "var(--ink-70)" }}>
                    On 31 May 2026, a ResearchSat collaboration with Ablano and ImplementSpace flew and recovered a coated materials panel on SSC Space’s SubOrbital Express 5.{" "}
                    <Link href="/flight-heritage" style={{ color: "var(--teal)", textDecoration: "underline", textUnderlineOffset: "3px" }}>
                      See our flight heritage
                    </Link>{" "}
                    or{" "}
                    <a
                      href="https://www.linkedin.com/posts/researchsat_spacerobotics-materialscience-spaceheritage-activity-7481324546432593921-qHqd"
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: "var(--teal)", textDecoration: "underline", textUnderlineOffset: "3px" }}
                    >
                      read the flight account
                    </a>
                    .
                  </dd>
                </div>
              </dl>
            </div>

            <aside aria-label="Researcher resources">
              <div className="card card--fill stack">
                <span className="case-field-k" style={{ margin: 0, color: "var(--teal)" }}>
                  Document CV-RS-01 · Revision 1.0
                </span>
                <h3>Researcher specification</h3>
                <p className="body" style={{ margin: 0, fontSize: "0.92rem" }}>
                  Use this planning reference to check sample compatibility, prepare your study inputs and discuss the expected handover with your lab.
                </p>
                <ul className="ed-checks">
                  <li>
                    <CheckIcon />
                    <span>Sample and experiment interfaces</span>
                  </li>
                  <li>
                    <CheckIcon />
                    <span>Environmental planning assumptions</span>
                  </li>
                  <li>
                    <CheckIcon />
                    <span>Ground verification and release criteria</span>
                  </li>
                </ul>
                <p style={{ margin: "0.25rem 0 0", fontSize: "0.82rem", color: "var(--slate)" }}>
                  Available on request during scoping.
                </p>
                <div className="stack-sm mt-1">
                  <button type="button" className="btn btn--ink" onClick={requestSpecification}>
                    Request specification &amp; review
                  </button>
                  <a className="link-arrow" href="#capabilities">
                    Compare capability limits <span className="arw" aria-hidden="true">↓</span>
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </SectionPlain>

      <SectionPlain id="research" band>
        <div className="gutter">
          <div className="gutter-label">
            <span className="num">02</span>First time in microgravity?
          </div>
          <div>
            <div className="row-between mb-3" style={{ alignItems: "flex-end" }}>
              <h2 id="first-study-title">Start with an assay you trust</h2>
              <p className="body measure-tight" style={{ margin: 0 }}>
                You can enquire before you have a flight protocol, hardware design or confirmed budget.
              </p>
            </div>
            <p className="body measure mb-4">
              Microgravity reduces gravity-driven settling and buoyancy-driven mixing. Ask what that change could reveal in a system you already understand. Start with one comparison and one primary endpoint, the main result you plan to measure.
            </p>
            <div className="numlist">
              {[
                [
                  "Choose one question",
                  "Bring a sample or model your lab knows. Pick an existing assay and say what result would lead you to repeat, refine or extend the study."
                ],
                [
                  "Plan the Earth comparison",
                  "Match sample preparation, container, timing, temperature and handling where practicable. Your team decides how many independent samples are needed."
                ],
                [
                  "Check the full sample journey",
                  "Flag essential feeding, gas exchange, imaging, preservation or live return. Agree how much usable material you need and how soon it must reach the lab after recovery."
                ]
              ].map(([t, d], idx) => (
                <div className="numrow" key={t}>
                  <div className="n">{String(idx + 1).padStart(2, "0")}</div>
                  <div>
                    <div className="t">{t}</div>
                    <div className="d">{d}</div>
                  </div>
                </div>
              ))}
            </div>

            <article className="card mt-5">
              <div className="split" style={{ gap: "2rem" }}>
                <div>
                  <span className="honesty-kicker">Illustrative pilot</span>
                  <h3 className="mb-2">Would enzyme activity differ after spaceflight?</h3>
                  <p className="body" style={{ margin: 0, fontSize: "0.94rem" }}>
                    A lab could use its existing assay to compare recovered activity in flight and ground samples of the same formulation. A sealed tube could be considered if the formulation tolerates the agreed handling and storage sequence.
                  </p>
                </div>
                <div className="stack-sm">
                  <span className="case-field-k">What would come back?</span>
                  <p className="body" style={{ margin: 0, fontSize: "0.92rem" }}>
                    ResearchSat provides agreed sample identification, environmental and operating records, and reported deviations. Your lab measures enzyme activity using the recovered material if physical return is included in the study scope.{" "}
                    <a href="#mission-records">See an example mission record</a>.
                  </p>
                  <p style={{ margin: 0, fontSize: "0.86rem", color: "var(--slate)", lineHeight: 1.55 }}>
                    ADI-CellVoyage has no onboard Earth-gravity control. A flight–ground comparison reflects the combined effects of spaceflight and any differences in handling.
                  </p>
                </div>
              </div>
            </article>

            <p className="body mt-4" style={{ fontSize: "0.9rem" }}>
              For general background on ISS experiment planning, see the{" "}
              <a
                href="https://issnationallab.org/research-and-science/conducting-research-on-the-iss/new-researcher-principal-investigator/"
                target="_blank"
                rel="noopener noreferrer"
              >
                ISS National Laboratory guide for new researchers ↗
              </a>
              .
            </p>
          </div>
        </div>
      </SectionPlain>

      <SectionPlain id="study-examples">
        <div className="gutter">
          <div className="gutter-label">
            <span className="num">03</span>Start with a question
          </div>
          <div>
            <div className="row-between mb-4" style={{ alignItems: "flex-end" }}>
              <h2>What could you investigate?</h2>
              <p className="body measure-tight" style={{ margin: 0 }}>
                Illustrative study concepts for feasibility discussion. Each needs protocol, safety and handling review.
              </p>
            </div>

            <div className="ed-tabs mb-4" role="tablist" aria-label="Research concepts">
              {STUDIES.map((s, idx) => (
                <button
                  key={s.id}
                  ref={(el) => {
                    studyTabRefs.current[s.id] = el;
                  }}
                  type="button"
                  id={`tab-${s.id}`}
                  role="tab"
                  aria-controls="study-panel"
                  aria-selected={activeStudyId === s.id}
                  tabIndex={activeStudyId === s.id ? 0 : -1}
                  className="ed-tab"
                  onClick={() => setActiveStudyId(s.id)}
                  onKeyDown={(e) => onStudyKeyDown(e, idx)}
                >
                  <span className="ed-tab-sub">{s.tabTitle}</span>
                  <span>· {s.tabSub}</span>
                </button>
              ))}
            </div>

            <article
              className="card"
              id="study-panel"
              role="tabpanel"
              aria-labelledby={`tab-${activeStudy.id}`}
              tabIndex={0}
            >
              <div className="split" style={{ gap: "2.5rem" }}>
                <div className="stack">
                  <div>
                    <span className="chip chip--teal">{activeStudy.routeChip}</span>
                  </div>
                  <h3>{activeStudy.title}</h3>
                  <p className="body" style={{ margin: 0 }}>
                    {activeStudy.description}
                  </p>
                  <dl className="facts">
                    <div>
                      <dt>Comparison</dt>
                      <dd style={{ fontWeight: 400, color: "var(--ink-70)" }}>{activeStudy.comparison}</dd>
                    </div>
                    <div>
                      <dt>What your lab measures</dt>
                      <dd style={{ fontWeight: 400, color: "var(--ink-70)" }}>{activeStudy.measurement}</dd>
                    </div>
                  </dl>
                  <div className="case-caveat" style={{ marginTop: 0 }}>
                    {activeStudy.firstCheck}
                  </div>
                  <div>
                    <a className="link-arrow" href="#enquire">
                      Discuss a study like this <span className="arw" aria-hidden="true">→</span>
                    </a>
                  </div>
                </div>
                <div>
                  <Plate
                    image={activeStudy.image}
                    alt={activeStudy.alt}
                    caption={activeStudy.caption}
                    ratio="4 / 3"
                    sizes="(min-width: 960px) 40vw, 100vw"
                  />
                </div>
              </div>
            </article>

            <p className="body mt-4" style={{ fontSize: "0.86rem", color: "var(--slate)" }}>
              These are possible applications, not accepted flight experiments. ADI-CellVoyage provides no onboard scientific imaging or enzyme / protein assay instrument.
            </p>
          </div>
        </div>
      </SectionPlain>

      <SectionPlain id="formats" band>
        <div className="gutter">
          <div className="gutter-label">
            <span className="num">04</span>Support formats
          </div>
          <div>
            <div className="row-between mb-4" style={{ alignItems: "flex-end" }}>
              <h2>Two ways to participate.</h2>
              <p className="body measure-tight" style={{ margin: 0 }}>
                The container is only the starting point. Your protocol determines the flight configuration.
              </p>
            </div>

            <div className="grid-2">
              <article className="card stack">
                <div
                  className="media-frame"
                  style={{ aspectRatio: "16 / 9", display: "grid", placeItems: "center", padding: "1rem", border: "1px solid var(--rule-soft)" }}
                >
                  <svg
                    viewBox="0 0 360 170"
                    role="img"
                    aria-label="Schematic of nominal 0.2 mL, 0.5 mL, and 2 mL sealed sample vessels"
                    style={{ width: "100%", height: "100%", maxHeight: "155px" }}
                  >
                    <line x1="28" y1="142" x2="332" y2="142" stroke="var(--rule-strong)" strokeWidth="1" />
                    <g transform="translate(62, 54)">
                      <rect x="6" y="0" width="28" height="9" rx="2" fill="var(--teal)" />
                      <path d="M9 9h22v44l-8 22h-6l-8-22z" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.4" />
                      <path d="M11 33h18v19l-7 19h-4l-7-19z" fill="var(--mint)" opacity="0.7" />
                      <text x="20" y="104" textAnchor="middle" fill="var(--slate)" fontSize="10" fontFamily="var(--mono)">
                        0.2 ML
                      </text>
                    </g>
                    <g transform="translate(154, 42)">
                      <rect x="6" y="0" width="34" height="10" rx="2" fill="var(--teal)" />
                      <path d="M9 10h28v52l-9 25h-10l-9-25z" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.4" />
                      <path d="M11 38h24v23l-7 21h-10l-7-21z" fill="var(--mint)" opacity="0.7" />
                      <text x="23" y="116" textAnchor="middle" fill="var(--slate)" fontSize="10" fontFamily="var(--mono)">
                        0.5 ML
                      </text>
                    </g>
                    <g transform="translate(248, 28)">
                      <rect x="8" y="0" width="44" height="12" rx="2" fill="var(--teal)" />
                      <path d="M10 12h40v84a8 8 0 0 1-8 8H18a8 8 0 0 1-8-8z" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.4" />
                      <path d="M12 52h36v42a6 6 0 0 1-6 6H18a6 6 0 0 1-6-6z" fill="var(--mint)" opacity="0.7" />
                      <text x="30" y="130" textAnchor="middle" fill="var(--slate)" fontSize="10" fontFamily="var(--mono)">
                        2 ML VIAL
                      </text>
                    </g>
                  </svg>
                </div>
                <div>
                  <span className="case-field-k" style={{ color: "var(--teal)" }}>
                    Standard route
                  </span>
                  <h3 className="mt-1">Sealed tubes &amp; vials</h3>
                </div>
                <p className="body" style={{ margin: 0, fontSize: "0.94rem" }}>
                  For samples that can remain in an approved closed vessel throughout flight, relying on their initial contents and headspace.
                </p>
                <ul className="ed-checks">
                  <li>
                    <CheckIcon />
                    <span>0.2 mL or 0.5 mL PCR tubes</span>
                  </li>
                  <li>
                    <CheckIcon />
                    <span>2 mL laboratory tube / vial, subject to fit</span>
                  </li>
                  <li>
                    <CheckIcon />
                    <span>Shared carrier and agreed thermal service</span>
                  </li>
                  <li>
                    <CheckIcon />
                    <span>Environmental records for postflight interpretation</span>
                  </li>
                </ul>
                <div className="case-caveat" style={{ marginTop: "auto" }}>
                  <b>Know the boundary:</b> No feeding, gas connection, automated mixing or timed fixation. “PCR” describes the tube, not an onboard PCR instrument.
                </div>
              </article>

              <article className="card stack">
                <Plate
                  image="/images/site/researchsat-microfluidic-chip-assembly.webp"
                  alt="Integrated microfluidic assembly for custom biological experiments"
                  ratio="16 / 9"
                  sizes="(min-width: 700px) 42vw, 100vw"
                />
                <div>
                  <span className="case-field-k" style={{ color: "var(--teal)" }}>
                    Engineered route
                  </span>
                  <h3 className="mt-1">Custom microfluidics</h3>
                </div>
                <p className="body" style={{ margin: 0, fontSize: "0.94rem" }}>
                  For protocols requiring selected fluid or gas support, engineered and verified as a complete installed experiment.
                </p>
                <ul className="ed-checks">
                  <li>
                    <CheckIcon />
                    <span>Scheduled medium or reagent delivery, if agreed</span>
                  </li>
                  <li>
                    <CheckIcon />
                    <span>Gas-exchange interface, where required</span>
                  </li>
                  <li>
                    <CheckIcon />
                    <span>Endpoint preservation / timed fixation, if designed</span>
                  </li>
                  <li>
                    <CheckIcon />
                    <span>Custom integration and ground verification</span>
                  </li>
                </ul>
                <div className="case-caveat" style={{ marginTop: "auto" }}>
                  <b>Define the operating sequence:</b> Independent schedules and continuous perfusion need design review. A laboratory chip alone is not a complete flight experiment.
                </div>
                <div>
                  <a className="link-arrow" href="#chip-explorer">
                    Inspect seven 3D chip concepts <span className="arw" aria-hidden="true">↓</span>
                  </a>
                </div>
              </article>
            </div>

            <p className="body mt-4" style={{ fontSize: "0.86rem", color: "var(--slate)" }}>
              Vessel size is nominal capacity, not guaranteed working fill or recovered volume. Support, containment and available capacity must be confirmed.
            </p>
          </div>
        </div>
      </SectionPlain>

      <SectionPlain id="chip-explorer">
        <div className="gutter">
          <div className="gutter-label">
            <span className="num">05</span>Chip concepts
          </div>
          <div>
            <div className="row-between mb-3" style={{ alignItems: "flex-end" }}>
              <h2 id="chip-explorer-heading">Seven microfluidic slide concepts</h2>
              <Link className="link-arrow" href="/adi-cellvoyage/explorer">
                Open full-page explorer <span className="arw" aria-hidden="true">→</span>
              </Link>
            </div>
            <p className="body measure">
              Explore seven conceptual 75 × 25 mm borosilicate glass slide architectures from the CellVoyage parametric microfluidic design study. Rotate the models, separate glass layers, inspect nominal features or export clean PNG renders. These visual concepts are for scoping discussions and have no CFD, fabrication or flight validation.
            </p>
          </div>
        </div>
        <div className="mt-4">
          <CellVoyageExplorer variant="embedded" onEnquireChip={enquireChip} />
        </div>
      </SectionPlain>

      <SectionPlain id="capabilities" rule>
        <div className="gutter">
          <div className="gutter-label">
            <span className="num">06</span>Capabilities
          </div>
          <div>
            <div className="row-between mb-4" style={{ alignItems: "flex-end" }}>
              <h2 id="capabilities-heading">Experiment capabilities</h2>
              <p className="body measure-tight" style={{ margin: 0 }}>
                Use these planning limits to identify what needs confirming for your study.
              </p>
            </div>

            <div className="tbl-wrap" role="region" aria-label="Experiment capabilities comparison" tabIndex={0}>
              <table className="tbl">
                <caption className="sr-only">Compare sealed samples and custom experiments</caption>
                <thead>
                  <tr>
                    <th scope="col">Interface</th>
                    <th scope="col">Sealed sample flight</th>
                    <th scope="col">Custom experiment</th>
                    <th scope="col">Confirmed per study</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      <strong>Sample format</strong>
                    </td>
                    <td>0.2 mL or 0.5 mL PCR tubes, or 2 mL tube or vial. Sizes are nominal.</td>
                    <td>Complete chamber or chip assembly.</td>
                    <td>Vessel fit, closure, working fill and headspace, or installed chamber and circuit volumes.</td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Active study duration</strong>
                    </td>
                    <td colSpan={2}>
                      The mission plans for about 30 days of hosted operations. Initial studies are assessed for 3–7 active days. Selected 8–14 day studies may be considered.
                    </td>
                    <td>Active interval, powered and unpowered holds, and recovery timing.</td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Temperature</strong>
                    </td>
                    <td colSpan={2}>
                      Warm operation around 37 °C is the planning basis. Launch stowage around +4 °C and frozen return around −20 °C depend on the agreed plan.
                    </td>
                    <td>Verified limits, handling sequence and sample compatibility.</td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Feeding and preservation</strong>
                    </td>
                    <td>Initial contents and headspace only.</td>
                    <td>Medium or reagent delivery, gas exchange and timed preservation can be assessed.</td>
                    <td>Required functions and verification of the accepted configuration.</td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Observation and records</strong>
                    </td>
                    <td colSpan={2}>
                      Agreed sample identifiers and environmental or operating records. ADI-CellVoyage has no baseline scientific imaging. The researcher’s lab leads the assay and analysis.
                    </td>
                    <td>Recorded channels, relevant events and deviations, and the handover format.</td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Physical return</strong>
                    </td>
                    <td>Agreed sealed vessel or recovered material, where contracted.</td>
                    <td>Agreed specimen or sample container, where contracted.</td>
                    <td>Return state and availability, receiving laboratory and timing.</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p className="mt-4">
              <a className="link-arrow" href="#enquire" onClick={() => requestSpecification()}>
                Request the planning specification (CV-RS-01) and study input checklist <span className="arw" aria-hidden="true">→</span>
              </a>
            </p>
          </div>
        </div>
      </SectionPlain>

      <SectionPlain id="conditions" band>
        <div className="gutter">
          <div className="gutter-label">
            <span className="num">07</span>Handling plan
          </div>
          <div>
            <div className="row-between mb-4" style={{ alignItems: "flex-end" }}>
              <h2 style={{ maxWidth: "20ch" }}>Your endpoint starts with the handling plan.</h2>
              <p className="body measure-tight" style={{ margin: 0 }}>
                Compatibility with one temperature is not enough. Rehearse the full mission sequence on the ground before booking flight.
              </p>
            </div>

            <div className="grid-3">
              <article className="ed-stage-card">
                <span className="case-field-k" style={{ margin: 0 }}>
                  Launch stowage
                </span>
                <strong className="ed-stage-val">+4 °C</strong>
                <p>Current transport planning basis. Receipt, loading and hold limits agreed per study.</p>
              </article>
              <article className="ed-stage-card ed-stage-card--warm">
                <span className="case-field-k" style={{ margin: 0, color: "var(--teal)" }}>
                  Hosted operations
                </span>
                <strong className="ed-stage-val">~37 °C</strong>
                <p>Warm operating target. Initial studies are assessed for 3–7 active days, with selected 8–14-day studies considered.</p>
              </article>
              <article className="ed-stage-card">
                <span className="case-field-k" style={{ margin: 0 }}>
                  Return stowage
                </span>
                <strong className="ed-stage-val">−20 °C</strong>
                <p>Current frozen-return planning basis. Freeze–thaw compatibility must be demonstrated.</p>
              </article>
            </div>

            <div className="mt-4">
              <Honesty kicker="Thermal planning basis" title="Assumptions to confirm per study">
                These are planning assumptions, not a continuous temperature guarantee. Unpowered holds and handovers need agreed limits. Onboard cold storage is not included; live or refrigerated return needs a confirmed alternative.
              </Honesty>
            </div>
          </div>
        </div>
      </SectionPlain>

      <SectionPlain id="pricing">
        <div className="gutter">
          <div className="gutter-label">
            <span className="num">08</span>Indicative pricing
          </div>
          <div>
            <div className="row-between mb-4" style={{ alignItems: "flex-end" }}>
              <h2>Indicative flight packages</h2>
              <p className="body measure-tight" style={{ margin: 0 }}>
                Indicative sealed-vessel base charges in US dollars, excluding taxes. Select a tier to pre-fill your study-fit enquiry; final pricing follows feasibility and a complete scope review.
              </p>
            </div>

            <div className="grid-3">
              {VESSEL_GROUPS.map((group) => (
                <article className="card stack" key={group.vessel}>
                  <div>
                    <span className="case-field-k" style={{ color: "var(--teal)", margin: 0 }}>
                      {group.note}
                    </span>
                    <h3 className="mt-1">{group.heading}</h3>
                  </div>
                  <div className="ed-tier-list">
                    {group.items.map((pkg) => {
                      const isSelected = selectedPkg === pkg.id;
                      return (
                        <button
                          key={pkg.id}
                          type="button"
                          className="ed-tier-btn"
                          data-selected={isSelected}
                          onClick={() => choosePackage(pkg.id)}
                          aria-label={`Select ${pkg.label} (${pkg.priceLabel})`}
                        >
                          <span className="ed-tier-count">
                            {pkg.count} {pkg.count === 1 ? "vessel" : "vessels"}
                          </span>
                          <span className="ed-tier-price">{pkg.priceLabel}</span>
                        </button>
                      );
                    })}
                  </div>
                </article>
              ))}
            </div>

            <div className="card card--mint mt-4">
              <div className="split" style={{ gap: "2rem", alignItems: "center" }}>
                <div className="stack-sm">
                  <span className="case-field-k" style={{ margin: 0, color: "var(--teal)" }}>
                    Have something more complex in mind?
                  </span>
                  <h3>Custom microfluidics</h3>
                  <p className="body" style={{ margin: 0, fontSize: "0.92rem" }}>
                    A quotation for the complete installed experiment, including its consumables, containment and verification.
                  </p>
                </div>
                <div className="stack-sm">
                  <strong style={{ fontSize: "0.92rem" }}>Start with a free screening conversation.</strong>
                  <p className="body" style={{ margin: 0, fontSize: "0.88rem" }}>
                    If a separate desktop feasibility assessment is needed, its scope and fee are agreed before work begins.
                  </p>
                  <div className="mt-1">
                    <button type="button" className="btn btn--primary" onClick={() => choosePackage("custom")}>
                      Discuss a custom experiment
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <p className="body mt-4" style={{ fontSize: "0.88rem" }}>
              Base totals include setup for one investigator, one protocol and up to two conditions with compatible support needs. If your design needs three independent flight samples for each of two conditions, budget for six flight vessels. Plan matched ground samples separately. Your team justifies the final count and independence.
            </p>

            <details className="ed-details mt-3">
              <summary>Pricing for additional vessels</summary>
              <div className="ed-details-body">
                <p>
                  Within the same accepted protocol and available capacity, additional vessels cost US$1,000 each for 0.2 mL, US$1,900 each for 0.5 mL and US$5,000 each for 2 mL. An additional block of three 0.5 mL vessels costs US$5,500. Listed package totals take precedence.
                </p>
                <p>Single-vessel options suit material allocations or feasibility checks.</p>
              </div>
            </details>

            <div className="grid-2 mt-5">
              <div className="card">
                <h3 className="mb-2">In the base package</h3>
                <p className="body" style={{ margin: 0, fontSize: "0.92rem" }}>
                  Routine study setup, interface review, standard positions and consumables, shared platform integration and verification, flight allocation, standard platform transport to the US, mission coordination, booked thermal service and operating records. Pooled US recovery coordination is included.
                </p>
              </div>
              <div className="card card--fill">
                <h3 className="mb-2">Priced separately where needed</h3>
                <p className="body" style={{ margin: 0, fontSize: "0.92rem" }}>
                  Physical sample return, preservation and specialist cold handling; custom development and study-specific tests; biological protocol work and ground controls; sample freight, permits and customs; extra crew work; postflight laboratory assays.
                </p>
              </div>
            </div>

            <div className="mt-4">
              <Honesty title="Your full project total is agreed before booking.">
                The base charge alone is not a return-inclusive experiment price. Required services and exclusions appear in your itemised quotation.
              </Honesty>
            </div>
          </div>
        </div>
      </SectionPlain>

      <SectionPlain id="journey" band>
        <div className="gutter">
          <div className="gutter-label">
            <span className="num">09</span>Process
          </div>
          <div>
            <div className="row-between mb-4" style={{ alignItems: "flex-end" }}>
              <h2 id="journey-heading">How a study moves toward flight</h2>
              <p className="body measure-tight" style={{ margin: 0 }}>
                Each stage resolves a question about the science, the hardware or the mission.
              </p>
            </div>

            <div className="timeline timeline--h mt-4">
              {JOURNEY_STAGES.map((s, idx) => (
                <div className="stage" key={s.n}>
                  <div className="stage-rail">
                    <div className="stage-dot">{s.n}</div>
                    {idx < JOURNEY_STAGES.length - 1 ? <div className="stage-line" /> : null}
                  </div>
                  <div className="stage-body">
                    <span className="stage-name">{s.name}</span>
                    <h3 className="stage-title">{s.title}</h3>
                    <p className="stage-desc" style={{ margin: "0 0 0.45rem" }}>
                      <strong>Your team:</strong> {s.team}
                    </p>
                    <p className="stage-desc" style={{ margin: 0 }}>
                      <strong>ResearchSat:</strong> {s.rs}
                    </p>
                    {s.gate ? (
                      <div className="gate">
                        <span className="gate-d" />
                        <span className="gate-txt">{s.gate}</span>
                      </div>
                    ) : null}
                  </div>
                </div>
              ))}
            </div>

            <p className="body mt-4" style={{ fontSize: "0.9rem" }}>
              <strong>Planning milestones:</strong> study definition and ground rehearsal from February–March 2027, platform integration and dispatch in April–early May, and biological loading close to the August launch target. The host confirms exact handover and flight dates. Return is scheduled separately.
            </p>
          </div>
        </div>
      </SectionPlain>

      <SectionPlain id="mission-records">
        <div className="gutter">
          <div className="gutter-label">
            <span className="num">10</span>Responsibilities
          </div>
          <div>
            <div className="split mb-5">
              <div>
                <span className="case-field-k" style={{ color: "var(--teal)" }}>
                  One coordinated mission service
                </span>
                <h2 className="mt-2 mb-3">You bring the science. We connect it to flight.</h2>
                <p className="lede" style={{ fontSize: "1.08rem" }}>
                  ResearchSat is your main mission contact. You retain scientific leadership of your study.
                </p>
              </div>
              <div className="tbl-wrap">
                <table className="tbl">
                  <caption className="sr-only">Roles and responsibilities</caption>
                  <thead>
                    <tr>
                      <th scope="col">ResearchSat</th>
                      <th scope="col">Your research team</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Flight accommodation, interfaces and integration</td>
                      <td>Research question, material, protocol and sample design</td>
                    </tr>
                    <tr>
                      <td>Coordination of platform safety submissions</td>
                      <td>Complete hazards, permissions and supporting evidence</td>
                    </tr>
                    <tr>
                      <td>Contracted operating sequence and mission coordination</td>
                      <td>Ground controls, loading inputs and delay decisions</td>
                    </tr>
                    <tr>
                      <td>Contracted recovery services and sample handover</td>
                      <td>Receiving laboratory and postflight analysis</td>
                    </tr>
                    <tr>
                      <td>Agreed time-tagged sensor / event data, deviations and a completion report</td>
                      <td>Scientific interpretation and publications</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="case-caveat mb-4">
              <b>Translating flight data back to Earth:</b> ADI-CellVoyage produces decision-grade research datasets rather than GMP release tests. Post-flight bench assays paired with carrier operating logs support terrestrial formulation refinement, grant milestones or publication, with client ownership of samples, pre-existing IP and study-specific data governed by the signed agreement.
            </div>

            <details className="ed-details">
              <summary id="record-heading">
                <span>
                  Mission records and closeout{" "}
                  <span style={{ fontFamily: "var(--sans)", fontSize: "0.86rem", color: "var(--slate)", fontWeight: 400 }}>
                    — See what your team could receive after the study, including an example mission record.
                  </span>
                </span>
              </summary>
              <div className="ed-details-body stack">
                <div className="grid-3 mt-2">
                  <div className="card card--fill">
                    <h3 className="mb-1">Sample identification</h3>
                    <p style={{ margin: 0, fontSize: "0.9rem" }}>
                      Identifiers and carrier positions used to match your material with the agreed records.
                    </p>
                  </div>
                  <div className="card card--fill">
                    <h3 className="mb-1">Operating records</h3>
                    <p style={{ margin: 0, fontSize: "0.9rem" }}>
                      Available measurements with location and units, logged events, and relevant deviations or data gaps.
                    </p>
                  </div>
                  <div className="card card--fill">
                    <h3 className="mb-1">Completion and handover</h3>
                    <p style={{ margin: 0, fontSize: "0.9rem" }}>
                      A completion summary and, where physical return is contracted, the agreed sample handover information.
                    </p>
                  </div>
                </div>

                <p id="record-note" style={{ margin: "0.5rem 0 0", fontSize: "0.86rem", color: "var(--slate)" }}>
                  The entries below are fictional. Your study scope defines the records, measurements and format you receive.
                </p>

                <div className="tbl-wrap" tabIndex={0} role="region" aria-label="Example mission record table">
                  <table className="tbl" aria-describedby="record-note">
                    <caption className="sr-only">
                      Illustrative extract · sample CV-EX-01 · carrier position A2 · example day 2
                    </caption>
                    <thead>
                      <tr>
                        <th scope="col">Time (UTC)</th>
                        <th scope="col">Source</th>
                        <th scope="col">Recorded entry</th>
                        <th scope="col">Quality flag</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="num-cell">10:00</td>
                        <td>Carrier temperature sensor</td>
                        <td>36.8 °C at the carrier sensor</td>
                        <td>Reading available</td>
                      </tr>
                      <tr>
                        <td className="num-cell">10:05</td>
                        <td>Operations log</td>
                        <td>Scheduled hold recorded as started</td>
                        <td>Event logged</td>
                      </tr>
                      <tr>
                        <td className="num-cell">10:10–10:20</td>
                        <td>Carrier sensor export</td>
                        <td>No readings available for this interval</td>
                        <td>Data gap</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <p style={{ margin: 0, fontSize: "0.9rem" }}>
                  A carrier sensor reports temperature at its own location. An event log records an operation. Your laboratory assay measures the biological endpoint. Use the agreed records and your ground controls together when interpreting the result.
                </p>
              </div>
            </details>
          </div>
        </div>
      </SectionPlain>

      <SectionPlain id="questions" band>
        <div className="gutter">
          <div className="gutter-label">
            <span className="num">11</span>Before you plan a study
          </div>
          <div>
            <div className="row-between mb-4" style={{ alignItems: "flex-end" }}>
              <h2>Questions, answered.</h2>
              <p className="body measure-tight" style={{ margin: 0 }}>
                Have a specific constraint?{" "}
                <a className="link-arrow" href="#enquire">
                  Start with your requirements <span className="arw" aria-hidden="true">→</span>
                </a>
              </p>
            </div>
            <Accordion name="cv-faq" items={ADI_CELLVOYAGE_FAQS} />
          </div>
        </div>
      </SectionPlain>

      <SectionPlain id="enquire">
        <div className="gutter">
          <div className="gutter-label">
            <span className="num">12</span>Enquire
          </div>
          <div className="split split--form" style={{ gap: "3.5rem" }}>
            <div>
              <h2 className="mb-2">Request a study-fit review</h2>
              <p className="body measure mb-4">
                Share your model, one question and what you would measure. We’ll review the initial fit and can arrange a 30-minute scientific discussion if useful.
              </p>

              {draft ? (
                <div className="form-success">
                  <h3>Your enquiry is ready to review.</h3>
                  <p>Review the draft, then open your email app to send it.</p>
                  <pre className="ed-preview">{draft}</pre>
                  <div className="row">
                    <a className="btn btn--primary" href={mailtoUrl}>
                      Open email app
                    </a>
                    <button type="button" className="btn btn--ghost" onClick={copyEnquiry}>
                      Copy enquiry
                    </button>
                    <button type="button" className="btn btn--ghost" onClick={downloadEnquiry}>
                      Download text
                    </button>
                    <button type="button" className="btn btn--ghost" onClick={() => setDraft(null)}>
                      Edit details
                    </button>
                  </div>
                  <p role="status" aria-live="polite" style={{ fontSize: "0.84rem", color: "var(--slate)" }}>
                    {copyStatus}
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <div className="form-grid">
                    <div className="field">
                      <label htmlFor="cv-name">
                        Your name <span className="req">*</span>
                      </label>
                      <input
                        id="cv-name"
                        maxLength={120}
                        autoComplete="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        aria-invalid={errors.name ? "true" : "false"}
                        aria-describedby={errors.name ? "cv-e-name" : undefined}
                      />
                      {errors.name ? (
                        <span className="field-err" id="cv-e-name">
                          {errors.name}
                        </span>
                      ) : null}
                    </div>

                    <div className="field">
                      <label htmlFor="cv-org">
                        Institution or organisation <span className="req">*</span>
                      </label>
                      <input
                        id="cv-org"
                        maxLength={180}
                        autoComplete="organization"
                        value={organisation}
                        onChange={(e) => setOrganisation(e.target.value)}
                        aria-invalid={errors.organisation ? "true" : "false"}
                        aria-describedby={errors.organisation ? "cv-e-org" : undefined}
                      />
                      {errors.organisation ? (
                        <span className="field-err" id="cv-e-org">
                          {errors.organisation}
                        </span>
                      ) : null}
                    </div>

                    <div className="field span2">
                      <label htmlFor="cv-email">
                        Professional email <span className="req">*</span>
                      </label>
                      <input
                        id="cv-email"
                        type="email"
                        maxLength={180}
                        autoComplete="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        aria-invalid={errors.email ? "true" : "false"}
                        aria-describedby={errors.email ? "cv-e-email" : undefined}
                      />
                      {errors.email ? (
                        <span className="field-err" id="cv-e-email">
                          {errors.email}
                        </span>
                      ) : null}
                    </div>

                    <div className="field span2">
                      <label htmlFor="cv-sample">
                        Model or sample <span className="req">*</span>
                      </label>
                      <input
                        id="cv-sample"
                        maxLength={300}
                        placeholder="For example, a purified enzyme formulation"
                        value={sample}
                        onChange={(e) => setSample(e.target.value)}
                        aria-invalid={errors.sample ? "true" : "false"}
                        aria-describedby={errors.sample ? "cv-e-sample" : undefined}
                      />
                      {errors.sample ? (
                        <span className="field-err" id="cv-e-sample">
                          {errors.sample}
                        </span>
                      ) : null}
                    </div>

                    <div className="field span2">
                      <label htmlFor="cv-question">
                        Research question and main measurement <span className="req">*</span>
                      </label>
                      <textarea
                        id="cv-question"
                        rows={3}
                        maxLength={1600}
                        placeholder="For example, would recovered activity differ between flight samples and matched samples on Earth?"
                        value={question}
                        onChange={(e) => setQuestion(e.target.value)}
                        aria-invalid={errors.question ? "true" : "false"}
                        aria-describedby={errors.question ? "cv-e-question" : undefined}
                      />
                      {errors.question ? (
                        <span className="field-err" id="cv-e-question">
                          {errors.question}
                        </span>
                      ) : null}
                    </div>

                    <div className="field span2">
                      <label htmlFor="cv-handling">Essential support or timing (optional)</label>
                      <textarea
                        id="cv-handling"
                        rows={2}
                        maxLength={1000}
                        placeholder="For example, preservation, sample return or time to analysis"
                        value={handling}
                        onChange={(e) => setHandling(e.target.value)}
                      />
                    </div>

                    <div className="field span2">
                      <label htmlFor="package-select">Flight option (optional)</label>
                      <select
                        id="package-select"
                        value={selectedPkg}
                        onChange={(e) => setSelectedPkg(e.target.value)}
                      >
                        <option value="unsure">Help me choose</option>
                        {PACKAGES.map((pkg) => (
                          <option key={pkg.id} value={pkg.id}>
                            {pkg.label} ({pkg.priceLabel})
                          </option>
                        ))}
                        <option value="custom">Custom experiment</option>
                      </select>
                      <span className="field-help" id="package-note" aria-live="polite">
                        {packageNote}
                      </span>
                    </div>
                  </div>

                  <div className="stack-sm mt-4">
                    <div>
                      <button type="submit" className="btn btn--primary btn--lg">
                        Prepare my enquiry
                      </button>
                    </div>
                    <p className="field-help" style={{ margin: 0 }}>
                      Review the draft, then open your email app to send it.
                    </p>
                  </div>
                </form>
              )}
            </div>

            <aside className="stack-lg">
              <div className="ed-contact-person">
                <div className="ed-contact-avatar">
                  <Image
                    src="/images/site/researchsat-jibin-jeffrey-portrait.webp"
                    alt="Portrait of Jibin Jeffrey Dhanaraj"
                    fill
                    sizes="64px"
                  />
                </div>
                <div className="stack-sm" style={{ gap: "0.15rem" }}>
                  <strong style={{ fontFamily: "var(--serif)", fontSize: "1.12rem", fontWeight: 400 }}>
                    Jibin Jeffrey Dhanaraj
                  </strong>
                  <span style={{ fontSize: "0.86rem", color: "var(--teal)", fontWeight: 600 }}>
                    Co-founder &amp; CTO, ResearchSat
                  </span>
                  <a
                    href={`mailto:${CONTACT.email}`}
                    style={{ fontSize: "0.88rem", color: "var(--ink-70)", textDecoration: "underline", textUnderlineOffset: "3px" }}
                  >
                    {CONTACT.email}
                  </a>
                  <span style={{ fontSize: "0.82rem", color: "var(--slate)" }}>Adelaide, Australia</span>
                </div>
              </div>

              <div className="card card--fill stack-sm">
                <p className="body" style={{ margin: 0, fontSize: "0.88rem" }}>
                  Use a non-confidential summary. This page prepares a draft on your device for you to send.
                </p>
                <hr className="hair" />
                <p style={{ margin: 0, fontSize: "0.8rem", color: "var(--slate)", lineHeight: 1.55 }}>
                  Planning information · 16 December 2026
                  <br />
                  Subject to feasibility, available capacity, mission approvals and signed terms.
                </p>
                <p style={{ margin: 0, fontSize: "0.8rem", color: "var(--slate)", lineHeight: 1.55 }}>
                  Earth image: NASA / ISS058-E-26282.{" "}
                  <a
                    href="https://eol.jsc.nasa.gov/SearchPhotos/photo.pl?frame=26282&mission=ISS058&roll=E"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: "var(--teal)", textDecoration: "underline", textUnderlineOffset: "3px" }}
                  >
                    Image source
                  </a>{" "}
                  · NASA reference is educational; no endorsement implied.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </SectionPlain>
    </div>
  );
}
