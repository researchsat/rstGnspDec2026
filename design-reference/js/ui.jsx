/* ResearchSat — shared UI primitives, nav, footer */

const CLAIM_SOURCES = {
  R1: [1, 2], R2: [1, 3], R3: [4, 5], R4: [6, 7, 4], R5: [8, 9, 10],
  R6: [11], R7: [12, 13, 14], R8: [15, 16, 17], R9: [18, 19],
  R10: [20, 21, 22], R11: [23, 24], R12: [25, 26, 27], R13: [28, 29, 30],
  R14: [32, 33], R15: [34], R16: [35, 36], R17: [37], R18: [1]
};

/* ---------- routing ---------- */
const RS = {
  route: 'home',
  params: {},
  subs: new Set(),
  parse() {
    const raw = (window.location.hash || '').replace(/^#\/?/, '');
    const [path, query] = raw.split('?');
    const segs = path.split('/').filter(Boolean);
    this.route = segs[0] || 'home';
    this.params = {};
    if (query) query.split('&').forEach(pair => {
      const [k, v] = pair.split('=');
      if (k) this.params[decodeURIComponent(k)] = decodeURIComponent(v || '');
    });
    return this.route;
  },
  go(route, params) {
    let h = '#/' + route;
    if (params && Object.keys(params).length) {
      h += '?' + Object.keys(params).map(k => k + '=' + encodeURIComponent(params[k])).join('&');
    }
    if (window.location.hash === h) { this.emit(); } else { window.location.hash = h; }
  },
  emit() { this.subs.forEach(fn => fn()); },
  subscribe(fn) { this.subs.add(fn); return () => this.subs.delete(fn); }
};

function useRoute() {
  const [, force] = React.useReducer(x => x + 1, 0);
  React.useEffect(() => RS.subscribe(force), []);
  return { route: RS.route, params: RS.params, go: (r, p) => RS.go(r, p) };
}

/* ---------- anchors ---------- */
function SourceChip({ id, label }) {
  if (!id) return null;
  const srcs = CLAIM_SOURCES[id] || [];
  const first = SOURCES.find(s => s.n === srcs[0]);
  return (
    <a
      className="src"
      href={'#/references?s=' + srcs[0]}
      title={first ? 'Source: ' + first.text : 'Source'}
      onClick={(e) => { e.preventDefault(); RS.go('references', { s: String(srcs[0]) }); }}
    >{label || srcs[0]}</a>
  );
}

function Rich({ parts }) {
  if (typeof parts === 'string') return <React.Fragment>{parts}</React.Fragment>;
  return <React.Fragment>{parts.map(([txt, src], i) => (
    <React.Fragment key={i}>{txt}{src ? <SourceChip id={src} /> : null}</React.Fragment>
  ))}</React.Fragment>;
}

function TBC({ children }) {
  return <span className="tbc" title="Placeholder marked [CONFIRM] in the build spec — needs Ravi’s verification before launch.">{children || 'TBC — confirm'}</span>;
}

function FigureNote({ num, children }) {
  return (
    <figcaption className="figure-cap">
      <span><span className="n">{num}</span> {children}</span>
      <span>ResearchSat</span>
    </figcaption>
  );
}

/* ---------- section framing ---------- */
function Section({ id, label, num, children, band, tight, rule, mint, className, style }) {
  const cls = ['section'];
  if (band) cls.push('section--band');
  if (mint) cls.push('section--mint');
  if (tight) cls.push('section--tight');
  if (rule) cls.push('section--rule');
  if (className) cls.push(className);
  return (
    <section id={id} className={cls.join(' ')} style={style}>
      <div className="wrap">
        {label ? (
          <div className="gutter">
            <div className="gutter-label">{num ? <span className="num">{num}</span> : null}{label}</div>
            <div>{children}</div>
          </div>
        ) : children}
      </div>
    </section>
  );
}

function SectionPlain({ id, children, band, tight, className }) {
  const cls = ['section'];
  if (band) cls.push('section--band');
  if (tight) cls.push('section--tight');
  if (className) cls.push(className);
  return <section id={id} className={cls.join(' ')}><div className="wrap">{children}</div></section>;
}

function CTABand({ line, button, to, extra }) {
  return (
    <section className="ctaband" data-screen-label="CTA band">
      <div className="wrap">
        <div className="ctaband-inner">
          <div>
            <p className="eyebrow">Next step</p>
            <h2 className="mt-2">{line}</h2>
          </div>
          <div className="ctaband-actions">
            <a className="btn btn--primary btn--lg" href="#/contact" onClick={(e) => { e.preventDefault(); RS.go('contact'); }}>{button}</a>
            {extra}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- accordion ---------- */
function Accordion({ items, defaultOpen = -1, name }) {
  const [open, setOpen] = React.useState(defaultOpen);
  return (
    <div className="acc">
      {items.map((it, i) => {
        const isOpen = open === i;
        return (
          <div className="acc-item" key={i} data-open={isOpen} >
            <button
              className="acc-q"
              aria-expanded={isOpen}
              aria-controls={(name || 'acc') + '-p-' + i}
              onClick={() => setOpen(isOpen ? -1 : i)}
            >
              <span>{it.q}</span>
              <span className="acc-icon" aria-hidden="true" />
            </button>
            <div className="acc-a" id={(name || 'acc') + '-p-' + i} role="region">
              <div className="acc-a-inner">
                <p>{it.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ---------- case card ---------- */
function CaseCard({ c, expanded, onToggle }) {
  const [copied, setCopied] = React.useState(false);
  const copy = () => {
    const url = window.location.origin + window.location.pathname + '#/evidence?id=' + c.id;
    try {
      navigator.clipboard.writeText(url);
    } catch (e) { /* no clipboard */ }
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };
  return (
    <article className="case" id={c.id} data-screen-label={'Case ' + c.n}>
      <div className="row-between mb-2">
        <div className="case-head" style={{ marginBottom: 0 }}>
          <span className="case-org">{c.org} · {c.year}</span>
          {c.env.map(e => <span className="chip chip--teal" key={e}>{ENV_LABELS[e]}</span>)}
          <span className="chip chip--ghost">{c.industry}</span>
        </div>
        <button className="copylink" data-copied={copied} onClick={copy} aria-label={'Copy link to case study ' + c.n}>
          <svg width="9" height="9" viewBox="0 0 10 10" fill="none" aria-hidden="true"><path d="M4 6l2-2M3.2 7.2L2 8.4a1.7 1.7 0 01-2.4-2.4L1 4.6" stroke="currentColor" strokeWidth="1.2" /><path d="M6 4L7.2 2.8" stroke="currentColor" strokeWidth="1.2" /></svg>
          {copied ? 'Copied' : 'Copy link'}
        </button>
      </div>

      <h3 className="case-title mb-3">{c.title}</h3>

      {expanded ? (
        <div className="case-grid">
          <div>
            <span className="case-field-k">Problem</span>
            <p className="case-field-v"><Rich parts={c.problem} /></p>
          </div>
          <div>
            <span className="case-field-k">What space removed</span>
            <p className="case-field-v">{c.removed}</p>
          </div>
          <div>
            <span className="case-field-k">Result</span>
            <p className="case-field-v"><Rich parts={c.result} /></p>
          </div>
          <div>
            <span className="case-field-k">Carried back to Earth / commercial meaning</span>
            <p className="case-field-v"><Rich parts={c.carried} /></p>
          </div>
        </div>
      ) : (
        <p className="case-field-v" style={{ maxWidth: '78ch' }}><Rich parts={c.result} /></p>
      )}

      <div className="case-caveat mt-3">
        <b>Caveat.</b> <Rich parts={typeof c.caveat === 'string' ? [[c.caveat, c.caveatSrc]] : c.caveat} />
      </div>

      {onToggle ? (
        <button className="casemore" onClick={onToggle} aria-expanded={expanded}>
          {expanded ? 'Hide the full case note' : 'Read the full case note · problem, method, meaning'}
          <span aria-hidden="true">{expanded ? ' ↑' : ' ↓'}</span>
        </button>
      ) : null}
    </article>
  );
}

/* ---------- honesty callout ---------- */
function Honesty({ kicker, title, children, band }) {
  return (
    <div className={'honesty' + (band ? ' honesty--band' : '')}>
      {kicker ? <span className="honesty-kicker">{kicker}</span> : null}
      <h3>{title}</h3>
      <p>{children}</p>
    </div>
  );
}

/* ---------- nav ---------- */
function Brand({ onDark }) {
  return (
    <a className="brand" href="#/" onClick={(e) => { e.preventDefault(); RS.go('home'); }} aria-label="ResearchSat home">
      <svg className="brand-mark" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <circle cx="16" cy="16" r="14.2" stroke={onDark ? '#BCD8D5' : '#17242D'} strokeWidth="1.1" opacity="0.5" />
        <path d="M16 4.5c4.6 3.1 4.6 19.9 0 23" stroke={onDark ? '#BCD8D5' : '#687E7C'} strokeWidth="1.1" />
        <path d="M16 4.5c-4.6 3.1-4.6 19.9 0 23" stroke={onDark ? '#BCD8D5' : '#687E7C'} strokeWidth="1.1" />
        <path d="M3.2 16h25.6" stroke={onDark ? '#BCD8D5' : '#687E7C'} strokeWidth="1.1" opacity="0.75" />
        <circle cx="16" cy="16" r="2.6" fill="#FF3241" />
      </svg>
      <span className="brand-name">Research<em>Sat</em></span>
    </a>
  );
}

function Nav() {
  const { route, go } = useRoute();
  const [sheet, setSheet] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  React.useEffect(() => {
    document.body.style.overflow = sheet ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [sheet]);

  React.useEffect(() => { setSheet(false); }, [route]);

  const active = (r) => r === route;

  return (
    <React.Fragment>
      <header className={'nav' + (scrolled ? ' nav--scrolled' : '')}>
        <div className="nav-inner">
          <Brand />
          <nav className="nav-links" aria-label="Primary">
            <a className="nav-link" href="#/why-space" data-active={active('why-space')} onClick={(e) => { e.preventDefault(); go('why-space'); }}>Why Space</a>
            <a className="nav-link" href="#/evidence" data-active={active('evidence')} onClick={(e) => { e.preventDefault(); go('evidence'); }}>Evidence</a>
            <div className="nav-drop">
              <a className="nav-link" href="#/magrise" data-active={active('magrise') || active('adi-lab')} onClick={(e) => { e.preventDefault(); go('magrise'); }}>
                Services
                <svg width="8" height="5" viewBox="0 0 8 5" aria-hidden="true"><path d="M1 1l3 3 3-3" stroke="currentColor" fill="none" strokeWidth="1.1" /></svg>
              </a>
              <div className="nav-drop-panel" role="menu">
                <a className="nav-drop-item" href="#/magrise" role="menuitem" onClick={(e) => { e.preventDefault(); go('magrise'); }}>
                  <span className="t">MagRise</span>
                  <span className="d">Ground screening · available now</span>
                </a>
                <a className="nav-drop-item" href="#/adi-lab" role="menuitem" onClick={(e) => { e.preventDefault(); go('adi-lab'); }}>
                  <span className="t">ADI-Lab</span>
                  <span className="d">Orbital platform · ISS 2027</span>
                </a>
              </div>
            </div>
            <a className="nav-link" href="#/how-it-works" data-active={active('how-it-works')} onClick={(e) => { e.preventDefault(); go('how-it-works'); }}>How It Works</a>
            <a className="nav-link" href="#/applications" data-active={active('applications')} onClick={(e) => { e.preventDefault(); go('applications'); }}>Applications</a>
            <a className="nav-link" href="#/about" data-active={active('about')} onClick={(e) => { e.preventDefault(); go('about'); }}>About</a>
          </nav>
          <div className="nav-right">
            <a className="nav-sub" href="#/first-mission" onClick={(e) => { e.preventDefault(); go('first-mission'); }}>First Mission</a>
            <a className="btn btn--primary btn--sm nav-cta" href="#/contact" onClick={(e) => { e.preventDefault(); go('contact'); }}>Book a feasibility call</a>
            <button className="burger" onClick={() => setSheet(true)} aria-label="Open menu" aria-expanded={sheet}>
              <svg width="17" height="11" viewBox="0 0 17 11" aria-hidden="true"><path d="M0 1h17M0 10h17" stroke="#17242D" strokeWidth="1.3" /></svg>
            </button>
          </div>
        </div>
      </header>

      {sheet ? (
        <div className="sheet" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="sheet-top">
            <Brand />
            <button className="burger" onClick={() => setSheet(false)} aria-label="Close menu">
              <svg width="13" height="13" viewBox="0 0 13 13" aria-hidden="true"><path d="M1 1l11 11M12 1L1 12" stroke="#17242D" strokeWidth="1.3" /></svg>
            </button>
          </div>
          <nav className="sheet-links" aria-label="Mobile">
            {[['Why Space', 'why-space'], ['Evidence', 'evidence'], ['MagRise', 'magrise'], ['ADI-Lab', 'adi-lab'], ['How It Works', 'how-it-works'], ['Applications', 'applications'], ['First Mission', 'first-mission'], ['About', 'about'], ['FAQ', 'faq']].map(([l, r], i) => (
              <a key={r} className="sheet-link" href={'#/' + r} onClick={(e) => { e.preventDefault(); go(r); setSheet(false); }}>
                <span>{l}</span><span className="idx">{String(i + 1).padStart(2, '0')}</span>
              </a>
            ))}
          </nav>
          <div className="sheet-sub">
            <a href="#/roi" onClick={(e) => { e.preventDefault(); go('roi'); setSheet(false); }}>ROI &amp; Go/No-Go</a>
            <a href="#/references" onClick={(e) => { e.preventDefault(); go('references'); setSheet(false); }}>References</a>
            <a href="#/contact" onClick={(e) => { e.preventDefault(); go('contact'); setSheet(false); }}>Contact</a>
          </div>
          <a className="btn btn--primary mt-4" href="#/contact" onClick={(e) => { e.preventDefault(); go('contact'); setSheet(false); }}>Book a feasibility call</a>
        </div>
      ) : null}
    </React.Fragment>
  );
}

function Footer() {
  const go = (r) => (e) => { e.preventDefault(); RS.go(r); };
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <Brand onDark />
            <p className="footer-tag">APAC’s first microgravity CRO/CDMO.</p>
            <p style={{ fontSize: '0.85rem', marginTop: '1.1rem', maxWidth: '32ch', lineHeight: 1.6 }}>
              Ground screening with MagRise. Orbital experiments with ADI-Lab.
            </p>
          </div>
          <div>
            <p className="footer-h">Science</p>
            <ul className="footer-list">
              <li><a href="#/why-space" onClick={go('why-space')}>Why Space</a></li>
              <li><a href="#/evidence" onClick={go('evidence')}>Evidence</a></li>
              <li><a href="#/roi" onClick={go('roi')}>ROI &amp; Go/No-Go</a></li>
              <li><a href="#/references" onClick={go('references')}>References</a></li>
              <li><a href="#/faq" onClick={go('faq')}>FAQ</a></li>
            </ul>
          </div>
          <div>
            <p className="footer-h">Services</p>
            <ul className="footer-list">
              <li><a href="#/magrise" onClick={go('magrise')}>MagRise</a></li>
              <li><a href="#/adi-lab" onClick={go('adi-lab')}>ADI-Lab</a></li>
              <li><a href="#/how-it-works" onClick={go('how-it-works')}>How It Works</a></li>
              <li><a href="#/applications" onClick={go('applications')}>Applications</a></li>
              <li><a href="#/first-mission" onClick={go('first-mission')}>First Mission</a></li>
            </ul>
          </div>
          <div>
            <p className="footer-h">Company</p>
            <ul className="footer-list">
              <li><a href="#/about" onClick={go('about')}>About</a></li>
              <li><a href="#/contact" onClick={go('contact')}>Contact</a></li>
              <li><a href="#/contact" onClick={go('contact')}>Book a feasibility call</a></li>
              <li><span style={{ color: 'rgba(255,254,246,0.4)' }}>Privacy</span></li>
              <li><span style={{ color: 'rgba(255,254,246,0.4)' }}>Terms</span></li>
            </ul>
          </div>
        </div>
        <div className="footer-line">
          <span>ResearchSat Pty Ltd · Adelaide, South Australia · ABN <TBC>ABN TBC</TBC></span>
          <span>© 2026 ResearchSat Pty Ltd</span>
        </div>
      </div>
    </footer>
  );
}

Object.assign(window, {
  RS, useRoute, SourceChip, Rich, TBC, FigureNote,
  Section, SectionPlain, CTABand, Accordion, CaseCard, Honesty, Brand, Nav, Footer,
  CLAIM_SOURCES
});
