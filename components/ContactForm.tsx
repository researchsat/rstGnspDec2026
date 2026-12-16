"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";
import { Masthead } from "./Masthead";
import { CONTACT } from "@/lib/data";

type Values = {
  name: string;
  org: string;
  role: string;
  email: string;
  decision: string;
  material: string;
  interest: string[];
  timeline: string;
  consent: boolean;
};

const EMPTY: Values = {
  name: "",
  org: "",
  role: "",
  email: "",
  decision: "",
  material: "",
  interest: [],
  timeline: "",
  consent: false
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// The server build posts to /api/contact. Static export builds post directly
// to FormSubmit (https://formsubmit.co/ajax/info@researchsat.space) with a
// zero-loss draft-preview + mailto fallback if blocked by a firewall/offline.
const ENDPOINT = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT || "/api/contact";

function formatDraft(v: Values) {
  return [
    `Name: ${v.name}`,
    `Organisation: ${v.org}`,
    v.role ? `Role: ${v.role}` : "",
    `Email: ${v.email}`,
    "",
    "What we are trying to decide:",
    v.decision,
    v.material ? `\nMaterial type: ${v.material}` : "",
    v.interest.length ? `\nInterested in: ${v.interest.join(", ")}` : "",
    v.timeline ? `Timeline: ${v.timeline}` : ""
  ]
    .filter((l) => l !== "")
    .join("\n");
}

function mailtoHref(v: Values) {
  const subject = "Feasibility enquiry: " + v.org;
  return "mailto:" + CONTACT.email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(formatDraft(v));
}

export function ContactForm() {
  const [sent, setSent] = useState<false | "sent" | "draft">(false);
  const [submitting, setSubmitting] = useState(false);
  const [fallbackReason, setFallbackReason] = useState<string | null>(null);
  const [copyStatus, setCopyStatus] = useState<string | null>(null);
  const [honey, setHoney] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [values, setValues] = useState<Values>(EMPTY);

  function set<K extends keyof Values>(k: K, v: Values[K]) {
    setValues((s) => ({ ...s, [k]: v }));
  }

  const validate = () => {
    const e: Record<string, string> = {};
    if (!values.name.trim()) e.name = "Please add your name.";
    if (!values.org.trim()) e.org = "Please add your organisation.";
    if (!EMAIL_RE.test(values.email.trim())) e.email = "Please check this email address.";
    if (!values.decision.trim()) e.decision = "One or two sentences is plenty.";
    if (!values.consent) e.consent = "We need this to reply to you.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = async (ev: FormEvent) => {
    ev.preventDefault();
    setFallbackReason(null);
    setCopyStatus(null);
    if (!validate()) {
      const first = document.querySelector<HTMLElement>('[aria-invalid="true"]');
      if (first) first.focus();
      return;
    }
    if (ENDPOINT === "mailto") {
      setSent("draft");
      return;
    }
    setSubmitting(true);
    try {
      const isFormSubmit = ENDPOINT.includes("formsubmit.co");
      const body = isFormSubmit
        ? {
            name: values.name.trim(),
            organisation: values.org.trim(),
            role: values.role.trim(),
            email: values.email.trim(),
            decision: values.decision.trim(),
            material: values.material || "Not specified",
            interest: values.interest.length ? values.interest.join(", ") : "Not specified",
            timeline: values.timeline || "Not specified",
            _subject: `ResearchSat enquiry: ${values.org.trim()}`,
            _replyto: values.email.trim(),
            _template: "table",
            _captcha: "false",
            _honey: honey
          }
        : values;

      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify(body)
      });
      if (res.ok) {
        setSent("sent");
      } else {
        setFallbackReason("Direct submission did not succeed right now — your formatted enquiry is preserved below so nothing is lost.");
        setSent("draft");
      }
    } catch {
      setFallbackReason("Direct submission could not reach the mail relay — your formatted enquiry is preserved below so nothing is lost.");
      setSent("draft");
    } finally {
      setSubmitting(false);
    }
  };

  const draftText = formatDraft(values);

  const copyDraft = async () => {
    try {
      await navigator.clipboard.writeText(draftText);
      setCopyStatus(`Copied to clipboard. Email it to ${CONTACT.email}.`);
    } catch {
      setCopyStatus("Select and copy the text above, or use Download text.");
    }
  };

  const downloadDraft = () => {
    const blob = new Blob([draftText], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "researchsat-enquiry.txt";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setCopyStatus("Downloaded researchsat-enquiry.txt.");
  };

  if (sent) {
    return (
      <div className="page-enter">
        <section className="section" style={{ minHeight: "60vh" }}>
          <div className="wrap-tight">
            <p className="eyebrow mb-3">{sent === "draft" ? "One more step" : "Enquiry received"}</p>
            <div className="form-success">
              {sent === "draft" ? (
                <>
                  <h2 style={{ fontSize: "clamp(1.6rem, 3vw, 2.4rem)" }}>Your enquiry draft is ready to send.</h2>
                  <p>
                    {fallbackReason ?? (
                      <>
                        Open your email app, copy the text below, or download it and send to{" "}
                        <a href={"mailto:" + CONTACT.email} style={{ color: "var(--teal)", textDecoration: "underline", textUnderlineOffset: "3px" }}>{CONTACT.email}</a>.
                      </>
                    )}
                  </p>
                  <pre className="ed-preview">{draftText}</pre>
                  <div className="row">
                    <a className="btn btn--primary" href={mailtoHref(values)}>Open email app</a>
                    <button type="button" className="btn btn--ghost" onClick={copyDraft}>Copy enquiry</button>
                    <button type="button" className="btn btn--ghost" onClick={downloadDraft}>Download text</button>
                  </div>
                  {copyStatus ? <p role="status" aria-live="polite" style={{ fontSize: "0.84rem", color: "var(--slate)" }}>{copyStatus}</p> : null}
                </>
              ) : (
                <>
                  <h2 style={{ fontSize: "clamp(1.6rem, 3vw, 2.4rem)" }}>Thanks. Your message is with our science team.</h2>
                  <p>We will reply within two business days. In the meantime, the Evidence page shows what others found.</p>
                </>
              )}
              <div className="row mt-3">
                <Link className="btn btn--ink" href="/evidence">See the evidence</Link>
                <button
                  className="btn btn--ghost"
                  onClick={() => {
                    setSent(false);
                    setFallbackReason(null);
                    setCopyStatus(null);
                    setValues(EMPTY);
                  }}
                >
                  Send another enquiry
                </button>
              </div>
            </div>
            <p style={{ marginTop: "1.5rem", fontSize: "0.82rem", color: "var(--slate)" }}>
              We reply within two business days.
            </p>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="page-enter">
      <Masthead
        kicker="Free 30-minute feasibility call"
        title="Tell us what you are trying to decide."
        lede={<>A scientist, not a salesperson, will read your message and reply within two business days. The first feasibility call is free.</>}
        image="/images/site/researchsat-electronics-integration-workbench.webp"
        alt="ResearchSat engineers integrating payload electronics at a workbench"
        caption="Payload integration, Adelaide"
        compact
      />

      <section className="section--tight" style={{ borderTop: "1px solid var(--rule)" }}>
        <div className="wrap">
          <div className="split split--form" style={{ gap: "3.5rem" }}>
            <form onSubmit={submit} noValidate>
              <input
                type="text"
                name="_honey"
                value={honey}
                onChange={(e) => setHoney(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                style={{ position: "absolute", left: "-9999px", width: "1px", height: "1px", opacity: 0 }}
              />
              <div className="form-grid">
                <div className="field">
                  <label htmlFor="f-name">Name <span className="req">*</span></label>
                  <input id="f-name" value={values.name} onChange={(e) => set("name", e.target.value)}
                    aria-invalid={errors.name ? "true" : "false"} aria-describedby={errors.name ? "e-name" : undefined} autoComplete="name" />
                  {errors.name ? <span className="field-err" id="e-name">{errors.name}</span> : null}
                </div>
                <div className="field">
                  <label htmlFor="f-org">Organisation <span className="req">*</span></label>
                  <input id="f-org" value={values.org} onChange={(e) => set("org", e.target.value)}
                    aria-invalid={errors.org ? "true" : "false"} aria-describedby={errors.org ? "e-org" : undefined} autoComplete="organization" />
                  {errors.org ? <span className="field-err" id="e-org">{errors.org}</span> : null}
                </div>
                <div className="field">
                  <label htmlFor="f-role">Role</label>
                  <input id="f-role" value={values.role} onChange={(e) => set("role", e.target.value)} autoComplete="organization-title" />
                </div>
                <div className="field">
                  <label htmlFor="f-email">Email <span className="req">*</span></label>
                  <input id="f-email" type="email" value={values.email} onChange={(e) => set("email", e.target.value)}
                    aria-invalid={errors.email ? "true" : "false"} aria-describedby={errors.email ? "e-email" : undefined} autoComplete="email" />
                  {errors.email ? <span className="field-err" id="e-email">{errors.email}</span> : null}
                </div>

                <div className="field span2">
                  <label htmlFor="f-decision">What are you trying to decide? <span className="req">*</span></label>
                  <textarea id="f-decision" value={values.decision} onChange={(e) => set("decision", e.target.value)}
                    aria-invalid={errors.decision ? "true" : "false"} aria-describedby={errors.decision ? "e-decision" : "h-decision"} />
                  {errors.decision ? (
                    <span className="field-err" id="e-decision">{errors.decision}</span>
                  ) : (
                    <span className="field-help" id="h-decision">One or two sentences is plenty. Example: “Whether our 180 mg/mL antibody can form a stable crystalline suspension.”</span>
                  )}
                </div>

                <div className="field">
                  <label htmlFor="f-material">Material type</label>
                  <select id="f-material" value={values.material} onChange={(e) => set("material", e.target.value)}>
                    <option value="">Select…</option>
                    {["Antibody or protein", "Small molecule", "Cells or tissue", "Alloy or glass", "Colloid or formulation", "Not sure"].map((o) => <option key={o} value={o}>{o}</option>)}
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="f-timeline">Timeline</label>
                  <select id="f-timeline" value={values.timeline} onChange={(e) => set("timeline", e.target.value)}>
                    <option value="">Select…</option>
                    {["Exploring", "Within 6 months", "Within 12 months", "Tied to a funding round or grant"].map((o) => <option key={o} value={o}>{o}</option>)}
                  </select>
                </div>

                <div className="field span2">
                  <label>Interested in</label>
                  <div className="checkrow" style={{ marginTop: "0.25rem" }}>
                    {["MagRise", "ADI-Lab sub-orbital", "ADI-CellVoyage (ISS 2027)", "ADI-Lab ISS 2027", "Not sure yet"].map((o) => (
                      <label className="check" key={o}>
                        <input type="checkbox" checked={values.interest.includes(o)}
                          onChange={(e) => set("interest", e.target.checked ? [...values.interest, o] : values.interest.filter((x) => x !== o))} />
                        {o}
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              <hr className="hair" style={{ margin: "1.75rem 0" }} />

              <div className="field">
                <label className="check" style={{ fontFamily: "var(--sans)", textTransform: "none", letterSpacing: 0, fontSize: "0.86rem", color: "var(--ink-70)", alignItems: "flex-start" }}>
                  <input type="checkbox" checked={values.consent} onChange={(e) => set("consent", e.target.checked)} style={{ marginTop: "0.2rem" }}
                    aria-invalid={errors.consent ? "true" : "false"} aria-describedby={errors.consent ? "e-consent" : undefined} />
                  <span>I agree to ResearchSat storing my details to respond to this enquiry. <Link href="/privacy" target="_blank" style={{ color: "var(--teal)", textDecoration: "underline", textUnderlineOffset: "3px" }}>Privacy policy</Link></span>
                </label>
                {errors.consent ? <span className="field-err" id="e-consent">{errors.consent}</span> : null}
              </div>

              <div className="mt-4">
                <button className="btn btn--primary btn--lg" type="submit" disabled={submitting} aria-busy={submitting}>
                  {submitting ? "Sending…" : "Send enquiry"}
                </button>
              </div>
              <p style={{ marginTop: "1rem", fontSize: "0.78rem", color: "var(--slate)", maxWidth: "58ch", lineHeight: 1.55 }}>
                We sign confidentiality agreements before any technical detail is shared. Don’t send confidential data through this form.
              </p>
            </form>

            <aside>
              <div style={{ borderTop: "1px solid var(--ink)", paddingTop: "1.1rem" }}>
                <span className="case-field-k">Direct</span>
                <p style={{ margin: "0.35rem 0 0", fontFamily: "var(--serif)", fontSize: "1.15rem", lineHeight: 1.45 }}>
                  {CONTACT.legalName}<br />
                  {CONTACT.street}, {CONTACT.locality}
                </p>
                <p style={{ marginTop: "0.7rem", fontSize: "0.9rem", color: "var(--ink-70)", lineHeight: 1.8 }}>
                  <a href={"mailto:" + CONTACT.email} style={{ color: "var(--teal)", textDecoration: "underline", textUnderlineOffset: "3px" }}>{CONTACT.email}</a><br />
                  <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer" style={{ color: "var(--teal)", textDecoration: "underline", textUnderlineOffset: "3px" }}>LinkedIn</a><br />
                  <span style={{ color: "var(--slate)" }}>ABN {CONTACT.abn}</span>
                </p>
              </div>

              <div className="mt-5" style={{ borderTop: "1px solid var(--rule)", paddingTop: "1.1rem" }}>
                <span className="case-field-k">What happens next</span>
                <div style={{ display: "grid", gap: "0.55rem", marginTop: "0.5rem" }}>
                  {[
                    "A scientist reads it — not a sales person.",
                    "We reply within two business days.",
                    "A 30-minute feasibility call, free.",
                    "A written yes, no, or sharper hypothesis."
                  ].map((t, i) => (
                    <div key={i} style={{ display: "grid", gridTemplateColumns: "1.4rem minmax(0,1fr)", gap: "0.5rem", alignItems: "baseline" }}>
                      <span className="mono" style={{ fontSize: "0.58rem", color: "var(--slate)" }}>{String(i + 1).padStart(2, "0")}</span>
                      <span style={{ fontSize: "0.86rem", color: "var(--ink-70)", lineHeight: 1.5 }}>{t}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="card card--mint mt-5">
                <p style={{ margin: 0, fontSize: "0.88rem", lineHeight: 1.6, color: "var(--ink-70)" }}>
                  Not ready to talk? <Link href="/roi" style={{ color: "var(--teal)", textDecoration: "underline", textUnderlineOffset: "3px" }}>Work the numbers on the ROI page</Link> or <Link href="/evidence" style={{ color: "var(--teal)", textDecoration: "underline", textUnderlineOffset: "3px" }}>read the evidence</Link>.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
