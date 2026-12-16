// Curated Knowledge Graph & Interactive Geographic/Regime Map data
// Strictly grounded in the 10 December 2026 Landscape Review.

export const KG_CATEGORIES = [
  { id: "mission", label: "Missions & Players", colorVar: "--accent" },
  { id: "process", label: "Processes", colorVar: "--amber" },
  { id: "alloy", label: "Alloys & Feedstock", colorVar: "--kg-blue" },
  { id: "physics", label: "Solidification Physics", colorVar: "--kg-violet" },
  { id: "gap", label: "Open Gaps & Conflicts", colorVar: "--danger" },
  { id: "standard", label: "Standards & Strategy", colorVar: "--kg-emerald" }
];

export const KG_NODES = [
  // --- MISSIONS & PLAYERS ---
  {
    id: "n-esa-airbus",
    label: "ESA / Airbus ISS Printer",
    category: "mission",
    evidence: ["PRESS", "CONFLICT"],
    lane: 0,
    summary: "First metal part printed in orbit aboard ISS Columbus using laser-wire DED in sealed nitrogen (5 samples, 2024–2026).",
    metrics: ["5 samples (2024–Jul 2026)", "300 W laser-wire DED, 0.88 bar N₂", "0.6 mm 316L (~4 h/day power cap)", "DLR thrusters on 5th sample"],
    detail: "Built with AddUp, Cranfield, and Highftech. Layer height required constant ground-commanded correction, prompting a procedure change after Specimen A. 300 W optical power on ISS schedules implies ~135–1,350 MJ/kg optical est. Quantitative ESTEC/DTU results remain unpublished; sample count conflict (4th vs 5th) and NASA polymer-matrix misstatement are flagged.",
    targetSection: "#sec-02",
    missionId: "esa-airbus",
    sources: [
      { tag: "PRESS", label: "Airbus (2024)", url: "https://www.airbus.com/en/newsroom/stories/2024-09-behind-the-scenes-of-the-first-metal-part-to-be-3d-printed-aboard-the-iss" },
      { tag: "PRESS", label: "ESA Thrusters", url: "https://www.esa.int/media/about-us/directorates/technology-engineering-and-quality/tiny-thrusters-3d-printed-in-space" }
    ]
  },
  {
    id: "n-thinkorbital",
    label: "ThinkOrbital / TWI",
    category: "mission",
    evidence: ["PRESS", "CONFLICT"],
    lane: 0,
    summary: "Autonomous electron-beam welding on Falcon 9 suborbital Flight-1 (May 2024) and 39.4 kg LEO free-flyer Flight-2 (Dec 2024).",
    metrics: ["F1: 6 May 2024 (Falcon 9 B1069)", "F2: 510 km LEO (Dec 2024)", "ThinkX standoff X-ray (2027)", "~$8.19M disclosed + STRATFI"],
    detail: "Flight-1 samples returned for NASA/ESA inspection; Flight-2 tested EB weld, cut, and X-ray. Frontier Signal (Sep 2026) clarified Flight-1 rode a Falcon 9 first stage rather than reaching orbit. Jan 2026 TFX seed + SpaceWERX STRATFI position ThinkX X-ray space inspection as earliest revenue.",
    targetSection: "#sec-02",
    missionId: "thinkorbital-f2",
    sources: [
      { tag: "PRESS", label: "TWI (2024)", url: "https://www.twi-global.com/media-and-events/press-releases/2024/twi-helps-achieve-worlds-first-autonomous-in-space-weld" },
      { tag: "PRESS", label: "Space Bandits", url: "https://www.spacebandits.io/startups/thinkorbital" }
    ]
  },
  {
    id: "n-cas",
    label: "CAS IMech / Qingzhou",
    category: "mission",
    evidence: ["PRESS", "CONFLICT"],
    lane: 0,
    summary: "Two Chinese space tests in 2026: Lihong-1 Y1 suborbital recoverable AM (~120 km, Jan 2026) and Qingzhou orbital laser-wire DED (Apr 2026).",
    metrics: ["Lihong-1 Y1: ~120 km (>180 s µg)", "Qingzhou: 600 km orbital (Apr 2026)", "CSS CMPR/HTMR (no Tiangong AM)"],
    detail: "Lihong-1 Y1 (Jan 2026) recovered suborbital parts (not Lijian-1); Qingzhou (Apr 2026) demonstrated stable 600 km orbital laser wire-feed start-stop cycles. Tiangong hosts CMPR (to 3,100 °C) and HTMR levitation racks rather than AM printers.",
    targetSection: "#sec-02",
    missionId: "cas-qingzhou",
    sources: [
      { tag: "PRESS", label: "CAS IMech (2026)", url: "https://english.imech.ac.cn/news/im/202612/t20261207_1232871.html" },
      { tag: "PRESS", label: "CAS Qingzhou (Apr 2026)", url: "https://english.cas.cn/newsroom/cas-in-media/202604/t20260429_1158248.shtml" }
    ]
  },
  {
    id: "n-nasa-osu",
    label: "NASA MSFC / OSU & DISCMAN",
    category: "mission",
    evidence: ["CP", "PR", "UNFLOWN"],
    lane: 0,
    summary: "High-vacuum laser welding parabolic campaigns (99/100 welds across Al 2219, Ti-6Al-4V, 316L) leading to the 2025–2027 DISCMAN ISS payload.",
    metrics: ["99 of 100 welds completed", "0.027 g residual avg", "+147.8% keyhole at 10 mbar", "DISCMAN ISS 2025–2027 [UNFLOWN]"],
    detail: "Demonstrated hermetic welds on all three alloys, gravity-dependent full penetration in CW Ti-6Al-4V, up to +147.8% Al6061-T6 penetration in vacuum vs 1 bar, and up to ~72% optics transmission loss off the beam path from metal vapour deposition. Shifting next to reduced-order Al-Cu.",
    targetSection: "#sec-02",
    missionId: "nasa-osu-parabolic",
    sources: [
      { tag: "CP", label: "NTRS 20250008897", url: "https://ntrs.nasa.gov/citations/20250008897" },
      { tag: "CP", label: "NASA ISM Plan", url: "https://ntrs.nasa.gov/api/citations/20250004020/downloads/ISM%20Portfolio%20Plan%20Baseline%20for%20Public%20Release%20R1c.pdf" }
    ]
  },
  {
    id: "n-dlr-mars",
    label: "DLR / BAM (MARS-M)",
    category: "mission",
    evidence: ["PR"],
    lane: 0,
    summary: "Sounding-rocket PBF-LB with gas-flow powder retention on MAPHEUS (~6.5 min µg), building Zr-based metallic glass AMZ4.",
    metrics: ["May 2021 – Jan 2022", "~6.5 min microgravity", "Slight structural diff vs 1 g"],
    detail: "Only peer-reviewed sounding-rocket metal PBF-LB build in the review. Demonstrated feasibility of gas-flow powder retention, though builds were not fully amorphous and gas-flow constrains geometry (~2 mm walls, ~80 mm bed).",
    targetSection: "#sec-02",
    missionId: "dlr-mars-m",
    sources: [
      { tag: "PR", label: "doi:10.1038/s41526-023-00327-7", url: "https://doi.org/10.1038/s41526-023-00327-7" }
    ]
  },
  {
    id: "n-redwire",
    label: "Redwire FabLab / Vulcan",
    category: "mission",
    evidence: ["CP", "UNFLOWN", "CONFLICT"],
    lane: 0,
    summary: "US$5.9 M FabLab design contract & Vulcan hybrid WAAM+machining concept; metals-only FabLab closed by NASA in May 2023 with no orbital print.",
    metrics: ["US$5.9 M design contract", "Closed May 2023", "NASA metal AM TRL 3"],
    detail: "Conflicting heritage claims: an industry survey marked it 'demonstrated' and a review estimated TRL 6 ground, but NASA's ISM Portfolio Plan closed the metals work in 2023.",
    targetSection: "#sec-02",
    missionId: "redwire-vulcan",
    sources: [
      { tag: "CP", label: "NASA ISM Plan", url: "https://ntrs.nasa.gov/api/citations/20250004020/downloads/ISM%20Portfolio%20Plan%20Baseline%20for%20Public%20Release%20R1c.pdf" }
    ]
  },
  {
    id: "n-cislunar",
    label: "CisLunar & ISRU Foundries",
    category: "mission",
    evidence: ["PR", "CP", "UNFLOWN"],
    lane: 0,
    summary: "CisLunar scrap induction melting/casting (2026 ISS demo unflown), plus Lunar Resources & Blue Alchemist ground regolith electrolysis.",
    metrics: ["CisLunar: $2.6M Seed + $1.7M SBIR", "Neumann EP + Astroscale pairing", "Blue Alchemist + Metalysis (€1M)", "~10,000 t orbital scrap (NIST)"],
    detail: "CisLunar's cast rod was consolidated on Earth by AFSD and pairs with Adelaide's Neumann Space for debris-to-propellant rods; Blue Alchemist (CDR passed) and UK Metalysis FFC Cambridge target lunar regolith O₂ & metals. Scrap salvage faces missing materials passports and salvage law.",
    targetSection: "#sec-06",
    missionId: "cislunar",
    sources: [
      { tag: "PR", label: "doi:10.1038/s44334-025-00042-z", url: "https://doi.org/10.1038/s44334-025-00042-z" },
      { tag: "CP", label: "NIST SP 1500-39", url: "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.1500-39.pdf" }
    ]
  },
  {
    id: "n-arcspace",
    label: "ArcSpace (France)",
    category: "mission",
    evidence: ["PRESS", "UNFLOWN"],
    lane: 0,
    summary: "12 kg hosted payload for electron-beam welding and cutting planned for 2027 demonstration after €2 M+ seed (Aug 2026).",
    metrics: ["€2 M+ seed (Aug 2026)", "12 kg hosted payload", "2027 demo / 2028 target"],
    detail: "Positioned for in-space joining and servicing, aligned with European Defence and space infrastructure needs.",
    targetSection: "#sec-02",
    missionId: "arcspace",
    sources: [
      { tag: "PRESS", label: "European Spaceflight", url: "https://europeanspaceflight.com/arcspace-to-demo-on-orbit-welding-tech-in-2027" }
    ]
  },
  {
    id: "n-joins",
    label: "Lockheed JOINS (Bishop Airlock)",
    category: "mission",
    evidence: ["PRESS", "CP", "UNFLOWN"],
    lane: 0,
    summary: "$9.1M NASA Tipping Point combining Vacuum Laser-Beam Welding (LBW) and Friction Stir Welding (FSW) on ISS Bishop Airlock.",
    metrics: ["$9.1M NASA Tipping Point", "ISS external launch Mar 2027", "Al 2219 & Al-Li joining"],
    detail: "Directly tests fairing-busting truss/tank joining in orbital vacuum; complements Caltech ASTRA and feeds DARPA/DoD large-structure roadmaps.",
    targetSection: "#sec-02",
    missionId: "lockheed-joins",
    sources: [
      { tag: "PRESS", label: "Lockheed JOINS (Nov 2026)", url: "https://www.lockheedmartin.com/en-us/news/features/2026/welding-the-future-in-space.html" },
      { tag: "CP", label: "NASA Tipping Point", url: "https://www.nasa.gov/tdm/tipping-point-selections/" }
    ]
  },
  {
    id: "n-astrobeat",
    label: "MCAST / SETU ASTROBEAT",
    category: "mission",
    evidence: ["PR", "CP"],
    lane: 0,
    summary: "External ISS payload (CRS-31, Nov 2024) proving vacuum-enabled Controlled Cold Welding hull patch repair at <100 N load.",
    metrics: ["TRL 6–7 (CRS-31 Nov 2024)", "<100 N adhesion in vacuum", "In, SS 17-7PH, AA2024"],
    detail: "Leverages <10⁻³ mbar orbital vacuum to prevent re-oxidation for zero-heat micrometeoroid hull repair; limited to compatible ductile pairs.",
    targetSection: "#sec-02",
    missionId: "astrobeat",
    sources: [
      { tag: "PR", label: "Acta Astronautica (2023)", url: "https://www.researchgate.net/publication/369891157_Cold_welding_adhesion_for_spacecraft_repair_Experiment_design_and_roadmap" },
      { tag: "CP", label: "Cold Welding (Feb 2026)", url: "https://nhsjs.com/2026/cold-welding-in-space-limitations-and-opportunities/" }
    ]
  },
  {
    id: "n-space-quarters",
    label: "Space Quarters & DARPA ASTRA",
    category: "mission",
    evidence: ["PRESS", "CP"],
    lane: 0,
    summary: "Fairing-busting assembly leaders: Caltech ASTRA achieved the 1st autonomous orbital truss bay (Nov 2026); Space Quarters raised ¥910M for 2028 DAIQ EBW.",
    metrics: ["ASTRA: 1st orbital truss (Nov 2026)", "Space Quarters: ¥910M Pre-A", "UF DARPA: $1.1M laser forming"],
    detail: "Demonstrates autonomous multi-robot assembly and non-melting laser sheet forming aimed at 100 m–km RF apertures and orbital trusses.",
    targetSection: "#sec-06",
    missionId: "space-quarters",
    sources: [
      { tag: "PRESS", label: "Dealroom (Nov 2026)", url: "https://dealroom.co/news/172445-space-quarters-raises-5m-to-build-large-structures-in-orbit/" },
      { tag: "PRESS", label: "ScienceDaily ASTRA (Nov 2026)", url: "https://www.sciencedaily.com/releases/2026/11/261108233043.htm" }
    ]
  },

  // --- PROCESSES ---
  {
    id: "n-wire-ded",
    label: "Laser-Wire DED",
    category: "process",
    evidence: ["PR", "CP"],
    lane: 1,
    summary: "NASA's most suitable orbital metal AM route (TRL 5): positive wire feed avoids floating powder, relying on a capillary liquid bridge.",
    metrics: ["TRL 5 (Laser AM)", "85% lower dep.-stage energy vs powder", "Flew on ISS & Qingzhou"],
    detail: "ESA flew in sealed N₂ and machined off the base/skin prior to testing. Models predict a thinner liquid bridge and increased vaporisation near vacuum.",
    targetSection: "#sec-03",
    sources: [
      { tag: "CP", label: "NASA ISM Plan", url: "https://ntrs.nasa.gov/api/citations/20250004020/downloads/ISM%20Portfolio%20Plan%20Baseline%20for%20Public%20Release%20R1c.pdf" },
      { tag: "PR", label: "doi:10.3389/frspt.2022.880012", url: "https://doi.org/10.3389/frspt.2022.880012" }
    ]
  },
  {
    id: "n-eb-weld",
    label: "EBF3 / EB Welding",
    category: "process",
    evidence: ["PR", "CP"],
    lane: 1,
    summary: "Electron-beam wire and joining: naturally vacuum-compatible, zero porosity in 2007 EBF3 parabolic sections, but requires tight wire standoff & radiation caution.",
    metrics: ["3–5 kW flight gun (EBF3)", "0 pores in 45 Al-2319 sections", "Generates ionising radiation"],
    detail: "Molten spheres form on wire tip in 0 g if standoff drifts. Used by ThinkOrbital (F1/F2) and ArcSpace (2027); laser welding produces no harmful ionising radiation by contrast.",
    targetSection: "#sec-03",
    sources: [
      { tag: "CP", label: "NTRS 20070005152", url: "https://ntrs.nasa.gov/api/citations/20070005152/downloads/20070005152.pdf" },
      { tag: "CP", label: "NTRS 20250008897", url: "https://ntrs.nasa.gov/citations/20250008897" }
    ]
  },
  {
    id: "n-pbf",
    label: "Powder Bed Fusion (PBF-LB/EB)",
    category: "process",
    evidence: ["PR", "CP"],
    lane: 1,
    summary: "Constrained in microgravity because powder does not flow without applied force; gas-flow retention limits geometry and creates crewed debris hazards.",
    metrics: ["PBF-LB: 31 kWh/kg (~112 MJ/kg)", "PBF-EB: 17 kWh/kg (~61 MJ/kg)", "Max ~2 mm wall / ~80 mm bed"],
    detail: "Parabolic work ran in 850–950 mbar N₂. De-powdering and plate removal pose hazardous debris inside crewed habitats; vacuum powder flow lacks research.",
    targetSection: "#sec-03",
    sources: [
      { tag: "PR", label: "doi:10.1038/s44334-026-00071-2", url: "https://doi.org/10.1038/s44334-026-00071-2" },
      { tag: "PR", label: "doi:10.1115/1.4055603", url: "https://doi.org/10.1115/1.4055603" }
    ]
  },
  {
    id: "n-waam",
    label: "WAAM / DED-Arc",
    category: "process",
    evidence: ["PR", "CP"],
    lane: 1,
    summary: "Wire-arc deposition exhibits altered droplet size/frequency in 2.5 s drop-tower tests and pore coalescence; NASA is pivoting away to laser-wire DED.",
    metrics: ["2.5 s drop-tower tests", "Shredder/extruder TRL 2", "High machining waste"],
    detail: "NASA MSFC tested CMT-WAAM in high vacuum without releasing data, and plans to transition from WAAM to laser-wire DED.",
    targetSection: "#sec-03",
    sources: [
      { tag: "PR", label: "doi:10.1115/1.4066669", url: "https://doi.org/10.1115/1.4066669" }
    ]
  },
  {
    id: "n-solid-state",
    label: "Solid-State (FSW & AFSD)",
    category: "process",
    evidence: ["PR"],
    lane: 1,
    summary: "Gravity-independent solid-plate/rod joining & additive deposition, untested in space; radiation-only cooling reduces AA6061-T6 FSW strength by 6.8%.",
    metrics: ["Ground-only to date", "6.8% strength loss (lunar FSW)", "High forging force / machining"],
    detail: "AFSD can consolidate recycled cast rod feedstock (demonstrated with CisLunar stock on Earth) without melting, avoiding liquid-pool instabilities but requiring heavy reaction forces.",
    targetSection: "#sec-03",
    sources: [
      { tag: "PR", label: "doi:10.1016/j.actaastro.2023.05.035", url: "https://doi.org/10.1016/j.actaastro.2023.05.035" },
      { tag: "PR", label: "doi:10.1038/s44334-025-00042-z", url: "https://doi.org/10.1038/s44334-025-00042-z" }
    ]
  },

  // --- ALLOYS ---
  {
    id: "n-316l",
    label: "316L Stainless Steel",
    category: "alloy",
    evidence: ["PR", "PRESS"],
    lane: 2,
    summary: "Primary orbital demonstration steel (ESA/Airbus brief) and pulsed vacuum welding alloy; rapid solidification keeps bead width & grain size gravity-insensitive.",
    metrics: ["Pore vol −38% & −69% (pulsed µg)", "ESA 5 ISS samples", "No EML property set"],
    detail: "Despite being flown on the ISS, 316L lacks an ISS-EML containerless thermophysical property benchmark, forcing models to rely on terrestrial constants.",
    targetSection: "#sec-04",
    sources: [
      { tag: "PR", label: "doi:10.1016/j.matdes.2026.116100", url: "https://doi.org/10.1016/j.matdes.2026.116100" }
    ]
  },
  {
    id: "n-al-cu",
    label: "Al-Cu / 2xxx Alloys (2219, 2319)",
    category: "alloy",
    evidence: ["PR", "CP"],
    lane: 2,
    summary: "Top PhD alloy candidate: has ISS CETSOL diffusive benchmarks, conflicting Skylab vs. EBF3 heritage data, and is NASA's next parabolic target.",
    metrics: ["CETSOL Al-4/10/20 wt% Cu", "Skylab hot tearing vs EBF3 columnar", "NASA reduced-order Al-Cu planned"],
    detail: "No microgravity hot-cracking susceptibility test has been run on 2xxx/7xxx alloys under additive melt-pool conditions.",
    targetSection: "#sec-07",
    sources: [
      { tag: "PR", label: "doi:10.1016/j.mtla.2024.102171", url: "https://doi.org/10.1016/j.mtla.2024.102171" },
      { tag: "CP", label: "NTRS 20250009729", url: "https://ntrs.nasa.gov/api/citations/20250009729/downloads/AWS-FabTech_2025_2025-09-09.pdf" }
    ]
  },
  {
    id: "n-ti64",
    label: "Ti-6Al-4V & Superalloys",
    category: "alloy",
    evidence: ["PR", "CP"],
    lane: 2,
    summary: "Covered by precision ISS-EML property datasets (±0.6% surface tension), yet CW Ti-6Al-4V laser welds lose full penetration outside 1 g.",
    metrics: ["EML σ ±0.6%, η ±1.9%, Cp <±2%", "CW Ti-6Al-4V: full pen. only at 1 g", "Includes LEK94, MC2, CMSX-10"],
    detail: "Illustrates the mismatch between high-precision ISS-EML property data (superalloys/Ti) and the stainless/Al alloys printed in flight.",
    targetSection: "#sec-04",
    sources: [
      { tag: "PR", label: "doi:10.1038/s41526-023-00281-4", url: "https://doi.org/10.1038/s41526-023-00281-4" }
    ]
  },

  // --- SOLIDIFICATION PHYSICS ---
  {
    id: "n-cetsol-xrmon",
    label: "CETSOL / MICAST / XRMON",
    category: "physics",
    evidence: ["PR"],
    lane: 2,
    summary: "ISS furnaces & sounding-rocket X-rays prove zero grain flotation in 0 g, wider primary dendrite spacing, and earlier CET as solute stays un-swept.",
    metrics: ["Secondary arm coarsening t^(1/3)", "No macrosegregation (CETSOL)", "SubOrbital Express-5 (Sep 2026)"],
    detail: "Establishes diffusive casting-scale physics, leaving a major scale gap to steep-gradient, rapid melt-pool additive solidification.",
    targetSection: "#sec-04",
    sources: [
      { tag: "PR", label: "doi:10.1038/s41526-023-00321-z", url: "https://doi.org/10.1038/s41526-023-00321-z" }
    ]
  },
  {
    id: "n-iss-eml",
    label: "ISS-EML / ELF / CSS CMPR",
    category: "physics",
    evidence: ["PR", "CONFLICT"],
    lane: 2,
    summary: "Containerless levitation to 3,100 °C exposes systematic 1 g biases: Vit106a crystallises at >9× CCR (16 K/s) and CSS NiNb proves 1 g density underestimation.",
    metrics: ["Ti64 Cp 0.93 vs Mills 0.83 J/(g·K)", "Vit106a 16 K/s (>9× terrestrial CCR)", "CSS NiNb ρ_l: 8.08–8.19 vs 7.94–8.02"],
    detail: "Also measures Cr-rich vacuum evaporation (8.41 mg model vs 8.9 mg measured) and Fe-Cr-Ni shear-induced nucleation. Essential inputs for CFD, though flight steels/Al still lack curves.",
    targetSection: "#sec-04",
    sources: [
      { tag: "PR", label: "doi:10.1038/s41526-026-00572-6", url: "https://elib.dlr.de/226250/1/s41526-026-00572-6.pdf" },
      { tag: "PR", label: "doi:10.1038/s41597-025-06428-0", url: "https://www.researchgate.net/publication/399846730_Materials_dataset_from_microgravity_levitation_experiments_on_the_China_Space_Station" },
      { tag: "PR", label: "PMC11271529", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11271529/" }
    ]
  },
  {
    id: "n-surfactants",
    label: "Marangoni ∂σ/∂T & Vacuum Keyhole",
    category: "physics",
    evidence: ["PR", "CP"],
    lane: 2,
    summary: "When Bo → 0, ppm O or S flips ∂σ/∂T positive (deep inward keyhole) while 10 mbar vacuum deepens Al6061-T6 keyholes +147.8% vs 1 bar.",
    metrics: ["ppm O/S flips ∂σ/∂T sign", "+147.8% Al6061 depth at 10 mbar", "40–400 K baseplate T₀² cooling"],
    detail: "Intact Al oxide skins suppress Marangoni flow completely; Mg/Zn/Mn volatilisation reverses penetration in AA5052 and coats laser optics.",
    targetSection: "#sec-04",
    sources: [
      { tag: "CP", label: "NASA WAMS (Jun 2026)", url: "https://ntrs.nasa.gov/api/citations/20260004976/downloads/WAMS26_ISW_2026-06-09.pdf" },
      { tag: "PR", label: "Additive Mfg. (2024)", url: "https://www.researchgate.net/publication/379083667_Experimental_Quantification_of_Inward_Marangoni_Convection_and_Its_Impact_on_Keyhole_Threshold_in_Laser_Powder_Bed_Fusion_of_Stainless_Steel" }
    ]
  },
  {
    id: "n-temhd",
    label: "TEMHD Trap & SEC Boundaries",
    category: "physics",
    evidence: ["PR", "CP", "CONFLICT"],
    lane: 2,
    summary: "Static magnetic fields trigger parasitic TEMHD convection unless isolated; terrestrial SEC figures (3.5–373 vs 574.9 MJ/kg) confound extraction and duty cycle.",
    metrics: ["TEMHD j = -σ_e S ∇T × B", "Process SEC: 3.5–373 MJ/kg", "574.9 MJ/kg folds ~644 Ti extraction"],
    detail: "Two major methodology traps: using static magnets as naive 0 g surrogates, and applying raw terrestrial wall-plug SEC directly to intermittent orbital power buses.",
    targetSection: "#sec-03",
    sources: [
      { tag: "PR", label: "Metals TEMHD (Dec 2025)", url: "https://www.mdpi.com/2075-4701/15/12/1344" },
      { tag: "CP", label: "HAL SEC Review (2025)", url: "https://hal.science/hal-05122243v1/document" }
    ]
  },
  {
    id: "n-cfd-models",
    label: "CFD & Cellular Automaton Models",
    category: "physics",
    evidence: ["PR", "CP"],
    lane: 2,
    summary: "Predict elongated pools, taller beads, thinner liquid bridges, and up to 31% lower cooling rates (Al 6061)—but zero flight validation exists.",
    metrics: ["<5% pool size change (Al 6061)", "Up to 31% lower cooling rate", "Earth-validated only"],
    detail: "Using Bond (Bo) and Marangoni (Ma) numbers explains why small rapid pools match 1 g while larger/longer CW pools diverge.",
    targetSection: "#sec-04",
    sources: [
      { tag: "PR", label: "doi:10.1016/j.actaastro.2024.06.027", url: "https://doi.org/10.1016/j.actaastro.2024.06.027" },
      { tag: "CP", label: "arXiv:2511.15725", url: "https://arxiv.org/pdf/2511.15725" }
    ]
  },

  // --- OPEN GAPS & CONFLICTS ---
  {
    id: "n-gap-porosity",
    label: "Gap #1: Porosity & Gas Behaviour",
    category: "gap",
    evidence: ["PR", "CP", "CONFLICT"],
    lane: 3,
    summary: "Top commercial gap: buoyancy disappears in 0 g, yet pulsed 316L shows 38–69% less pore vol while drop-tower DED-arc shows pore coalescence.",
    metrics: ["−38% / −69% (pulsed 316L)", "Coalescence (DED-arc 2.5 s)", "0 pores (EBF3 2007)", "ESA CT data unpublished"],
    detail: "Sets part acceptance under NDE standards. Resolving why sign differs across pulse frequency, melt lifetime, and gas source is the #1 publishable research target.",
    targetSection: "#sec-04",
    sources: [
      { tag: "PR", label: "doi:10.1016/j.matdes.2026.116100", url: "https://doi.org/10.1016/j.matdes.2026.116100" },
      { tag: "PR", label: "doi:10.1115/1.4066669", url: "https://doi.org/10.1115/1.4066669" }
    ]
  },
  {
    id: "n-gap-stability",
    label: "Gap #2: Multi-Layer Stability",
    category: "gap",
    evidence: ["PRESS", "PR"],
    lane: 3,
    summary: "Sustained multi-layer builds drift: Airbus/ESA needed layer-by-layer ground height correction and procedure changes; models predict marginal liquid bridges.",
    metrics: ["Manual ground correction on ISS", "0 peer-reviewed multi-layer µg sets", "Marginal liquid bridge"],
    detail: "Creates a direct regulatory clash because adaptive closed-loop control is excluded from NASA-STD-6030.",
    targetSection: "#sec-04",
    sources: [
      { tag: "PRESS", label: "Airbus", url: "https://www.airbus.com/en/newsroom/stories/2024-09-behind-the-scenes-of-the-first-metal-part-to-be-3d-printed-aboard-the-iss" }
    ]
  },
  {
    id: "n-gap-cracking",
    label: "Gap #3: Al Hot Cracking & CET",
    category: "gap",
    evidence: ["CP"],
    lane: 3,
    summary: "Skylab 2219 reported equiaxed centers and hot tearing absent on Earth, contradicting EBF3 columnar 2319; zero additive cracking tests exist.",
    metrics: ["Skylab vs EBF3 conflict", "0 additive 2xxx/7xxx µg tests", "Scale gap: furnace vs pool"],
    detail: "High commercial stakes for orbital aluminium structures.",
    targetSection: "#sec-04",
    sources: [
      { tag: "CP", label: "arXiv:2511.15725", url: "https://arxiv.org/pdf/2511.15725" }
    ]
  },
  {
    id: "n-gap-models",
    label: "Gap #4: Unvalidated Models",
    category: "gap",
    evidence: ["PR"],
    lane: 3,
    summary: "No melt-pool simulation has been validated against flight data, and EML property curves don't cover flight-printed steels/Al.",
    metrics: ["0 flight-validated pool models", "Property mismatch (Ni/Ti vs SS/Al)"],
    detail: "Blocks model-based certification (IMQCAM) until flight coupons with telemetry are paired with simulations.",
    targetSection: "#sec-04",
    sources: [
      { tag: "PR", label: "doi:10.1016/j.actaastro.2024.06.027", url: "https://doi.org/10.1016/j.actaastro.2024.06.027" }
    ]
  },
  {
    id: "n-gap-vacuum",
    label: "Gap #5: Vacuum + µg Optics & Cooling",
    category: "gap",
    evidence: ["CP", "PR"],
    lane: 3,
    summary: "Combined vacuum and low gravity drives up to ~72% laser optics transmission loss from vapour plumes and slows conductive/convective cooling.",
    metrics: ["~72% optics transmission loss", "6.8% FSW strength drop", "0.027 g parabolic ≠ 10⁻⁶ g"],
    detail: "Ground parabolic flights give only ~20 s at ~0.027 g; sounding rockets give ~6.5 min.",
    targetSection: "#sec-04",
    sources: [
      { tag: "CP", label: "NTRS 20250008897", url: "https://ntrs.nasa.gov/citations/20250008897" }
    ]
  },

  // --- STANDARDS, BUYERS & STRATEGY ---
  {
    id: "n-nasa-6030",
    label: "NASA-STD-6030/6033 & CM4QC",
    category: "standard",
    evidence: ["CP"],
    lane: 4,
    summary: "NASA-STD-6030/6033 (≥100–1,800+ coupons, NASA-STD-5009 full NDE) bans closed-loop drift control; Mar 2026 CM4QC flags an ICME TRL 3–4 VVUQ 'Valley of Death'.",
    metrics: ["NASA-STD-6033 revalidated Jan 2026", "CM4QC VVUQ: ICME TRL 3–4", "NIST SP 1500-39 materials passports"],
    detail: "Near-term orbital bridge restricts metal AM to Class C / redundant roles while IMQCAM, Weld-ASSIST, SAE AMS7032, and EMAT / ThinkX POD correlations mature.",
    targetSection: "#sec-05",
    sources: [
      { tag: "CP", label: "NASA CM4QC (Mar 2026)", url: "https://ntrs.nasa.gov/api/citations/20260001729/downloads/NASATM-20260001729.pdf" },
      { tag: "CP", label: "Augmenting NASA-STD-6030", url: "https://ntrs.nasa.gov/api/citations/20260009117/downloads/ISM-ASTRO%20White%20Paper%20Augmenting%20NASA-STD-6030.pdf" }
    ]
  },
  {
    id: "n-buyers",
    label: "Agency Buyers & $/kg Arbitrage",
    category: "standard",
    evidence: ["CP", "PRESS", "CONFLICT"],
    lane: 4,
    summary: "Falcon 9 ($6.5–7k/kg) compresses LEO spares ROI, shifting demand to fairing-busting trusses, joining/NDE, and CLPS lunar ($1.0–1.2M/kg, ~150× LEO).",
    metrics: ["F9 ~$6.5–7k/kg vs CLPS $1.0–1.2M/kg", "303 entities / 0 prod. / FY36+ transition", "PatSnap (1970–2026): 654 launch vs 325 orbital"],
    detail: "Top 5 ranked commercial paths: #1 On-orbit joining + ThinkX NDE, #2 Fairing-busting structures, #3 QaaS data packages, #4 Lunar wiring/ISRU, #5 Debris-to-propellant rods.",
    targetSection: "#sec-06",
    sources: [
      { tag: "CP", label: "Factories in Space (2024)", url: "https://www.factoriesinspace.com/graphs/In-Space-Manufacturing-2024_Erik-Kulu_IAC2024.pdf" },
      { tag: "CP", label: "NASA ISM Plan", url: "https://ntrs.nasa.gov/api/citations/20250004020/downloads/ISM%20Portfolio%20Plan%20Baseline%20for%20Public%20Release%20R1c.pdf" }
    ]
  },
  {
    id: "n-australia",
    label: "Australia Ecosystem & NSQN",
    category: "standard",
    evidence: ["PRESS"],
    lane: 4,
    summary: "Neumann Space (SpIRIT + CisLunar EP), Roo-ver (A$42M w/ Titomic), Fleet Space (A$4M), NSQN TVAC, and 3 Varda/Southern Launch returns—yet A$0 ASA orbital metal AM grants.",
    metrics: ["Neumann Space + CisLunar/Astroscale", "Roo-ver A$42M / Fleet Space A$4M", "3 Varda returns (W-7..W-9) + NSQN"],
    detail: "Australia combines orbital capsule recovery, solid-metal EP demand, and NSQN TVAC infrastructure, positioning an Aus CRO/CDMO for NASA/SpaceWERX/ESA contracts.",
    targetSection: "#sec-06",
    sources: [
      { tag: "PRESS", label: "ASA Neumann", url: "https://www.space.gov.au/electric-propulsion-system-and-manufacturing-facility" },
      { tag: "PRESS", label: "Roo-ver A$42M", url: "https://www.aumanufacturing.com.au/winner-named-for-42-million-lunar-rover-contract" }
    ]
  },
  {
    id: "n-cro-phd",
    label: "PhD & 3-Tier QaaS Playbook",
    category: "standard",
    evidence: ["CP", "PRESS"],
    lane: 4,
    summary: "PhD: LW-DED + O/S surfactant 316L & inoculated Al-Cu (avoid constant-prop/Bridgman/TEMHD traps). CRO: 3-Tier Qualification-as-a-Service (2026–2033+).",
    metrics: ["Tier 1 (2026–28): TVAC & σ(T,O/S) decks", "Tier 2 (2027–30): Pooled µg + XCT twins", "Tier 3 (2029–33+): POD dossiers"],
    detail: "Monetises 'the certified joint, not the weld bead' using platform-matched flight tiers without carrying orbital factory capex.",
    targetSection: "#sec-07",
    sources: [
      { tag: "CP", label: "NASA ISM Plan", url: "https://ntrs.nasa.gov/api/citations/20250004020/downloads/ISM%20Portfolio%20Plan%20Baseline%20for%20Public%20Release%20R1c.pdf" },
      { tag: "CP", label: "NASA CM4QC (Mar 2026)", url: "https://ntrs.nasa.gov/api/citations/20260001729/downloads/NASATM-20260001729.pdf" }
    ]
  }
];

export const KG_EDGES = [
  // Missions -> Processes
  { source: "n-esa-airbus", target: "n-wire-ded", label: "flies (sealed N₂)" },
  { source: "n-cas", target: "n-wire-ded", label: "flies (Qingzhou)" },
  { source: "n-thinkorbital", target: "n-eb-weld", label: "flies (F1/F2)" },
  { source: "n-arcspace", target: "n-eb-weld", label: "plans 2027 demo" },
  { source: "n-nasa-osu", target: "n-wire-ded", label: "laser welding / DISCMAN" },
  { source: "n-dlr-mars", target: "n-pbf", label: "flies (gas-flow MAPHEUS)" },
  { source: "n-redwire", target: "n-waam", label: "Vulcan hybrid (closed)" },
  { source: "n-cislunar", target: "n-solid-state", label: "cast rod consolidated via AFSD" },
  { source: "n-joins", target: "n-solid-state", label: "Bishop Airlock FSW + LBW" },
  { source: "n-joins", target: "n-al-cu", label: "joins Al 2219 / Al-Li" },
  { source: "n-astrobeat", target: "n-solid-state", label: "cold welding <100 N" },
  { source: "n-space-quarters", target: "n-eb-weld", label: "DAIQ multi-robot EBW" },

  // Missions -> Alloys
  { source: "n-esa-airbus", target: "n-316l", label: "deposits (per brief)" },
  { source: "n-nasa-osu", target: "n-316l", label: "99/100 pulsed welds" },
  { source: "n-nasa-osu", target: "n-al-cu", label: "welds Al 2219" },
  { source: "n-nasa-osu", target: "n-ti64", label: "welds Ti-6Al-4V" },

  // Processes -> Physics & Gaps
  { source: "n-wire-ded", target: "n-gap-stability", label: "thin liquid bridge risk" },
  { source: "n-wire-ded", target: "n-cfd-models", label: "modeled elongation" },
  { source: "n-pbf", target: "n-gap-vacuum", label: "powder dispersion / debris" },
  { source: "n-waam", target: "n-gap-porosity", label: "pore coalescence (2.5 s)" },
  { source: "n-eb-weld", target: "n-gap-porosity", label: "0 pores in 2007 EBF3" },
  { source: "n-solid-state", target: "n-gap-vacuum", label: "radiation cooling −6.8% UTS" },

  // Alloys -> Physics & Gaps
  { source: "n-316l", target: "n-gap-porosity", label: "−38% / −69% pore vol in µg" },
  { source: "n-316l", target: "n-gap-models", label: "lacks EML property curve" },
  { source: "n-316l", target: "n-surfactants", label: "ppm O/S flips ∂σ/∂T sign" },
  { source: "n-al-cu", target: "n-surfactants", label: "10 mbar keyhole +147.8%" },
  { source: "n-surfactants", target: "n-gap-porosity", label: "drives keyhole & volatilisation" },
  { source: "n-temhd", target: "n-cfd-models", label: "magnetic-damping & SEC traps" },
  { source: "n-waam", target: "n-temhd", label: "3.6–36 vs 574.9 MJ/kg LCA" },
  { source: "n-al-cu", target: "n-cetsol-xrmon", label: "CETSOL Al-Cu benchmarks" },
  { source: "n-al-cu", target: "n-gap-cracking", label: "Skylab vs EBF3 conflict" },
  { source: "n-ti64", target: "n-iss-eml", label: "EML σ/η/Cp dataset" },
  { source: "n-ti64", target: "n-gap-vacuum", label: "CW penetration lost in µg" },

  // Physics -> Gaps & Standards
  { source: "n-cetsol-xrmon", target: "n-gap-cracking", label: "casting scale ≠ melt pool" },
  { source: "n-iss-eml", target: "n-gap-models", label: "property input (partial)" },
  { source: "n-cfd-models", target: "n-gap-models", label: "Earth-validated only" },
  { source: "n-cfd-models", target: "n-nasa-6030", label: "enables IMQCAM twins" },

  // Gaps -> Standards & Strategy
  { source: "n-gap-porosity", target: "n-nasa-6030", label: "blocks NDE acceptance" },
  { source: "n-gap-stability", target: "n-nasa-6030", label: "closed-loop clashes w/ 6030" },
  { source: "n-esa-airbus", target: "n-gap-porosity", label: "ESTEC CT awaited" },
  { source: "n-esa-airbus", target: "n-gap-stability", label: "layer height corrected" },
  { source: "n-nasa-osu", target: "n-gap-vacuum", label: "~72% optics loss" },

  // Standards, Buyers, Australia & Playbook
  { source: "n-nasa-6030", target: "n-cro-phd", label: "shapes qualification package" },
  { source: "n-buyers", target: "n-eb-weld", label: "Opp #1 (joining & ThinkX)" },
  { source: "n-buyers", target: "n-space-quarters", label: "Opp #2 (fairing-busting)" },
  { source: "n-buyers", target: "n-joins", label: "Opp #2 (truss/tank joining)" },
  { source: "n-buyers", target: "n-nasa-6030", label: "Opp #3 (QaaS / IMQCAM)" },
  { source: "n-buyers", target: "n-cislunar", label: "Opps #4–5 (ISRU/Neumann EP)" },
  { source: "n-australia", target: "n-cislunar", label: "Neumann EP rod pairing" },
  { source: "n-temhd", target: "n-cro-phd", label: "avoid naive B-field / SEC trap" },
  { source: "n-australia", target: "n-cro-phd", label: "Varda W-7..W-9 recovery" },
  { source: "n-australia", target: "n-buyers", label: "targets foreign agencies" },
  { source: "n-al-cu", target: "n-cro-phd", label: "top PhD alloy choice" },
  { source: "n-gap-porosity", target: "n-cro-phd", label: "top PhD & CT target" }
];

export const KG_TOURS = [
  {
    id: "porosity",
    label: "Tour: Why Porosity Conflicts",
    desc: "Trace why pulsed 316L, drop-tower DED-arc, EBF3, and unpublished ESA CT data drive the #1 qualification bottleneck.",
    nodeIds: ["n-316l", "n-waam", "n-eb-weld", "n-esa-airbus", "n-gap-porosity", "n-nasa-6030", "n-cro-phd"]
  },
  {
    id: "wire-vs-powder",
    label: "Tour: Why Wire Beats Powder",
    desc: "See how floating powder limits PBF-LB and drives ESA, CAS, and NASA toward laser-wire DED.",
    nodeIds: ["n-pbf", "n-dlr-mars", "n-wire-ded", "n-esa-airbus", "n-cas", "n-gap-stability", "n-cfd-models"]
  },
  {
    id: "qualification",
    label: "Tour: The Qualification Impasse",
    desc: "Follow how ISS closed-loop corrections break NASA-STD-6030 and trigger IMQCAM digital twins + EMAT.",
    nodeIds: ["n-esa-airbus", "n-gap-stability", "n-nasa-6030", "n-cfd-models", "n-gap-models", "n-buyers", "n-cro-phd"]
  },
  {
    id: "australia-cro",
    label: "Tour: Australia & 3-Tier QaaS",
    desc: "Connect Neumann Space, Roo-ver, NSQN TVAC, and Varda W-7..W-9 recovery heritage to foreign buyers and 3-Tier QaaS packages.",
    nodeIds: ["n-australia", "n-cislunar", "n-buyers", "n-nasa-6030", "n-al-cu", "n-cro-phd"]
  },
  {
    id: "fairing-busting",
    label: "Tour: Joining & Fairing-Busting",
    desc: "Follow how Falcon 9 $/kg compression shifts economics toward Lockheed JOINS, ASTROBEAT, Space Quarters DAIQ, and Caltech ASTRA.",
    nodeIds: ["n-buyers", "n-joins", "n-astrobeat", "n-space-quarters", "n-eb-weld", "n-solid-state", "n-al-cu"]
  }
];

// =========================================================================
// INTERACTIVE PROGRAM & REGIME MAP NODES
// Coordinates mapped cleanly to an equirectangular world projection (svg viewBox 0 0 1000 500)
// x = ((lon + 180) / 360) * 1000, y = ((90 - lat) / 180) * 500
// Plus orbital/altitude corridor metadata for the vertical regime strip!
// =========================================================================
export const MAP_NODES = [
  {
    id: "map-esa-europe",
    title: "ESA / Airbus / ESTEC / DLR / Cranfield / DTU",
    region: "europe",
    countryLabel: "Europe (ISS Operations & ESTEC Post-Flight Testing)",
    x: 514, // ~5 deg E (Noordwijk/Toulouse/Germany cluster)
    y: 112, // ~50 deg N
    regimeBand: "ISS LEO (~408 km)",
    regimeY: 18,
    status: "orbital",
    evidence: ["PRESS", "CONFLICT"],
    summary: "Built and operated the first metal 3D printer on ISS Columbus (laser-wire DED in sealed nitrogen, 5 samples 2024–2026); ESTEC conducts CT, tensile, and bend testing against an identical ground twin.",
    highlights: [
      "5th sample retrieved Jul 2026 carrying two DLR-designed thrusters for hot-fire testing",
      "2nd sample allocated to DTU; quantitative flight-vs-ground results still unpublished",
      "Sample count discrepancy (4th vs 5th in Jul 2026) and NASA polymer-matrix misstatement flagged"
    ],
    kgNodeId: "n-esa-airbus",
    missionId: "esa-airbus",
    sources: [
      { tag: "PRESS", label: "ESA Close-up", url: "https://www.esa.int/articles/a-close-up-look-at-the-first-metal-part-made-in-space" },
      { tag: "PRESS", label: "Airbus (2024)", url: "https://www.airbus.com/en/newsroom/stories/2024-09-behind-the-scenes-of-the-first-metal-part-to-be-3d-printed-aboard-the-iss" }
    ]
  },
  {
    id: "map-dlr-mars",
    title: "DLR / BAM (MARS-M) & Leibniz Univ. Hannover",
    region: "europe",
    countryLabel: "Germany / Northern Europe Sounding Rocket & Drop Tower",
    x: 545, // ~16 deg E
    y: 86,  // ~59 deg N (sounding rocket + German partner cluster)
    regimeBand: "Sounding Rocket (~6.5 min µg) & Drop Tower (2.5 s)",
    regimeY: 42,
    status: "suborbital",
    evidence: ["PR", "CP"],
    summary: "MAPHEUS sounding-rocket PBF-LB builds of Zr-based metallic glass AMZ4 using gas-flow powder retention; plus Einstein-Elevator laser-powder DED rig at Leibniz University Hannover.",
    highlights: [
      "Only slight structural differences from ground builds (not fully amorphous)",
      "Gas-flow retention constrains wall thickness to ~2 mm and bed size to ~80 mm",
      "No evidence found of metal AM experiments at ZARM Bremen drop tower"
    ],
    kgNodeId: "n-dlr-mars",
    missionId: "dlr-mars-m",
    sources: [
      { tag: "PR", label: "doi:10.1038/s41526-023-00327-7", url: "https://doi.org/10.1038/s41526-023-00327-7" },
      { tag: "CP", label: "Leibniz Univ. Hannover", url: "https://repo.uni-hannover.de/items/171c1b80-a3f5-4d8a-911c-0ad2e9113082" }
    ]
  },
  {
    id: "map-astrobeat-malta",
    title: "MCAST / SETU (ASTROBEAT Cold Welding)",
    region: "europe",
    countryLabel: "Malta & Ireland -> ISS External Facility (CRS-31)",
    x: 540,
    y: 150,
    regimeBand: "ISS External LEO (~408 km)",
    regimeY: 20,
    status: "orbital",
    evidence: ["PR", "CP"],
    summary: "Launched on SpaceX CRS-31 (Nov 2024) to test vacuum-enabled Controlled Cold Welding adhesion for zero-heat micrometeoroid hull repair at <100 N contact load.",
    highlights: [
      "TRL 6–7 operational hardware probing <10⁻³ mbar oxide-free adhesion (In, SS 17-7PH, AA2024)",
      "Avoids melting, keyhole porosity, and radiation cooling penalties",
      "Strictly limited to compatible ductile metal pairs and simple patch geometries"
    ],
    kgNodeId: "n-astrobeat",
    missionId: "astrobeat",
    sources: [
      { tag: "PR", label: "Acta Astronautica (2023)", url: "https://www.researchgate.net/publication/369891157_Cold_welding_adhesion_for_spacecraft_repair_Experiment_design_and_roadmap" },
      { tag: "CP", label: "Cold Welding (Feb 2026)", url: "https://nhsjs.com/2026/cold-welding-in-space-limitations-and-opportunities/" }
    ]
  },
  {
    id: "map-joins-us",
    title: "Lockheed JOINS & DARPA NOM4D / ASTRA",
    region: "north-america",
    countryLabel: "United States (Colorado / California -> ISS & LEO)",
    x: 208,
    y: 155,
    regimeBand: "520 km LEO (ASTRA) & ISS Bishop Airlock (JOINS Mar 2027)",
    regimeY: 14,
    status: "orbital",
    evidence: ["PRESS", "CP"],
    summary: "Fairing-busting structures hub: Caltech ASTRA (NOM4D) achieved the first autonomous robotic orbital truss assembly (Nov 2026), while Lockheed JOINS ($9.1M Tipping Point) brings LBW+FSW to Bishop Airlock.",
    highlights: [
      "ASTRA launched Mar 2026 on Transporter-16 / Vigoride-7; completed 1st autonomous bay Nov 2026",
      "JOINS targets Al 2219 & Al-Li joining for large orbital structures (launch Mar 2027 [UNFLOWN])",
      "University of Florida ($1.1M DARPA Ph.3) develops ground TVAC laser sheet-metal bending"
    ],
    kgNodeId: "n-joins",
    missionId: "darpa-nom4d",
    sources: [
      { tag: "PRESS", label: "ScienceDaily ASTRA (Nov 2026)", url: "https://www.sciencedaily.com/releases/2026/11/261108233043.htm" },
      { tag: "PRESS", label: "Lockheed JOINS (Nov 2026)", url: "https://www.lockheedmartin.com/en-us/news/features/2026/welding-the-future-in-space.html" }
    ]
  },
  {
    id: "map-arcspace",
    title: "ArcSpace (France)",
    region: "europe",
    countryLabel: "France",
    x: 506,
    y: 120,
    regimeBand: "Hosted LEO Payload (~550 km) [UNFLOWN]",
    regimeY: 12,
    status: "unflown",
    evidence: ["PRESS", "UNFLOWN"],
    summary: "Developing a 12 kg hosted payload for orbital electron-beam welding and cutting; closed €2 M seed round in August 2026 targeting a 2027 demo and 2028 market entry.",
    highlights: [
      "Addresses Opportunity #1: In-space joining for large structures & servicing",
      "Seed round €2 M closed August 2026"
    ],
    kgNodeId: "n-arcspace",
    missionId: "arcspace",
    sources: [
      { tag: "PRESS", label: "European Spaceflight", url: "https://europeanspaceflight.com/arcspace-to-demo-on-orbit-welding-tech-in-2027" }
    ]
  },
  {
    id: "map-nasa-msfc-osu",
    title: "NASA MSFC / Ohio State & DISCMAN",
    region: "north-america",
    countryLabel: "United States (Parabolic Flights & ISS Protoflight)",
    x: 262, // ~-86 deg W
    y: 152, // ~35 deg N
    regimeBand: "Parabolic (0.027 g / 20 s) -> ISS DISCMAN (2025–2027)",
    regimeY: 64,
    status: "parabolic",
    evidence: ["CP", "PR", "UNFLOWN"],
    summary: "High-vacuum laser welding parabolic campaigns (99 of 100 planned welds across Al 2219, Ti-6Al-4V, 316L) feeding directly into the DISCMAN ISS vacuum welding protoflight.",
    highlights: [
      "Pulsed 316L showed 38% and 69% less pore volume than 1 g; CW Ti-6Al-4V needed 1 g for full penetration",
      "Optics suffered up to ~72% transmission loss off beam path from vacuum metal vapour",
      "Measured parabolic acceleration averaged 0.027 g (low gravity, not true microgravity)"
    ],
    kgNodeId: "n-nasa-osu",
    missionId: "nasa-osu-parabolic",
    sources: [
      { tag: "CP", label: "NTRS 20250008897", url: "https://ntrs.nasa.gov/citations/20250008897" },
      { tag: "PR", label: "doi:10.1016/j.matdes.2026.116100", url: "https://doi.org/10.1016/j.matdes.2026.116100" }
    ]
  },
  {
    id: "map-nasa-langley-ksc",
    title: "NASA Langley (EBF3) & KSC / Lunar Resources",
    region: "north-america",
    countryLabel: "United States (Virginia / Florida)",
    x: 280,
    y: 168,
    regimeBand: "Parabolic Heritage (2007) & Ground Vacuum ISRU",
    regimeY: 86,
    status: "ground",
    evidence: ["CP", "PRESS"],
    summary: "NASA Langley heritage EBF3 (Al 2319 on 2219, 0 pores in 45 sections) alongside NASA KSC / Lunar Resources vacuum molten regolith electrolysis (25 kg simulant in 36 hours).",
    highlights: [
      "EBF3 proved 0 g wire-feed feasibility when wire-to-substrate standoff is maintained",
      "Redwire (US$5.9 M FabLab / Vulcan) metals-only work was closed by NASA in May 2023"
    ],
    kgNodeId: "n-eb-weld",
    missionId: "lunar-resources",
    sources: [
      { tag: "CP", label: "NTRS 20070005152", url: "https://ntrs.nasa.gov/api/citations/20070005152/downloads/20070005152.pdf" },
      { tag: "PRESS", label: "EIN Presswire (KSC)", url: "https://www.einpresswire.com/article/805563291/lunar-resources-and-nasa-achieve-historic-breakthrough-in-lunar-oxygen-and-metal-extraction-from-regolith-simulant" }
    ]
  },
  {
    id: "map-thinkorbital-us",
    title: "ThinkOrbital (Flight-1 Falcon 9 & Flight-2 LEO)",
    region: "north-america",
    countryLabel: "United States (Falcon 9 Suborbital & 510 km LEO)",
    x: 205, // ~-106 W
    y: 145,
    regimeBand: "Suborbital Falcon 9 -> 510 km LEO Free Flyer",
    regimeY: 16,
    status: "orbital",
    evidence: ["PRESS", "CONFLICT"],
    summary: "Autonomous electron-beam welding on Falcon 9 Flight-1 (May 2024) and 39.4 kg free flyer Flight-2 at ~510 km LEO (Dec 2024); raised TFX Capital seed in Jan 2026.",
    highlights: [
      "Flight-2 operated for a few hours performing EB weld, cut, and X-ray experiments",
      "No quantitative materials results published for either flight"
    ],
    kgNodeId: "n-thinkorbital",
    missionId: "thinkorbital-f2",
    sources: [
      { tag: "PRESS", label: "TWI (2024)", url: "https://www.twi-global.com/media-and-events/press-releases/2024/twi-helps-achieve-worlds-first-autonomous-in-space-weld" },
      { tag: "PRESS", label: "ThinkOrbital Seed", url: "https://thinkorbital.com/news/spacenews-thinkorbital-raises-seed-funding-to-advance-x-ray-space-inspection/" }
    ]
  },
  {
    id: "map-cislunar-mines-blue",
    title: "CisLunar, Colorado School of Mines, Blue Origin & Metalysis",
    region: "north-america",
    countryLabel: "US & UK (Foundry, MAGMA LuSTR, Blue Alchemist & FFC)",
    x: 182,
    y: 132,
    regimeBand: "Ground Vacuum Chambers [ISS / Lunar Demos UNFLOWN]",
    regimeY: 84,
    status: "unflown",
    evidence: ["PR", "CP", "UNFLOWN"],
    summary: "Feedstock recovery & lunar ISRU cluster: CisLunar induction scrap casting ($2.6M Seed + $1.7M SBIR), CSM MAGMA wire, Blue Alchemist MRE, and UK Metalysis FFC Cambridge (€1M ESA grant).",
    highlights: [
      "CisLunar pairs recycled metal rods with Neumann Space solid-metal EP and Astroscale",
      "Blue Alchemist (CDR passed) and Metalysis FFC reduce regolith oxides to metals in TVAC; no lunar flight yet"
    ],
    kgNodeId: "n-cislunar",
    missionId: "cislunar",
    sources: [
      { tag: "PR", label: "doi:10.1038/s44334-025-00042-z", url: "https://doi.org/10.1038/s44334-025-00042-z" },
      { tag: "PRESS", label: "Blue Origin", url: "https://www.blueorigin.com/news/blue-alchemist-hits-major-milestone-toward-permanent-sustainable-lunar-infrastructure" }
    ]
  },
  {
    id: "map-cas-china",
    title: "CAS Institute of Mechanics & IAMCAS",
    region: "asia-pacific",
    countryLabel: "China (Lihong-1 Y1 Suborbital & Qingzhou Orbital)",
    x: 810, // ~112 E
    y: 145, // ~38 N
    regimeBand: "Suborbital (~120 km) & Orbital Cargo Vehicle",
    regimeY: 22,
    status: "orbital",
    evidence: ["PRESS", "CONFLICT"],
    summary: "Two 2026 flight milestones plus Tiangong levitation science: Lihong-1 Y1 recoverable suborbital AM (~120 km, >180 s µg, Jan 2026) and Qingzhou 600 km orbital LW-DED (Apr 2026).",
    highlights: [
      "CSS Tiangong hosts CMPR (to 3,100 °C) and HTMR levitation racks; neither AM printer flew on Tiangong",
      "2026 CSS NiNb & oxide dataset exposed systematic 1 g liquid-density underestimation"
    ],
    kgNodeId: "n-cas",
    missionId: "cas-qingzhou",
    sources: [
      { tag: "PRESS", label: "CAS IMech (2026)", url: "https://english.imech.ac.cn/news/im/202612/t20261207_1232871.html" },
      { tag: "PRESS", label: "CAS Qingzhou", url: "https://english.cas.cn/newsroom/cas-in-media/202604/t20260429_1158248.shtml" }
    ]
  },
  {
    id: "map-space-quarters",
    title: "Space Quarters (DAIQ Multi-Robot EBW)",
    region: "asia-pacific",
    countryLabel: "Japan (Sendai / Tokyo -> 2028 Orbital Demo Target)",
    x: 891,
    y: 141,
    regimeBand: "Hosted LEO EBW Structure Demo (2028) [UNFLOWN]",
    regimeY: 10,
    status: "unflown",
    evidence: ["PRESS", "UNFLOWN"],
    summary: "Tohoku spinout developing DAIQ multi-robot electron-beam welding to assemble ultra-large orbital and lunar trusses; raised ¥910M (~$5.7M) Pre-Series A in Nov 2026.",
    highlights: [
      "Co-led by Global Brain & ANA Holdings; targets 2028 orbital demonstration",
      "Addresses Opportunity #2: Fairing-busting structures beyond rocket payload envelopes"
    ],
    kgNodeId: "n-space-quarters",
    missionId: "space-quarters",
    sources: [
      { tag: "PRESS", label: "Dealroom (Nov 2026)", url: "https://dealroom.co/news/172445-space-quarters-raises-5m-to-build-large-structures-in-orbit/" },
      { tag: "PRESS", label: "Space Quarters", url: "https://space-quarters.com/" }
    ]
  },
  {
    id: "map-jaxa",
    title: "JAXA, Nikon, Shimizu & Mitsubishi Electric",
    region: "asia-pacific",
    countryLabel: "Japan (Ground LW-DED & Space Strategy Fund; No Kibo Metal AM)",
    x: 885, // ~139 E
    y: 152, // ~35 N
    regimeBand: "Ground R&D & ISS-ELF Levitation",
    regimeY: 88,
    status: "ground",
    evidence: ["PRESS"],
    summary: "Ground Mg-alloy wire-laser DED (Jun 2024) and Space Strategy Fund awards (Nikon 12-laser L-PBF/DED, Shimizu 2.5 m WAAM tanks); Kibo hosts ELF levitation rather than metal AM.",
    highlights: [
      "No orbital metal AM or welding payload has flown on ISS Kibo in reviewed sources",
      "Space Strategy Fund targets Earth-based launch & spacecraft hardware AM"
    ],
    kgNodeId: "n-wire-ded",
    missionId: null,
    sources: [
      { tag: "PRESS", label: "JAXA (Jun 2024)", url: "https://www.jaxa.jp/press/2024/06/20240613-1_j.html" }
    ]
  },
  {
    id: "map-australia",
    title: "Australia Corridor (Neumann / Roo-ver / CSIRO / Southern Launch / NSQN)",
    region: "asia-pacific",
    countryLabel: "Australia (Recovery Host, EP Propulsion & Lunar Trailblazer)",
    x: 886, // ~139 E (Adelaide / Melbourne)
    y: 348, // ~-35 S
    regimeBand: "Orbital Return (W-7..W-9), SpIRIT EP & NSQN TVAC",
    regimeY: 46,
    status: "ground",
    evidence: ["PRESS"],
    summary: "Neumann Space solid-metal EP (SpIRIT + CisLunar rod pairing), Roo-ver A$42M Trailblazer (Dec 2024 w/ Titomic), Fleet Space A$4M, NSQN TVAC, and 3 Varda/Southern Launch returns—yet A$0 ASA orbital metal AM grants.",
    highlights: [
      "Moon to Mars funded Conflux (A$1M HX) & Raytracer (A$2.89M); SPEE3D & Titomic MMI (2021)",
      "CSIRO/Swinburne Mars regolith Fe extraction (Aug 2025) & NSQN Tier 1 TVAC readiness",
      "CRO/QaaS play: pair Varda recovery + NSQN TVAC to win foreign NASA/ESA/SpaceWERX deals"
    ],
    kgNodeId: "n-australia",
    missionId: null,
    sources: [
      { tag: "PRESS", label: "Australian Space Agency", url: "https://www.space.gov.au/list/australian-space-activities" },
      { tag: "PRESS", label: "CSIRO (Aug 2025)", url: "https://www.csiro.au/en/news/all/articles/2025/august/metals-out-of-martian-dirt" },
      { tag: "PRESS", label: "Conflux", url: "https://www.confluxtechnology.com/resources/press-releases/conflux-awarded-aud1m-in-moon-to-mars-initiative-to-develop-aerospace-heat-exchangers/" }
    ]
  }
];
