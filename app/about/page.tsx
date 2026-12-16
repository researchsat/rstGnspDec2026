import type { Metadata } from "next";
import Image from "next/image";
import { SectionPlain } from "@/components/Section";
import { CTABand } from "@/components/CTABand";
import { Masthead } from "@/components/Masthead";
import { Media, Plate } from "@/components/Media";
import { PartnerBand } from "@/components/PartnerWall";
import { CONTACT } from "@/lib/data";
import { pageMeta } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = pageMeta(
  "about",
  "ResearchSat is an Adelaide-based microgravity CRO/CDMO helping pharma, biotech and materials teams find out whether gravity is shaping their process — and what to do about it.",
  "/about"
);

const TEAM: { name: string; role: string; bio: string; img: string }[] = [
  {
    name: "RaviTeja Duggineni",
    role: "Founder and CEO",
    bio: "Aerospace engineer and PhD candidate at the University of Adelaide researching microgravity solidification of metallic alloys and in-space manufacturing.",
    img: "/images/site/researchsat-raviteja-duggineni-portrait.webp"
  },
  {
    name: "Jibin Jeffrey Dhanaraj",
    role: "Co-founder and CTO",
    bio: "Leads ADI-Lab payload engineering and flight operations.",
    img: "/images/site/researchsat-jibin-jeffrey-portrait.webp"
  },
  {
    name: "Lakshmi Kusumasanthi Pilla",
    role: "Systems Analyst",
    bio: "Systems Analyst supporting ResearchSat’s engineering systems, cross-functional coordination and day-to-day company operations.",
    img: "/images/team/researchsat-santhi-portrait.png"
  }
];

const ADVISORS: { name: string; role: string; img: string }[] = [
  { name: "Neville Calvert", role: "Corporate Advisor", img: "/images/team/researchsat-neville-calvert-portrait.png" },
  { name: "Dr Adeel Nasir", role: "Space Biology Advisor", img: "/images/team/researchsat-adeel-portrait.png" },
  { name: "Suresh Poosala", role: "Drug Formulation Expert", img: "/images/team/researchsat-suresh-portrait.png" },
  { name: "Dr Amit Rana", role: "Board Advisor and Mentor", img: "/images/team/researchsat-amit-portrait.jpg" }
];

const PUBLICATIONS = [
  { date: "October 2025", journal: "npj Microgravity", note: "With RMIT University", doi: "10.1038/s41526-025-00526-4" },
  { date: "April 2025", journal: "Frontiers in Space Technologies", note: "Peer-reviewed article", doi: "10.3389/frspt.2025.1553854" }
];

const MILESTONES: [string, string][] = [
  ["2018", "ResearchSat founded in Adelaide, starting out in UniSA’s Innovation & Collaboration Centre"],
  ["2022", "UDAAN atmospheric balloon flight carries yeast to 25 km (February); ADI-Alpha suborbital rocket payload flies from Esrange, Sweden (November)"],
  ["2024", "ResearchSat and RMIT University participate in DLR’s MAPHEUS-14 suborbital campaign from Esrange (February)"],
  ["2025", "Suborbital biology results published with RMIT University in npj Microgravity (October)"],
  ["2026", "External materials coating panel with Ablano and ImplementSpace flies on SSC’s SubOrbital Express 5 (May)"],
  ["2027", "Planned ISS mission targeting August, including ADI-CellVoyage biological flights"]
];

export default function AboutPage() {
  return (
    <div className="page-enter">
      <JsonLd data={breadcrumbSchema([["Home", "/"], ["About", "/about"]])} />
      <Masthead
        kicker="Adelaide, South Australia · since 2018"
        title="We treat gravity as a variable, not a backdrop."
        lede="ResearchSat helps pharma, biotech and materials teams find out whether gravity is shaping their process, and what to do about it."
        image="/images/site/australian-space-exhibition-group-photo.webp"
        alt="The ResearchSat team at an Australian space industry exhibition"
        caption="The ResearchSat team"
        focus="55% 35%"
      />

      <SectionPlain>
        <Media
          image="/images/site/researchsat-payload-blue-carrier.jpeg"
          alt="An ADI-Lab payload seated in its blue flight carrier"
          caption="An ADI-Lab payload in its flight carrier."
          ratio="4 / 5"
          focus="50% 55%"
        >
          <h2 style={{ maxWidth: "16ch" }}>Why we built a staged model</h2>
          <p className="body measure" style={{ fontSize: "1.04rem" }}>
            ResearchSat started with a simple observation: microgravity research has a 30-year record of useful results, but most companies cannot tell whether it applies to them, and the industry has mostly sold flights rather than answers.
          </p>
          <p className="body measure mt-3">
            We built a staged model, ground screening first and orbit second, so clients can reach a decision at the lowest cost that will support it. The company was founded in 2018 and grew out of the University of South Australia’s Innovation &amp; Collaboration Centre, where the team built its first CubeSat payload.
          </p>
          <dl className="facts mt-4">
            <div><dt>Founded</dt><dd>2018, Adelaide</dd></div>
            <div><dt>Flight heritage</dt><dd>Atmospheric balloon flight (UDAAN) and three suborbital rocket campaigns since 2022</dd></div>
            <div><dt>Next</dt><dd>ISS mission, August 2027</dd></div>
          </dl>
        </Media>
      </SectionPlain>

      <SectionPlain band>
        <h2 className="mb-4">What we believe</h2>
        <div className="grid-3" style={{ borderTop: "1px solid var(--ink)", gap: "0 2.5rem" }}>
          {[
            ["Evidence before excitement", "Every claim we make links to a source, and every program starts with a hypothesis."],
            ["Ground first", "If a cheaper test can answer the question, we run it first."],
            ["A clear “no” is a good result", "We are paid to help you decide, not to fly."]
          ].map(([t, d]) => (
            <div key={t} style={{ paddingTop: "1.2rem" }}>
              <h3 style={{ fontSize: "1.3rem", margin: "0 0 0.55rem" }}>{t}</h3>
              <p style={{ fontSize: "0.94rem", color: "var(--ink-70)", lineHeight: 1.6, margin: 0 }}>{d}</p>
            </div>
          ))}
        </div>
      </SectionPlain>

      <SectionPlain>
        <div className="row-between mb-4">
          <h2>Who you will work with</h2>
        </div>
        <div className="people people--3">
          {TEAM.map((p) => (
            <div className="person" key={p.name}>
              <div className="media-frame">
                <Image src={p.img} alt={"Portrait of " + p.name} fill sizes="(min-width: 1100px) 30vw, (min-width: 700px) 45vw, 100vw" style={{ objectFit: "cover", objectPosition: "50% 25%" }} />
              </div>
              <h3>{p.name}</h3>
              <p className="person-role">{p.role}</p>
              {p.bio ? <p>{p.bio}</p> : null}
            </div>
          ))}
        </div>

        <div className="mt-5" style={{ borderTop: "1px solid var(--rule)", paddingTop: "2rem" }}>
          <h3 className="mb-3" style={{ fontSize: "1.3rem" }}>Advisors</h3>
          <div className="advisors">
            {ADVISORS.map((a) => (
              <div className="advisor" key={a.name}>
                <div className="advisor-img">
                  <Image src={a.img} alt={"Portrait of " + a.name} fill sizes="72px" />
                </div>
                <div>
                  <div className="advisor-name">{a.name}</div>
                  <div className="advisor-role">{a.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </SectionPlain>

      <SectionPlain band>
        <h2 className="mb-4" style={{ maxWidth: "22ch" }}>Inside the workshop</h2>
        <div className="gallery">
          <Plate image="/images/site/researchsat-team-group-photo.webp" alt="The ResearchSat team together in the lab" caption="The team in the lab" ratio="3 / 4" sizes="(min-width: 900px) 40vw, 50vw" />
          <Plate image="/images/site/researchsat-electronics-integration-workbench.webp" alt="Payload electronics being integrated at a workbench" caption="Electronics integration" ratio="1 / 1" sizes="(min-width: 900px) 20vw, 50vw" />
          <Plate image="/images/site/researchsat-payload-assembly-gloved-hands.webp" alt="Gloved hands assembling a payload" caption="Clean assembly" ratio="1 / 1" sizes="(min-width: 900px) 20vw, 50vw" />
          <Plate image="/images/site/researchsat-camera-module-electronics.webp" alt="Camera module electronics on the bench" caption="Imaging electronics" ratio="1 / 1" sizes="(min-width: 900px) 20vw, 50vw" />
          <Plate image="/images/site/researchsat-microfluidic-chip-assembly.webp" alt="Microfluidic chip assembly" caption="Microfluidic chip" ratio="1 / 1" sizes="(min-width: 900px) 20vw, 50vw" />
        </div>
      </SectionPlain>

      <PartnerBand lede="The agencies, universities and companies we have built, flown and published with." />

      <SectionPlain>
        <div className="split">
          <div>
            <h2 className="mb-3">Published research</h2>
            <p className="body measure">Our flight and ground work is peer reviewed and published with our university partners.</p>
          </div>
          <ul className="pubs">
            {PUBLICATIONS.map((p) => (
              <li key={p.doi}>
                <span className="pubs-date">{p.date}</span>
                <span className="pubs-j">{p.journal}</span>
                <span className="pubs-note">{p.note}</span>
                <a href={"https://doi.org/" + p.doi} target="_blank" rel="noopener noreferrer">doi.org/{p.doi} <span aria-hidden="true">↗</span></a>
              </li>
            ))}
          </ul>
        </div>
      </SectionPlain>

      <SectionPlain band>
        <div className="split">
          <div>
            <h2 className="mb-3">Why Adelaide</h2>
            <p className="body">
              Adelaide is home to the Australian Space Agency and a growing space and life-sciences precinct. It is also where the glass preforms for the first commercial-length optical fibre drawn in space were made, at the University of Adelaide.
            </p>
            <p className="body mt-3">
              Being here puts us close to the people and facilities that make staged microgravity programs work. You will find us at {CONTACT.street} in the Adelaide city centre.
            </p>
            <p className="body mt-3">
              Eligible Australian and collaborating R&amp;D programmes can also offset qualifying research expenditure through the Federal R&amp;D Tax Incentive, the Industry Growth Program, and South Australian Space Industry Centre grants.
            </p>
          </div>
          <div>
            <h3 className="mb-2" style={{ fontSize: "1.2rem" }}>Milestones</h3>
            <ol className="milestones">
              {MILESTONES.map(([y, d]) => (
                <li key={y}>
                  <span className="mono">{y}</span>
                  <span>{d}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </SectionPlain>

      <CTABand line="Want to work with us or join us?" button="Get in touch" />
    </div>
  );
}
