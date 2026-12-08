/* ResearchSat — app shell: router, tweaks, mount */

function ScrollReset({ route }) {
  React.useEffect(() => {
    if (RS.params && RS.params.id) return;
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [route]);
  return null;
}

function App() {
  const { route, params } = useRoute();
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);

  /* apply tweaks to body */
  React.useEffect(() => {
    const b = document.body;
    b.classList.remove('type-journal', 'type-broadsheet', 'density-compact', 'density-comfortable', 'density-airy', 'accent-red', 'accent-teal');
    b.classList.add(t.typePairing === 'Broadsheet' ? 'type-broadsheet' : 'type-journal');
    b.classList.add('density-' + String(t.density).toLowerCase().replace(' ', '-'));
    b.classList.add(t.accent === 'Teal' ? 'accent-teal' : 'accent-red');
  }, [t.typePairing, t.density, t.accent]);

  React.useEffect(() => {
    document.title = ROUTE_TITLES[route] || ROUTE_TITLES.home;
  }, [route]);

  const pages = {
    home: <Home variant={t.heroVariant} />,
    'why-space': <WhySpace />,
    evidence: <Evidence />,
    roi: <ROI />,
    magrise: <MagRise />,
    'adi-lab': <ADILab />,
    'how-it-works': <HowItWorks />,
    applications: <Applications />,
    'first-mission': <FirstMission />,
    about: <About />,
    contact: <Contact />,
    faq: <FAQ />,
    references: <References />
  };

  const page = pages[route] || <NotFound />;

  return (
    <React.Fragment>
      <a className="skip" href="#main">Skip to content</a>
      <Nav />
      <main id="main">
        <ScrollReset route={route} />
        {page}
      </main>
      {route !== 'contact' ? <Footer /> : null}

      <TweaksPanel title="Tweaks">
        <TweakSection label="Home hero" />
        <TweakRadio
          label="Hero layout"
          value={t.heroVariant}
          options={['A', 'B']}
          onChange={(v) => setTweak('heroVariant', v)}
        />
        <p style={{ margin: 0, fontSize: '10.5px', opacity: 0.6, lineHeight: 1.45 }}>
          A: side-by-side comparison slider. B: full-width headline over a paired micrograph strip.
        </p>

        <TweakSection label="Typography" />
        <TweakRadio
          label="Type pairing"
          value={t.typePairing}
          options={['Journal', 'Broadsheet']}
          onChange={(v) => setTweak('typePairing', v)}
        />

        <TweakSection label="Colour" />
        <TweakRadio
          label="Accent usage"
          value={t.accent}
          options={['Signal red', 'Teal']}
          onChange={(v) => setTweak('accent', v)}
        />

        <TweakSection label="Rhythm" />
        <TweakSelect
          label="Section density"
          value={t.density}
          options={['Compact', 'Comfortable', 'Airy']}
          onChange={(v) => setTweak('density', v)}
        />
      </TweaksPanel>
    </React.Fragment>
  );
}

/* boot */
RS.parse();
window.addEventListener('hashchange', () => {
  RS.parse();
  RS.emit();
});

const root = ReactDOM.createRoot(document.getElementById('root-el') || (() => {
  const d = document.createElement('div');
  d.id = 'root-el';
  document.body.appendChild(d);
  return d;
})());

try {
  root.render(<App />);
} catch (e) {
  console.error('Mount failed:', e);
}
