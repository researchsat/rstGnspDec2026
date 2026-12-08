import type { Metadata } from "next";
import Link from "next/link";
import { SectionPlain } from "@/components/Section";
import { SpecTable } from "@/components/SpecTable";
import { Tbc } from "@/components/Tbc";
import { CTABand } from "@/components/CTABand";
import { JsonLd } from "@/components/JsonLd";
import { serviceSchema } from "@/lib/schema";
import { pageMeta } from "@/lib/seo";
import Image from "next/image";
import { Masthead } from "@/components/Masthead";
import { Media, Plate } from "@/components/Media";

export const metadata: Metadata = pageMeta(
  "adi-lab",
  "ADI-Lab is ResearchSat’s autonomous orbital experiment platform. It flies the conditions that passed the MagRise screen, alongside identical ground controls, so the orbital result can be read with confidence.",
  "/adi-lab"
);

type Flight = { date: string; name: string; type: string; focus: string; outcome: string; short?: string; img?: string; alt?: string; pos?: string };

const HERITAGE: Flight[] = [
  {
    date: "Feb 2022", name: "UDAAN", type: "Atmospheric flight to 25 km",
    focus: "Yeast culture; first flight of the payload design",
    outcome: "Successful flight and recovery; validated the payload design",
    short: "Our first flight: yeast carried to 25 km to prove the payload design.",
    img: "/images/site/research-balloon-launch-field.jpg", alt: "A research balloon being launched from an open field", pos: "50% 40%"
  },
  {
    date: "Nov 2022", name: "ADI-Alpha", type: "Sounding rocket, Esrange, Sweden",
    focus: "Yeast growth and autonomous double-emulsion formation in microfluidic channels",
    outcome: "About 6 minutes of microgravity; yeast grew about 4× faster than synchronised ground controls",
    short: "About 6 minutes of microgravity. Yeast grew about 4× faster than matched ground controls. Funded by Numedico.",
    img: "/images/site/sounding-rocket-launch-snow-landscape.jpg", alt: "Sounding-rocket launch over the snow at Esrange Space Center", pos: "50% 30%"
  },
  {
    date: "Feb 2023", name: "ADI-Beta", type: "Sub-orbital mission 02",
    focus: "Custom electronics and multiple microbial cultures",
    outcome: "About 6 minutes of microgravity; electronics and microbes flown successfully",
    short: "Our second sub-orbital mission: new custom electronics and several microbial cultures.",
    img: "/images/site/researchsat-dual-camera-sensor-module.jpeg", alt: "ResearchSat dual-camera sensor module on the bench", pos: "50% 50%"
  },
  {
    date: "May 2026", name: "SubOrbital Express 5", type: "SSC sounding rocket, Esrange, Sweden",
    focus: "External rocket panel carrying Ablano’s boron-nitride coating",
    outcome: "Flown on 31 May 2026; delivered with Ablano and ImplementSpace",
    short: "An external panel testing Ablano’s boron-nitride coating, delivered with Ablano and ImplementSpace.",
    img: "/images/site/researchsat-payload-enclosure-dark-square.jpeg", alt: "A ResearchSat flight enclosure photographed on a dark background", pos: "50% 50%"
  },
  {
    date: "Aug 2027", name: "ISS mission", type: "International Space Station (in preparation)",
    focus: "Digital twin, bubble behaviour, melanoma and breast-cancer cells",
    outcome: "4U of research capacity on our 6U platform; includes a 30-day cell study"
  }
];

const MISSION_STEPS: [string, string][] = [
  ["Design review", "Hypothesis, conditions, controls and analytics agreed."],
  ["Sample preparation and stability testing", "Proves the sample survives the hold times before launch and after return."],
  ["Integration", "Samples loaded into ADI-Lab units; ground-control units loaded at the same time."],
  ["Flight", "Autonomous run in microgravity, with data logged."],
  ["Return and recovery", "Samples recovered and shipped under controlled conditions."],
  ["Analysis", "Flight vs. ground comparison and the Gate 3 recommendation."]
];

export default function ADILabPage() {
  return (
    <div className="page-enter">
      <JsonLd
        data={serviceSchema(
          "ADI-Lab",
          "ResearchSat’s autonomous orbital experiment platform, flying experiments on sub-orbital and ISS missions with matched ground controls.",
          "/adi-lab"
        )}
      />
      <Masthead
        kicker="Orbital stage · ISS mission, August 2027"
        title="Real microgravity, matched to your ground data."
        titleWidth="16ch"
        lede="ADI-Lab is ResearchSat’s autonomous experiment platform. It flies the conditions that passed the MagRise screen, alongside identical ground controls, so the orbital result can be read with confidence."
        image="/images/site/researchsat-payload-electronics-monochrome.webp"
        alt="ADI-Lab payload electronics photographed in monochrome"
        caption="ADI-Lab payload electronics, built in Adelaide"
      >
        <div className="hero-ctas">
          <Link className="btn btn--primary" href="/contact">Reserve payload space</Link>
          <a className="btn btn--ghost" href="#heritage">See flight heritage ↓</a>
        </div>
      </Masthead>

      <SectionPlain rule>
        <div className="gutter">
          <div className="gutter-label"><span className="num">Choice</span>Two ways to fly</div>
          <div>
            <h2 className="mb-4">Match the flight to the speed of your process</h2>
            <div className="tiles mb-4">
              <div className="tile">
                <div className="media-frame" style={{ aspectRatio: "16 / 9" }}>
                  <Image src="/images/site/sounding-rocket-launch-snow-landscape.jpg" alt="A sounding rocket climbing over a snow-covered launch range" fill sizes="(min-width: 640px) 40vw, 100vw" style={{ objectFit: "cover", objectPosition: "50% 30%" }} />
                </div>
                <p className="tile-meta">About 6 minutes of microgravity</p>
                <h3>Sub-orbital</h3>
                <p>A sounding rocket from Esrange Space Center, Sweden. Fast physics, hardware qualification and pathfinder runs.</p>
              </div>
              <div className="tile">
                <div className="media-frame" style={{ aspectRatio: "16 / 9" }}>
                  <Image src="/images/generated/gen-earth-horizon-dawn.jpg" alt="Earth’s horizon from low Earth orbit (illustration)" fill sizes="(min-width: 640px) 40vw, 100vw" style={{ objectFit: "cover" }} />
                </div>
                <p className="tile-meta">Weeks to months in orbit</p>
                <h3>International Space Station</h3>
                <p>Slow processes that need time in orbit: crystal growth, colloid ageing, cell and tissue culture, solidification.</p>
              </div>
            </div>
            <div className="tbl-wrap">
              <table className="tbl">
                <thead><tr><th></th><th>Sub-orbital</th><th>ISS</th></tr></thead>
                <tbody>
                  <tr><td><strong>Microgravity time</strong></td><td>About 6 minutes</td><td>Weeks to months; the first cell study on our August 2027 mission runs for 30 days</td></tr>
                  <tr><td><strong>Best for</strong></td><td>Fast events: nucleation onset, mixing, fluid and interface behaviour, hardware qualification</td><td>Slow processes: crystal growth, colloid ageing, cell and tissue culture, solidification</td></tr>
                  <tr><td><strong>Turnaround</strong></td><td>Shorter; the payload is recovered by helicopter soon after landing</td><td>Longer; set by the cargo mission schedule</td></tr>
                  <tr><td><strong>Typical use</strong></td><td>Pathfinder before an ISS mission</td><td>Decision-grade orbital dataset</td></tr>
                </tbody>
              </table>
            </div>
            <p className="body measure mt-4">
              Most crystallisation and cell programs need the ISS. Sub-orbital flights are best for qualifying hardware and studying fast physics, and they cost less. We will recommend the one that fits your question, not the one with the next open slot.
            </p>
          </div>
        </div>
      </SectionPlain>

      <SectionPlain band>
        <div className="gutter">
          <div className="gutter-label"><span className="num">Capability</span>What it does</div>
          <div>
            <h2 className="mb-4" style={{ maxWidth: "22ch" }}>Built for experiments that have to be repeatable</h2>
            <Media
              image="/images/site/researchsat-payload-exploded-view-drawing.webp"
              alt="Exploded-view drawing of the ADI-Lab payload showing its stacked modules"
              caption="ADI-Lab payload, exploded view: experiment cassettes, electronics and enclosure."
              ratio="3 / 2"
              contain
            >
            <div className="numlist">
              {[
                ["Autonomous operation", "Activation, temperature control and timed steps run without crew handling. ADI-Alpha formed double emulsions in its microfluidic channels unattended.", false],
                ["Sealed sample containment", "Samples fly sealed and come back under chain-of-custody records.", false],
                ["On-orbit data capture", "Imaging, an electronic sensor suite and data acquisition on board.", false],
                ["Matched ground controls", "Run in parallel on identical hardware, on the same timeline.", false],
                ["Post-flight analysis", "With partner laboratories, including RMIT University (published in npj Microgravity, 2025).", false]
              ].map(([t, d, tbc], i) => (
                <div className="numrow" key={t as string}>
                  <div className="n">{String(i + 1).padStart(2, "0")}</div>
                  <div>
                    <div className="t">{t as string} {tbc ? <Tbc>confirm</Tbc> : null}</div>
                    <div className="d">{d as string}</div>
                  </div>
                </div>
              ))}
            </div>
            </Media>
          </div>
        </div>
      </SectionPlain>

      <SectionPlain>
        <div className="gutter">
          <div className="gutter-label"><span className="num">Spec</span>Payload</div>
          <div>
            <div className="row-between mb-4">
              <h2>Specifications</h2>
              <span className="chip chip--red">To confirm before launch</span>
            </div>
            <Media
              flip
              image="/images/site/researchsat-payload-enclosure-cad-section.jpeg"
              alt="CAD section through the ADI-Lab payload enclosure"
              caption="Enclosure section, CAD."
              ratio="1 / 1"
              contain
            >
            <SpecTable rows={[
              ["Payload form factor", "CubeSat format. ADI-Alpha: 10 × 10 × 10 cm, under 1 kg"],
              ["Experiment units per payload", "confirm value", true],
              ["Sample volume per unit", "confirm value", true],
              ["Temperature control range", "confirm value", true],
              ["Pre-launch hold and late-load", "confirm value", true],
              ["Return conditions", "Chain-of-custody return. Sub-orbital: hand-back on the day of flight"],
              ["On-orbit sensing", "Camera imaging, electronic sensor suite and data acquisition"]
            ]} />
            </Media>
          </div>
        </div>
      </SectionPlain>

      <SectionPlain band>
        <div className="gutter">
          <div className="gutter-label"><span className="num">Sequence</span>Mission timeline</div>
          <div>
            <h2 className="mb-4">From design review to decision</h2>
            <div style={{ borderTop: "1px solid var(--ink)" }}>
              {MISSION_STEPS.map(([t, d], i) => (
                <div key={t} style={{ display: "grid", gridTemplateColumns: "2.4rem minmax(0,1fr)", gap: "1rem", padding: "1.05rem 0", borderBottom: "1px solid var(--rule-soft)" }}>
                  <span className="mono" style={{ fontSize: "0.65rem", color: "var(--slate)", paddingTop: "0.28rem" }}>{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <div style={{ fontFamily: "var(--serif)", fontSize: "1.1rem", marginBottom: "0.2rem" }}>{t}</div>
                    <div style={{ fontSize: "0.9rem", color: "var(--ink-70)", lineHeight: 1.55 }}>{d}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </SectionPlain>

      <SectionPlain>
        <div className="row-between mb-4" style={{ alignItems: "flex-end" }}>
          <h2 style={{ maxWidth: "20ch" }}>Designed, built and integrated in Adelaide</h2>
        </div>
        <div className="gallery">
          <Plate image="/images/site/researchsat-payload-blue-carrier.jpeg" alt="ADI-Lab payload seated in its blue flight carrier" caption="Payload in its flight carrier" ratio="3 / 4" sizes="(min-width: 900px) 40vw, 50vw" />
          <Plate image="/images/site/researchsat-numedico-payload-enclosure.webp" alt="Payload enclosure built for the Numedico-funded mission" caption="Flight enclosure" ratio="1 / 1" sizes="(min-width: 900px) 20vw, 50vw" />
          <Plate image="/images/site/researchsat-dual-camera-sensor-module.jpeg" alt="Dual camera sensor module for on-orbit imaging" caption="Dual-camera sensor module" ratio="1 / 1" sizes="(min-width: 900px) 20vw, 50vw" />
          <Plate image="/images/site/researchsat-payload-components-layout.jpeg" alt="ADI-Lab payload components laid out before integration" caption="Components before integration" ratio="1 / 1" sizes="(min-width: 900px) 20vw, 50vw" />
          <Plate image="/images/site/researchsat-payload-enclosure-dark-square.jpeg" alt="Closed ADI-Lab payload enclosure photographed on black" caption="Closed enclosure" ratio="1 / 1" sizes="(min-width: 900px) 20vw, 50vw" />
        </div>
      </SectionPlain>

      <SectionPlain id="heritage" band>
        <div className="gutter">
          <div className="gutter-label"><span className="num">Heritage</span>Missions</div>
          <div>
            <h2 className="mb-2">Flown, recovered, analysed</h2>
            <p className="body measure mb-4" style={{ fontSize: "0.95rem" }}>
              Four flights since 2022, each one adding to the hardware we fly today. Next is the International Space Station.
            </p>
            <div className="tbl-wrap">
              <table className="tbl">
                <thead><tr><th>Date</th><th>Mission</th><th>Payload focus</th><th>Outcome</th></tr></thead>
                <tbody>
                  {HERITAGE.map((m) => (
                    <tr key={m.name}>
                      <td className="num-cell">{m.date}</td>
                      <td>{m.name}<br /><span style={{ fontSize: "0.82rem", color: "var(--slate)" }}>{m.type}</span></td>
                      <td>{m.focus}</td>
                      <td>{m.outcome}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="tiles tiles--4 mt-5">
              {HERITAGE.filter((m) => m.img).map((m) => (
                <div className="tile" key={m.name}>
                  <div className="media-frame">
                    <Image src={m.img as string} alt={m.alt as string} fill sizes="(min-width: 1100px) 22vw, (min-width: 640px) 45vw, 100vw" style={{ objectFit: "cover", objectPosition: m.pos ?? "50% 50%" }} />
                  </div>
                  <p className="tile-meta">{m.date}</p>
                  <h3>{m.name}</h3>
                  <p>{m.short}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </SectionPlain>

      <SectionPlain tight>
        <div className="gutter">
          <div className="gutter-label"><span className="num">Booking</span>ISS, August 2027</div>
          <div>
            <h2 className="mb-3" style={{ maxWidth: "20ch" }}>Space on the 2027 ISS mission is limited</h2>
            <p className="body measure mb-3">
              Our ISS mission is targeting August 2027, with 4U of research capacity on our 6U platform. Experiments already booked include a digital-twin study funded through the South Australian Space Industry Centre, a bubble-behaviour experiment with Onnes Aerospace and a 30-day melanoma and breast-cancer cell study. Teams with MagRise data can move straight to flight design. Teams without it can run a fast MagRise screen to confirm the conditions worth flying.
            </p>
            <p style={{ fontSize: "0.82rem", color: "var(--slate)", maxWidth: "52ch" }}>
              Allocation is confirmed once the design review is signed off and a payload agreement is in place.
            </p>
            <div className="hero-ctas">
              <Link className="btn btn--primary" href="/contact">Reserve payload space</Link>
            </div>
          </div>
        </div>
      </SectionPlain>

      <CTABand line="The flight is the expensive part. Let’s make sure it answers your question." button="Reserve payload space" />
    </div>
  );
}
