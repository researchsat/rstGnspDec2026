/* ResearchSat — Applications, First Mission */

const APPLICATIONS = [
  {
    id: 'biologics', num: '01', label: 'Biologics formulation',
    title: 'High-concentration antibodies and proteins',
    body: [
      [['Moving an antibody from intravenous infusion to a subcutaneous injection means packing a large dose into about 1 mL. At high concentration, viscosity climbs and aggregation risk grows', 'R18'], [' Crystalline suspensions are one route around this, and Merck showed that orbit can reveal crystallisation conditions that ground work then captures.', 'R1']]
    ],
    questions: [
      'Can this molecule form a uniform crystalline suspension?',
      'Which conditions narrow the particle-size distribution?',
      'How much of the aggregation we see is gravity-driven?',
      'Is the formulation’s behaviour on the ground a fair predictor of its intrinsic stability?'
    ],
    measures: [['Particle-size distribution, crystal habit and yield, monomer content, sub-visible particles, turbidity, viscosity.', true]],
    evidence: [['Merck pembrolizumab', 'merck-pembrolizumab']],
    good: 'Antibodies, fusion proteins or enzymes with a concentration or viscosity problem; programs considering crystalline suspensions; teams that need to separate gravity effects from intrinsic instability.',
    poor: 'Molecules whose instability is clearly chemical (oxidation, deamidation); programs where a standard excipient screen has not yet been run.'
  },
  {
    id: 'small-molecule', num: '02', label: 'Small-molecule solid state',
    title: 'Polymorphs, crystal size and form control',
    body: [
      [['A drug’s crystal form decides its solubility, stability and patent position. Convection and settling change how crystals start and grow, so removing them can shift size, habit and sometimes which form appears.', 'R5']]
    ],
    questions: [
      'Does reduced gravity change the form, size or habit we get?',
      'Can we grow larger, cleaner single crystals for structure determination?',
      'Does a metastable form survive the trip and stay stable on return?'
    ],
    measures: [['XRPD, DSC, microscopy, particle size and, through partners, single-crystal diffraction.', true]],
    evidence: [['Varda ritonavir', 'varda-ritonavir'], ['JAXA H-PGDS', 'jaxa-hpgds']],
    good: 'Compounds with a crowded or unstable form landscape; structure-based design programs stuck on crystal quality; lifecycle teams exploring new forms.',
    poor: 'Compounds with a single, robust form and no structure bottleneck.'
  },
  {
    id: 'cell-tissue', num: '03', label: 'Cell and tissue models',
    title: '3D tissues, stem cells and disease models',
    body: [
      [['Without gravity loading, many cell types lift off the dish and form 3D spheroids and organoids on their own. Research groups have used this to model tumours and metastasis', 'R13'], [', and early ISS work suggests stem-cell-derived heart cells can proliferate more in orbit.', 'R13']]
    ],
    questions: [
      'Does our cell type form better 3D structures without gravity?',
      'Does microgravity change proliferation, differentiation or drug response?',
      'Is a faster bone or muscle-loss model useful for our candidate?'
    ],
    measures: [['Imaging, viability, gene expression and other assays agreed per program.', true]],
    evidence: [['Stem cells and cardiomyocytes', 'stem-cells'], ['Amgen bone', 'amgen-bone']],
    ground: 'Magnetic levitation is not always a fair simulation for living cells. For cell work we may recommend a random positioning machine on the ground or go straight to orbit.',
    good: '3D model development, mechanobiology, musculoskeletal and cardiovascular targets.',
    poor: 'Assays that need constant medium exchange or handling that cannot be automated.'
  },
  {
    id: 'materials', num: '04', label: 'Advanced materials',
    title: 'Alloys, glasses, fibres, colloids and films',
    body: [
      [['In melts and suspensions, gravity stirs the fluid, sorts particles by weight and forces contact with containers. Removing those effects produces benchmark data that improves casting and additive-manufacturing models, and in some cases a better material.', 'R11']]
    ],
    questions: [
      'How does our alloy really solidify without melt flow?',
      'What are its true liquid properties?',
      'Does our glass or fibre crystallise less in microgravity?',
      'How stable is our colloid without settling?'
    ],
    measures: [['Microstructure (grain size and morphology), solidification parameters, thermophysical properties via partner facilities, colloid structure and ageing.', true]],
    evidence: [['ESA CETSOL', 'esa-cetsol'], ['ESA ISS-EML', 'esa-eml'], ['ZBLAN fibre', 'zblan-fibre'], ['P&G colloids', 'pg-colloids']],
    good: 'Alloy developers calibrating solidification models; specialty-glass and fibre makers; consumer-product formulators with shelf-life problems.',
    poor: 'Bulk structural production where ground processes already meet spec.'
  }
];

function Applications() {
  const { go } = useRoute();
  const [active, setActive] = React.useState('biologics');
  const a = APPLICATIONS.find(x => x.id === active);

  return (
    <div className="page-enter">
      <section className="hero">
        <div className="wrap">
          <div className="gutter">
            <div className="gutter-label">Page 08 · Applications</div>
            <div>
              <h1 style={{ maxWidth: '18ch' }}>Four places where gravity gets in the way.</h1>
              <p className="lede hero-sub" style={{ maxWidth: '52ch' }}>
                Each application below lists the questions we can help answer, what we measure, and how to tell whether your project is a good fit.
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="wrap">
        <div className="filterbar" style={{ gap: '0.4rem' }}>
          {APPLICATIONS.map((x, i) => (
            <button key={x.id} className="fbtn" data-on={active === x.id}
              style={{ fontSize: '0.7rem', padding: '0.5rem 0.75rem' }}
              onClick={() => setActive(x.id)}>
              {x.num} · {x.label}
            </button>
          ))}
        </div>
      </div>

      <section className="section--tight" style={{ paddingTop: '2.5rem' }}>
        <div className="wrap">
          <div className="gutter" key={a.id}>
            <div className="gutter-label"><span className="num">{a.num}</span>{a.label}</div>
            <div className="page-enter">
              <h2 style={{ maxWidth: '22ch' }}>{a.title}</h2>
              <p className="lede mt-3" style={{ maxWidth: '56ch', fontSize: '1.12rem' }}>
                <Rich parts={a.body[0]} />
              </p>

              <div className="split mt-5" style={{ gap: '3rem' }}>
                <div>
                  <span className="case-field-k">Questions we help answer</span>
                  <div style={{ display: 'grid', gap: '0.6rem', marginTop: '0.5rem' }}>
                    {a.questions.map((q, i) => (
                      <div key={i} style={{ display: 'grid', gridTemplateColumns: '1.6rem minmax(0,1fr)', gap: '0.5rem', alignItems: 'baseline' }}>
                        <span className="mono" style={{ fontSize: '0.6rem', color: 'var(--slate)' }}>{String(i + 1).padStart(2, '0')}</span>
                        <span style={{ fontSize: '0.94rem', lineHeight: 1.55, color: 'var(--ink-70)' }}>{q}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-5">
                    <span className="case-field-k">What we measure</span>
                    <p style={{ margin: 0, fontSize: '0.92rem', lineHeight: 1.6, color: 'var(--ink-70)' }}>
                      {a.measures[0][0]} {a.measures[0][1] ? <TBC>in-house vs. partner</TBC> : null}
                    </p>
                  </div>

                  <div className="mt-4">
                    <span className="case-field-k">Evidence</span>
                    <div className="chip-row" style={{ marginTop: '0.4rem' }}>
                      {a.evidence.map(([label, id]) => (
                        <a key={label} className="chip chip--teal" href={'#/evidence?id=' + id} style={{ cursor: 'pointer' }}
                          onClick={(e) => { e.preventDefault(); go('evidence', { id }); }}>{label} →</a>
                      ))}
                    </div>
                  </div>

                  {a.ground ? (
                    <div className="mt-4" style={{ borderLeft: '2px solid var(--mint)', paddingLeft: '0.85rem' }}>
                      <span className="case-field-k">Ground stage note</span>
                      <p style={{ margin: 0, fontSize: '0.88rem', lineHeight: 1.55, color: 'var(--ink-55)' }}>
                        {a.ground} <TBC>RPM service status</TBC>
                      </p>
                    </div>
                  ) : null}
                </div>

                <div>
                  <div style={{ display: 'grid', gap: '1px', background: 'var(--rule)', border: '1px solid var(--rule)' }}>
                    <div style={{ background: 'var(--paper)', padding: '1.25rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.6rem' }}>
                        <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><circle cx="6" cy="6" r="5.4" fill="none" stroke="#107E7D" strokeWidth="1" /><path d="M3.6 6.1l1.7 1.7L8.6 4.4" stroke="#107E7D" strokeWidth="1.3" fill="none" /></svg>
                        <span className="case-field-k" style={{ margin: 0, color: 'var(--teal)' }}>Good fit</span>
                      </div>
                      <p style={{ margin: 0, fontSize: '0.9rem', lineHeight: 1.6, color: 'var(--ink-70)' }}>{a.good}</p>
                    </div>
                    <div style={{ background: 'var(--band)', padding: '1.25rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.6rem' }}>
                        <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><circle cx="6" cy="6" r="5.4" fill="none" stroke="#687E7C" strokeWidth="1" /><path d="M3.8 3.8l4.4 4.4M8.2 3.8L3.8 8.2" stroke="#687E7C" strokeWidth="1.2" /></svg>
                        <span className="case-field-k" style={{ margin: 0 }}>Poor fit</span>
                      </div>
                      <p style={{ margin: 0, fontSize: '0.9rem', lineHeight: 1.6, color: 'var(--ink-55)' }}>{a.poor}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTABand line="Not sure which category you fit? Tell us the problem, not the category." button="Talk to a scientist" />
    </div>
  );
}

/* ---------- First Mission ---------- */
function FirstMission() {
  const { go } = useRoute();

  return (
    <div className="page-enter">
      <section className="hero">
        <div className="wrap">
          <div className="gutter">
            <div className="gutter-label">Page 09 · First mission</div>
            <div>
              <h1 style={{ maxWidth: '20ch' }}>Curious about space research? Start with a question, not a rocket.</h1>
              <p className="lede hero-sub" style={{ maxWidth: '52ch' }}>
                You have seen the headlines about drugs, stem cells and fibres made in orbit. You suspect it could matter for your company, but you are not sure why, how or what you would get. This page is for you.
              </p>
              <div className="hero-ctas">
                <a className="btn btn--primary" href="#/contact" onClick={(e) => { e.preventDefault(); go('contact'); }}>Plan my first mission</a>
              </div>
              <p style={{ marginTop: '2rem', fontFamily: 'var(--serif)', fontStyle: 'italic', fontSize: '1.35rem', color: 'var(--teal)', letterSpacing: '-0.01em' }}>
                Fly for the data. The story follows.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* HONEST VERSION */}
      <SectionPlain className="section--rule">
        <div className="gutter">
          <div className="gutter-label"><span className="num">01</span>Reality</div>
          <div>
            <h2 style={{ maxWidth: '22ch' }}>Why most first missions disappoint, and how to avoid it</h2>
            <p className="body measure mt-3">
              First missions usually fail in the same three ways. None of them is a launch failure.
            </p>
            <div className="numlist mt-4">
              {[
                ['No hypothesis', 'A sample flown “to see what happens” returns with nothing to compare it to and nothing to conclude.'],
                ['No ground controls', 'Without identical samples kept on Earth on the same timeline, any difference could come from the trip, the temperature or the time, not microgravity.'],
                ['No plan for the result', 'If nobody decided in advance what a positive or negative result would change, the data sits in a drawer.']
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
            <p className="body measure mt-4">
              A good first mission fixes all three before anything leaves the ground. That is what our feasibility and MagRise stages are for.
            </p>
          </div>
        </div>
      </SectionPlain>

      {/* FIVE QUESTIONS */}
      <SectionPlain band>
        <div className="gutter">
          <div className="gutter-label"><span className="num">02</span>Brief</div>
          <div>
            <div className="row-between mb-4">
              <h2>Your mission brief, in five questions</h2>
              <span className="chip chip--ghost">One-page PDF <TBC>asset</TBC></span>
            </div>
            <div style={{ display: 'grid', gap: '1px', background: 'var(--rule)', border: '1px solid var(--rule)' }}>
              {[
                ['What do you think gravity is doing to your material?', 'Settling, stirring, wall contact or mechanical loading. Name one.'],
                ['What would you measure to know?', 'A number you can measure before and after: particle size, viscosity, crystal form, gene expression, grain size.'],
                ['What change would matter?', 'The smallest difference that would change a decision.'],
                ['What will you do with each answer?', 'Write down the action for “yes” and for “no”.'],
                ['Who needs to believe the result?', 'Your R&D team, a partner, a regulator later, an investor. This sets the rigour.']
              ].map(([q, d], i) => (
                <div key={q} style={{ background: 'var(--band)', padding: '1.4rem 1.35rem', display: 'grid', gridTemplateColumns: '2.2rem minmax(0,1fr)', gap: '1rem' }}>
                  <span className="mono" style={{ fontSize: '0.65rem', color: 'var(--teal)', paddingTop: '0.3rem' }}>{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <h3 style={{ fontSize: '1.1rem', marginBottom: '0.3rem' }}>{q}</h3>
                    <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--ink-70)', lineHeight: 1.55 }}>{d}</p>
                  </div>
                </div>
              ))}
            </div>
            <p className="body mt-3" style={{ fontSize: '0.88rem', color: 'var(--slate)' }}>
              Can’t answer all five? That is normal. The feasibility call works through them with you.
            </p>
          </div>
        </div>
      </SectionPlain>

      {/* WHAT IT PRODUCES */}
      <SectionPlain>
        <div className="gutter">
          <div className="gutter-label"><span className="num">03</span>Output</div>
          <div>
            <h2 style={{ maxWidth: '24ch' }}>What you can show your board, partners and investors</h2>
            <div className="card card--fill mt-4" style={{ display: 'grid', gap: '0.85rem' }}>
              {[
                'A written hypothesis and study design, dated before flight',
                'Matched ground controls and a MagRise reference dataset',
                'Raw data and a statistical comparison with effect sizes',
                'A ground-to-orbit comparison showing how well ground tests predict orbit for your material',
                'A decision memo: what you will do next and why',
                'Where justified: a patent filing strategy, a conference abstract or paper, a grant application'
              ].map((t, i) => (
                <div key={i} style={{ display: 'flex', gap: '0.7rem', alignItems: 'baseline' }}>
                  <svg width="13" height="10" viewBox="0 0 13 10" aria-hidden="true" style={{ flex: 'none' }}><path d="M1 5.2l3.4 3.3L12 1.4" stroke="#107E7D" strokeWidth="1.6" fill="none" /></svg>
                  <span style={{ fontSize: '0.95rem', lineHeight: 1.55, color: 'var(--ink-70)' }}>{t}</span>
                </div>
              ))}
            </div>
            <p className="body measure mt-4">
              This is what turns a space mission from a press release into an asset that survives due diligence.
            </p>
          </div>
        </div>
      </SectionPlain>

      {/* TYPICAL PATH */}
      <SectionPlain band>
        <div className="gutter">
          <div className="gutter-label"><span className="num">04</span>Path</div>
          <div>
            <h2 className="mb-4">A typical first path</h2>
            <div className="tbl-wrap">
              <table className="tbl">
                <thead><tr><th>Step</th><th>What happens</th><th>What you get</th><th>Can you stop here?</th></tr></thead>
                <tbody>
                  <tr><td><strong>Feasibility call</strong></td><td>We test your idea against the physics</td><td>A yes, a no, or a sharper question</td><td>Yes, free</td></tr>
                  <tr><td><strong>MagRise screen</strong></td><td>Ground test of the hypothesis</td><td>Dataset, effect size, Gate 1 memo</td><td>Yes</td></tr>
                  <tr><td><strong>Flight design</strong></td><td>Conditions, controls and analytics for orbit</td><td>Flight plan and expected-value estimate</td><td>Yes</td></tr>
                  <tr><td><strong>ADI-Lab mission</strong></td><td>Orbital run with matched controls</td><td>Orbital dataset and final recommendation</td><td>End of program</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </SectionPlain>

      {/* FUNDING + STORY */}
      <SectionPlain>
        <div className="split">
          <div>
            <p className="eyebrow mb-3">Communications</p>
            <h2 className="mb-3" style={{ maxWidth: '18ch' }}>We help you talk about it accurately</h2>
            <p className="body">
              A space mission is a strong story. It is stronger when every claim in it can be checked. We help you draft announcements, investor updates and abstracts that say what the data shows and no more, so the story still stands when a technical reviewer reads it.
            </p>
            <p style={{ fontSize: '0.82rem', color: 'var(--slate)', marginTop: '0.9rem' }}>
              Joint announcements are agreed in writing before release. <TBC>policy</TBC>
            </p>
          </div>
          <div>
            <div className="card card--mint">
              <span className="honesty-kicker" style={{ color: 'var(--teal)' }}>Funding</span>
              <h3 className="mb-2" style={{ fontSize: '1.3rem' }}>Non-dilutive funding may cover part of the cost</h3>
              <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--ink-70)', lineHeight: 1.6 }}>
                Australian and international programs fund research and commercialisation. We can point you to programs your project may be eligible for and supply the technical sections of an application.
              </p>
              <p style={{ margin: '0.75rem 0 0' }}><TBC>which programmes to name</TBC></p>
            </div>
          </div>
        </div>
      </SectionPlain>

      {/* FAQ FOR FIRST TIMERS */}
      <SectionPlain band>
        <div className="gutter">
          <div className="gutter-label"><span className="num">05</span>Questions</div>
          <div>
            <h2 className="mb-4">For first-timers</h2>
            <Accordion name="fm" items={[
              { q: 'Do I need a space background?', a: 'No. You bring the material and the question. We bring the flight and microgravity science.' },
              { q: 'Is this just for big pharma?', a: 'No. Several of the results on our Evidence page came from start-ups, including LambdaVision and Flawless Photonics.' },
              { q: 'What if the result is negative?', a: 'You get a documented, controlled answer that stops you spending on a dead end. That is a result.' },
              { q: 'Can I fly just for marketing?', a: 'We will help you find a real question first. If there is none, we will tell you, because a mission with no data does not help your credibility.' },
              { q: 'How long does a first program take?', a: 'A MagRise screen takes weeks. An orbital mission depends on the flight schedule, typically months.' }
            ]} />
          </div>
        </div>
      </SectionPlain>

      <CTABand line="Bring the idea. We will help you turn it into a question worth flying." button="Plan my first mission" />
    </div>
  );
}

Object.assign(window, { Applications, FirstMission });
