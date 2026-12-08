/* ResearchSat — About, Contact */

function About() {
  const { go } = useRoute();

  return (
    <div className="page-enter">
      <section className="hero">
        <div className="wrap">
          <div className="gutter">
            <div className="gutter-label">Page 10 · About</div>
            <div>
              <h1 style={{ maxWidth: '19ch' }}>We treat gravity as a variable, not a backdrop.</h1>
              <p className="lede hero-sub" style={{ maxWidth: '50ch' }}>
                ResearchSat helps pharma, biotech and materials teams find out whether gravity is shaping their process, and what to do about it.
              </p>
            </div>
          </div>
        </div>
      </section>

      <SectionPlain className="section--rule">
        <div className="gutter">
          <div className="gutter-label"><span className="num">01</span>Story</div>
          <div>
            <h2 style={{ maxWidth: '16ch' }}>Why we built a staged model</h2>
            <p className="body measure mt-3" style={{ fontSize: '1.04rem' }}>
              ResearchSat started with a simple observation: microgravity research has a 30-year record of useful results, but most companies cannot tell whether it applies to them, and the industry has mostly sold flights rather than answers.
            </p>
            <p className="body measure mt-3">
              We built a staged model, ground screening first and orbit second, so clients can reach a decision at the lowest cost that will support it. <TBC>founding year and origin details</TBC>
            </p>
          </div>
        </div>
      </SectionPlain>

      <SectionPlain band>
        <div className="gutter">
          <div className="gutter-label"><span className="num">02</span>Beliefs</div>
          <div>
            <h2 className="mb-4">What we believe</h2>
            <div className="grid-3" style={{ borderTop: '1px solid var(--ink)', gap: '0 2.5rem' }}>
              {[
                ['Evidence before excitement', 'Every claim we make links to a source, and every program starts with a hypothesis.'],
                ['Ground first', 'If a cheaper test can answer the question, we run it first.'],
                ['A clear “no” is a good result', 'We are paid to help you decide, not to fly.']
              ].map(([t, d], i) => (
                <div key={t} style={{ paddingTop: '1.2rem' }}>
                  <span className="mono" style={{ fontSize: '0.6rem', letterSpacing: '0.1em', color: 'var(--slate)' }}>{String(i + 1).padStart(2, '0')}</span>
                  <h3 style={{ fontSize: '1.3rem', margin: '0.5rem 0 0.55rem' }}>{t}</h3>
                  <p style={{ fontSize: '0.92rem', color: 'var(--ink-70)', lineHeight: 1.6, margin: 0 }}>{d}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </SectionPlain>

      <SectionPlain>
        <div className="gutter">
          <div className="gutter-label"><span className="num">03</span>Team</div>
          <div>
            <div className="row-between mb-4">
              <h2>Who you will work with</h2>
              <span className="chip chip--ghost">Photos to supply <TBC>asset</TBC></span>
            </div>
            <div className="grid-2" style={{ gap: '1.5rem 2.5rem' }}>
              {[
                ['RaviTeja Duggineni', 'Founder and CEO', 'Aerospace engineer and PhD candidate at the University of Adelaide researching microgravity solidification of metallic alloys and in-space manufacturing.'],
                ['Jibin Jeffrey Dhanaraj', 'Co-founder and CTO', 'Leads ADI-Lab payload engineering and flight operations.']
              ].map(([name, role, bio]) => (
                <div key={name} style={{ borderTop: '1px solid var(--ink)', paddingTop: '1.1rem' }}>
                  <div style={{
                    aspectRatio: '4/3', background: 'var(--band)', display: 'grid', placeItems: 'center',
                    marginBottom: '1rem', border: '1px solid var(--rule-soft)'
                  }}>
                    <span className="mono" style={{ fontSize: '0.55rem', letterSpacing: '0.09em', textTransform: 'uppercase', color: 'var(--slate)' }}>Portrait <TBC>asset</TBC></span>
                  </div>
                  <h3 style={{ fontSize: '1.3rem' }}>{name}</h3>
                  <p className="mono" style={{ fontSize: '0.62rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--teal)', margin: '0.3rem 0 0.6rem' }}>{role}</p>
                  <p style={{ fontSize: '0.9rem', lineHeight: 1.6, color: 'var(--ink-70)', margin: 0 }}>{bio}</p>
                  <p style={{ marginTop: '0.5rem' }}><TBC>bio wording</TBC></p>
                </div>
              ))}
            </div>

            <div className="mt-5" style={{ borderTop: '1px solid var(--rule)', paddingTop: '1.2rem' }}>
              <div className="row-between mb-2">
                <span className="case-field-k" style={{ margin: 0 }}>Advisors and partners</span>
                <TBC>names, roles and approved logos</TBC>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(110px, 1fr))', gap: '1px', background: 'var(--rule-soft)' }}>
                {[1, 2, 3, 4, 5].map(i => (
                  <div key={i} style={{ background: 'var(--paper)', aspectRatio: '2.6/1', display: 'grid', placeItems: 'center' }}>
                    <span className="mono" style={{ fontSize: '0.5rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--slate)' }}>Logo {String(i).padStart(2, '0')}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </SectionPlain>

      <SectionPlain band>
        <div className="split">
          <div>
            <p className="eyebrow mb-3">Location</p>
            <h2 className="mb-3">Why Adelaide</h2>
            <p className="body">
              Adelaide is home to the Australian Space Agency and a growing space and life-sciences precinct. It is also where the glass preforms for the first commercial-length optical fibre drawn in space were made, at the University of Adelaide.
            </p>
            <p className="body mt-3">
              Being here puts us close to the people and facilities that make staged microgravity programs work, and makes us APAC’s first microgravity CRO/CDMO. <TBC>precinct or address detail</TBC>
            </p>
          </div>
          <div>
            <span className="case-field-k">Milestones</span>
            <div style={{ borderTop: '1px solid var(--ink)', marginTop: '0.6rem' }}>
              {[
                ['—', 'ResearchSat founded', true],
                ['2022', 'First ADI-Lab sub-orbital flight', false],
                ['2024', 'Second sub-orbital flight', false],
                ['2026', 'Third sub-orbital flight', false],
                ['2027', 'ISS mission (in preparation)', false]
              ].map(([y, d, tbc], i) => (
                <div key={i} style={{ display: 'grid', gridTemplateColumns: '4.5rem minmax(0,1fr)', gap: '1rem', padding: '0.85rem 0', borderBottom: '1px solid var(--rule-soft)', alignItems: 'baseline' }}>
                  <span className="mono" style={{ fontSize: '0.72rem', color: tbc ? 'var(--slate)' : 'var(--ink)', letterSpacing: '0.04em' }}>{tbc ? <TBC>year</TBC> : y}</span>
                  <span style={{ fontSize: '0.92rem', color: 'var(--ink-70)' }}>{d}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </SectionPlain>

      <CTABand line="Want to work with us or join us?" button="Get in touch" />
    </div>
  );
}

/* ---------- Contact ---------- */
function Contact() {
  const [sent, setSent] = React.useState(false);
  const [errors, setErrors] = React.useState({});
  const [values, setValues] = React.useState({
    name: '', org: '', role: '', email: '', decision: '',
    material: '', interest: [], timeline: '', consent: false
  });

  const set = (k, v) => setValues(s => ({ ...s, [k]: v }));

  const validate = () => {
    const e = {};
    if (!values.name.trim()) e.name = 'Please add your name.';
    if (!values.org.trim()) e.org = 'Please add your organisation.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) e.email = 'Please check this email address.';
    if (!values.decision.trim()) e.decision = 'One or two sentences is plenty.';
    if (!values.consent) e.consent = 'We need this to reply to you.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = (ev) => {
    ev.preventDefault();
    if (!validate()) {
      const first = document.querySelector('[aria-invalid="true"]');
      if (first) first.focus();
      return;
    }
    setSent(true);
  };

  if (sent) {
    return (
      <div className="page-enter">
        <section className="section" style={{ minHeight: '60vh' }}>
          <div className="wrap-tight">
            <p className="eyebrow mb-3">Enquiry received</p>
            <div className="form-success">
              <h2 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.4rem)' }}>Thanks. Your message is with our science team.</h2>
              <p>We will reply within two business days. In the meantime, the Evidence page shows what others found.</p>
              <div className="row mt-3">
                <a className="btn btn--ink" href="#/evidence" onClick={(e) => { e.preventDefault(); RS.go('evidence'); }}>See the evidence</a>
                <button className="btn btn--ghost" onClick={() => { setSent(false); setValues({ name: '', org: '', role: '', email: '', decision: '', material: '', interest: [], timeline: '', consent: false }); }}>Send another enquiry</button>
              </div>
            </div>
            <p style={{ marginTop: '1.5rem', fontSize: '0.82rem', color: 'var(--slate)' }}>
              This prototype form does not transmit data. On the live site it posts to ResearchSat’s enquiry pipeline. <TBC>response time</TBC>
            </p>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="page-enter">
      <section className="hero">
        <div className="wrap">
          <div className="gutter">
            <div className="gutter-label">Page 10 · Contact</div>
            <div>
              <h1 style={{ maxWidth: '18ch' }}>Tell us what you are trying to decide.</h1>
              <p className="lede hero-sub" style={{ maxWidth: '50ch' }}>
                A scientist, not a salesperson, will read your message and reply within two business days <TBC>response time</TBC>. The first feasibility call is free.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section--tight" style={{ borderTop: '1px solid var(--rule)' }}>
        <div className="wrap">
          <div className="split split--form" style={{ gap: '3.5rem' }}>
            <form onSubmit={submit} noValidate>
              <div className="form-grid">
                <div className="field">
                  <label htmlFor="f-name">Name <span className="req">*</span></label>
                  <input id="f-name" value={values.name} onChange={(e) => set('name', e.target.value)}
                    aria-invalid={errors.name ? 'true' : 'false'} aria-describedby={errors.name ? 'e-name' : undefined} autoComplete="name" />
                  {errors.name ? <span className="field-err" id="e-name">{errors.name}</span> : null}
                </div>
                <div className="field">
                  <label htmlFor="f-org">Organisation <span className="req">*</span></label>
                  <input id="f-org" value={values.org} onChange={(e) => set('org', e.target.value)}
                    aria-invalid={errors.org ? 'true' : 'false'} aria-describedby={errors.org ? 'e-org' : undefined} autoComplete="organization" />
                  {errors.org ? <span className="field-err" id="e-org">{errors.org}</span> : null}
                </div>
                <div className="field">
                  <label htmlFor="f-role">Role</label>
                  <input id="f-role" value={values.role} onChange={(e) => set('role', e.target.value)} autoComplete="organization-title" />
                </div>
                <div className="field">
                  <label htmlFor="f-email">Email <span className="req">*</span></label>
                  <input id="f-email" type="email" value={values.email} onChange={(e) => set('email', e.target.value)}
                    aria-invalid={errors.email ? 'true' : 'false'} aria-describedby={errors.email ? 'e-email' : undefined} autoComplete="email" />
                  {errors.email ? <span className="field-err" id="e-email">{errors.email}</span> : null}
                </div>

                <div className="field span2">
                  <label htmlFor="f-decision">What are you trying to decide? <span className="req">*</span></label>
                  <textarea id="f-decision" value={values.decision} onChange={(e) => set('decision', e.target.value)}
                    aria-invalid={errors.decision ? 'true' : 'false'} aria-describedby={errors.decision ? 'e-decision' : 'h-decision'} />
                  {errors.decision ? <span className="field-err" id="e-decision">{errors.decision}</span> :
                    <span className="field-help" id="h-decision">One or two sentences is plenty. Example: “Whether our 180 mg/mL antibody can form a stable crystalline suspension.”</span>}
                </div>

                <div className="field">
                  <label htmlFor="f-material">Material type</label>
                  <select id="f-material" value={values.material} onChange={(e) => set('material', e.target.value)}>
                    <option value="">Select…</option>
                    {['Antibody or protein', 'Small molecule', 'Cells or tissue', 'Alloy or glass', 'Colloid or formulation', 'Not sure'].map(o => <option key={o} value={o}>{o}</option>)}
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="f-timeline">Timeline</label>
                  <select id="f-timeline" value={values.timeline} onChange={(e) => set('timeline', e.target.value)}>
                    <option value="">Select…</option>
                    {['Exploring', 'Within 6 months', 'Within 12 months', 'Tied to a funding round or grant'].map(o => <option key={o} value={o}>{o}</option>)}
                  </select>
                </div>

                <div className="field span2">
                  <label>Interested in</label>
                  <div className="checkrow" style={{ marginTop: '0.25rem' }}>
                    {['MagRise', 'ADI-Lab sub-orbital', 'ADI-Lab ISS 2027', 'Not sure yet'].map(o => (
                      <label className="check" key={o}>
                        <input type="checkbox" checked={values.interest.includes(o)}
                          onChange={(e) => set('interest', e.target.checked ? [...values.interest, o] : values.interest.filter(x => x !== o))} />
                        {o}
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              <hr className="hair" style={{ margin: '1.75rem 0' }} />

              <div className="field">
                <label className="check" style={{ fontFamily: 'var(--sans)', textTransform: 'none', letterSpacing: 0, fontSize: '0.86rem', color: 'var(--ink-70)', alignItems: 'flex-start' }}>
                  <input type="checkbox" checked={values.consent} onChange={(e) => set('consent', e.target.checked)} style={{ marginTop: '0.2rem' }}
                    aria-invalid={errors.consent ? 'true' : 'false'} aria-describedby={errors.consent ? 'e-consent' : undefined} />
                  <span>I agree to ResearchSat storing my details to respond to this enquiry. <span style={{ color: 'var(--teal)', textDecoration: 'underline', textUnderlineOffset: '3px' }}>Privacy policy</span></span>
                </label>
                {errors.consent ? <span className="field-err" id="e-consent">{errors.consent}</span> : null}
              </div>

              <div className="mt-4">
                <button className="btn btn--primary btn--lg" type="submit">Send enquiry</button>
              </div>
              <p style={{ marginTop: '1rem', fontSize: '0.78rem', color: 'var(--slate)', maxWidth: '58ch', lineHeight: 1.55 }}>
                We sign confidentiality agreements before any technical detail is shared. Don’t send confidential data through this form.
              </p>
            </form>

            <aside>
              <div style={{ borderTop: '1px solid var(--ink)', paddingTop: '1.1rem' }}>
                <span className="case-field-k">Direct</span>
                <p style={{ margin: '0.35rem 0 0', fontFamily: 'var(--serif)', fontSize: '1.15rem', lineHeight: 1.45 }}>
                  ResearchSat Pty Ltd<br />
                  Adelaide, South Australia
                </p>
                <p style={{ marginTop: '0.7rem', fontSize: '0.86rem', color: 'var(--slate)', lineHeight: 1.7 }}>
                  Email <TBC>address</TBC><br />
                  ABN <TBC>ABN</TBC><br />
                  LinkedIn <TBC>URL</TBC>
                </p>
              </div>

              <div className="mt-5" style={{ borderTop: '1px solid var(--rule)', paddingTop: '1.1rem' }}>
                <span className="case-field-k">What happens next</span>
                <div style={{ display: 'grid', gap: '0.55rem', marginTop: '0.5rem' }}>
                  {[
                    'A scientist reads it — not a sales person.',
                    'We reply within two business days.',
                    'A 30-minute feasibility call, free.',
                    'A written yes, no, or sharper hypothesis.'
                  ].map((t, i) => (
                    <div key={i} style={{ display: 'grid', gridTemplateColumns: '1.4rem minmax(0,1fr)', gap: '0.5rem', alignItems: 'baseline' }}>
                      <span className="mono" style={{ fontSize: '0.58rem', color: 'var(--slate)' }}>{String(i + 1).padStart(2, '0')}</span>
                      <span style={{ fontSize: '0.86rem', color: 'var(--ink-70)', lineHeight: 1.5 }}>{t}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="card card--mint mt-5">
                <p style={{ margin: 0, fontSize: '0.88rem', lineHeight: 1.6, color: 'var(--ink-70)' }}>
                  Not ready to talk? <a href="#/roi" style={{ color: 'var(--teal)', textDecoration: 'underline', textUnderlineOffset: '3px' }} onClick={(e) => { e.preventDefault(); RS.go('roi'); }}>Work the numbers on the ROI page</a> or <a href="#/evidence" style={{ color: 'var(--teal)', textDecoration: 'underline', textUnderlineOffset: '3px' }} onClick={(e) => { e.preventDefault(); RS.go('evidence'); }}>read the evidence</a>.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}

Object.assign(window, { About, Contact });
