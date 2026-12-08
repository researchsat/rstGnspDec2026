/* ResearchSat — MagRise, ADI-Lab, How It Works */

function SpecTable({ rows }) {
  return (
    <div className="spec">
      {rows.map(([k, v, tbc]) => (
        <div className="spec-row" key={k}>
          <div className="spec-k">{k}</div>
          <div className="spec-v">{tbc ? <TBC>{v || 'confirm value'}</TBC> : v}</div>
        </div>
      ))}
    </div>
  );
}

/* ---------- MagRise ---------- */
function MagRise() {
  const { go } = useRoute();

  return (
    <div className="page-enter">
      <section className="hero">
        <div className="wrap">
          <div className="gutter">
            <div className="gutter-label">Page 05 · Service</div>
            <div>
              <div className="hero-eyebrow-row">
                <p className="eyebrow"><span className="dot" />Ground stage · Available now</p>
              </div>
              <h1 style={{ maxWidth: '19ch' }}>Find out on the ground whether orbit is worth it.</h1>
              <p className="lede hero-sub" style={{ maxWidth: '52ch' }}>
                MagRise uses magnetic levitation to reduce the effective gravity acting on your sample. It is the fastest, lowest-cost way to test whether gravity is shaping your process, and the first stage of every ResearchSat program.
              </p>
              <div className="hero-ctas">
                <a className="btn btn--primary" href="#/contact" onClick={(e) => { e.preventDefault(); go('contact'); }}>Request a MagRise quote</a>
                <a className="btn btn--ghost" href="#/how-it-works" onClick={(e) => { e.preventDefault(); go('how-it-works'); }}>How MagRise feeds a flight <span className="arw">→</span></a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="section--tight" style={{ borderTop: '1px solid var(--rule)' }}>
        <div className="wrap">
          <div className="split">
            <div>
              <p className="eyebrow mb-3">Principle</p>
              <h2 style={{ maxWidth: '15ch' }}>Levitation, explained in one paragraph</h2>
            </div>
            <div className="prose body">
              <p>
                Water, proteins and most organic materials are weakly repelled by a strong magnetic field. Inside a field with a steep gradient, that repulsion can be tuned to balance the sample’s weight. Gravity is still there, but its effect on the fluid is cancelled, so convection slows and particles stop settling.
              </p>
              <p>
                Researchers have used this approach to damp, stop and even reverse convection during protein crystal growth<SourceChip id="R16" />, and to grow high-quality protein crystals under quasi-microgravity on Earth<SourceChip id="R16" />.
              </p>
            </div>
          </div>
        </div>
        <div className="wrap" style={{ marginTop: '3rem' }}>
          <div style={{ display: 'grid', gap: '1px', background: 'var(--rule)', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))' }}>
            {[
              ['01', 'Field gradient', 'A steep magnetic gradient is applied across the bore.'],
              ['02', 'Diamagnetic lift', 'Weak repulsion opposes the sample’s weight.'],
              ['03', 'Cancelled effect', 'Convection slows. Particles stop settling.'],
              ['04', 'Measured against 1 g', 'Identical material, same lab, same analytics.']
            ].map(([n, t, d]) => (
              <div key={n} style={{ background: 'var(--paper)', padding: '1.25rem' }}>
                <span className="mono" style={{ fontSize: '0.6rem', color: 'var(--slate)', letterSpacing: '0.1em' }}>{n}</span>
                <h3 style={{ fontSize: '1.05rem', margin: '0.5rem 0 0.35rem' }}>{t}</h3>
                <p style={{ fontSize: '0.86rem', color: 'var(--ink-70)', lineHeight: 1.55, margin: 0 }}>{d}</p>
              </div>
            ))}
          </div>
          <p className="caption mt-3">
            Schematic of the method, not a hardware drawing. <span className="tbc">Cross-section illustration needed</span>
          </p>
        </div>
      </section>

      {/* WHAT YOU CAN TEST */}
      <SectionPlain band>
        <div className="gutter">
          <div className="gutter-label"><span className="num">Scope</span>What you can test</div>
          <div>
            <h2 className="mb-4">Four material classes, one screening stage</h2>
            <div className="numlist">
              {[
                ['High-concentration antibody and protein formulations', 'Aggregation, viscosity, sub-visible particles, phase behaviour.'],
                ['Protein and small-molecule crystallisation', 'Size distribution, habit, yield, polymorph outcome.'],
                ['Colloids, emulsions and suspensions', 'Coarsening, creaming, sedimentation-free stability.'],
                ['Crystallisation conditions shortlisted for an ADI-Lab flight', 'The same sample, carried from screen to orbital design.']
              ].map(([t, d], i) => (
                <div className="numrow" key={t}>
                  <div className="n">{String(i + 1).padStart(2, '0')}</div>
                  <div>
                    <div className="t">{t}</div>
                    <div className="d">{d}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </SectionPlain>

      {/* SPECS */}
      <SectionPlain>
        <div className="gutter">
          <div className="gutter-label"><span className="num">Spec</span>Platform</div>
          <div>
            <div className="row-between mb-4">
              <h2>Specifications</h2>
              <span className="chip chip--red">To confirm before launch</span>
            </div>
            <SpecTable rows={[
              ['Effective gravity range', 'confirm value', true],
              ['Sample format and volume', 'confirm value', true],
              ['Temperature range and control', 'confirm value', true],
              ['Run duration', 'confirm value', true],
              ['Parallel samples per run', 'confirm value', true],
              ['In-situ observation', 'confirm value', true],
              ['Controls included', '1 g controls in the same lab, same material, same analytics']
            ]} />
          </div>
        </div>
      </SectionPlain>

      {/* WHAT YOU RECEIVE */}
      <SectionPlain band>
        <div className="gutter">
          <div className="gutter-label"><span className="num">Output</span>Deliverable</div>
          <div>
            <h2 className="mb-4" style={{ maxWidth: '22ch' }}>Every MagRise program ends with a decision document</h2>
            <div className="numlist mt-4">
              {[
                'Study design and hypothesis, agreed before any run.',
                'Raw and processed data for every sample and control.',
                'Statistical comparison against 1 g controls, with effect sizes and confidence intervals.',
                'A Gate 1 recommendation: stop, redesign, or proceed to a flight case.',
                'If you proceed: a flight design, the conditions to fly and the predicted effect.'
              ].map((t, i) => (
                <div className="numrow" key={i}>
                  <div className="n">{String(i + 1).padStart(2, '0')}</div>
                  <div className="d" style={{ color: 'var(--ink-70)' }}>{t}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </SectionPlain>

      {/* OPTIONS */}
      <SectionPlain>
        <div className="gutter">
          <div className="gutter-label"><span className="num">Options</span>Programme</div>
          <div>
            <h2 className="mb-4">Three ways to buy a screen</h2>
            <div className="tbl-wrap">
              <table className="tbl">
                <thead><tr><th>Option</th><th>Best for</th><th>Scope</th><th>Typical duration</th></tr></thead>
                <tbody>
                  <tr>
                    <td><strong>Screen</strong></td>
                    <td>Testing one hypothesis on one material</td>
                    <td>Small condition set vs. 1 g controls</td>
                    <td className="num-cell"><TBC>weeks</TBC></td>
                  </tr>
                  <tr>
                    <td><strong>Study</strong></td>
                    <td>Mapping a formulation or crystallisation space</td>
                    <td>Larger design of experiments, several materials</td>
                    <td className="num-cell"><TBC>weeks</TBC></td>
                  </tr>
                  <tr>
                    <td><strong>Bridge</strong></td>
                    <td>Teams planning an orbital mission</td>
                    <td>MagRise study plus flight design and ground-control plan</td>
                    <td className="num-cell"><TBC>weeks</TBC></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </SectionPlain>

      {/* HONESTY */}
      <SectionPlain className="section--tight">
        <div className="wrap">
          <Honesty kicker="The limit" title="Where MagRise is not a fair stand-in for orbit">
            Strong magnetic fields can affect living systems in their own right. One study found that the field itself masked the effects seen in real microgravity in single-celled organisms that sense gravity<SourceChip id="R17" />. MagRise is strongest for physical systems: formulations, crystallisation and colloids. For cell and tissue work we will recommend a different ground method or go straight to orbit, and we will tell you why.
          </Honesty>
        </div>
      </SectionPlain>

      {/* WHY GROUND FIRST */}
      <SectionPlain className="section--rule">
        <div className="gutter">
          <div className="gutter-label"><span className="num">Rationale</span>Ground first</div>
          <div>
            <h2 className="mb-3" style={{ maxWidth: '20ch' }}>Why ground-first protects your budget</h2>
            <p className="body measure" style={{ fontSize: '1.02rem' }}>
              An orbital slot is scarce and slow to schedule. MagRise lets you discard weak conditions and fly only the ones with a signal. When you do fly, the MagRise data becomes the ground reference that your orbital results are compared against, using concordance and agreement statistics, so you know how far the ground simulation can be trusted for future work.
            </p>
          </div>
        </div>
      </SectionPlain>

      <CTABand line="Tell us the material and the question. We will tell you whether MagRise can answer it." button="Request a MagRise quote" />
    </div>
  );
}

/* ---------- ADI-Lab ---------- */
function ADILab() {
  const { go } = useRoute();

  const missionSteps = [
    ['Design review', 'Hypothesis, conditions, controls and analytics agreed.'],
    ['Sample preparation and stability testing', 'Proves the sample survives the hold times before launch and after return.'],
    ['Integration', 'Samples loaded into ADI-Lab units; ground-control units loaded at the same time.'],
    ['Flight', 'Autonomous run in microgravity, with data logged.'],
    ['Return and recovery', 'Samples recovered and shipped under controlled conditions.'],
    ['Analysis', 'Flight vs. ground comparison and the Gate 3 recommendation.']
  ];

  return (
    <div className="page-enter">
      <section className="hero">
        <div className="wrap">
          <div className="gutter">
            <div className="gutter-label">Page 06 · Service</div>
            <div>
              <div className="hero-eyebrow-row">
                <p className="eyebrow"><span className="dot" />Orbital stage</p>
                <span className="chip chip--teal">ISS mission 2027 <TBC>confirm</TBC></span>
              </div>
              <h1 style={{ maxWidth: '18ch' }}>Real microgravity, matched to your ground data.</h1>
              <p className="lede hero-sub" style={{ maxWidth: '52ch' }}>
                ADI-Lab is ResearchSat’s autonomous experiment platform. It flies the conditions that passed the MagRise screen, alongside identical ground controls, so the orbital result can be read with confidence.
              </p>
              <div className="hero-ctas">
                <a className="btn btn--primary" href="#/contact" onClick={(e) => { e.preventDefault(); go('contact'); }}>Reserve payload space</a>
                <a className="btn btn--ghost" href="#heritage">See flight heritage ↓</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TWO WAYS TO FLY */}
      <SectionPlain className="section--rule">
        <div className="gutter">
          <div className="gutter-label"><span className="num">Choice</span>Two ways to fly</div>
          <div>
            <h2 className="mb-4">Match the flight to the speed of your process</h2>
            <div className="tbl-wrap">
              <table className="tbl">
                <thead><tr><th></th><th>Sub-orbital</th><th>ISS</th></tr></thead>
                <tbody>
                  <tr><td><strong>Microgravity time</strong></td><td>Minutes <TBC>confirm</TBC></td><td>Days to weeks <TBC>confirm</TBC></td></tr>
                  <tr><td><strong>Best for</strong></td><td>Fast events: nucleation onset, mixing, fluid and interface behaviour, hardware qualification</td><td>Slow processes: crystal growth, colloid ageing, cell and tissue culture, solidification</td></tr>
                  <tr><td><strong>Turnaround</strong></td><td>Shorter; sample returned within hours of landing <TBC>confirm</TBC></td><td>Longer; set by the cargo mission schedule</td></tr>
                  <tr><td><strong>Typical use</strong></td><td>Pathfinder before an ISS mission</td><td>Decision-grade orbital dataset</td></tr>
                </tbody>
              </table>
            </div>
            <p className="body measure mt-4">
              Most crystallisation and cell programs need the ISS. Sub-orbital flights are best for qualifying hardware and studying fast physics, and they cost less. We will recommend the one that fits your question, not the one with the next open slot.
            </p>
          </div>
        </div>
      </SectionPlain>

      {/* WHAT ADI-LAB DOES */}
      <SectionPlain band>
        <div className="gutter">
          <div className="gutter-label"><span className="num">Capability</span>What it does</div>
          <div>
            <h2 className="mb-4" style={{ maxWidth: '22ch' }}>Built for experiments that have to be repeatable</h2>
            <div className="numlist">
              {[
                ['Autonomous operation', 'Activation, temperature control and timed steps run without crew handling.', true],
                ['Sealed sample containment', 'Designed for biological and chemical samples.', true],
                ['On-orbit data capture', 'Imaging, temperature logging and other sensors.', true],
                ['Matched ground controls', 'Run in parallel on identical hardware, on the same timeline.', false],
                ['Post-flight analysis', 'In partner laboratories.', true]
              ].map(([t, d, tbc], i) => (
                <div className="numrow" key={t}>
                  <div className="n">{String(i + 1).padStart(2, '0')}</div>
                  <div>
                    <div className="t">{t} {tbc ? <TBC>confirm</TBC> : null}</div>
                    <div className="d">{d}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </SectionPlain>

      {/* SPECS */}
      <SectionPlain>
        <div className="gutter">
          <div className="gutter-label"><span className="num">Spec</span>Payload</div>
          <div>
            <div className="row-between mb-4">
              <h2>Specifications</h2>
              <span className="chip chip--red">To confirm before launch</span>
            </div>
            <SpecTable rows={[
              ['Payload form factor', 'confirm value', true],
              ['Experiment units per payload', 'confirm value', true],
              ['Sample volume per unit', 'confirm value', true],
              ['Temperature control range', 'confirm value', true],
              ['Pre-launch hold and late-load', 'confirm value', true],
              ['Return conditions', 'confirm value', true],
              ['On-orbit sensing', 'confirm value', true]
            ]} />
          </div>
        </div>
      </SectionPlain>

      {/* MISSION TIMELINE */}
      <SectionPlain band>
        <div className="gutter">
          <div className="gutter-label"><span className="num">Sequence</span>Mission timeline</div>
          <div>
            <h2 className="mb-4">From design review to decision</h2>
            <div style={{ borderTop: '1px solid var(--ink)' }}>
              {missionSteps.map(([t, d], i) => (
                <div key={t} style={{ display: 'grid', gridTemplateColumns: '2.4rem minmax(0,1fr)', gap: '1rem', padding: '1.05rem 0', borderBottom: '1px solid var(--rule-soft)' }}>
                  <span className="mono" style={{ fontSize: '0.65rem', color: 'var(--slate)', paddingTop: '0.28rem' }}>{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <div style={{ fontFamily: 'var(--serif)', fontSize: '1.1rem', marginBottom: '0.2rem' }}>{t}</div>
                    <div style={{ fontSize: '0.9rem', color: 'var(--ink-70)', lineHeight: 1.55 }}>{d}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </SectionPlain>

      {/* FLIGHT HERITAGE */}
      <SectionPlain id="heritage">
        <div className="gutter">
          <div className="gutter-label"><span className="num">Heritage</span>Missions</div>
          <div>
            <h2 className="mb-2">Flown, recovered, analysed</h2>
            <p className="body measure mb-4" style={{ fontSize: '0.95rem' }}>
              Three sub-orbital flights to date. Mission focus and outcomes are pending confirmation.
            </p>
            <div className="tbl-wrap">
              <table className="tbl">
                <thead><tr><th>Year</th><th>Mission type</th><th>Payload focus</th><th>Outcome</th></tr></thead>
                <tbody>
                  {['2026', '2024', '2022'].map(y => (
                    <tr key={y}>
                      <td className="num-cell">{y}</td>
                      <td>Sub-orbital</td>
                      <td><TBC>confirm</TBC></td>
                      <td><TBC>confirm</TBC></td>
                    </tr>
                  ))}
                  <tr>
                    <td className="num-cell">2027</td>
                    <td>ISS (in preparation)</td>
                    <td>Commercial and research payloads</td>
                    <td>Accepting payloads</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1px', background: 'var(--rule-soft)', marginTop: '2rem' }}>
              {['2022', '2024', '2026'].map(y => (
                <div key={y} style={{ background: 'var(--band)', aspectRatio: '4/3', display: 'grid', placeItems: 'center', position: 'relative' }}>
                  <span className="mono" style={{ fontSize: '0.55rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--slate)', textAlign: 'center', padding: '0 0.5rem' }}>
                    {y} mission photo
                    <br /><span className="tbc" style={{ marginTop: '0.35rem', display: 'inline-flex' }}>asset</span>
                  </span>
                </div>
              ))}
            </div>
            <p className="caption mt-3">One real photograph per mission. No 2024 ISS mission is shown, because none flew.</p>
          </div>
        </div>
      </SectionPlain>

      {/* RESERVE */}
      <SectionPlain band className="section--tight">
        <div className="gutter">
          <div className="gutter-label"><span className="num">Booking</span>ISS 2027</div>
          <div>
            <h2 className="mb-3" style={{ maxWidth: '20ch' }}>Space on the 2027 ISS mission is limited</h2>
            <p className="body measure mb-3">
              We are allocating the remaining experiment units on our 2027 ISS mission. Teams with MagRise data can move straight to flight design. Teams without it can run a fast MagRise screen to confirm the conditions worth flying.
            </p>
            <p style={{ fontSize: '0.82rem', color: 'var(--slate)', maxWidth: '52ch' }}>
              Allocation is confirmed once the design review is signed off. <TBC>booking terms</TBC>
            </p>
            <div className="hero-ctas">
              <a className="btn btn--primary" href="#/contact" onClick={(e) => { e.preventDefault(); go('contact'); }}>Reserve payload space</a>
            </div>
          </div>
        </div>
      </SectionPlain>

      <CTABand line="The flight is the expensive part. Let’s make sure it answers your question." button="Reserve payload space" />
    </div>
  );
}

/* ---------- How It Works ---------- */
function HowItWorks() {
  const { go } = useRoute();
  const [open, setOpen] = React.useState(0);

  const stages = [
    {
      n: '01', name: 'Stage one', title: 'Feasibility call',
      happens: 'We review your process, existing data and goals, and test the idea against the physics.',
      receive: 'A yes, a no, or a sharper hypothesis.',
      duration: 'One call, free',
      gate: { q: 'Is there a gravity-sensitive mechanism?', yes: 'Proceed to a MagRise screen.', no: 'Stop. No charge beyond the call.' }
    },
    {
      n: '02', name: 'Stage two', title: 'MagRise screen',
      happens: 'Your material runs under reduced effective gravity alongside 1 g controls.',
      receive: 'Dataset, effect sizes, Gate 1 memo.',
      duration: 'confirm weeks', durationTbc: true,
      gate: { q: 'Does reduced effective gravity change the result?', yes: 'Design a flight case.', no: 'Stop, or redesign the hypothesis. The dataset is yours.' }
    },
    {
      n: '03', name: 'Stage three', title: 'Flight design',
      happens: 'We choose the conditions to fly, the controls and the analytics, and estimate expected value.',
      receive: 'Flight plan, sample stability plan, go/no-go estimate.',
      duration: 'confirm weeks', durationTbc: true,
      gate: { q: 'Is the predicted orbital effect large enough to change a decision?', yes: 'Book a flight slot.', no: 'Stay on the ground; use the MagRise data.' }
    },
    {
      n: '04', name: 'Stage four', title: 'ADI-Lab mission',
      happens: 'Samples fly with identical ground controls on the same timeline.',
      receive: 'Recovered samples, on-orbit logs.',
      duration: 'Set by flight schedule', durationTbc: true,
      gate: { q: 'Is the orbital signal real and large enough to act on?', yes: 'Proceed to the decision package.', no: 'Record the negative; recommend ground alternatives.' }
    },
    {
      n: '05', name: 'Stage five', title: 'Decision package',
      happens: 'Flight vs. ground analysis, concordance and agreement statistics, interpretation.',
      receive: 'Report, raw data, recommendation, optional publication support.',
      duration: 'confirm weeks after return', durationTbc: true,
      gate: null
    }
  ];

  return (
    <div className="page-enter">
      <section className="hero">
        <div className="wrap">
          <div className="gutter">
            <div className="gutter-label">Page 07 · Process</div>
            <div>
              <h1 style={{ maxWidth: '20ch' }}>Five stages. Four gates. You can stop at any of them.</h1>
              <p className="lede hero-sub" style={{ maxWidth: '50ch' }}>
                Every ResearchSat program is staged so that each step costs less than the one after it, and each gate asks one question before you spend more.
              </p>
              <div className="hero-ctas">
                <a className="btn btn--primary" href="#/contact" onClick={(e) => { e.preventDefault(); go('contact'); }}>Start with a feasibility call</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SectionPlain className="section--rule">
        <div className="gutter">
          <div className="gutter-label"><span className="num">Map</span>Programme</div>
          <div>
            <div className="row-between mb-4">
              <h2>How a ResearchSat program runs</h2>
              <span className="caption">5 stages · 4 gates</span>
            </div>
            <div className="timeline timeline--h">
              {stages.slice(0, 5).map((s, i) => (
                <div className="stage" key={s.n}>
                  <div className="stage-rail">
                    <div className="stage-dot">{s.n}</div>
                    {i < 4 ? <div className="stage-line" /> : null}
                  </div>
                  <div className="stage-body">
                    <span className="stage-name">{s.name}</span>
                    <h3 className="stage-title">{s.title}</h3>
                    {s.gate ? (
                      <div className="gate">
                        <span className="gate-d" />
                        <span className="gate-txt">Gate {i} · {s.gate.q}</span>
                      </div>
                    ) : (
                      <div className="gate"><span className="gate-txt" style={{ color: 'var(--slate)' }}>Ends with a recommendation</span></div>
                    )}
                  </div>
                </div>
              ))}
            </div>
            <p className="body mt-4" style={{ fontSize: '0.94rem', maxWidth: '64ch' }}>
              Only a “yes” at each gate moves a program forward; every “no” ends it with a dataset and a written recommendation.
            </p>
          </div>
        </div>
      </SectionPlain>

      {/* STAGE DETAIL */}
      <SectionPlain band>
        <div className="gutter">
          <div className="gutter-label"><span className="num">Detail</span>Stage by stage</div>
          <div>
            <h2 className="mb-4">What happens, what you receive</h2>
            <div className="acc">
              {stages.map((s, i) => (
                <div className="acc-item" key={s.n} data-open={open === i}>
                  <button className="acc-q" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
                    <span style={{ display: 'flex', alignItems: 'baseline', gap: '0.9rem' }}>
                      <span className="mono" style={{ fontSize: '0.65rem', color: 'var(--slate)' }}>{s.n}</span>
                      <span>{s.title}</span>
                    </span>
                    <span className="acc-icon" aria-hidden="true" />
                  </button>
                  <div className="acc-a">
                    <div className="acc-a-inner">
                      <div style={{ display: 'grid', gap: '0.9rem', paddingBottom: '1.4rem' }}>
                        <div>
                          <span className="case-field-k">What happens</span>
                          <p style={{ margin: 0, fontSize: '0.94rem', color: 'var(--ink-70)', lineHeight: 1.6, maxWidth: '66ch' }}>{s.happens}</p>
                        </div>
                        <div>
                          <span className="case-field-k">You receive</span>
                          <p style={{ margin: 0, fontSize: '0.94rem', color: 'var(--ink-70)', lineHeight: 1.6 }}>{s.receive}</p>
                        </div>
                        <div>
                          <span className="case-field-k">Typical duration</span>
                          <p style={{ margin: 0, fontSize: '0.94rem', color: 'var(--ink-70)' }}>
                            {s.durationTbc ? <TBC>{s.duration}</TBC> : s.duration}
                          </p>
                        </div>
                        {s.gate ? (
                          <div style={{ borderTop: '1px solid var(--rule-soft)', paddingTop: '0.9rem', display: 'grid', gap: '0.5rem' }}>
                            <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'baseline' }}>
                              <span className="gate-d" style={{ marginTop: '0.3rem' }} />
                              <span style={{ fontSize: '0.88rem', color: 'var(--ink)' }}><strong style={{ fontWeight: 600 }}>Gate.</strong> {s.gate.q}</span>
                            </div>
                            <div style={{ display: 'grid', gap: '0.35rem', paddingLeft: '1.1rem' }}>
                              <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--teal)' }}>Yes → {s.gate.yes}</p>
                              <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--slate)' }}>No → {s.gate.no}</p>
                            </div>
                          </div>
                        ) : null}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </SectionPlain>

      {/* HOW WE WORK */}
      <SectionPlain>
        <div className="split">
          <div>
            <p className="eyebrow mb-3">Working together</p>
            <h2 className="mb-4" style={{ maxWidth: '16ch' }}>How we work with you</h2>
            <div className="numlist">
              {[
                ['One scientific lead', 'From the first call to the final report.'],
                ['Confidentiality first', 'NDA before technical detail; your data and IP stay yours.', true],
                ['Agreed in advance', 'The hypothesis, the measurement and what counts as a meaningful change are written down before any run.'],
                ['Regular updates', 'At every stage, and a gate meeting before each spend decision.']
              ].map(([t, d, tbc], i) => (
                <div className="numrow" key={t}>
                  <div className="n">{String(i + 1).padStart(2, '0')}</div>
                  <div>
                    <div className="t">{t}</div>
                    <div className="d">{d} {tbc ? <TBC>standard terms</TBC> : null}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div>
            <p className="eyebrow mb-3">From you</p>
            <h2 className="mb-4" style={{ maxWidth: '16ch' }}>What we need from you</h2>
            <div className="card card--fill" style={{ display: 'grid', gap: '0.85rem' }}>
              {[
                'A clear question, or a problem we can shape into one.',
                'Enough material for the screen and controls (we will specify quantities).',
                'Your existing characterisation data and the analytics you trust.',
                'A named decision-maker for each gate.'
              ].map((t, i) => (
                <div key={i} style={{ display: 'flex', gap: '0.7rem', alignItems: 'baseline' }}>
                  <svg width="12" height="10" viewBox="0 0 12 10" aria-hidden="true" style={{ flex: 'none' }}><path d="M1 5l3.2 3.2L11 1.5" stroke="#107E7D" strokeWidth="1.5" fill="none" /></svg>
                  <span style={{ fontSize: '0.92rem', lineHeight: 1.55, color: 'var(--ink-70)' }}>{t}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </SectionPlain>

      <CTABand line="The first gate is a conversation. It costs nothing." button="Start with a feasibility call" />
    </div>
  );
}

Object.assign(window, { MagRise, ADILab, HowItWorks, SpecTable });
