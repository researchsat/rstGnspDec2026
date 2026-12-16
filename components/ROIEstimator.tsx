"use client";

import { useState } from "react";

type Preset = {
  id: string;
  label: string;
  p: number;
  vGo: number;
  vNo: number;
  cost: number;
};

const PRESETS: Preset[] = [
  { id: "biologic", label: "Biologic formulation", p: 45, vGo: 4000000, vNo: 600000, cost: 450000 },
  { id: "small-mol", label: "Small-molecule polymorph", p: 35, vGo: 6000000, vNo: 800000, cost: 350000 },
  { id: "feasibility", label: "Early feasibility study", p: 30, vGo: 800000, vNo: 150000, cost: 120000 }
];

function fmtMoney(n: number): string {
  if (!isFinite(n)) return "—";
  const neg = n < 0;
  const a = Math.abs(n);
  let s: string;
  if (a >= 1e6) s = (a / 1e6).toFixed(a >= 1e7 ? 0 : 1).replace(/\.0$/, "") + "M";
  else if (a >= 1e3) s = (a / 1e3).toFixed(0) + "k";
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

type BreakEvenResult = {
  display: string;
  explanation: string;
};

function solveBreakEven(vGo: number, vNo: number, cost: number): BreakEvenResult {
  if (vGo >= cost && vNo >= cost) {
    return {
      display: "0% (positive even on a no-go)",
      explanation: "Even a clean negative saves more than the programme costs."
    };
  }
  if (vGo < cost && vNo < cost) {
    return {
      display: "Not reachable",
      explanation: "Programme cost exceeds both outcomes; reduce scope or screen more cheaply first."
    };
  }
  if (vGo === vNo) {
    return {
      display: "—",
      explanation: "Set V_go above V_no-go to compute a break-even threshold."
    };
  }
  const pStar = ((cost - vNo) / (vGo - vNo)) * 100;
  if (vGo > vNo && pStar >= 0 && pStar <= 100) {
    return {
      display: `${Math.round(pStar)}%`,
      explanation: "Above this chance of a signal, the programme pays back on your numbers."
    };
  }
  const clamped = Math.max(0, Math.min(100, Math.round(pStar)));
  return {
    display: `${clamped}%`,
    explanation: `Below ${clamped}%, the no-go savings drive positive expected value.`
  };
}

export function ROIEstimator() {
  const [p, setP] = useState(45);
  const [vGo, setVGo] = useState(4000000);
  const [vNo, setVNo] = useState(600000);
  const [cost, setCost] = useState(450000);

  const activePreset = PRESETS.find((x) => x.p === p && x.vGo === vGo && x.vNo === vNo && x.cost === cost)?.id ?? "";

  const ev = (p / 100) * vGo + (1 - p / 100) * vNo - cost;
  const breakEven = solveBreakEven(vGo, vNo, cost);
  const netGo = vGo - cost;
  const netNoGo = vNo - cost;
  const multiple = cost > 0 ? (ev / cost).toFixed(1) + "×" : "—";
  const barWidth = Math.min(100, (Math.abs(ev) / Math.max(1, Math.max(vGo, cost))) * 100);

  const verdictChip =
    ev > 0
      ? { cls: "chip chip--teal", text: "Positive expected value" }
      : ev === 0
        ? { cls: "chip chip--ghost", text: "Break-even" }
        : { cls: "chip chip--red", text: "Negative expected value" };

  return (
    <div className="stack">
      <div className="row" role="group" aria-label="Example scenarios">
        <span className="filter-lab" style={{ marginRight: "0.2rem" }}>
          Scenarios
        </span>
        {PRESETS.map((preset) => (
          <button
            key={preset.id}
            type="button"
            className="fbtn"
            data-on={activePreset === preset.id}
            onClick={() => {
              setP(preset.p);
              setVGo(preset.vGo);
              setVNo(preset.vNo);
              setCost(preset.cost);
            }}
          >
            {preset.label}
          </button>
        ))}
      </div>

      <div className="roi">
        <div>
          <div className="roi-field">
            <div className="roi-top">
              <span className="roi-lab">
                P<sub>signal</sub> · chance of an actionable effect
              </span>
              <span className="roi-val">{p}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              step="1"
              value={p}
              onChange={(e) => setP(+e.target.value)}
              aria-label="Probability of a gravity signal"
            />
            <span className="roi-sub">MagRise exists to raise or lower this estimate cheaply before flight.</span>
          </div>

          <div className="roi-field">
            <div className="roi-top">
              <span className="roi-lab">
                V<sub>go</sub> · value if the answer is yes
              </span>
              <NumInput value={vGo} onChange={setVGo} label="Value if go" />
            </div>
            <input
              type="range"
              min="0"
              max="20000000"
              step="50000"
              value={Math.min(vGo, 20000000)}
              onChange={(e) => setVGo(+e.target.value)}
              aria-label="Value if go"
            />
            <span className="roi-sub">A viable high-concentration formulation, a patentable form, a scale-up you would otherwise get wrong.</span>
          </div>

          <div className="roi-field">
            <div className="roi-top">
              <span className="roi-lab">
                V<sub>no-go</sub> · value of a clean negative
              </span>
              <NumInput value={vNo} onChange={setVNo} label="Value of a no-go" />
            </div>
            <input
              type="range"
              min="0"
              max="5000000"
              step="25000"
              value={Math.min(vNo, 5000000)}
              onChange={(e) => setVNo(+e.target.value)}
              aria-label="Value of a no-go"
            />
            <span className="roi-sub">The work you stop funding, and the confidence to move on. The term people forget.</span>
          </div>

          <div className="roi-field">
            <div className="roi-top">
              <span className="roi-lab">
                C<sub>program</sub> · programme cost
              </span>
              <NumInput value={cost} onChange={setCost} label="Programme cost" />
            </div>
            <input
              type="range"
              min="0"
              max="3000000"
              step="10000"
              value={Math.min(cost, 3000000)}
              onChange={(e) => setCost(+e.target.value)}
              aria-label="Programme cost"
            />
            <span className="roi-sub">Feasibility, MagRise screening, flight and analysis.</span>
          </div>
        </div>

        <div className="roi-out">
          <div>
            <div className="row-between" style={{ alignItems: "center", marginBottom: "0.5rem" }}>
              <span className="caption">Expected value</span>
              <span className={verdictChip.cls}>{verdictChip.text}</span>
            </div>
            <div className={"roi-big" + (ev < 0 ? " roi-big--neg" : "")}>{fmtMoney(ev)}</div>
            <p className="mono" style={{ fontSize: "0.72rem", color: "var(--slate)", margin: "0.55rem 0 0", lineHeight: 1.5 }}>
              {p}% × {fmtMoney(vGo)} + {100 - p}% × {fmtMoney(vNo)} − {fmtMoney(cost)} = {fmtMoney(ev)}
            </p>
            <div className="roi-bar mt-3">
              <div
                className="roi-bar-fill"
                style={{
                  width: barWidth + "%",
                  background: ev >= 0 ? "var(--teal)" : "var(--red)"
                }}
              />
            </div>
          </div>

          <dl className="facts">
            <div>
              <dt>Expected return multiple</dt>
              <dd className="mono">{multiple}</dd>
            </div>
            <div>
              <dt>If signal (Go) net</dt>
              <dd className="mono">{fmtMoney(netGo)}</dd>
            </div>
            <div>
              <dt>If no signal (No-Go) net</dt>
              <dd className="mono">{fmtMoney(netNoGo)}</dd>
            </div>
          </dl>

          <div>
            <span className="caption" style={{ display: "block", marginBottom: "0.35rem" }}>
              Break-even probability
            </span>
            <div className="mono" style={{ fontSize: "1.05rem" }}>
              {breakEven.display}
            </div>
            <p style={{ fontSize: "0.82rem", color: "var(--slate)", lineHeight: 1.55, margin: "0.4rem 0 0", maxWidth: "38ch" }}>
              {breakEven.explanation}
            </p>
          </div>

          <div style={{ borderTop: "1px solid var(--rule-soft)", paddingTop: "0.9rem" }}>
            <p className="roi-note" style={{ margin: 0 }}>
              Illustrative tool. Your proposal uses figures agreed with you. Not a quote, a forecast or financial advice.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
