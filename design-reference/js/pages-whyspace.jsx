/* ResearchSat — Why Space */

/* Simple line schematics: left panel = 1 g, right panel = microgravity.
   Deliberately schematic, not photographic. */
function EnvDiagram({ kind }) {
  const W = 132, H = 108, gap = 22;
  const ink = '#17242D', slate = '#687E7C', teal = '#107E7D', red = '#FF3241';

  const Panel = ({ x, title, children }) => (
    <g transform={'translate(' + x + ',0)'}>
      <text x={W / 2} y="9" textAnchor="middle" fontFamily="Mono, monospace" fontSize="6.4" fill={slate} letterSpacing="1.1">{title}</text>
      <rect x="0.5" y="16.5" width={W - 1} height={H - 20} fill="none" stroke="#17242D" strokeOpacity="0.18" strokeWidth="0.7" />
      {children}
    </g>
  );

  let earth = null, orbit = null;

  if (kind === 'convection') {
    earth = (
      <g>
        <rect x="26" y="66" width="18" height="18" fill={ink} fillOpacity="0.85" />
        <path d="M44 70c10 -4 16 -8 20 -14" stroke={red} strokeWidth="1" fill="none" />
        <path d="M64 56c4 8 -2 14 -8 18" stroke={red} strokeWidth="1" fill="none" strokeDasharray="2 2" />
        <path d="M46 84c8 2 14 0 18 -6" stroke={slate} strokeWidth="0.8" fill="none" strokeDasharray="2 2" />
        <text x="66" y="96" fontFamily="Mono, monospace" fontSize="5.2" fill={slate}>pulsed growth</text>
        <text x="26" y="96" fontFamily="Mono, monospace" fontSize="5.2" fill={slate}>crystal</text>
      </g>
    );
    orbit = (
      <g>
        <rect x="26" y="66" width="18" height="18" fill={ink} fillOpacity="0.85" />
        {[0, 1, 2].map(i => (
          <circle key={i} cx={44 + 8 + i * 9} cy={66 + 9} r={12 + i * 9} fill="none" stroke={teal} strokeWidth="0.7" strokeDasharray="2 2.5" />
        ))}
        <text x="72" y="96" textAnchor="middle" fontFamily="Mono, monospace" fontSize="5.2" fill={teal}>diffusion only</text>
      </g>
    );
  } else if (kind === 'sedimentation') {
    earth = (
      <g>
        {[[30, 40], [48, 44], [66, 38], [84, 46], [100, 42]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={2.6 + (i % 2)} fill={ink} fillOpacity="0.7" />
        ))}
        {[[34, 84], [42, 88], [52, 86], [58, 90], [44, 92]].map(([x, y], i) => (
          <circle key={'b' + i} cx={x} cy={y} r={2.2} fill={ink} fillOpacity="0.55" />
        ))}
        <path d="M64 52v22" stroke={red} strokeWidth="1" />
        <path d="M60.5 70l3.5 4 3.5-4" stroke={red} strokeWidth="1" fill="none" />
        <text x="76" y="88" fontFamily="Mono, monospace" fontSize="5.2" fill={slate}>sorted by size</text>
      </g>
    );
    orbit = (
      <g>
        {[[34, 58], [52, 48], [70, 60], [88, 50], [104, 62], [46, 76], [74, 78], [96, 74]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={2.2 + (i % 3) * 0.6} fill={ink} fillOpacity="0.7" />
        ))}
        <text x="66" y="96" textAnchor="middle" fontFamily="Mono, monospace" fontSize="5.2" fill={teal}>suspended</text>
      </g>
    );
  } else if (kind === 'containerless') {
    earth = (
      <g>
        <path d="M34 34v44a16 16 0 0032 0V34" stroke={ink} strokeWidth="0.9" fill="none" strokeOpacity="0.5" />
        <path d="M34 34h32" stroke={ink} strokeWidth="0.9" strokeOpacity="0.5" />
        <ellipse cx="50" cy="74" rx="9" ry="6" fill={teal} fillOpacity="0.28" stroke={teal} strokeWidth="0.7" />
        <text x="50" y="92" textAnchor="middle" fontFamily="Mono, monospace" fontSize="5.2" fill={slate}>crucible</text>
        <path d="M70 60h8" stroke={red} strokeWidth="1" />
        <text x="80" y="62" fontFamily="Mono, monospace" fontSize="5" fill={red}>wall</text>
      </g>
    );
    orbit = (
      <g>
        <ellipse cx="66" cy="58" rx="11" ry="8" fill={teal} fillOpacity="0.3" stroke={teal} strokeWidth="0.8" />
        {[0, 60, 120, 180, 240, 300].map((a, i) => {
          const r = (a * Math.PI) / 180;
          return <circle key={i} cx={66 + Math.cos(r) * 22} cy={58 + Math.sin(r) * 17} r="0.9" fill={ink} fillOpacity="0.5" />;
        })}
        <ellipse cx="66" cy="58" rx="22" ry="17" fill="none" stroke={slate} strokeWidth="0.6" strokeDasharray="2 3" />
        <text x="66" y="92" textAnchor="middle" fontFamily="Mono, monospace" fontSize="5.2" fill={teal}>levitated</text>
      </g>
    );
  } else if (kind === 'vacuum') {
    earth = (
      <g>
        <rect x="28" y="34" width="76" height="48" fill="none" stroke={ink} strokeOpacity="0.45" strokeWidth="0.9" />
        <rect x="30" y="36" width="72" height="44" fill="none" stroke={ink} strokeOpacity="0.2" strokeWidth="0.5" strokeDasharray="1 2" />
        <rect x="44" y="74" width="44" height="4" fill={ink} fillOpacity="0.75" />
        {[0, 1, 2].map(i => <circle key={i} cx={40 + i * 6} cy={44 + i * 4} r="0.9" fill={slate} />)}
        <text x="66" y="94" textAnchor="middle" fontFamily="Mono, monospace" fontSize="5.2" fill={slate}>chamber walls</text>
      </g>
    );
    orbit = (
      <g>
        <path d="M40 30v40" stroke={ink} strokeWidth="4" strokeOpacity="0.8" />
        <path d="M46 42h64M46 58h64" stroke={teal} strokeWidth="0.7" strokeDasharray="3 3" />
        <path d="M46 50h18" stroke={ink} strokeWidth="1" />
        <text x="66" y="74" textAnchor="middle" fontFamily="Mono, monospace" fontSize="5.2" fill={teal}>wall-free wake</text>
        <text x="20" y="52" fontFamily="Mono, monospace" fontSize="5" fill={slate}>shield</text>
      </g>
    );
  } else {
    earth = (
      <g>
        <path d="M56 34c-8 10 -6 24 2 32 8 8 20 6 24 -2" stroke={ink} strokeWidth="0.9" fill="none" strokeOpacity="0.55" />
        <path d="M56 34c6 6 8 14 6 22" stroke={ink} strokeWidth="0.7" fill="none" strokeOpacity="0.3" />
        <path d="M66 22v10M60 26l6-4 6 4" stroke={red} strokeWidth="0.9" fill="none" />
        <text x="66" y="94" textAnchor="middle" fontFamily="Mono, monospace" fontSize="5.2" fill={slate}>loaded, flat</text>
      </g>
    );
    orbit = (
      <g>
        <circle cx="52" cy="52" r="5" fill={teal} fillOpacity="0.35" stroke={teal} strokeWidth="0.7" />
        <circle cx="66" cy="58" r="5" fill={teal} fillOpacity="0.35" stroke={teal} strokeWidth="0.7" />
        <circle cx="78" cy="50" r="5" fill={teal} fillOpacity="0.35" stroke={teal} strokeWidth="0.7" />
        <circle cx="62" cy="68" r="5" fill={teal} fillOpacity="0.35" stroke={teal} strokeWidth="0.7" />
        <text x="66" y="94" textAnchor="middle" fontFamily="Mono, monospace" fontSize="5.2" fill={teal}>3D aggregate</text>
      </g>
    );
  }

  return (
    <svg viewBox={'0 0 ' + (W * 2 + gap) + ' ' + H} width="100%" role="img"
      aria-label={'Schematic: on Earth versus in orbit for ' + kind} style={{ maxWidth: '320px' }}>
      <Panel x={0} title="ON EARTH">{earth}</Panel>
      <Panel x={W + gap} title="IN ORBIT">{orbit}</Panel>
    </svg>
  );
}

const ENVIRONMENTS = [
  {
    id: 'convection', num: '01', title: 'No buoyancy-driven convection',
    earth: 'As a crystal grows, the fluid next to it loses solute and becomes lighter. It rises, fresh solution flows in, and the crystal grows in uneven pulses. In a cooling metal, hot and cold melt churn and push growing crystals around.',
    orbit: 'Without buoyancy, the depleted zone stays put. Growth is controlled by diffusion, which is slower and steadier.',
    worth: 'More uniform crystals with fewer defects for structure work and formulation; clean benchmark data on how solidification fronts really advance, which casting and additive-manufacturing models need for calibration.',
    ground: 'Gels, capillaries and magnetic damping reduce convection in small volumes. MagRise uses magnetic levitation to cut effective gravity in the sample. These help, but none remove convection fully across a whole sample.',
    evidence: [['JAXA protein crystals for drug design', 'jaxa-hpgds'], ['ESA CETSOL alloy solidification', 'esa-cetsol'], ['Merck pembrolizumab', 'merck-pembrolizumab']],
    avail: 'MagRise (ground) and ADI-Lab (orbit).'
  },
  {
    id: 'sedimentation', num: '02', title: 'No sedimentation',
    earth: 'Crystals, particles, droplets and cells sink. Big ones sink faster, so a sample sorts itself by size within minutes to hours. Shelf-life tests mix two effects at once: particles coarsening and particles settling.',
    orbit: 'Everything stays where it formed. Particles grow while suspended, and you can watch slow ageing processes on their own.',
    worth: 'Narrow particle-size distributions and lower-viscosity crystalline suspensions; true colloidal stability data for shelf life; even layers in thin-film assembly; cells that organise in 3D rather than flattening on the dish floor.',
    ground: 'Stirring, rotating vessels and density matching. Each adds shear or chemistry of its own.',
    evidence: [['Merck pembrolizumab', 'merck-pembrolizumab'], ['Procter & Gamble colloids', 'pg-colloids'], ['LambdaVision artificial retina', 'lambdavision']],
    avail: 'MagRise (ground) and ADI-Lab (orbit).'
  },
  {
    id: 'containerless', num: '03', title: 'No container needed',
    earth: 'Molten metals and glasses must sit in a crucible. The wall reacts with the melt, adds impurities and triggers crystals to form early. Many high-temperature melts cannot be measured accurately at all.',
    orbit: 'A small sample can float, held in place by gentle electromagnetic or acoustic forces, with nothing touching it.',
    worth: 'Accurate thermophysical data (surface tension, viscosity, density) for liquid alloys, which feed casting, welding and additive-manufacturing simulations. Deep undercooling for studying how and when crystals start, and access to metastable phases.',
    ground: 'Electromagnetic and electrostatic levitators on Earth work for short times and small samples, but the strong fields needed to fight gravity also stir the melt.',
    evidence: [['ESA ISS-EML and ThermoLab', 'esa-eml'], ['Flawless Photonics ZBLAN fibre', 'zblan-fibre']],
    avail: 'Through partner facilities.', availTbc: true
  },
  {
    id: 'vacuum', num: '04', title: 'Ultra-high vacuum at scale',
    earth: 'The best molecular-beam epitaxy chambers reach base pressures around 10⁻¹² torr, but only after long bake-outs, in small volumes, with walls that keep outgassing.',
    orbit: 'Ambient pressure in low Earth orbit is already very low. Behind a moving shield, pre-flight calculations predicted pressures as low as 10⁻¹⁴ torr, and NASA’s Wake Shield Facility reached about 10⁻¹⁰ torr in practice, limited by its own outgassing.',
    worth: 'The honest case is not “lower than Earth” but “large and wall-free”: effectively unlimited pumping speed over a large area, which matters for thin-film growth and surface science at scale.',
    ground: 'Excellent and cheaper for most work. This is a niche, long-horizon capability.',
    evidence: [['NASA Wake Shield Facility, 1994–1996', 'wake-shield']],
    avail: 'Not offered today. Listed for completeness.', availTbc: true
  },
  {
    id: 'unloading', num: '05', title: 'Mechanical unloading',
    earth: 'Bones, muscles and many cells are shaped by constant loading. Disease models for osteoporosis, muscle wasting and some cardiovascular changes take months to develop.',
    orbit: 'Without loading, bone and muscle loss start within days, and cells change how they grow, divide and organise.',
    worth: 'An accelerated, reversible model for testing treatments; 3D tissue formation without scaffolds; stem cells that may expand with less unwanted differentiation.',
    ground: 'Hindlimb unloading in animals, random positioning machines and clinostats. Useful, but each adds its own artefacts, and results should be checked in real microgravity.',
    evidence: [['Amgen bone antibodies', 'amgen-bone'], ['iPSC-derived cardiomyocytes on the ISS', 'stem-cells'], ['Cancer spheroid research', 'stem-cells']],
    avail: 'ADI-Lab (orbit); random positioning on the ground.', availTbc: true
  }
];

function WhySpace() {
  const { go } = useRoute();

  return (
    <div className="page-enter">
      <section className="hero">
        <div className="wrap">
          <div className="gutter">
            <div className="gutter-label">Page 02 · Why space</div>
            <div>
              <h1 style={{ maxWidth: '24ch' }}>Why space? Because some variables can only be switched off in orbit.</h1>
              <p className="lede hero-sub" style={{ maxWidth: '52ch' }}>
                Microgravity is the headline, but the value sits in what it removes. Here are the five conditions low Earth orbit gives you, what each is worth, and where the evidence comes from.
              </p>
              <div className="hero-ctas">
                <a className="btn btn--primary" href="#/evidence" onClick={(e) => { e.preventDefault(); go('evidence'); }}>See the evidence</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section--tight" style={{ borderTop: '1px solid var(--rule)' }}>
        <div className="wrap">
          <div className="split" style={{ gap: '3rem' }}>
            <div>
              <p className="eyebrow mb-3">The mechanism</p>
              <h2 style={{ maxWidth: '16ch' }}>Gravity acts on density, not on molecules.</h2>
            </div>
            <div className="prose body">
              <p>
                Gravity does not act on a molecule directly in any way that matters. It acts on density differences. Wherever a fluid holds particles, solutes or temperature gradients, gravity turns those differences into motion: sinking, rising and stirring.
              </p>
              <p>
                Remove gravity and that motion stops. What remains is the process itself, driven by diffusion and chemistry. That is the condition scientists want to see, and it is the condition manufacturers want to learn from.
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="wrap"><hr className="hair" /></div>

      {ENVIRONMENTS.map((e) => (
        <section key={e.id} id={e.id} className="section--tight" style={{ paddingTop: '3.5rem', paddingBottom: '3.5rem', scrollMarginTop: '5.5rem' }}>
          <div className="wrap">
            <div className="gutter">
              <div className="gutter-label">
                <span className="num">{e.num}</span>
                Condition
              </div>
              <div>
                <div className="split" style={{ gap: '2.5rem' }}>
                  <div>
                    <h2 style={{ fontSize: 'clamp(1.6rem, 2.6vw, 2.2rem)', marginBottom: '1.4rem' }}>{e.title}</h2>
                    <div style={{ display: 'grid', gap: '1rem' }}>
                      <div>
                        <span className="case-field-k">On Earth</span>
                        <p className="body" style={{ margin: 0, fontSize: '0.95rem' }}>{e.earth}</p>
                      </div>
                      <div>
                        <span className="case-field-k">In orbit</span>
                        <p className="body" style={{ margin: 0, fontSize: '0.95rem' }}>{e.orbit}</p>
                      </div>
                      <div>
                        <span className="case-field-k">What it’s worth</span>
                        <p className="body" style={{ margin: 0, fontSize: '0.95rem' }}>{e.worth}</p>
                      </div>
                    </div>
                  </div>
                  <div style={{ display: 'grid', gap: '1.5rem', alignContent: 'start' }}>
                    <div style={{ border: '1px solid var(--rule)', padding: '1.1rem', background: 'var(--band)' }}>
                      <EnvDiagram kind={e.id} />
                    </div>
                    <div>
                      <span className="case-field-k">Ground alternatives</span>
                      <p className="body" style={{ margin: 0, fontSize: '0.87rem' }}>{e.ground}</p>
                    </div>
                    <div>
                      <span className="case-field-k">Best evidence</span>
                      <div className="chip-row">
                        {e.evidence.map(([label, id]) => (
                          <a key={label} href={'#/evidence?id=' + id} className="chip chip--teal"
                            style={{ cursor: 'pointer' }}
                            onClick={(ev) => { ev.preventDefault(); go('evidence', { id }); }}>{label}</a>
                        ))}
                      </div>
                    </div>
                    <div>
                      <span className="case-field-k">Availability</span>
                      <p className="body" style={{ margin: 0, fontSize: '0.87rem' }}>
                        {e.avail} {e.availTbc ? <TBC>confirm</TBC> : null}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="wrap" style={{ marginTop: '2.5rem' }}><hr className="hair" style={{ background: 'var(--rule-soft)' }} /></div>
        </section>
      ))}

      {/* SUMMARY TABLE */}
      <SectionPlain band>
        <div className="gutter">
          <div className="gutter-label">Summary</div>
          <div>
            <h2 className="mb-4">Five conditions, one comparison</h2>
            <div className="tbl-wrap">
              <table className="tbl">
                <thead>
                  <tr><th>Condition</th><th>What it fixes</th><th>Typical client outcome</th><th>ResearchSat route</th></tr>
                </thead>
                <tbody>
                  <tr><td><strong>No convection</strong></td><td>Uneven, pulsed growth</td><td>Uniform crystals, clean solidification data</td><td className="num-cell">MagRise → ADI-Lab</td></tr>
                  <tr><td><strong>No sedimentation</strong></td><td>Size sorting, mixed ageing effects</td><td>Narrow size distribution, true stability data</td><td className="num-cell">MagRise → ADI-Lab</td></tr>
                  <tr><td><strong>No container</strong></td><td>Wall contamination, early nucleation</td><td>Thermophysical data, metastable phases</td><td className="num-cell">Partner facilities</td></tr>
                  <tr><td><strong>Vacuum at scale</strong></td><td>Outgassing, limited pumping</td><td>Large-area thin films</td><td className="num-cell">Not offered</td></tr>
                  <tr><td><strong>Mechanical unloading</strong></td><td>Slow disease models, flat cell culture</td><td>Faster in-vivo models, 3D tissue</td><td className="num-cell">ADI-Lab</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </SectionPlain>

      <SectionPlain>
        <div className="wrap">
          <Honesty kicker="The limit" title="What space does not do">
            Space does not make a weak molecule a good drug, or a poor process a good one. It removes variables so you can see your system clearly. The value lies in what you learn and carry back to Earth, so every program we run ends with ground-side recommendations.
          </Honesty>
        </div>
      </SectionPlain>

      <CTABand line="Not sure which of these affects your process? That is what the feasibility call is for." button="Book a feasibility call" />
    </div>
  );
}

Object.assign(window, { WhySpace, EnvDiagram });
