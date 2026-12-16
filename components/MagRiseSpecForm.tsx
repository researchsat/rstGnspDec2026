"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { CONTACT } from "@/lib/data";

const AREAS = [
  "Biologics & protein formulation",
  "Small-molecule & protein crystallisation",
  "Cell & tissue models",
  "Colloids, emulsions & materials",
  "Other"
];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function MagRiseSpecForm() {
  const [name, setName] = useState("");
  const [organisation, setOrganisation] = useState("");
  const [email, setEmail] = useState("");
  const [area, setArea] = useState(AREAS[0]);
  const [requirements, setRequirements] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [draft, setDraft] = useState<string | null>(null);
  const [copyStatus, setCopyStatus] = useState("You can copy or download the draft and email it to info@researchsat.space.");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (!name.trim()) nextErrors.name = "Please add your name.";
    if (!organisation.trim()) nextErrors.organisation = "Please add your organisation.";
    if (!EMAIL_RE.test(email.trim())) nextErrors.email = "Please check this email address.";
    if (!requirements.trim()) nextErrors.requirements = "Please outline the parameters or experiment requirements you need.";
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      const first = document.querySelector<HTMLElement>('#magrise-spec-form [aria-invalid="true"]');
      first?.focus();
      return;
    }

    const lines = [
      "MagRise Application Specification Request",
      "----------------------------------------",
      `Name: ${name.trim()}`,
      `Organisation: ${organisation.trim()}`,
      `Email: ${email.trim()}`,
      `Application / experiment area: ${area}`,
      "",
      "Specific parameters or requirements:",
      requirements.trim()
    ];
    setDraft(lines.join("\n"));
    setCopyStatus("You can copy or download the draft and email it to info@researchsat.space.");
  };

  const mailtoUrl = draft
    ? `mailto:${CONTACT.email}?subject=${encodeURIComponent(`MagRise specification request: ${organisation.trim()}`)}&body=${encodeURIComponent(draft)}`
    : `mailto:${CONTACT.email}`;

  const copyRequest = async () => {
    if (!draft) return;
    try {
      await navigator.clipboard.writeText(draft);
      setCopyStatus("Request copied to clipboard. Paste it into an email to info@researchsat.space.");
    } catch {
      setCopyStatus("Could not access clipboard automatically — select and copy the draft above.");
    }
  };

  const downloadRequest = () => {
    if (!draft) return;
    const blob = new Blob([draft], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "magrise-spec-request.txt";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setCopyStatus("Downloaded magrise-spec-request.txt.");
  };

  return (
    <div id="magrise-spec-form" className="card card--fill mt-5">
      <div className="mb-3">
        <span className="case-field-k" style={{ color: "var(--teal)" }}>
          Request experiment-specific details
        </span>
        <h3 className="mt-1">Request MagRise specifications for your application</h3>
      </div>

      {draft ? (
        <div className="form-success">
          <h4>Your specification request is ready to review.</h4>
          <p>Review the draft, then open your email app to send it.</p>
          <pre className="ed-preview">{draft}</pre>
          <div className="row">
            <a className="btn btn--primary" href={mailtoUrl}>
              Open email app
            </a>
            <button type="button" className="btn btn--ghost" onClick={copyRequest}>
              Copy request
            </button>
            <button type="button" className="btn btn--ghost" onClick={downloadRequest}>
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
              <label htmlFor="mr-name">
                Your name <span className="req">*</span>
              </label>
              <input
                id="mr-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                autoComplete="name"
                aria-invalid={errors.name ? "true" : "false"}
                aria-describedby={errors.name ? "mr-e-name" : undefined}
              />
              {errors.name ? (
                <span className="field-err" id="mr-e-name">
                  {errors.name}
                </span>
              ) : null}
            </div>

            <div className="field">
              <label htmlFor="mr-org">
                Organisation <span className="req">*</span>
              </label>
              <input
                id="mr-org"
                value={organisation}
                onChange={(e) => setOrganisation(e.target.value)}
                autoComplete="organization"
                aria-invalid={errors.organisation ? "true" : "false"}
                aria-describedby={errors.organisation ? "mr-e-org" : undefined}
              />
              {errors.organisation ? (
                <span className="field-err" id="mr-e-org">
                  {errors.organisation}
                </span>
              ) : null}
            </div>

            <div className="field">
              <label htmlFor="mr-email">
                Email <span className="req">*</span>
              </label>
              <input
                id="mr-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                aria-invalid={errors.email ? "true" : "false"}
                aria-describedby={errors.email ? "mr-e-email" : undefined}
              />
              {errors.email ? (
                <span className="field-err" id="mr-e-email">
                  {errors.email}
                </span>
              ) : null}
            </div>

            <div className="field">
              <label htmlFor="mr-area">Application / experiment area</label>
              <select id="mr-area" value={area} onChange={(e) => setArea(e.target.value)}>
                {AREAS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div className="field span2">
              <label htmlFor="mr-req">
                Specific parameters or requirements <span className="req">*</span>
              </label>
              <textarea
                id="mr-req"
                rows={3}
                value={requirements}
                onChange={(e) => setRequirements(e.target.value)}
                placeholder="e.g. target run duration, parallel sample count, vessel format, incubator temperature/CO₂, or in-situ optical/sensor needs"
                aria-invalid={errors.requirements ? "true" : "false"}
                aria-describedby={errors.requirements ? "mr-e-req" : undefined}
              />
              {errors.requirements ? (
                <span className="field-err" id="mr-e-req">
                  {errors.requirements}
                </span>
              ) : null}
            </div>
          </div>

          <div className="row mt-4">
            <button type="submit" className="btn btn--primary">
              Request application specs
            </button>
            <a className="link-arrow" href={`mailto:${CONTACT.email}`}>
              {CONTACT.email}
            </a>
          </div>
        </form>
      )}
    </div>
  );
}
