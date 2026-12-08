import { NextResponse } from "next/server";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

type Payload = {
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

function str(v: unknown): string {
  return typeof v === "string" ? v.trim() : "";
}

export async function POST(req: Request) {
  let raw: unknown;
  try {
    raw = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON body." }, { status: 400 });
  }

  const v = (raw ?? {}) as Record<string, unknown>;
  const payload: Payload = {
    name: str(v.name),
    org: str(v.org),
    role: str(v.role),
    email: str(v.email),
    decision: str(v.decision),
    material: str(v.material),
    interest: Array.isArray(v.interest) ? v.interest.filter((x): x is string => typeof x === "string") : [],
    timeline: str(v.timeline),
    consent: v.consent === true
  };

  const errors: Record<string, string> = {};
  if (!payload.name) errors.name = "Please add your name.";
  if (!payload.org) errors.org = "Please add your organisation.";
  if (!EMAIL_RE.test(payload.email)) errors.email = "Please check this email address.";
  if (!payload.decision) errors.decision = "One or two sentences is plenty.";
  if (!payload.consent) errors.consent = "We need this to reply to you.";

  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ ok: false, errors }, { status: 400 });
  }

  // Forward to a real inbox when configured. Set CONTACT_WEBHOOK_URL in the
  // deployment environment (e.g. a form/email provider webhook).
  const webhook = process.env.CONTACT_WEBHOOK_URL;
  if (webhook) {
    try {
      const res = await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payload, submittedAt: new Date().toISOString() })
      });
      if (!res.ok) {
        return NextResponse.json({ ok: false, error: "Delivery failed." }, { status: 502 });
      }
    } catch {
      return NextResponse.json({ ok: false, error: "Delivery failed." }, { status: 502 });
    }
  } else {
    // No webhook configured: log so local/staging runs do not silently drop it.
    console.info("[contact] enquiry received", { name: payload.name, org: payload.org, email: payload.email });
  }

  return NextResponse.json({ ok: true });
}
