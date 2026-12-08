"use client";

import { useRouter } from "next/navigation";
import type { CaseStudy } from "@/lib/data";
import { ENV_LABELS } from "@/lib/data";
import { Rich } from "./Rich";

/** Home evidence strip card. A non-anchor "link" so it can contain source chips. */
export function ProofCard({ c }: { c: CaseStudy }) {
  const router = useRouter();
  const goto = () => router.push("/evidence?id=" + c.id);

  return (
    <div
      role="link"
      tabIndex={0}
      className="prooflink"
      onClick={goto}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          goto();
        }
      }}
      style={{ background: "var(--band)", padding: "1.35rem", display: "flex", flexDirection: "column", gap: "0.7rem", cursor: "pointer" }}
    >
      <span className="plain-case-org mono" style={{ fontSize: "0.6rem", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--teal)" }}>{c.org}</span>
      <span className="mono" style={{ fontSize: "0.6rem", letterSpacing: "0.08em", color: "var(--slate)" }}>{c.year}</span>
      <span style={{ fontSize: "0.9rem", lineHeight: 1.55, color: "var(--ink-70)" }}>
        <Rich parts={c.result} />
      </span>
      <div className="chip-row" style={{ marginTop: "auto", paddingTop: "0.4rem" }}>
        {c.env.map((e) => <span className="chip chip--teal" key={e}>{ENV_LABELS[e]}</span>)}
      </div>
    </div>
  );
}
