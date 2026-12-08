/* ResearchSat — ROI & Go/No-Go */

function ROIEquation({ highlight }) {
  return (
    <div className="eq" role="math" aria-label="Expected value equals probability of signal times value if go, plus one minus probability of signal times value of no-go, minus programme cost">
      <span className="v">E[V]</span>
      <span className="op">=</span>
      <span className="v">P<sub>signal</sub></span>
      <span className="op">×</span>
      <span className="v">V<sub>go</sub></span>
      <span className="op">+</span>
      <span className="grp"><span className="v">(1 − P<sub>signal</sub>)</span></span>
      <span className="op">×</span>
      <span className="v" style={highlight === 'nogo' ? { color: 'var(--teal)' } : undefined}>V<sub>no-go</sub></span>
      <span className="op">−</span>
      <span className="v">C<sub>program</sub></span>
    </div>
  );
}

function fmtMoney(n) {
  if (!isFinite(n)) return '—';
  const neg = n < 0;
  const a = Math.abs(n);
  let s;
  if (a >= 1e6) s = (a / 1e6).toFixed(a >= 1e7 ? 0 : 1).replace(/\.0$/, '') + 'M';
  else if (a >= 1e3) s = (a / 1e3).toFixed(a >= 1e5 ? 0 : 0) + 'k';
  else s = a.toFixed(0);
  return (neg ? '−' : '') + '$' + s;
}

function ROIEstimator() {
  const [p, setP] = React.useState(45);
  const [vGo, setVGo] = React.useState(4000000);
  const [vNo, setVNo] = React.useState(600000);
  const [cost, setCost] = React.useState(450000);

  const ev = (p / 100) * vGo + (1 - p / 100) * vNo - cost;
  const breakEven = (vGo + cost - vNo) > 0 ? ((cost - vNo) / (vGo - vNo)) * 100 : NaN;
  const positive = ev >= 0;

  const NumInput = ({ value, onChange, label }) => (
    <input
      className="roi-num"
      type="text"
      inputMode="numeric"
      aria-label={label}
      value={value.toLocaleString('en-AU')}
      onChange={(e) => {
        const raw = e.target.value.replace(/[^0-9]/g, '');
        onChange(raw ? parseInt(raw, 10) : 0);
      }}
    />
  );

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
          <span className="caption" style={{ display: 'block', marginBottom: '0.5rem' }}>Expected value</span>
          <div className={'roi-big' + (positive ? '' : ' roi-big--neg')}>{fmtMoney(ev)}</div>
          <div className="roi-bar mt-3">
            <div className="roi-bar-fill" style={{ width: Math.max(0, Math.min(100, (ev / Math.max(1, vGo)) * 100)) + '%', background: positive ? 'var(--teal)' : 'var(--red)' }} />
          </div>
        </div>

        <div>
          <span className="caption" style={{ display: 'block', marginBottom: '0.35rem' }}>Break-even probability</span>
          <div className="mono" style={{ fontSize: '1.15rem' }}>
            {isFinite(breakEven) ? breakEven.toFixed(0) + '%' : '—'}
          </div>
          <p style={{ fontSize: '0.82rem', color: 'var(--slate)', lineHeight: 1.55, margin: '0.4rem 0 0', maxWidth: '36ch' }}>
            {isFinite(breakEven)
              ? 'Above this chance of a signal, the programme is worth more than it costs on your numbers.'
              : 'Set V go above V no-go to see a break-even point.'}
          </p>
        </div>

        <div style={{ borderTop: '1px solid var(--rule-soft)', paddingTop: '0.9rem' }}>
          <p className="roi-note" style={{ margin: 0 }}>
            Illustrative tool. Your proposal uses figures agreed with you. Not a quote, a forecast or financial advice.
          </p>
        </div>
      </div>
    </div>
  );
}

function ROI() {
  const { go } = useRoute();

  return (
    <div className="page-enter">
      <section className="hero">
        <div className="wrap">
          <div className="gutter">
            <div className="gutter-label">Page 04 · ROI</div>
            <div>
              <h1 style={{ maxWidth: '19ch' }}>A mission should pay for itself in decisions.</h1>
              <p className="lede hero-sub" style={{ maxWidth: '52ch' }}>
                Most of the return from microgravity research comes from what you decide afterwards: which formulation to develop, which form to file, which process to scale and which path to drop. Here is how we size that before you spend.
              </p>
              <div className="hero-ctas">
                <a className="btn btn--primary" href="#/contact" onClick={(e) => { e.preventDefault(); go('contact'); }}>Request a go/no-go assessment</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* THREE SOURCES */}
      <SectionPlain className="section--rule">
        <div className="gutter">
          <div className="gutter-label"><span className="num">01</span>Returns</div>
          <div>
            <h2 className="mb-4">Where the money comes from</h2>
            <div className="tbl-wrap">
              <table className="tbl">
                <thead><tr><th>Source</th><th>What it looks like</th><th>How to value it</th><th>Evidence</th></tr></thead>
                <tbody>
                  <tr>
                    <td><strong>Better decisions</strong></td>
                    <td>Committing to, or dropping, a formulation, form or process route earlier</td>
                    <td>The cost of the development work you avoid or redirect</td>
                    <td>Merck chose crystallisation conditions from flight data<SourceChip id="R1" /></td>
                  </tr>
                  <tr>
                    <td><strong>Reusable data</strong></td>
                    <td>Gravity-free benchmarks that calibrate your models and ground processes</td>
                    <td>Fewer ground iterations; better first-time-right scale-up</td>
                    <td>ESA CETSOL and ISS-EML data feed casting models<SourceChip id="R12" /></td>
                  </tr>
                  <tr>
                    <td><strong>New assets</strong></td>
                    <td>Process know-how, publications, potential patent filings, partner credibility</td>
                    <td>Licensing value, grant eligibility, due-diligence strength</td>
                    <td>Varda’s solid-state process patent<SourceChip id="R6" />; P&amp;G patents<SourceChip id="R8" /></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </SectionPlain>

      {/* THE MATHS */}
      <SectionPlain band>
        <div className="gutter">
          <div className="gutter-label"><span className="num">02</span>The maths</div>
          <div>
            <h2 style={{ maxWidth: '20ch' }}>The simple maths behind every proposal</h2>
            <p className="body measure mt-3">
              Every ResearchSat proposal includes this estimate, filled in with your numbers and agreed before any money is spent.
            </p>
            <div className="mt-5"><ROIEquation /></div>

            <div className="grid-2 mt-5" style={{ gap: '1.5rem 2.5rem' }}>
              {[
                ['P signal', 'The chance the program shows a gravity effect large enough to act on. MagRise exists to raise or lower this estimate cheaply before flight.'],
                ['V go', 'What acting on a positive result is worth to you: a viable high-concentration formulation, a patentable form, a scale-up you would otherwise get wrong.'],
                ['V no-go', 'What a clear negative is worth: the work you stop funding, and the confidence to move on.'],
                ['C program', 'Feasibility, MagRise screening, flight and analysis.']
              ].map(([t, d]) => (
                <div key={t}>
                  <span className="case-field-k mono">{t}</span>
                  <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--ink-70)', lineHeight: 1.6 }}>{d}</p>
                </div>
              ))}
            </div>

            <p className="body measure mt-5" style={{ fontSize: '1rem' }}>
              The term people forget is <em>V</em> no-go. A clean negative result, reached in weeks on the ground, is often worth more than the program costs, because it stops spending on a path that would have failed later.
            </p>
          </div>
        </div>
      </SectionPlain>

      {/* ESTIMATOR */}
      <SectionPlain>
        <div className="gutter">
          <div className="gutter-label"><span className="num">03</span>Try it</div>
          <div>
            <div className="row-between mb-4">
              <h2>Work the numbers yourself</h2>
              <span className="caption">Interactive · illustrative</span>
            </div>
            <ROIEstimator />
          </div>
        </div>
      </SectionPlain>

      {/* GATES */}
      <SectionPlain band>
        <div className="gutter">
          <div className="gutter-label"><span className="num">04</span>Gates</div>
          <div>
            <h2 className="mb-4">Four gates. You can stop at any of them.</h2>
            <div className="tbl-wrap">
              <table className="tbl">
                <thead><tr><th>Gate</th><th>Question</th><th>Evidence used</th><th>If no</th></tr></thead>
                <tbody>
                  <tr><td><strong>0. Fit</strong></td><td>Does your process depend on convection, sedimentation, wall contact or mechanical loading?</td><td>Feasibility call, literature, your existing data</td><td>Stop. No charge beyond the call.</td></tr>
                  <tr><td><strong>1. Signal</strong></td><td>Does lowering effective gravity on MagRise change a measurable outcome?</td><td>MagRise vs. 1 g controls, same material, same analytics</td><td>Stop, or redesign the hypothesis.</td></tr>
                  <tr><td><strong>2. Flight case</strong></td><td>Is the predicted orbital effect large enough to change a decision, and is the expected value positive?</td><td>Ground signal size, expected-value estimate, flight slot and cost</td><td>Stay on the ground; use the MagRise data.</td></tr>
                  <tr><td><strong>3. Action</strong></td><td>Did the orbital result reproduce and exceed ground controls?</td><td>Matched flight and ground data, ground-to-orbit concordance analysis</td><td>Record the negative; recommend ground alternatives.</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </SectionPlain>

      {/* NEGATIVE RESULT */}
      <SectionPlain>
        <div className="split">
          <div>
            <p className="eyebrow mb-3">Asymmetry</p>
            <h2 className="mb-3">A “no” is a deliverable</h2>
            <p className="body">
              Drug, material and device programs fail late and expensively. A staged program is built to fail early and cheaply when it is going to fail at all. If your material shows no gravity sensitivity on MagRise, you receive the dataset, the analysis and a written recommendation. That record also helps when investors or partners ask whether you checked.
            </p>
          </div>
          <div>
            <div className="card card--fill">
              <span className="honesty-kicker">For investor-backed teams</span>
              <h3 className="mb-2" style={{ fontSize: '1.35rem' }}>What due diligence will ask</h3>
              <p style={{ margin: 0, fontSize: '0.93rem', color: 'var(--ink-70)', lineHeight: 1.6 }}>
                Investors increasingly ask what a space mission actually produced. The answer that holds up is a hypothesis, matched controls, a dataset, an analysis and, where justified, a filing or paper. We build programs to leave that trail.
              </p>
              <p className="mt-3">
                <a className="link-arrow" href="#/first-mission" onClick={(e) => { e.preventDefault(); go('first-mission'); }}>First Mission <span className="arw">→</span></a>
              </p>
            </div>
          </div>
        </div>
      </SectionPlain>

      {/* WHEN NOT TO FLY */}
      <SectionPlain band className="section--tight">
        <div className="wrap">
          <div className="honesty honesty--band">
            <span className="honesty-kicker">The honest version</span>
            <h3 className="mb-3">Six cases where space is the wrong tool</h3>
            <div style={{ display: 'grid', gap: '0.75rem', marginTop: '1.2rem' }}>
              {[
                'Your process does not involve a fluid, a melt or living cells where things move, settle or touch walls.',
                'Your bottleneck is chemistry, potency or biology rather than structure or process.',
                'A cheaper ground fix (excipient change, gel growth, density matching) has not been tried yet.',
                'You cannot measure the outcome you care about after return, or the sample will not survive the trip.',
                'The decision you would make does not change whatever the result.',
                'The only goal is publicity. We will help you design a hypothesis first, or we will decline.'
              ].map((t, i) => (
                <div key={i} style={{ display: 'grid', gridTemplateColumns: '1.8rem minmax(0,1fr)', gap: '0.7rem', alignItems: 'baseline' }}>
                  <span className="mono" style={{ fontSize: '0.62rem', color: 'var(--teal)' }}>{String(i + 1).padStart(2, '0')}</span>
                  <span style={{ fontSize: '0.95rem', lineHeight: 1.6, color: 'var(--ink-70)' }}>{t}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </SectionPlain>

      <CTABand line="Bring one decision you need to make. We will tell you whether gravity can help you make it." button="Request a go/no-go assessment" />
    </div>
  );
}

Object.assign(window, { ROI, ROIEstimator });
