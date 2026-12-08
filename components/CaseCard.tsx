"use client";

import { useState } from "react";
import type { CaseStudy, RichPart } from "@/lib/data";
import { ENV_LABELS } from "@/lib/data";
import { Rich } from "./Rich";

export function CaseCard({
  c,
  expanded,
  onToggle
}: {
  c: CaseStudy;
  expanded: boolean;
  onToggle?: () => void;
}) {
  const [copied, setCopied] = useState(false);

  const copy = () => {
    if (typeof window === "undefined") return;
    const url = window.location.origin + "/evidence?id=" + c.id;
    try {
      navigator.clipboard.writeText(url);
    } catch {
      /* no clipboard */
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  const caveatParts: RichPart[] = c.caveatSrc ? [[c.caveat, c.caveatSrc]] : [[c.caveat]];

  return (
    <article className="case" id={c.id}>
      <div className="row-between mb-2">
        <div className="case-head" style={{ marginBottom: 0 }}>
          <span className="case-org">
            {c.org} · {c.year}
          </span>
          {c.env.map((e) => (
            <span className="chip chip--teal" key={e}>
              {ENV_LABELS[e]}
            </span>
          ))}
          <span className="chip chip--ghost">{c.industry}</span>
        </div>
        <button className="copylink" data-copied={copied} onClick={copy} aria-label={"Copy link to case study " + c.n}>
          <svg width="9" height="9" viewBox="0 0 10 10" fill="none" aria-hidden="true">
            <path d="M4 6l2-2M3.2 7.2L2 8.4a1.7 1.7 0 01-2.4-2.4L1 4.6" stroke="currentColor" strokeWidth="1.2" />
            <path d="M6 4L7.2 2.8" stroke="currentColor" strokeWidth="1.2" />
          </svg>
          {copied ? "Copied" : "Copy link"}
        </button>
      </div>

      <h3 className="case-title mb-3">{c.title}</h3>

      {expanded ? (
        <div className="case-grid">
          <div>
            <span className="case-field-k">Problem</span>
            <p className="case-field-v"><Rich parts={c.problem} /></p>
          </div>
          <div>
            <span className="case-field-k">What space removed</span>
            <p className="case-field-v">{c.removed}</p>
          </div>
          <div>
            <span className="case-field-k">Result</span>
            <p className="case-field-v"><Rich parts={c.result} /></p>
          </div>
          <div>
            <span className="case-field-k">Carried back to Earth / commercial meaning</span>
            <p className="case-field-v"><Rich parts={c.carried} /></p>
          </div>
        </div>
      ) : (
        <p className="case-field-v" style={{ maxWidth: "78ch" }}>
          <Rich parts={c.result} />
        </p>
      )}

      <div className="case-caveat mt-3">
        <b>Caveat.</b> <Rich parts={caveatParts} />
      </div>

      {onToggle ? (
        <button className="casemore" onClick={onToggle} aria-expanded={expanded}>
          {expanded ? "Hide the full case note" : "Read the full case note · problem, method, meaning"}
          <span aria-hidden="true">{expanded ? " ↑" : " ↓"}</span>
        </button>
      ) : null}
    </article>
  );
}
