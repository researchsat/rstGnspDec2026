"use client";

import { Suspense, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { CLAIMS, SOURCES } from "@/lib/data";
import { CTABand } from "./CTABand";
import { SectionPlain } from "./Section";
import { Masthead } from "./Masthead";

const BEFORE_LAUNCH = [
  "ISS mission carrier or name (August 2027 target confirmed)",
  "MagRise and ADI-Lab specifications tables",
  "Typical durations for MagRise options, flight design and the decision package",
  "Analytics in-house vs. partner",
  "RPM ground service status (affects Why Space and Applications)",
  "Container-free and vacuum availability through partners, or remove those availability chips",
  "Team bio wording, and legal review of the privacy policy and terms pages",
  "Whether to publish starting prices",
  "Image licences for NASA, ISS National Lab and Merck images"
];

function ReferencesInner() {
  const searchParams = useSearchParams();
  const s = searchParams.get("s");
  const highlight = s ? parseInt(s, 10) : null;

  useEffect(() => {
    if (highlight) {
      const t = setTimeout(() => {
        const el = document.getElementById("src-" + highlight);
        if (el) {
          const y = el.getBoundingClientRect().top + window.scrollY - 140;
          window.scrollTo({ top: y, behavior: "smooth" });
        }
      }, 120);
      return () => clearTimeout(t);
    }
  }, [highlight]);

  return (
    <div className="page-enter">
      <Masthead
        kicker="Claim register and sources"
        title="Every claim, with its limit."
        lede="Each external fact on the site appears below with its source and the limit on how it may be phrased. Sources checked 6 December 2026."
        compact
      />

      <section className="section--tight" style={{ borderTop: "1px solid var(--rule)" }}>
        <div className="wrap">
          <div className="gutter">
            <div className="gutter-label"><span className="num">A</span>Claim register</div>
            <div>
              <h2 className="mb-4">How each claim may be phrased</h2>
              <div className="tbl-wrap">
                <table className="tbl">
                  <thead><tr><th>#</th><th>Claim as used on the site</th><th>Pages</th><th>Phrasing limit</th></tr></thead>
                  <tbody>
                    {CLAIMS.map((c) => (
                      <tr key={c.id}>
                        <td className="num-cell">{c.id}</td>
                        <td>{c.claim}</td>
                        <td style={{ fontSize: "0.82rem" }}>{c.pages}</td>
                        <td style={{ fontSize: "0.84rem" }}>{c.limit}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section--tight" style={{ background: "var(--band)" }}>
        <div className="wrap">
          <div className="gutter">
            <div className="gutter-label"><span className="num">B</span>Sources</div>
            <div>
              <h2 className="mb-4">Thirty-seven sources</h2>
              <ol style={{ listStyle: "none", margin: 0, padding: 0, borderTop: "1px solid var(--ink)" }}>
                {SOURCES.map((src) => (
                  <li
                    key={src.n}
                    id={"src-" + src.n}
                    style={{
                      display: "grid",
                      gridTemplateColumns: "2.2rem minmax(0,1fr)",
                      gap: "1rem",
                      padding: "0.9rem 0.6rem",
                      borderBottom: "1px solid var(--rule-soft)",
                      background: highlight === src.n ? "rgba(188,216,213,0.4)" : "transparent",
                      scrollMarginTop: "6rem",
                      transition: "background 400ms ease"
                    }}
                  >
                    <span className="mono" style={{ fontSize: "0.68rem", color: "var(--slate)", paddingTop: "0.15rem" }}>{src.n}</span>
                    <span style={{ fontSize: "0.885rem", lineHeight: 1.6, color: "var(--ink-70)" }}>
                      {src.text}{" "}
                      {src.links.map(([l, url], i) => (
                        <span key={l}>
                          <a href={url} target="_blank" rel="noopener noreferrer" style={{ color: "var(--teal)", textDecoration: "underline", textUnderlineOffset: "2px" }}>{l}</a>
                          {i < src.links.length - 1 ? " · " : ""}
                        </span>
                      ))}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      <SectionPlain>
        <div className="gutter">
          <div className="gutter-label"><span className="num">C</span>Before launch</div>
          <div>
            <h2 className="mb-3" style={{ maxWidth: "22ch" }}>Nine things still to confirm</h2>
            <p className="body measure mb-4">
              Every item below is marked on the site with a red ◆ marker. None of them should ship without a verified value.
            </p>
            <div style={{ display: "grid", gap: "0.6rem" }}>
              {BEFORE_LAUNCH.map((t, i) => (
                <label key={i} style={{ display: "grid", gridTemplateColumns: "1.2rem minmax(0,1fr)", gap: "0.7rem", alignItems: "baseline", paddingBottom: "0.6rem", borderBottom: "1px solid var(--rule-soft)", cursor: "default" }}>
                  <input type="checkbox" style={{ accentColor: "var(--teal)", width: "13px", height: "13px", minHeight: 0 }} />
                  <span style={{ fontSize: "0.92rem", lineHeight: 1.55, color: "var(--ink-70)" }}>{t}</span>
                </label>
              ))}
            </div>
          </div>
        </div>
      </SectionPlain>

      <CTABand line="Any claim without a source should not be on the site." button="Book a feasibility call" />
    </div>
  );
}

export function ReferencesBoard() {
  return (
    <Suspense fallback={null}>
      <ReferencesInner />
    </Suspense>
  );
}
