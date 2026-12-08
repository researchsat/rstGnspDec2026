/* ResearchSat — Home */

function CompareSlider({ height }) {
  const [pos, setPos] = React.useState(46);
  const ref = React.useRef(null);
  const dragging = React.useRef(false);

  const setFromEvent = (clientX) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const p = ((clientX - r.left) / r.width) * 100;
    setPos(Math.max(2, Math.min(98, p)));
  };

  React.useEffect(() => {
    const move = (e) => {
      if (!dragging.current) return;
      const x = e.touches ? e.touches[0].clientX : e.clientX;
      setFromEvent(x);
    };
    const up = () => { dragging.current = false; };
    window.addEventListener('mousemove', move);
    window.addEventListener('mouseup', up);
    window.addEventListener('touchmove', move, { passive: true });
    window.addEventListener('touchend', up);
    return () => {
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mouseup', up);
      window.removeEventListener('touchmove', move);
      window.removeEventListener('touchend', up);
    };
  }, []);

  return (
    <figure className="figure" style={{ margin: 0 }}>
      <div
        className="compare"
        ref={ref}
        style={height ? { aspectRatio: height } : undefined}
        onMouseDown={(e) => { dragging.current = true; setFromEvent(e.clientX); }}
        onTouchStart={(e) => { dragging.current = true; setFromEvent(e.touches[0].clientX); }}
      >
        <img src="assets/img/micrograph-ground.jpg" alt="Protein crystals grown in a laboratory on Earth: irregular, clustered, many different sizes." />
        <div className="compare-after" style={{ clipPath: 'inset(0 0 0 ' + pos + '%)' }}>
          <img src="assets/img/micrograph-orbit.jpg" alt="Protein crystals grown in microgravity: uniform, evenly sized, well separated." />
        </div>
        <div className="compare-line" style={{ left: pos + '%' }}>
          <div className="compare-knob" role="slider" aria-label="Drag to compare ground-grown and orbit-grown crystals"
            aria-valuemin="0" aria-valuemax="100" aria-valuenow={Math.round(pos)}
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'ArrowLeft') { setPos(p => Math.max(2, p - 4)); e.preventDefault(); }
              if (e.key === 'ArrowRight') { setPos(p => Math.min(98, p + 4)); e.preventDefault(); }
            }}
          >
            <svg width="15" height="11" viewBox="0 0 15 11" aria-hidden="true"><path d="M4.5 1L1 5.5 4.5 10M10.5 1L14 5.5 10.5 10" stroke="currentColor" strokeWidth="1.2" fill="none" /></svg>
          </div>
        </div>
        <span className="compare-tag compare-tag--l">1 g · ground control</span>
        <span className="compare-tag compare-tag--r">µg · orbit</span>
      </div>
      <FigureNote num="Fig. 01">
        Same material, same scale, same analytics. Ground-grown crystals sort themselves by size; in orbit they do not.
        <span className="tbc" style={{ marginLeft: '0.5rem' }}>Illustrative render</span>
      </FigureNote>
    </figure>
  );
}

const HERO_COPY = {
  eyebrow: 'APAC’s first microgravity CRO/CDMO',
  h1a: 'Gravity is',
  h1b: 'hiding something',
  h1c: 'in your process.',
  sub: 'ResearchSat removes gravity as a variable, first on the ground, then in orbit, so you can see how your molecules, particles and cells really behave and make a go/no-go call on evidence.'
};

function HomeHeroA({ go }) {
  return (
    <section className="hero">
      <div className="wrap">
        <div className="heroA">
          <div>
            <div className="hero-eyebrow-row">
              <p className="eyebrow"><span className="dot" />{HERO_COPY.eyebrow}</p>
            </div>
            <h1 style={{ maxWidth: '15ch' }}>Gravity is hiding something in your process.</h1>
            <p className="lede hero-sub">{HERO_COPY.sub}</p>
            <div className="hero-ctas">
              <a className="btn btn--primary btn--lg" href="#/contact" onClick={(e) => { e.preventDefault(); go('contact'); }}>Book a feasibility call</a>
              <a className="btn btn--ghost btn--lg" href="#/evidence" onClick={(e) => { e.preventDefault(); go('evidence'); }}>See the evidence <span className="arw">→</span></a>
            </div>
            <p className="hero-proof">
              The approach behind results from Merck, Amgen, Procter &amp; Gamble, JAXA and ESA. Sources on every claim.
            </p>
          </div>
          <div>
            <CompareSlider />
          </div>
        </div>
      </div>
    </section>
  );
}

function HomeHeroB({ go }) {
  return (
    <section className="hero" style={{ paddingBottom: 'clamp(2rem, 4vw, 3rem)' }}>
      <div className="wrap">
        <div className="heroB">
          <div className="heroB-top">
            <div>
              <div className="hero-eyebrow-row">
                <p className="eyebrow"><span className="dot" />{HERO_COPY.eyebrow}</p>
                <span className="chip chip--ghost">Adelaide, South Australia</span>
              </div>
              <h1 style={{ maxWidth: '16ch' }}>
                Gravity is hiding something in your process.
              </h1>
            </div>
            <div>
              <p className="lede" style={{ maxWidth: '34ch' }}>{HERO_COPY.sub}</p>
              <div className="hero-ctas" style={{ marginTop: '1.6rem' }}>
                <a className="btn btn--primary" href="#/contact" onClick={(e) => { e.preventDefault(); go('contact'); }}>Book a feasibility call</a>
                <a className="link-arrow" href="#/evidence" onClick={(e) => { e.preventDefault(); go('evidence'); }}>See the evidence <span className="arw">→</span></a>
              </div>
            </div>
          </div>

          <div style={{ display: 'grid', gap: '1px', background: 'var(--rule)', marginTop: '2rem', gridTemplateColumns: '1fr 1fr' }}>
            <div style={{ background: 'var(--paper)' }}>
              <div style={{ position: 'relative' }}>
                <img src="assets/img/micrograph-ground.jpg" alt="Protein crystals grown on Earth" style={{ width: '100%', aspectRatio: '16/7', objectFit: 'cover' }} />
                <span className="splitfig-lab">1 g · ground control</span>
              </div>
            </div>
            <div style={{ background: 'var(--paper)' }}>
              <div style={{ position: 'relative' }}>
                <img src="assets/img/micrograph-orbit.jpg" alt="Protein crystals grown in microgravity" style={{ width: '100%', aspectRatio: '16/7', objectFit: 'cover' }} />
                <span className="splitfig-lab">µg · orbit</span>
              </div>
            </div>
          </div>
          <div className="figure-cap">
            <span>Fig. 01 — Same material, same scale. The difference is not the molecule. It is the motion.</span>
            <span><span className="tbc">Illustrative render</span></span>
          </div>

          <p style={{ marginTop: '1.5rem', fontSize: '0.83rem', color: 'var(--slate)', maxWidth: '60ch', lineHeight: 1.55 }}>
            The approach behind results from Merck, Amgen, Procter &amp; Gamble, JAXA and ESA. Sources on every claim.
          </p>
        </div>
      </div>
    </section>
  );
}

function Home({ variant }) {
  const { go } = useRoute();

  const env = [
    { t: 'No buoyancy-driven convection', d: 'Growth controlled by diffusion, so crystals and solidification fronts form more evenly', a: 'convection' },
    { t: 'No sedimentation', d: 'Particles stay suspended long enough to measure true stability and uniform growth', a: 'sedimentation' },
    { t: 'No container needed', d: 'Levitated samples melt and solidify without wall contamination or wall-seeded nucleation', a: 'containerless' },
    { t: 'Ultra-high vacuum at scale', d: 'Very low pressure behind a shield, with no chamber walls to outgas', a: 'vacuum' },
    { t: 'Mechanical unloading', d: 'Bone, muscle and cells lose gravity loading, which speeds up some disease-like changes', a: 'unloading' }
  ];

  const stages = [
    { n: '01', name: 'Stage one', t: 'Feasibility', d: 'We map where gravity could be affecting your process and write a testable hypothesis.', gate: 'Is there a gravity-sensitive mechanism?' },
    { n: '02', name: 'Stage two', t: 'MagRise screen', d: 'Magnetic levitation on the ground tests the hypothesis in weeks.', gate: 'Does reduced effective gravity change the result?' },
    { n: '03', name: 'Stage three', t: 'ADI-Lab mission', d: 'We fly the shortlisted conditions with matched ground controls.', gate: 'Is the orbital signal real and large enough to act on?' },
    { n: '04', name: 'Stage four', t: 'Data package', d: 'Analysis, ground-to-orbit comparison and a recommendation you can take to your CMC, R&amp;D or investment committee.' }
  ];

  return (
    <div className="page-enter">
      {variant === 'B' ? <HomeHeroB go={go} /> : <HomeHeroA go={go} />}

      {/* PROBLEM STRIP */}
      <SectionPlain className="section--rule section--tight">
        <div className="gutter">
          <div className="gutter-label"><span className="num">01</span>The problem</div>
          <div>
            <h2 style={{ maxWidth: '22ch' }}>On Earth, every fluid process has three uninvited guests.</h2>
            <p className="body measure mt-3">
              Heavier particles sink. Warm, light fluid rises and stirs the mix. Everything touches a wall. These effects are so constant that most labs stop seeing them, yet they shape crystal size, particle stability, cell organisation and alloy structure. You cannot switch them off in a normal lab. In orbit, they drop away.
            </p>
            <div className="grid-3 mt-5" style={{ gap: '1px', background: 'var(--rule)', borderTop: '1px solid var(--ink)' }}>
              {[
                ['01', 'Sedimentation', 'Particles and cells settle before they can organise.'],
                ['02', 'Convection', 'Density differences stir the fluid and blur the process you want to measure.'],
                ['03', 'Container contact', 'Walls seed unwanted crystals, contaminate melts and distort shape.']
              ].map(([n, t, d]) => (
                <div key={n} style={{ background: 'var(--paper)', padding: '1.35rem 1.25rem 1.5rem' }}>
                  <span className="mono" style={{ fontSize: '0.62rem', letterSpacing: '0.1em', color: 'var(--slate)' }}>{n}</span>
                  <h3 style={{ fontSize: '1.18rem', margin: '0.55rem 0 0.4rem' }}>{t}</h3>
                  <p style={{ fontSize: '0.9rem', color: 'var(--ink-70)', lineHeight: 1.55, margin: 0 }}>{d}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </SectionPlain>

      {/* WHAT SPACE REMOVES */}
      <SectionPlain>
        <div className="gutter">
          <div className="gutter-label"><span className="num">02</span>Five conditions</div>
          <div>
            <div className="row-between" style={{ alignItems: 'flex-end' }}>
              <h2 style={{ maxWidth: '18ch' }}>Space is not a destination. It is an instrument.</h2>
              <a className="link-arrow" href="#/why-space" onClick={(e) => { e.preventDefault(); go('why-space'); }}>Why space <span className="arw">→</span></a>
            </div>
            <p className="body measure mt-3 mb-4">
              Low Earth orbit gives you five conditions that are expensive or impossible to hold on the ground. Each one has a track record.
            </p>
            <div style={{ borderTop: '1px solid var(--ink)' }}>
              {env.map((e, i) => (
                <a
                  key={e.a}
                  href="#/why-space"
                  onClick={(ev) => { ev.preventDefault(); go('why-space'); }}
                  style={{
                    display: 'grid', gridTemplateColumns: '2.2rem minmax(0,1fr) auto', gap: '1rem',
                    alignItems: 'baseline', padding: '1.15rem 0', borderBottom: '1px solid var(--rule-soft)',
                    transition: 'background 160ms ease'
                  }}
                  className="envrow"
                >
                  <span className="mono" style={{ fontSize: '0.62rem', color: 'var(--slate)' }}>{String(i + 1).padStart(2, '0')}</span>
                  <span>
                    <span style={{ display: 'block', fontFamily: 'var(--serif)', fontSize: '1.16rem', letterSpacing: '-0.01em', marginBottom: '0.2rem' }}>{e.t}</span>
                    <span style={{ display: 'block', fontSize: '0.9rem', color: 'var(--ink-70)', lineHeight: 1.5 }}>{e.d}</span>
                  </span>
                  <span style={{ color: 'var(--slate)', fontSize: '0.95rem' }}>→</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </SectionPlain>

      {/* PROOF STRIP */}
      <SectionPlain band>
        <div className="gutter">
          <div className="gutter-label"><span className="num">03</span>Evidence</div>
          <div>
            <div className="row-between" style={{ alignItems: 'flex-end' }}>
              <h2 style={{ maxWidth: '20ch' }}>What others found when they removed gravity</h2>
              <a className="link-arrow" href="#/evidence" onClick={(e) => { e.preventDefault(); go('evidence'); }}>See all 11 case studies <span className="arw">→</span></a>
            </div>
          </div>
        </div>
        <div className="wrap" style={{ marginTop: '2rem' }}>
          <div className="proof-scroll" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(260px, 1fr))', gap: '1px', background: 'var(--rule)' }}>
            {CASES.slice(0, 4).map(c => (
              <div key={c.id} role="link" tabIndex={0} className="prooflink"
                onClick={() => go('evidence', { id: c.id })}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go('evidence', { id: c.id }); } }}
                style={{ background: 'var(--band)', padding: '1.35rem', display: 'flex', flexDirection: 'column', gap: '0.7rem', cursor: 'pointer' }}>
                <span className="plain-case-org mono" style={{ fontSize: '0.6rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--teal)' }}>{c.org}</span>
                <span className="mono" style={{ fontSize: '0.6rem', letterSpacing: '0.08em', color: 'var(--slate)' }}>{c.year}</span>
                <span style={{ fontSize: '0.9rem', lineHeight: 1.55, color: 'var(--ink-70)' }}>
                  <Rich parts={c.result} />
                </span>
                <div className="chip-row" style={{ marginTop: 'auto', paddingTop: '0.4rem' }}>
                  {c.env.map(e => <span className="chip chip--teal" key={e}>{ENV_LABELS[e]}</span>)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </SectionPlain>

      {/* VALUE TRIAD */}
      <SectionPlain>
        <div className="gutter">
          <div className="gutter-label"><span className="num">04</span>Deliverable</div>
          <div>
            <h2>What you leave with</h2>
            <div className="grid-3 mt-4" style={{ borderTop: '1px solid var(--ink)', gap: '0 2.5rem' }}>
              {[
                ['Decision', 'A clear go or no-go on a formulation, crystal form or process route, before you commit a program budget to it.'],
                ['Data', 'Matched ground and orbital datasets that your scientists and models can use long after the mission.'],
                ['Asset', 'Process insight, publications, potential IP and a story that survives investor due diligence.']
              ].map(([t, d], i) => (
                <div key={t} style={{ paddingTop: '1.25rem' }}>
                  <span className="mono" style={{ fontSize: '0.6rem', letterSpacing: '0.1em', color: 'var(--slate)' }}>{String(i + 1).padStart(2, '0')}</span>
                  <h3 style={{ fontSize: '1.5rem', margin: '0.5rem 0 0.6rem' }}>{t}</h3>
                  <p style={{ fontSize: '0.94rem', color: 'var(--ink-70)', lineHeight: 1.6, margin: 0 }}>{d}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </SectionPlain>

      {/* HOW IT WORKS */}
      <SectionPlain band>
        <div className="gutter">
          <div className="gutter-label"><span className="num">05</span>Programme</div>
          <div>
            <div className="row-between" style={{ alignItems: 'flex-end' }}>
              <h2 style={{ maxWidth: '20ch' }}>Ground first. Orbit only when the data says so.</h2>
              <a className="link-arrow" href="#/how-it-works" onClick={(e) => { e.preventDefault(); go('how-it-works'); }}>How the stages and gates work <span className="arw">→</span></a>
            </div>
          </div>
        </div>
        <div className="wrap" style={{ marginTop: '2.5rem' }}>
          <div className="timeline timeline--h">
            {stages.map((s, i) => (
              <div className="stage" key={s.n}>
                <div className="stage-rail">
                  <div className="stage-dot">{s.n}</div>
                  {i < stages.length - 1 ? <div className="stage-line" /> : null}
                </div>
                <div className="stage-body">
                  <span className="stage-name">{s.name}</span>
                  <h3 className="stage-title">{s.t}</h3>
                  <p className="stage-desc" dangerouslySetInnerHTML={{ __html: s.d }} />
                  {s.gate ? (
                    <div className="gate">
                      <span className="gate-d" />
                      <span className="gate-txt">Gate {i + 1} · {s.gate}</span>
                    </div>
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        </div>
      </SectionPlain>

      {/* WHO IT'S FOR */}
      <SectionPlain>
        <div className="gutter">
          <div className="gutter-label"><span className="num">06</span>Who it’s for</div>
          <div>
            <h2>Four kinds of team, one question</h2>
            <div className="grid-2 mt-4" style={{ borderTop: '1px solid var(--ink)', gap: '0 2.5rem' }}>
              {[
                ['Biologics formulation teams', 'High-concentration antibodies, viscosity, aggregation, crystalline suspensions.'],
                ['Small-molecule solid-state teams', 'Polymorph screening, crystal size and habit, metastable forms.'],
                ['Cell and tissue researchers', '3D spheroids, organoids, stem cell expansion, disease models.'],
                ['Materials and manufacturing', 'Alloys, glasses, fibres, colloids and thin films.']
              ].map(([t, d]) => (
                <div key={t} style={{ padding: '1.15rem 0', borderBottom: '1px solid var(--rule-soft)' }}>
                  <h3 style={{ fontSize: '1.14rem', marginBottom: '0.3rem' }}>{t}</h3>
                  <p style={{ fontSize: '0.9rem', color: 'var(--ink-70)', lineHeight: 1.55, margin: 0 }}>{d}</p>
                </div>
              ))}
            </div>
            <p className="mt-4">
              <a className="link-arrow" href="#/first-mission" onClick={(e) => { e.preventDefault(); go('first-mission'); }}>First mission? Start here <span className="arw">→</span></a>
            </p>
          </div>
        </div>
      </SectionPlain>

      {/* HONESTY */}
      <SectionPlain className="section--tight">
        <div className="wrap">
          <Honesty
            kicker="Where we say no"
            title="When we will tell you not to fly"
          >If your process does not depend on how things move, settle or touch walls in a fluid, space will not help, and we will say so in the feasibility call. If MagRise shows no effect, we will recommend stopping. A clean “no” for the cost of a screen is a good result.</Honesty>
        </div>
      </SectionPlain>

      {/* ABOUT STRIP */}
      <SectionPlain className="section--rule">
        <div className="split split--wide-left" style={{ alignItems: 'center' }}>
          <div>
            <p className="eyebrow mb-3">About ResearchSat</p>
            <p className="body measure" style={{ fontSize: '1.05rem' }}>
              ResearchSat is based in Adelaide, South Australia. Our ADI-Lab payloads have flown on three sub-orbital missions (2022, 2024, 2026), and we are preparing for an ISS mission in 2027 <TBC>dates and mission name</TBC>. Founded by aerospace engineers and materials scientists.
            </p>
            <p className="mt-4">
              <a className="link-arrow" href="#/about" onClick={(e) => { e.preventDefault(); go('about'); }}>About the company <span className="arw">→</span></a>
            </p>
          </div>
          <div>
            <p className="caption mb-2">Partners and flight providers</p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1px', background: 'var(--rule-soft)', border: '1px solid var(--rule-soft)' }}>
              {[1, 2, 3, 4, 5, 6].map(i => (
                <div key={i} style={{ background: 'var(--paper)', aspectRatio: '2.4/1', display: 'grid', placeItems: 'center' }}>
                  <span className="mono" style={{ fontSize: '0.52rem', letterSpacing: '0.09em', textTransform: 'uppercase', color: 'var(--slate)', textAlign: 'center', padding: '0 0.4rem' }}>Logo {String(i).padStart(2, '0')} <TBC>asset</TBC></span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </SectionPlain>

      <CTABand
        line="Have a process where gravity might be the problem? Let’s find out in 30 minutes."
        button="Book a feasibility call"
      />
    </div>
  );
}

Object.assign(window, { Home, CompareSlider });
