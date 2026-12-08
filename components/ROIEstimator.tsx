"use client";

import { useState } from "react";

function fmtMoney(n: number): string {
  if (!isFinite(n)) return "—";
  const neg = n < 0;
  const a = Math.abs(n);
  let s: string;
  if (a >= 1e6) s = (a / 1e6).toFixed(a >= 1e7 ? 0 : 1).replace(/\.0$/, "") + "M";
  else if (a >= 1e3) s = (a / 1e3).toFixed(a >= 1e5 ? 0 : 0) + "k";
  else s = a.toFixed(0);
  return (neg ? "−" : "") + "$" + s;
}

function NumInput({ value, onChange, label }: { value: number; onChange: (n: number) => void; label: string }) {
  return (
    <input
      className="roi-num"
      type="text"
      inputMode="numeric"
      aria-label={label}
      value={value.toLocaleString("en-AU")}
      onChange={(e) => {
        const raw = e.target.value.replace(/[^0-9]/g, "");
        onChange(raw ? parseInt(raw, 10) : 0);
      }}
    />
  );
}

export function ROIEstimator() {
  const [p, setP] = useState(45);
  const [vGo, setVGo] = useState(4000000);
  const [vNo, setVNo] = useState(600000);
  const [cost, setCost] = useState(450000);

  const ev = (p / 100) * vGo + (1 - p / 100) * vNo - cost;
  const breakEven = vGo + cost - vNo > 0 ? ((cost - vNo) / (vGo - vNo)) * 100 : NaN;
  const positive = ev >= 0;

  return (
    <div className="roi">
      <div>
        <div className="roi-field">
          <div className="roi-top">
            <span className="roi-lab">P<sub>signal</sub> · chance of an actionable effect</span>
            <span className="roi-val">{p}%</span>
          </div>
          <input type="range" min="0" max="100" step="1" value={p} onChange={(e) => setP(+e.target.value)} aria-label="Probability of a gravity signal" />
          <span className="roi-sub">MagRise exists to raise or lower this estimate cheaply before flight.</span>
        </div>

        <div className="roi-field">
          <div className="roi-top">
            <span className="roi-lab">V<sub>go</sub> · value if the answer is yes</span>
            <NumInput value={vGo} onChange={setVGo} label="Value if go" />
          </div>
          <input type="range" min="0" max="20000000" step="50000" value={Math.min(vGo, 20000000)} onChange={(e) => setVGo(+e.target.value)} aria-label="Value if go" />
          <span className="roi-sub">A viable high-concentration formulation, a patentable form, a scale-up you would otherwise get wrong.</span>
        </div>

        <div className="roi-field">
          <div className="roi-top">
            <span className="roi-lab">V<sub>no-go</sub> · value of a clean negative</span>
            <NumInput value={vNo} onChange={setVNo} label="Value of a no-go" />
          </div>
          <input type="range" min="0" max="5000000" step="25000" value={Math.min(vNo, 5000000)} onChange={(e) => setVNo(+e.target.value)} aria-label="Value of a no-go" />
          <span className="roi-sub">The work you stop funding, and the confidence to move on. The term people forget.</span>
        </div>

        <div className="roi-field">
          <div className="roi-top">
            <span className="roi-lab">C<sub>program</sub> · programme cost</span>
            <NumInput value={cost} onChange={setCost} label="Programme cost" />
          </div>
          <input type="range" min="0" max="3000000" step="10000" value={Math.min(cost, 3000000)} onChange={(e) => setCost(+e.target.value)} aria-label="Programme cost" />
          <span className="roi-sub">Feasibility, MagRise screening, flight and analysis.</span>
        </div>
      </div>

      <div className="roi-out">
        <div>
          <span className="caption" style={{ display: "block", marginBottom: "0.5rem" }}>Expected value</span>
          <div className={"roi-big" + (positive ? "" : " roi-big--neg")}>{fmtMoney(ev)}</div>
          <div className="roi-bar mt-3">
            <div
              className="roi-bar-fill"
              style={{
                width: Math.max(0, Math.min(100, (ev / Math.max(1, vGo)) * 100)) + "%",
                background: positive ? "var(--teal)" : "var(--red)"
              }}
            />
          </div>
        </div>

        <div>
          <span className="caption" style={{ display: "block", marginBottom: "0.35rem" }}>Break-even probability</span>
          <div className="mono" style={{ fontSize: "1.15rem" }}>
            {isFinite(breakEven) ? breakEven.toFixed(0) + "%" : "—"}
          </div>
          <p style={{ fontSize: "0.82rem", color: "var(--slate)", lineHeight: 1.55, margin: "0.4rem 0 0", maxWidth: "36ch" }}>
            {isFinite(breakEven)
              ? "Above this chance of a signal, the programme is worth more than it costs on your numbers."
              : "Set V go above V no-go to see a break-even point."}
          </p>
        </div>

        <div style={{ borderTop: "1px solid var(--rule-soft)", paddingTop: "0.9rem" }}>
          <p className="roi-note" style={{ margin: 0 }}>
            Illustrative tool. Your proposal uses figures agreed with you. Not a quote, a forecast or financial advice.
          </p>
        </div>
      </div>
    </div>
  );
}
