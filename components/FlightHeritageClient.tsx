"use client";

import { useRef, useState } from "react";
import type { FormEvent, KeyboardEvent, ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { Masthead } from "@/components/Masthead";
import { SectionPlain } from "@/components/Section";
import { Plate } from "@/components/Media";
import { Honesty } from "@/components/Honesty";
import { CONTACT } from "@/lib/data";

type MissionId = "alpha" | "mapheus" | "ablano";

type Mission = {
  id: MissionId;
  year: string;
  tabLabel: string;
  category: string;
  cardTitle: string;
  cardSummary: string;
  dateISO: string;
  dateLabel: string;
  image: string;
  cardAlt: string;
  detailAlt: string;
  caption: string;
  pos?: string;
  flightData: [string, string][];
  status: string;
  headline: string;
  lead: string;
  story: { heading: string; body: ReactNode }[];
  detailsSummary: string;
  detailsBody: string;
  links: { label: string; href: string }[];
};

const MISSIONS: Mission[] = [
  {
    id: "alpha",
    year: "2022",
    tabLabel: "ADI-Alpha",
    category: "Biology & pharmaceutical research",
    cardTitle: "ADI-Alpha",
    cardSummary: "Our first suborbital payload, carrying pharmaceutical and biological experiments.",
    dateISO: "2022-11-23",
    dateLabel: "23 November 2022",
    image: "/images/site/adi-alpha-lab-preparation.jpg",
    cardAlt: "Laboratory preparation with the ADI-Alpha payload",
    detailAlt: "Researchers preparing samples alongside the ADI-Alpha payload in the laboratory",
    caption: "Laboratory preparation with ADI-Alpha · Photograph published by Lot Fourteen",
    pos: "50% 25%",
    flightData: [
      ["Flight", "SubOrbital Express 3"],
      ["Apogee", "~260 km"],
      ["Microgravity", "~6 minutes"],
      ["Launch", "23 Nov 2022"]
    ],
    status: "Flight completed · Associated research published",
    headline: "A small payload. A first step into space.",
    lead: "ADI-Alpha brought pharmaceutical and biological experiments into a short-duration suborbital flight environment.",
    story: [
      {
        heading: "The objective",
        body: "Develop a compact experimental payload for pharmaceutical and biological research, and investigate biological responses to the conditions of a suborbital flight."
      },
      {
        heading: "ResearchSat’s contribution",
        body: "ResearchSat designed and built the CubeSat-format payload. The work included a drug microencapsulation experiment for Numedico and biological research with RMIT University."
      },
      {
        heading: "What came back",
        body: (
          <>
            The payload returned to Earth for post-flight study. Associated work on <em>Bacillus subtilis</em> was published in <em>npj Microgravity</em> in October 2025.
          </>
        )
      }
    ],
    detailsSummary: "Flight context and collaborators",
    detailsBody:
      "The approximately 10 × 10 × 10 cm payload weighed under 1 kg. It flew aboard SSC’s SubOrbital Express 3 from Esrange Space Center. Named collaborators include Numedico and RMIT University. The associated biology paper examines the combined acceleration, microgravity and deceleration environment of suborbital flight.",
    links: [
      {
        label: "Read the mission account",
        href: "https://lotfourteen.com.au/news/space-medtech-startup-takes-clinical-research-to-new-heights-to-improve-human-health-on-earthand-beyond/"
      },
      {
        label: "Read the published research",
        href: "https://doi.org/10.1038/s41526-025-00526-4"
      }
    ]
  },
  {
    id: "mapheus",
    year: "2024",
    tabLabel: "MAPHEUS-14",
    category: "Follow-on suborbital campaign",
    cardTitle: "MAPHEUS-14",
    cardSummary: "ResearchSat participation in a shared international research flight operated by DLR.",
    dateISO: "2024-02-27",
    dateLabel: "27 February 2024",
    image: "/images/site/mapheus-14-launch-esrange.jpg",
    cardAlt: "MAPHEUS-14 launching through mist at Esrange",
    detailAlt: "The MAPHEUS-14 sounding rocket ascending above the mist at Esrange",
    caption: "MAPHEUS-14 launch · Photograph: SSC, via DLR",
    pos: "50% 45%",
    flightData: [
      ["Flight", "MAPHEUS-14"],
      ["Apogee", "265 km"],
      ["Microgravity", "~6.5 minutes"],
      ["Launch", "27 Feb 2024"]
    ],
    status: "Flight completed · Operator record available",
    headline: "Returning to flight. Building experience.",
    lead: "ResearchSat participated in MAPHEUS-14, an international research campaign launched from Esrange and operated by the German Aerospace Center.",
    story: [
      {
        heading: "The campaign",
        body: "The flight carried 14 experiments from an international group of research organisations. ResearchSat and RMIT University are named among the participants in DLR’s mission record."
      },
      {
        heading: "The flight environment",
        body: "The sounding rocket reached 265 km and provided approximately six and a half minutes of microgravity for its scientific payload."
      },
      {
        heading: "Recovery and evidence",
        body: "DLR reported that all 14 experiments were safely recovered. Its campaign account provides an independent record of the flight, recovery and participating organisations."
      }
    ],
    detailsSummary: "Operator and integration context",
    detailsBody:
      "DLR operated MAPHEUS-14 from SSC’s Esrange launch site. The flight included an SSC-managed shared module for CubeSat-scale experiments. These are campaign-level details; individual experiment performance should be assessed from its own records.",
    links: [
      {
        label: "Read DLR’s mission record",
        href: "https://www.dlr.de/en/latest/news/2024/four-hundred-kilograms-of-research-in-microgravity"
      }
    ]
  },
  {
    id: "ablano",
    year: "2026",
    tabLabel: "Ablano",
    category: "External materials exposure",
    cardTitle: "ResearchSat × Ablano",
    cardSummary: "A solid-lubricant coating panel mounted directly on the rocket hull.",
    dateISO: "2026-05-31",
    dateLabel: "31 May 2026",
    image: "/images/site/suborbital-express-5-launch.webp",
    cardAlt: "SubOrbital Express 5 launching with the ResearchSat–Ablano external materials experiment",
    detailAlt: "SubOrbital Express 5 lifting off from Esrange on 31 May 2026",
    caption: "Carrier launch for the external coating experiment · Photograph: SSC Space",
    pos: "50% 45%",
    flightData: [
      ["Carrier flight", "SubOrbital Express 5"],
      ["Carrier apogee", "~260 km"],
      ["Experiment location", "External rocket hull"],
      ["Launch", "31 May 2026"]
    ],
    status: "Flight completed · Panel recovered",
    headline: "On the outside. Exposed to the flight.",
    lead: "An external rocket panel carried Ablano’s h-BN / BNNO solid-lubricant coating system through a real suborbital flight.",
    story: [
      {
        heading: "The objective",
        body: "Expose the coating system to the combined conditions encountered on the rocket exterior, supporting subsequent examination of the recovered material."
      },
      {
        heading: "ResearchSat’s contribution",
        body: "ResearchSat delivered the mission with Ablano and ImplementSpace, with flight access facilitated by SSC Space. The coated panel was integrated directly onto the rocket hull."
      },
      {
        heading: "What came back",
        body: "The panel was recovered after flight. ResearchSat’s public mission update announced the start of analysis; quantified coating performance requires the post-flight findings."
      }
    ],
    detailsSummary: "Why the exposure conditions matter",
    detailsBody:
      "The panel encountered combined mechanical, aerodynamic, thermal, vacuum and contamination-related effects. This was an external exposure experiment. Carrier altitude and microgravity duration do not describe a uniform exposure at the panel, and the flight alone does not establish a lifetime or qualification rating for the coating.",
    links: [
      {
        label: "Read ResearchSat’s mission update",
        href: "https://www.linkedin.com/posts/researchsat_spacerobotics-materialscience-spaceheritage-activity-7481324546432593921-qHqd"
      },
      {
        label: "Read SSC’s flight record",
        href: "https://sscspace.com/news/twelve-experiments-launched-to-space-from-esrange/"
      }
    ]
  }
];

const CAPABILITIES = [
  {
    title: "Experimental payloads",
    description: "Compact hardware developed around a defined experiment, its samples and its operating sequence.",
    image: "/images/site/researchsat-payload-assembly-gloved-hands.webp",
    alt: "Gloved hands assembling a ResearchSat payload in the laboratory",
    meta: "Hardware"
  },
  {
    title: "Flight integration",
    description: "Experience working within shared flight campaigns and coordinating the experiment with flight partners.",
    image: "/images/site/researchsat-payload-integration-test-bench.webp",
    alt: "ResearchSat payload integration and test bench setup",
    meta: "Integration"
  },
  {
    title: "Evidence after flight",
    description: "Recovered hardware and samples provide the basis for post-flight examination and research reporting.",
    image: "/images/site/space-omics-data-analysis-dashboard.jpeg",
    alt: "Post-flight data analysis comparing flight samples against ground controls",
    meta: "Analysis"
  }
];

const EXPERIMENT_AREAS = [
  "Biology & life sciences",
  "Materials & coatings",
  "Hardware & technology validation",
  "Software & computing",
  "Other research"
];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function FlightHeritageClient() {
  const [activeId, setActiveId] = useState<MissionId>("alpha");
  const tabRefs = useRef<Record<MissionId, HTMLButtonElement | null>>({
    alpha: null,
    mapheus: null,
    ablano: null
  });

  const [name, setName] = useState("");
  const [organisation, setOrganisation] = useState("");
  const [email, setEmail] = useState("");
  const [area, setArea] = useState(EXPERIMENT_AREAS[0]);
  const [experiment, setExperiment] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [draft, setDraft] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const activeMission = MISSIONS.find((m) => m.id === activeId) ?? MISSIONS[0];

  const selectMission = (id: MissionId, scrollToDetail = false) => {
    setActiveId(id);
    if (scrollToDetail) {
      document.getElementById("mission-detail")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const onTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    let nextIdx: number | null = null;
    if (e.key === "ArrowRight") nextIdx = (idx + 1) % MISSIONS.length;
    else if (e.key === "ArrowLeft") nextIdx = (idx - 1 + MISSIONS.length) % MISSIONS.length;
    else if (e.key === "Home") nextIdx = 0;
    else if (e.key === "End") nextIdx = MISSIONS.length - 1;
    if (nextIdx !== null) {
      e.preventDefault();
      const target = MISSIONS[nextIdx];
      setActiveId(target.id);
      tabRefs.current[target.id]?.focus();
    }
  };

  const handleEnquirySubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (!name.trim()) nextErrors.name = "Please add your name.";
    if (!organisation.trim()) nextErrors.organisation = "Please add your organisation.";
    if (!EMAIL_RE.test(email.trim())) nextErrors.email = "Please check this email address.";
    if (!experiment.trim()) nextErrors.experiment = "Please briefly describe what you would like to test.";
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      const first = document.querySelector<HTMLElement>('#enquire-heritage [aria-invalid="true"]');
      first?.focus();
      return;
    }

    const lines = [
      `Name: ${name.trim()}`,
      `Organisation: ${organisation.trim()}`,
      `Email: ${email.trim()}`,
      `Experiment area: ${area}`,
      "",
      "What we would like to test:",
      experiment.trim()
    ];
    setDraft(lines.join("\n"));
    setCopied(false);
  };

  const mailtoUrl = draft
    ? `mailto:${CONTACT.email}?subject=${encodeURIComponent(`Flight enquiry: ${organisation.trim()}`)}&body=${encodeURIComponent(draft)}`
    : `mailto:${CONTACT.email}`;

  const copyDraft = async () => {
    if (!draft) return;
    try {
      await navigator.clipboard.writeText(draft);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="page-enter">
      <Masthead
        kicker="ResearchSat · Flight heritage"
        title={
          <>
            Experience earned. <span className="hl">Above Earth.</span>
          </>
        }
        titleWidth="15ch"
        lede="Three suborbital missions. From biological experiments to exposed materials, our experience is built through flight."
        image="/images/site/suborbital-express-5-launch.webp"
        alt="SubOrbital Express 5 lifting off above the forest at Esrange on 31 May 2026"
        caption="Latest flight · 31 May 2026 · SubOrbital Express 5, Esrange, Sweden · Launch photograph: SSC Space"
        focus="50% 45%"
      >
        <div className="hero-ctas">
          <a className="btn btn--primary" href="#missions">
            Explore our missions
          </a>
          <a className="btn btn--ghost" href="#enquire-heritage">
            Plan your experiment
          </a>
        </div>
        <p className="hero-proof">Developed in Australia · Flown from Sweden</p>
      </Masthead>

      <section className="stat-strip" aria-label="Flight heritage at a glance">
        <div className="wrap">
          <div className="stat-strip-grid">
            <div className="stat-strip-item">
              <span className="stat-strip-k">Suborbital record</span>
              <strong className="stat-strip-v">3</strong>
              <span className="stat-strip-s">Completed suborbital campaigns</span>
            </div>
            <div className="stat-strip-item">
              <span className="stat-strip-k">Flight history</span>
              <strong className="stat-strip-v">2022–2026</strong>
              <span className="stat-strip-s">Successive sounding rocket flights</span>
            </div>
            <div className="stat-strip-item">
              <span className="stat-strip-k">Launch site</span>
              <strong className="stat-strip-v">Esrange</strong>
              <span className="stat-strip-s">Kiruna, Sweden</span>
            </div>
            <div className="stat-strip-item">
              <span className="stat-strip-k">Domains</span>
              <strong className="stat-strip-v">Science + engineering</strong>
              <span className="stat-strip-s">Biology, technology and materials</span>
            </div>
          </div>
        </div>
      </section>

      <SectionPlain id="missions">
        <div className="gutter">
          <div className="gutter-label">
            <span className="num">01</span>Our flight record
          </div>
          <div>
            <div className="row-between mb-4" style={{ alignItems: "flex-end" }}>
              <h2 style={{ maxWidth: "18ch" }}>Three missions. Each with a purpose.</h2>
              <p className="body measure-tight" style={{ margin: 0 }}>
                Explore the experiments, the flight environments and the evidence behind our experience. Preceded by the UDAAN atmospheric balloon flight (Feb 2022, 25 km) that validated our initial payload design.
              </p>
            </div>
            <div className="tiles tiles--3">
              {MISSIONS.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  className="tile ed-tile-btn"
                  onClick={() => selectMission(m.id, true)}
                  aria-controls="mission-detail"
                >
                  <div className="media-frame">
                    <Image
                      src={m.image}
                      alt={m.cardAlt}
                      fill
                      sizes="(min-width: 1100px) 28vw, (min-width: 640px) 45vw, 100vw"
                      style={{ objectFit: "cover", objectPosition: m.pos ?? "center" }}
                    />
                  </div>
                  <p className="tile-meta">
                    {m.year} · {m.category}
                  </p>
                  <h3>{m.cardTitle}</h3>
                  <p>{m.cardSummary}</p>
                  <div className="row-between mt-2" style={{ width: "100%", paddingTop: "0.65rem", borderTop: "1px solid var(--rule-soft)" }}>
                    <time className="mono" style={{ fontSize: "0.68rem", color: "var(--slate)" }} dateTime={m.dateISO}>
                      {m.dateLabel}
                    </time>
                    <span className="link-arrow" style={{ fontSize: "0.82rem" }}>
                      Explore mission <span className="arw" aria-hidden="true">→</span>
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </SectionPlain>

      <SectionPlain id="mission-detail" band>
        <div className="gutter">
          <div className="gutter-label">
            <span className="num">02</span>Inside the missions
          </div>
          <div>
            <div className="row-between mb-4" style={{ alignItems: "flex-end" }}>
              <h2 id="detail-title">From objective to flight.</h2>
              <div className="ed-tabs" role="tablist" aria-label="Select a mission">
                {MISSIONS.map((m, idx) => (
                  <button
                    key={m.id}
                    ref={(el) => {
                      tabRefs.current[m.id] = el;
                    }}
                    type="button"
                    role="tab"
                    id={`tab-${m.id}`}
                    aria-controls={`panel-${m.id}`}
                    aria-selected={activeId === m.id}
                    tabIndex={activeId === m.id ? 0 : -1}
                    className="ed-tab"
                    onClick={() => setActiveId(m.id)}
                    onKeyDown={(e) => onTabKeyDown(e, idx)}
                  >
                    <span>{m.year}</span>
                    <span className="ed-tab-sub">{m.tabLabel}</span>
                  </button>
                ))}
              </div>
            </div>

            <article
              className="split"
              id={`panel-${activeMission.id}`}
              role="tabpanel"
              aria-labelledby={`tab-${activeMission.id}`}
              tabIndex={0}
            >
              <div>
                <Plate
                  image={activeMission.image}
                  alt={activeMission.detailAlt}
                  caption={activeMission.caption}
                  ratio="4 / 3"
                  focus={activeMission.pos}
                  sizes="(min-width: 960px) 42vw, 100vw"
                />
                <dl className="facts mt-4">
                  {activeMission.flightData.map(([k, v]) => (
                    <div key={k}>
                      <dt>{k}</dt>
                      <dd>{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="stack">
                <div>
                  <span className="chip chip--teal">{activeMission.status}</span>
                </div>
                <h3 style={{ fontSize: "clamp(1.5rem, 2.5vw, 2rem)" }}>{activeMission.headline}</h3>
                <p className="lede" style={{ fontSize: "1.1rem" }}>
                  {activeMission.lead}
                </p>
                <div className="numlist mt-2">
                  {activeMission.story.map((item, idx) => (
                    <div className="numrow" key={item.heading}>
                      <div className="n">{String(idx + 1).padStart(2, "0")}</div>
                      <div>
                        <div className="t">{item.heading}</div>
                        <div className="d">{item.body}</div>
                      </div>
                    </div>
                  ))}
                </div>
                <details className="ed-details">
                  <summary>{activeMission.detailsSummary}</summary>
                  <div className="ed-details-body">
                    <p>{activeMission.detailsBody}</p>
                  </div>
                </details>
                <div className="row mt-2" style={{ gap: "1.25rem" }}>
                  {activeMission.links.map((l) => (
                    <a key={l.href} className="link-arrow" href={l.href} target="_blank" rel="noopener noreferrer">
                      {l.label} <span className="arw" aria-hidden="true">↗</span>
                    </a>
                  ))}
                </div>
              </div>
            </article>
          </div>
        </div>
      </SectionPlain>

      <SectionPlain id="science">
        <div className="gutter">
          <div className="gutter-label">
            <span className="num">03</span>Beyond the launch
          </div>
          <div className="split">
            <div>
              <h2 className="mb-3" style={{ maxWidth: "16ch" }}>
                The work continues back on Earth.
              </h2>
              <p className="body measure">
                Recovery, analysis and publication connect a flight to the research question that started it.
              </p>
              <div className="mt-4">
                <span className="chip chip--mint">npj Microgravity · Peer-reviewed research</span>
              </div>
            </div>
            <a
              className="ed-paper"
              href="https://doi.org/10.1038/s41526-025-00526-4"
              target="_blank"
              rel="noopener noreferrer"
            >
              <div className="ed-paper-top">
                <span>ResearchSat &amp; RMIT University</span>
                <time dateTime="2025-10-06">06 Oct 2025</time>
              </div>
              <h3>
                Effects of extreme acceleration, microgravity, and deceleration on <em>Bacillus subtilis</em> onboard a suborbital space flight
              </h3>
              <p>A published study examining biological responses to the combined conditions of suborbital flight.</p>
              <div className="ed-paper-bottom">
                <span>DOI: 10.1038/s41526-025-00526-4</span>
                <strong>Read the paper ↗</strong>
              </div>
            </a>
          </div>
        </div>
      </SectionPlain>

      <SectionPlain id="experience" band>
        <div className="gutter">
          <div className="gutter-label">
            <span className="num">04</span>Experience
          </div>
          <div>
            <div className="row-between mb-4" style={{ alignItems: "flex-end" }}>
              <h2 style={{ maxWidth: "20ch" }}>A research question needs a path to flight.</h2>
              <p className="body measure-tight" style={{ margin: 0 }}>
                Our campaigns connect experimental hardware, flight integration and the work that follows recovery.
              </p>
            </div>
            <div className="tiles tiles--3">
              {CAPABILITIES.map((cap) => (
                <div className="tile" key={cap.title}>
                  <div className="media-frame">
                    <Image
                      src={cap.image}
                      alt={cap.alt}
                      fill
                      sizes="(min-width: 1100px) 28vw, (min-width: 640px) 45vw, 100vw"
                      style={{ objectFit: "cover" }}
                    />
                  </div>
                  <p className="tile-meta">{cap.meta}</p>
                  <h3>{cap.title}</h3>
                  <p>{cap.description}</p>
                </div>
              ))}
            </div>
            <div className="mt-5">
              <Honesty kicker="Scope of heritage" title="Each mission is assessed on its own record">
                Each mission has its own objectives and exposure conditions. Scientific findings and technology readiness are assessed for the specific experiment.
              </Honesty>
            </div>
          </div>
        </div>
      </SectionPlain>

      <SectionPlain id="enquire-heritage">
        <div className="gutter">
          <div className="gutter-label">
            <span className="num">05</span>Your next experiment
          </div>
          <div className="split split--form" style={{ gap: "3.5rem" }}>
            <div>
              <h2 className="mb-2" style={{ maxWidth: "18ch" }}>
                What would you like to test <span className="hl">in space?</span>
              </h2>
              <p className="body measure mb-4">
                Bring us your research question, prototype or material. Let’s discuss the experiment and a suitable flight pathway.
              </p>

              {draft ? (
                <div className="form-success">
                  <h3>Your enquiry draft is ready to review.</h3>
                  <p>Your email application can open with these details so you can review the message before sending.</p>
                  <pre className="ed-preview">{draft}</pre>
                  <div className="row">
                    <a className="btn btn--primary" href={mailtoUrl}>
                      Open email app
                    </a>
                    <button type="button" className="btn btn--ghost" onClick={copyDraft}>
                      {copied ? "Copied" : "Copy enquiry"}
                    </button>
                    <button type="button" className="btn btn--ghost" onClick={() => setDraft(null)}>
                      Edit details
                    </button>
                  </div>
                  <p style={{ fontSize: "0.82rem", color: "var(--slate)" }}>
                    Prefer to write directly?{" "}
                    <a href={`mailto:${CONTACT.email}`} style={{ color: "var(--teal)", textDecoration: "underline" }}>
                      {CONTACT.email}
                    </a>
                  </p>
                </div>
              ) : (
                <form onSubmit={handleEnquirySubmit} noValidate>
                  <div className="form-grid">
                    <div className="field">
                      <label htmlFor="fh-name">
                        Your name <span className="req">*</span>
                      </label>
                      <input
                        id="fh-name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        autoComplete="name"
                        aria-invalid={errors.name ? "true" : "false"}
                        aria-describedby={errors.name ? "fh-e-name" : undefined}
                      />
                      {errors.name ? (
                        <span className="field-err" id="fh-e-name">
                          {errors.name}
                        </span>
                      ) : null}
                    </div>
                    <div className="field">
                      <label htmlFor="fh-org">
                        Organisation <span className="req">*</span>
                      </label>
                      <input
                        id="fh-org"
                        value={organisation}
                        onChange={(e) => setOrganisation(e.target.value)}
                        autoComplete="organization"
                        aria-invalid={errors.organisation ? "true" : "false"}
                        aria-describedby={errors.organisation ? "fh-e-org" : undefined}
                      />
                      {errors.organisation ? (
                        <span className="field-err" id="fh-e-org">
                          {errors.organisation}
                        </span>
                      ) : null}
                    </div>
                    <div className="field">
                      <label htmlFor="fh-email">
                        Email <span className="req">*</span>
                      </label>
                      <input
                        id="fh-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        autoComplete="email"
                        aria-invalid={errors.email ? "true" : "false"}
                        aria-describedby={errors.email ? "fh-e-email" : undefined}
                      />
                      {errors.email ? (
                        <span className="field-err" id="fh-e-email">
                          {errors.email}
                        </span>
                      ) : null}
                    </div>
                    <div className="field">
                      <label htmlFor="fh-area">Experiment area</label>
                      <select id="fh-area" value={area} onChange={(e) => setArea(e.target.value)}>
                        {EXPERIMENT_AREAS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="field span2">
                      <label htmlFor="fh-exp">
                        What would you like to test? <span className="req">*</span>
                      </label>
                      <textarea
                        id="fh-exp"
                        rows={3}
                        value={experiment}
                        onChange={(e) => setExperiment(e.target.value)}
                        aria-invalid={errors.experiment ? "true" : "false"}
                        aria-describedby={errors.experiment ? "fh-e-exp" : undefined}
                      />
                      {errors.experiment ? (
                        <span className="field-err" id="fh-e-exp">
                          {errors.experiment}
                        </span>
                      ) : null}
                    </div>
                  </div>
                  <div className="row mt-4">
                    <button type="submit" className="btn btn--primary">
                      Prepare email enquiry
                    </button>
                    <a className="link-arrow" href={`mailto:${CONTACT.email}`}>
                      {CONTACT.email}
                    </a>
                  </div>
                </form>
              )}
            </div>

            <aside>
              <div className="card card--mint stack">
                <span className="case-field-k" style={{ margin: 0, color: "var(--teal)" }}>
                  Looking ahead
                </span>
                <h3 style={{ fontSize: "1.45rem" }}>From suborbital experience to the ISS.</h3>
                <p className="body" style={{ margin: 0, fontSize: "0.94rem" }}>
                  ResearchSat’s next programme includes a planned ISS mission targeting August 2027.
                </p>
                <div>
                  <span className="chip chip--teal">Upcoming programme · Planned</span>
                </div>
                <div className="stack-sm mt-1">
                  <Link className="link-arrow" href="/adi-cellvoyage">
                    Explore ADI-CellVoyage (ISS 2027) <span className="arw" aria-hidden="true">→</span>
                  </Link>
                  <a
                    className="link-arrow"
                    href={`mailto:${CONTACT.email}?subject=${encodeURIComponent("ISS research opportunities")}`}
                  >
                    Enquire about ISS opportunities <span className="arw" aria-hidden="true">↗</span>
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </SectionPlain>
    </div>
  );
}
