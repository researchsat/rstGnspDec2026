/* ResearchSat — Evidence */

function Evidence() {
  const { go, params } = useRoute();
  const [envFilter, setEnvFilter] = React.useState('all');
  const [indFilter, setIndFilter] = React.useState('all');
  const [expanded, setExpanded] = React.useState(params && params.id ? params.id : null);
  const [showAll, setShowAll] = React.useState(false);

  const industries = ['all', 'Biologics', 'Small molecule', 'Cell & tissue', 'Materials', 'Consumer', 'Medical device', 'Semiconductors'];
  const envKeys = ['all', 'convection', 'sedimentation', 'containerless', 'vacuum', 'unloading'];

  const filtered = CASES.filter(c =>
    (envFilter === 'all' || c.env.includes(envFilter)) &&
    (indFilter === 'all' || c.industry === indFilter)
  );

  React.useEffect(() => {
    if (params && params.id) {
      setExpanded(params.id);
      setShowAll(true);
      const t = setTimeout(() => {
        const el = document.getElementById(params.id);
        if (el) {
          const y = el.getBoundingClientRect().top + window.scrollY - 150;
          window.scrollTo({ top: y, behavior: 'smooth' });
        }
      }, 120);
      return () => clearTimeout(t);
    } else {
      window.scrollTo({ top: 0 });
    }
  }, [params && params.id]);

  const visible = showAll ? filtered : filtered.slice(0, 4);

  return (
    <div className="page-enter">
      <section className="hero" style={{ paddingBottom: '2rem' }}>
        <div className="wrap">
          <div className="gutter">
            <div className="gutter-label">Page 03 · Evidence</div>
            <div>
              <div className="hero-eyebrow-row">
                <p className="eyebrow"><span className="dot" />11 case studies · 37 sources</p>
              </div>
              <h1 style={{ maxWidth: '20ch' }}>The evidence, with the caveats left in.</h1>
              <p className="lede hero-sub" style={{ maxWidth: '54ch' }}>
                Eleven results from space agencies, pharma companies and peer-reviewed journals. Each shows what was removed, what changed and what it was worth, plus what it did not prove.
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="wrap">
        <div className="filterbar">
          <div className="filter-group">
            <span className="filter-lab">Environment</span>
            {envKeys.map(k => (
              <button key={k} className="fbtn" data-on={envFilter === k}
                onClick={() => setEnvFilter(k)}>
                {k === 'all' ? 'All' : ENV_LABELS[k]}
              </button>
            ))}
          </div>
          <div className="filter-group">
            <span className="filter-lab">Industry</span>
            {industries.map(k => (
              <button key={k} className="fbtn" data-on={indFilter === k}
                onClick={() => setIndFilter(k)}>
                {k === 'all' ? 'All' : k}
              </button>
            ))}
          </div>
          <div className="filter-group" style={{ marginLeft: 'auto' }}>
            <span className="filter-lab mono" style={{ color: 'var(--ink)' }}>
              {filtered.length} of {CASES.length}
            </span>
            {(envFilter !== 'all' || indFilter !== 'all') ? (
              <button className="fbtn" onClick={() => { setEnvFilter('all'); setIndFilter('all'); }}>Reset</button>
            ) : null}
          </div>
        </div>
      </div>

      {/* CASE INDEX */}
      <section className="section--tight" style={{ paddingTop: '2.5rem' }}>
        <div className="wrap">
          <div className="gutter">
            <div className="gutter-label"><span className="num">Index</span>All cases</div>
            <div>
              <div className="tbl-wrap">
                <table className="tbl">
                  <thead>
                    <tr><th>Case</th><th>Year</th><th>Environment removed</th><th>Industry</th><th>Stage reached</th></tr>
                  </thead>
                  <tbody>
                    {CASES.map(c => (
                      <tr key={c.id} style={{ cursor: 'pointer' }} onClick={() => { setExpanded(c.id); const el = document.getElementById(c.id); if (el) { const y = el.getBoundingClientRect().top + window.scrollY - 150; window.scrollTo({ top: y, behavior: 'smooth' }); } }}>
                        <td><strong>{c.n}. {c.org}:</strong> {c.title.toLowerCase()}</td>
                        <td className="num-cell">{c.year}</td>
                        <td>{c.env.map(e => ENV_LABELS[e]).join(', ')}</td>
                        <td>{c.industry}</td>
                        <td>{c.stage}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CASE CARDS */}
      <section className="section--tight" style={{ paddingTop: '1rem' }}>
        <div className="wrap">
          <div className="gutter">
            <div className="gutter-label"><span className="num">Detail</span>Case notes</div>
            <div>
              {filtered.length === 0 ? (
                <p className="body" style={{ padding: '2rem 0' }}>
                  No case studies match that filter pair. <button className="fbtn" onClick={() => { setEnvFilter('all'); setIndFilter('all'); }}>Reset filters</button>
                </p>
              ) : (
                <div style={{ display: 'grid', gap: '2.5rem' }}>
                  {visible.map(c => (
                    <CaseCard
                      key={c.id}
                      c={c}
                      expanded={expanded === c.id}
                      onToggle={() => setExpanded(expanded === c.id ? null : c.id)}
                    />
                  ))}
                </div>
              )}

              {filtered.length > 4 && !showAll ? (
                <button className="btn btn--ghost mt-5" onClick={() => setShowAll(true)}>
                  Show all {filtered.length} case notes
                </button>
              ) : null}
              {showAll && filtered.length > 4 ? (
                <button className="btn btn--ghost mt-5" onClick={() => setShowAll(false)}>
                  Collapse to first four
                </button>
              ) : null}
            </div>
          </div>
        </div>
      </section>

      {/* WHAT THE EVIDENCE SAYS */}
      <SectionPlain band>
        <div className="gutter">
          <div className="gutter-label"><span className="num">Reading</span>Patterns</div>
          <div>
            <h2 className="mb-4">Three patterns across 30 years of results</h2>
            <div className="numlist">
              {[
                ['The win is usually insight carried home.', 'Merck, P&G and ESA used orbit to learn something, then applied it on the ground.'],
                ['Fluids and particles are where space works best.', 'Crystallisation, colloids, solidification and layered assembly dominate the successes.'],
                ['Space de-risks physics, not biology or markets.', 'It can sharpen a molecule, a form or a process. It cannot make a trial succeed or a market appear.']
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
            <p className="mt-4">
              <a className="link-arrow" href="#/references" onClick={(e) => { e.preventDefault(); go('references'); }}>
                Every source, with its phrasing limit <span className="arw">→</span>
              </a>
            </p>
          </div>
        </div>
      </SectionPlain>

      <CTABand line="Want to know which of these patterns fits your process?" button="Book a feasibility call" />
    </div>
  );
}

Object.assign(window, { Evidence });
