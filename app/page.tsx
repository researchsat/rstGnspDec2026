import type { Metadata } from "next";
import Link from "next/link";
import { CompareSlider } from "@/components/CompareSlider";
import { ProofCard } from "@/components/ProofCard";
import { SectionPlain } from "@/components/Section";
import { Honesty } from "@/components/Honesty";
import { CTABand } from "@/components/CTABand";
import Image from "next/image";
import { Media } from "@/components/Media";
import { PartnerBand } from "@/components/PartnerWall";
import { CASES } from "@/lib/data";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta(
  "home",
  "Remove gravity as a variable in your process. Screen on the ground with MagRise, confirm in orbit with ADI-Lab, and leave with a go/no-go decision.",
  "/"
);

const ENV = [
  { t: "No buoyancy-driven convection", d: "Growth controlled by diffusion, so crystals and solidification fronts form more evenly" },
  { t: "No sedimentation", d: "Particles stay suspended long enough to measure true stability and uniform growth" },
  { t: "No container needed", d: "Levitated samples melt and solidify without wall contamination or wall-seeded nucleation" },
  { t: "Ultra-high vacuum at scale", d: "Very low pressure behind a shield, with no chamber walls to outgas" },
  { t: "Mechanical unloading", d: "Bone, muscle and cells lose gravity loading, which speeds up some disease-like changes" }
];

const STAGES = [
  { n: "01", name: "Stage one", t: "Feasibility", d: "We map where gravity could be affecting your process and write a testable hypothesis.", gate: "Is there a gravity-sensitive mechanism?" },
  { n: "02", name: "Stage two", t: "MagRise screen", d: "Magnetic levitation on the ground tests the hypothesis in weeks.", gate: "Does reduced effective gravity change the result?" },
  { n: "03", name: "Stage three", t: "ADI-Lab mission", d: "We fly the shortlisted conditions with matched ground controls.", gate: "Is the orbital signal real and large enough to act on?" },
  { n: "04", name: "Stage four", t: "Data package", d: "Analysis, ground-to-orbit comparison and a recommendation you can take to your CMC, R&D or investment committee.", gate: "" }
];

export default function HomePage() {
  return (
    <div className="page-enter">
      <section className="hero">
        <div className="wrap">
          <div className="heroA">
            <div>
              <div className="hero-eyebrow-row">
                <p className="eyebrow"><span className="dot" /><span>Space research<span className="eyebrow-sep" aria-hidden="true">|</span>Microgravity R&amp;D<span className="eyebrow-sep" aria-hidden="true">|</span>Australia</span></p>
              </div>
              <h1 style={{ maxWidth: "15ch" }}>Gravity is hiding something in your process.</h1>
              <p className="lede hero-sub">
                ResearchSat removes gravity as a variable, first on the ground, then in orbit, so you can see how your molecules, particles and cells really behave and make a go/no-go call on evidence.
              </p>
              <div className="hero-ctas">
                <Link className="btn btn--primary btn--lg" href="/contact">Book a feasibility call</Link>
                <Link className="btn btn--ghost btn--lg" href="/evidence">See the evidence <span className="arw">→</span></Link>
              </div>
              <p className="hero-proof">
                The approach behind results from Merck, Amgen, Procter &amp; Gamble, JAXA and ESA. Sources on every claim.
              </p>
            </div>
            <div>
              <CompareSlider />
            </div>
          </div>
        </div>
      </section>

      <section className="stat-strip" aria-label="ResearchSat flight proof">
        <div className="wrap">
          <div className="stat-strip-grid">
            <div className="stat-strip-item">
              <span className="stat-strip-k">Flight heritage</span>
              <strong className="stat-strip-v">3 suborbital flights + UDAAN</strong>
              <span className="stat-strip-s">
                Esrange, Sweden &amp; 25 km balloon ·{" "}
                <Link href="/flight-heritage" style={{ color: "var(--teal)", textDecoration: "underline", textUnderlineOffset: "3px" }}>
                  See missions
                </Link>
              </span>
            </div>
            <div className="stat-strip-item">
              <span className="stat-strip-k">Peer-reviewed</span>
              <strong className="stat-strip-v">npj Microgravity</strong>
              <span className="stat-strip-s">
                Published Oct 2025 with RMIT ·{" "}
                <a
                  href="https://doi.org/10.1038/s41526-025-00526-4"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "var(--teal)", textDecoration: "underline", textUnderlineOffset: "3px" }}
                >
                  Read paper ↗
                </a>
              </span>
            </div>
            <div className="stat-strip-item">
              <span className="stat-strip-k">ISS mission</span>
              <strong className="stat-strip-v">August 2027</strong>
              <span className="stat-strip-s">
                ADI-CellVoyage biological flights ·{" "}
                <Link href="/adi-cellvoyage" style={{ color: "var(--teal)", textDecoration: "underline", textUnderlineOffset: "3px" }}>
                  Explore service
                </Link>
              </span>
            </div>
            <div className="stat-strip-item">
              <span className="stat-strip-k">Ground stage</span>
              <strong className="stat-strip-v">MagRise (RPM)</strong>
              <span className="stat-strip-s">
                Screen on Earth before flight ·{" "}
                <Link href="/magrise" style={{ color: "var(--teal)", textDecoration: "underline", textUnderlineOffset: "3px" }}>
                  View specs
                </Link>
              </span>
            </div>
          </div>
        </div>
      </section>

      <SectionPlain rule>
        <Media
          image="/images/generated/gen-water-sphere-macro.jpg"
          alt="A sphere of water holding its shape, as liquids do when nothing pulls them down"
          caption="Without gravity, a liquid pulls itself into a sphere. Illustration."
          ratio="1 / 1"
        >
          <h2 style={{ maxWidth: "20ch" }}>On Earth, every fluid process has three uninvited guests.</h2>
          <p className="body measure">
            Heavier particles sink. Warm, light fluid rises and stirs the mix. Everything touches a wall. These effects shape crystal size, particle stability, cell organisation and alloy structure, and you cannot switch them off in a normal lab. In orbit, they drop away.
          </p>
          <dl className="facts mt-4">
            {[
              ["Sedimentation", "Particles and cells settle before they can organise."],
              ["Convection", "Density differences stir the fluid and blur what you want to measure."],
              ["Container contact", "Walls seed unwanted crystals, contaminate melts and distort shape."]
            ].map(([t, d]) => (
              <div key={t}>
                <dt style={{ color: "var(--ink)", fontWeight: 600 }}>{t}</dt>
                <dd style={{ fontWeight: 400, color: "var(--ink-70)" }}>{d}</dd>
              </div>
            ))}
          </dl>
        </Media>
      </SectionPlain>

      <section className="band-photo">
        <Image src="/images/generated/gen-earth-horizon-dawn.jpg" alt="Earth’s curved horizon at dawn, seen from low Earth orbit" fill sizes="100vw" />
        <div className="band-photo-cap">
          <div className="wrap">
            <p>Low Earth orbit holds five conditions that are expensive or impossible to hold on the ground.</p>
            <small>Illustration</small>
          </div>
        </div>
      </section>

      <SectionPlain>
        <div className="gutter">
          <div className="gutter-label"><span className="num">02</span>Five conditions</div>
          <div>
            <div className="row-between" style={{ alignItems: "flex-end" }}>
              <h2 style={{ maxWidth: "18ch" }}>Space is not a destination. It is an instrument.</h2>
              <Link className="link-arrow" href="/why-space">Why space <span className="arw">→</span></Link>
            </div>
            <p className="body measure mt-3 mb-4">
              Low Earth orbit gives you five conditions that are expensive or impossible to hold on the ground. Each one has a track record.
            </p>
            <div style={{ borderTop: "1px solid var(--ink)" }}>
              {ENV.map((e, i) => (
                <Link
                  key={e.t}
                  href="/why-space"
                  className="envrow"
                  style={{ display: "grid", gridTemplateColumns: "2.2rem minmax(0,1fr) auto", gap: "1rem", alignItems: "baseline", padding: "1.15rem 0", borderBottom: "1px solid var(--rule-soft)", transition: "background 160ms ease" }}
                >
                  <span className="mono" style={{ fontSize: "0.62rem", color: "var(--slate)" }}>{String(i + 1).padStart(2, "0")}</span>
                  <span>
                    <span style={{ display: "block", fontFamily: "var(--serif)", fontSize: "1.16rem", letterSpacing: "-0.01em", marginBottom: "0.2rem" }}>{e.t}</span>
                    <span style={{ display: "block", fontSize: "0.9rem", color: "var(--ink-70)", lineHeight: 1.5 }}>{e.d}</span>
                  </span>
                  <span style={{ color: "var(--slate)", fontSize: "0.95rem" }}>→</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </SectionPlain>

      <SectionPlain band>
        <div className="gutter">
          <div className="gutter-label"><span className="num">03</span>Evidence</div>
          <div>
            <div className="row-between" style={{ alignItems: "flex-end" }}>
              <h2 style={{ maxWidth: "20ch" }}>What others found when they removed gravity</h2>
              <Link className="link-arrow" href="/evidence">See all 11 case studies <span className="arw">→</span></Link>
            </div>
          </div>
        </div>
        <div className="wrap" style={{ marginTop: "2rem" }}>
          <div className="proof-scroll" style={{ display: "grid", gridTemplateColumns: "repeat(4, minmax(260px, 1fr))", gap: "1px", background: "var(--rule)" }}>
            {CASES.slice(0, 4).map((c) => (
              <ProofCard key={c.id} c={c} />
            ))}
          </div>
        </div>
      </SectionPlain>

      <SectionPlain>
        <Media
          flip
          image="/images/site/space-omics-data-analysis-dashboard.jpeg"
          alt="Analysis dashboard comparing flight samples against matched ground controls"
          caption="Every programme ends in matched ground and orbital datasets, not just a flight report."
          ratio="3 / 2"
        >
          <h2>What you leave with</h2>
          <dl className="facts mt-3">
            {[
              ["Decision", "A clear go or no-go on a formulation, crystal form or process route, before you commit a programme budget to it."],
              ["Data", "Matched ground and orbital datasets that your scientists and models can use long after the mission."],
              ["Asset", "Process insight, publications, potential IP and a story that survives investor due diligence."]
            ].map(([t, d]) => (
              <div key={t} style={{ gridTemplateColumns: "6.5rem minmax(0,1fr)" }}>
                <dt style={{ fontFamily: "var(--serif)", fontSize: "1.2rem", color: "var(--ink)" }}>{t}</dt>
                <dd style={{ fontWeight: 400, color: "var(--ink-70)", lineHeight: 1.6 }}>{d}</dd>
              </div>
            ))}
          </dl>
        </Media>
      </SectionPlain>

      <SectionPlain band>
        <div className="gutter">
          <div className="gutter-label"><span className="num">05</span>Programme</div>
          <div>
            <div className="row-between" style={{ alignItems: "flex-end" }}>
              <h2 style={{ maxWidth: "20ch" }}>Ground first. Orbit only when the data says so.</h2>
              <Link className="link-arrow" href="/how-it-works">How the stages and gates work <span className="arw">→</span></Link>
            </div>
          </div>
        </div>
        <div className="wrap" style={{ marginTop: "2.5rem" }}>
          <div className="timeline timeline--h">
            {STAGES.map((s, i) => (
              <div className="stage" key={s.n}>
                <div className="stage-rail">
                  <div className="stage-dot">{s.n}</div>
                  {i < STAGES.length - 1 ? <div className="stage-line" /> : null}
                </div>
                <div className="stage-body">
                  <span className="stage-name">{s.name}</span>
                  <h3 className="stage-title">{s.t}</h3>
                  <p className="stage-desc">{s.d}</p>
                  {s.gate ? (
                    <div className="gate">
                      <span className="gate-d" />
                      <span className="gate-txt">Gate {i + 1} · {s.gate}</span>
                    </div>
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        </div>
      </SectionPlain>

      <SectionPlain>
        <div className="row-between mb-4" style={{ alignItems: "flex-end" }}>
          <h2 style={{ maxWidth: "20ch" }}>Four kinds of team, one question</h2>
          <Link className="link-arrow" href="/applications">Applications in detail <span className="arw">→</span></Link>
        </div>
        <div className="tiles tiles--4">
          {[
            ["Biologics formulation", "High-concentration antibodies, viscosity, aggregation, crystalline suspensions.", "/images/generated/gen-vial-still-life.jpg", "A glass vial of a biologic formulation on a dark bench", "/applications#biologics"],
            ["Small-molecule solid state", "Polymorph screening, crystal size and habit, metastable forms.", "/images/generated/gen-protein-crystals-macro.jpg", "Faceted crystals under magnification", "/applications#small-molecule"],
            ["Cell and tissue", "3D spheroids, organoids, stem cell expansion, disease models.", "/images/site/researchsat-microfluidic-chip-assembly.webp", "A ResearchSat microfluidic chip used for cell experiments in flight", "/applications#cell-tissue"],
            ["Materials and manufacturing", "Alloys, glasses, fibres, colloids and thin films.", "/images/site/molecular-structures-earth-microgravity-comparison.jpg", "Molecular structures formed on Earth compared with those formed in microgravity", "/applications#materials"]
          ].map(([t, d, img, alt, href]) => (
            <Link key={t} className="tile" href={href}>
              <div className="media-frame">
                <Image src={img} alt={alt} fill sizes="(min-width: 1100px) 25vw, (min-width: 640px) 50vw, 100vw" style={{ objectFit: "cover" }} />
              </div>
              <h3>{t}</h3>
              <p>{d}</p>
            </Link>
          ))}
        </div>
        <p className="mt-4">
          <Link className="link-arrow" href="/first-mission">First mission? Start here <span className="arw">→</span></Link>
        </p>
      </SectionPlain>

      <SectionPlain tight>
        <Honesty kicker="Where we say no" title="When we will tell you not to fly">
          If your process does not depend on how things move, settle or touch walls in a fluid, space will not help, and we will say so in the feasibility call. If MagRise shows no effect, we will recommend stopping. A clean “no” for the cost of a screen is a good result.
        </Honesty>
      </SectionPlain>

      <SectionPlain rule>
        <Media
          image="/images/site/researchsat-team-group-photo.webp"
          alt="The ResearchSat team together in the lab"
          caption="The ResearchSat team, Adelaide."
          ratio="4 / 5"
          focus="50% 40%"
        >
          <h2 style={{ maxWidth: "18ch" }}>Built in Adelaide, flown since 2022</h2>
          <p className="body measure">
            ResearchSat is based in Adelaide, South Australia. Our payloads have flown from Esrange and in atmospheric trials since 2022: the UDAAN atmospheric balloon flight to 25 km, followed by three suborbital rocket campaigns — ADI-Alpha, MAPHEUS-14 with RMIT University, and an external materials panel with Ablano on SSC’s SubOrbital Express 5 in May 2026. Our planned ISS mission (including ADI-CellVoyage) targets August 2027. Founded in 2018 by aerospace engineers and materials scientists.
          </p>
          <p className="body measure mt-3" style={{ fontSize: "0.92rem", color: "var(--slate)" }}>
            Operating from Adelaide combines global flight access (Esrange, Sweden and the ISS) with Australia’s R&amp;D ecosystem — eligible Australian entities can offset R&amp;D expenditure via the Federal R&amp;D Tax Incentive, Industry Growth Program, or South Australian Space Industry Centre grants.
          </p>
          <div className="row mt-4" style={{ gap: "1.25rem" }}>
            <Link className="link-arrow" href="/about">About the company <span className="arw">→</span></Link>
            <Link className="link-arrow" href="/flight-heritage">See flight heritage <span className="arw">→</span></Link>
            <Link className="link-arrow" href="/adi-cellvoyage">ADI-CellVoyage (ISS 2027) <span className="arw">→</span></Link>
          </div>
        </Media>
      </SectionPlain>

      <PartnerBand />

      <CTABand line="Have a process where gravity might be the problem? Let’s find out in 30 minutes." button="Book a feasibility call" />
    </div>
  );
}
