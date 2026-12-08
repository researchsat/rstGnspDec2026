/* ResearchSat — FAQ, References, 404 */

const FAQ_GROUPS = [
  {
    id: 'science', n: '01', title: 'The science',
    items: [
      { q: 'Why does microgravity change anything at the molecular level?', a: 'It doesn’t act on single molecules in any meaningful way. It removes the motion that gravity creates from density differences in a fluid: sinking, rising and stirring. Without that motion, growth and ageing are driven by diffusion and chemistry, which is the process you actually want to see and control.' },
      { q: 'Is microgravity the only useful thing about space?', a: 'No. Orbit also allows container-free processing, very large-scale vacuum and the removal of mechanical loading on living tissue. The Why Space page covers each, with the evidence.' },
      { q: 'Can’t I just simulate microgravity on Earth?', a: 'Partly. Magnetic levitation, random positioning machines, clinostats and drop towers each reproduce some effects, for limited times or sample types, and each adds artefacts of its own. That is why we screen on the ground first and use orbit to confirm what matters.' },
      { q: 'What kinds of process benefit most?', a: 'Processes in fluids or melts where particles, crystals, droplets or cells move, settle or touch walls: crystallisation, colloid stability, solidification, layered assembly and 3D cell culture.' }
    ]
  },
  {
    id: 'process', n: '02', title: 'The process',
    items: [
      { q: 'Where do I start?', a: 'With a free feasibility call. We test your idea against the physics and either recommend a MagRise screen or tell you space is not the right tool.' },
      { q: 'Do I have to fly?', a: 'No. Many programs end after MagRise, either because the ground data answers the question or because it shows no gravity effect.' },
      { q: 'How long does it take?', a: 'A MagRise screen takes weeks. An orbital mission is set by the flight schedule and usually takes months from design review to results.' },
      { q: 'What do I need to provide?', a: 'Your material, any existing characterisation data, and a clear question. We help shape the question.' },
      { q: 'What if my sample is unstable?', a: 'We test hold-time stability before flight. If the sample cannot survive the timeline, we will say so before you commit to a flight.' }
    ]
  },
  {
    id: 'data', n: '03', title: 'The data',
    items: [
      { q: 'Is the data regulatory-grade or GMP?', a: 'No. ResearchSat produces decision-grade research data. It is designed to inform your development and CMC strategy, not to serve as a GMP release test or a submission-ready study. If later work needs GxP conditions, we will help you plan it with qualified partners.' },
      { q: 'Who owns the data and any IP?', a: 'You do, under the terms of your program agreement. We sign confidentiality agreements before technical discussions.' },
      { q: 'How do you know an orbital difference is real?', a: 'Every flight sample has an identical ground control run on the same timeline in the same hardware. We report effect sizes with uncertainty and compare ground and orbital results with concordance and agreement statistics.' },
      { q: 'Can we publish?', a: 'Yes, and we encourage it where your IP strategy allows. We can help with the methods and analysis sections.' }
    ]
  },
  {
    id: 'commercials', n: '04', title: 'The commercials',
    items: [
      { q: 'How much does it cost?', a: 'Programs are quoted on scope. A MagRise screen costs a small fraction of an orbital mission, which is why we always start there.' },
      { q: 'What is the return?', a: 'Usually a better decision made earlier, a reusable dataset and, sometimes, a new asset such as a process insight or patentable form. The ROI page shows how we estimate this with your numbers.' },
      { q: 'What if the result is negative?', a: 'You receive the data, the analysis and a recommendation. A controlled negative stops spending on a path that would have failed later.' },
      { q: 'Are you a launch provider?', a: 'No. We design and run the science and the payload, and fly with established launch and station providers.' }
    ]
  }
];

function FAQ() {
  const { go } = useRoute();
  const [query, setQuery] = React.useState('');

  const all = FAQ_GROUPS.flatMap(g => g.items.map(i => ({ ...i, group: g.title })));
  const hits = query.trim().length > 1
    ? all.filter(i => (i.q + ' ' + i.a).toLowerCase().includes(query.toLowerCase()))
    : null;

  return (
    <div className="page-enter">
      <section className="hero" style={{ paddingBottom: '1.5rem' }}>
        <div className="wrap">
          <div className="gutter">
            <div className="gutter-label">Page 11 · FAQ</div>
            <div>
              <h1>Straight answers.</h1>
              <p className="lede hero-sub" style={{ maxWidth: '46ch' }}>
                Why microgravity matters, how MagRise and ADI-Lab work, what the data is and isn’t, and what a programme costs in time and money.
              </p>
              <div style={{ maxWidth: '26rem', marginTop: '2rem' }}>
                <div className="field">
                  <label htmlFor="faq-q" className="sr-only">Search the FAQ</label>
                  <input id="faq-q" placeholder="Search questions…" value={query} onChange={(e) => setQuery(e.target.value)} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {hits ? (
        <section className="section--tight">
          <div className="wrap">
            <div className="gutter">
              <div className="gutter-label"><span className="num">{hits.length}</span>Matches</div>
              <div>
                {hits.length === 0 ? (
                  <p className="body">Nothing matches “{query}”. Try “cost”, “GMP”, “MagRise” or “timeline”.</p>
                ) : (
                  <Accordion name="search" items={hits.map(i => ({ q: i.q, a: i.group + ' — ' + i.a }))} defaultOpen={0} />
                )}
              </div>
            </div>
          </div>
        </section>
      ) : (
        FAQ_GROUPS.map((g) => (
          <section key={g.id} className="section--tight" id={g.id} style={{ paddingTop: '2.5rem', paddingBottom: '2.5rem' }}>
            <div className="wrap">
              <div className="gutter">
                <div className="gutter-label"><span className="num">{g.n}</span>{g.title}</div>
                <div>
                  <h2 style={{ fontSize: 'clamp(1.4rem, 2.2vw, 1.9rem)', marginBottom: '1.2rem' }}>{g.title}</h2>
                  <Accordion name={g.id} items={g.items} defaultOpen={-1} />
                </div>
              </div>
            </div>
          </section>
        ))
      )}

      <CTABand line="Question not here? Ask a scientist." button="Book a feasibility call" />
    </div>
  );
}

/* ---------- References ---------- */
function References() {
  const { params } = useRoute();
  const highlight = params && params.s ? parseInt(params.s, 10) : null;
  const ref = React.useRef(null);

  React.useEffect(() => {
    if (highlight) {
      const t = setTimeout(() => {
        const el = document.getElementById('src-' + highlight);
        if (el) {
          const y = el.getBoundingClientRect().top + window.scrollY - 140;
          window.scrollTo({ top: y, behavior: 'smooth' });
        }
      }, 120);
      return () => clearTimeout(t);
    }
  }, [highlight]);

  return (
    <div className="page-enter">
      <section className="hero" style={{ paddingBottom: '1.5rem' }}>
        <div className="wrap">
          <div className="gutter">
            <div className="gutter-label">Reference</div>
            <div>
              <h1>Every claim, with its limit.</h1>
              <p className="lede hero-sub" style={{ maxWidth: '50ch' }}>
                Each external fact on the site appears below with its source and the limit on how it may be phrased. Sources checked 6 December 2026.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section--tight" style={{ borderTop: '1px solid var(--rule)' }}>
        <div className="wrap">
          <div className="gutter">
            <div className="gutter-label"><span className="num">A</span>Claim register</div>
            <div>
              <h2 className="mb-4">How each claim may be phrased</h2>
              <div className="tbl-wrap">
                <table className="tbl">
                  <thead><tr><th>#</th><th>Claim as used on the site</th><th>Pages</th><th>Phrasing limit</th></tr></thead>
                  <tbody>
                    {CLAIMS.map(c => (
                      <tr key={c.id}>
                        <td className="num-cell">{c.id}</td>
                        <td>{c.claim}</td>
                        <td style={{ fontSize: '0.82rem' }}>{c.pages}</td>
                        <td style={{ fontSize: '0.84rem' }}>{c.limit}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section--tight" style={{ background: 'var(--band)' }}>
        <div className="wrap">
          <div className="gutter">
            <div className="gutter-label"><span className="num">B</span>Sources</div>
            <div ref={ref}>
              <h2 className="mb-4">Thirty-seven sources</h2>
              <ol style={{ listStyle: 'none', margin: 0, padding: 0, borderTop: '1px solid var(--ink)' }}>
                {SOURCES.map(s => (
                  <li key={s.n} id={'src-' + s.n} style={{
                    display: 'grid', gridTemplateColumns: '2.2rem minmax(0,1fr)', gap: '1rem',
                    padding: '0.9rem 0.6rem', borderBottom: '1px solid var(--rule-soft)',
                    background: highlight === s.n ? 'rgba(188,216,213,0.4)' : 'transparent',
                    scrollMarginTop: '6rem',
                    transition: 'background 400ms ease'
                  }}>
                    <span className="mono" style={{ fontSize: '0.68rem', color: 'var(--slate)', paddingTop: '0.15rem' }}>{s.n}</span>
                    <span style={{ fontSize: '0.885rem', lineHeight: 1.6, color: 'var(--ink-70)' }}>
                      {s.text}{' '}
                      {s.links.map(([l, url], i) => (
                        <React.Fragment key={l}><a href={url} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--teal)', textDecoration: 'underline', textUnderlineOffset: '2px' }}>{l}</a>{i < s.links.length - 1 ? ' · ' : ''}</React.Fragment>
                      ))}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      <SectionPlain>
        <div className="gutter">
          <div className="gutter-label"><span className="num">C</span>Before launch</div>
          <div>
            <h2 className="mb-3" style={{ maxWidth: '22ch' }}>Nine things still to confirm</h2>
            <p className="body measure mb-4">
              Every item below is marked on the site with a red ◆ marker. None of them should ship without a verified value.
            </p>
            <div style={{ display: 'grid', gap: '0.6rem' }}>
              {[
                'ADI-Lab flight years, mission types and outcomes (2022, 2024, 2026) and the 2027 ISS mission name and date',
                'MagRise and ADI-Lab specifications tables',
                'Typical durations for MagRise options and orbital missions',
                'Analytics in-house vs. partner; partner and provider names and logos',
                'RPM ground service status (affects Why Space and Applications)',
                'Container-free and vacuum availability through partners, or remove those availability chips',
                'Team bios, founding year, address, ABN, email, response-time promise',
                'IP terms, booking terms, announcement policy, whether to publish starting prices',
                'Image licences for NASA, ISS National Lab and Merck images'
              ].map((t, i) => (
                <label key={i} style={{ display: 'grid', gridTemplateColumns: '1.2rem minmax(0,1fr)', gap: '0.7rem', alignItems: 'baseline', paddingBottom: '0.6rem', borderBottom: '1px solid var(--rule-soft)', cursor: 'default' }}>
                  <input type="checkbox" style={{ accentColor: 'var(--teal)', width: '13px', height: '13px', minHeight: 0 }} />
                  <span style={{ fontSize: '0.92rem', lineHeight: 1.55, color: 'var(--ink-70)' }}>{t}</span>
                </label>
              ))}
            </div>
          </div>
        </div>
      </SectionPlain>

      <CTABand line="Any claim without a source should not be on the site." button="Book a feasibility call" />
    </div>
  );
}

function NotFound() {
  return (
    <section className="section" style={{ minHeight: '62vh', display: 'grid', placeItems: 'center' }}>
      <div className="wrap-tight" style={{ textAlign: 'center' }}>
        <p className="eyebrow eyebrow--plain" style={{ justifyContent: 'center' }}>404</p>
        <h1 style={{ marginTop: '1rem' }}>That page removed itself.</h1>
        <p className="lede" style={{ margin: '1rem auto 2rem' }}>The link may be old. Start from the home page, or go straight to the evidence.</p>
        <div className="row" style={{ justifyContent: 'center' }}>
          <a className="btn btn--primary" href="#/" onClick={(e) => { e.preventDefault(); RS.go('home'); }}>Home</a>
          <a className="btn btn--ghost" href="#/evidence" onClick={(e) => { e.preventDefault(); RS.go('evidence'); }}>Evidence</a>
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { FAQ, References, NotFound, FAQ_GROUPS });
