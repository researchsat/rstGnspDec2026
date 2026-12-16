// Consolidated, deduplicated dataset for "In-Space Metal Manufacturing: Landscape Review (2023–2026)"
// Merges the 10 Dec 2026 Landscape Review and the 2023–2026 Solidification Physics, Flight Heritage & Commercial Viability synthesis.

export const REVIEW_META = {
  title: "In-Space Metal Manufacturing: Landscape Review (2023–2026)",
  prepared: "10 December 2026",
  scope: "Solidification physics, flight heritage, qualification standards, and commercial viability within ISAM (2023–2026 prioritised; foundational heritage cited where relevant).",
  evidenceLegend: [
    {
      tag: "PR",
      label: "Peer-Reviewed",
      desc: "Peer-reviewed journal article (DOIs verified against Crossref)."
    },
    {
      tag: "CP",
      label: "Conference / Agency Report",
      desc: "Conference paper, agency technical report, lecture, or preprint (not journal peer-reviewed)."
    },
    {
      tag: "PRESS",
      label: "Press / Trade",
      desc: "Press release, agency web story, database, or trade press."
    },
    {
      tag: "UNFLOWN",
      label: "Unflown / Unexecuted",
      desc: "Announced, planned, or launched without orbital test execution yet."
    }
  ]
};

export const EXEC_SUMMARY = {
  lead: "Between 2024 and December 2026, in-space metal manufacturing crossed an operational inflection point from laboratory concepts to orbital fusion and joining flights: ESA/Airbus's ISS laser-wire DED printer (5 samples, including DLR thrusters), ThinkOrbital/TWI's suborbital EBW, China's Lihong-1 and Qingzhou flights, MCAST/SETU's ASTROBEAT cold-welding payload, and Lockheed Martin's launched JOINS robotic welding payload. Yet no peer-reviewed quantitative flight-vs.-ground metallurgical or XCT dataset has been published as of December 2026.",
  points: [
    {
      kicker: "Orbital & suborbital fusion/joining",
      stat: "5+",
      unit: "flight campaigns (2024–2026)",
      detail: "ESA/Airbus LW-DED (ISS, 5 builds), ThinkOrbital EBW (F1 & F2), CAS Lihong-1 & Qingzhou (600 km), ASTROBEAT cold-welding (ISS), and Lockheed JOINS (launched Nov 2026)."
    },
    {
      kicker: "Published peer-reviewed flight datasets",
      stat: "0",
      unit: "metallurgy / XCT papers",
      detail: "ESTEC/DTU report properties qualitatively in line with DED 316L and porosity tied to scan strategy, but peer-reviewed quantitative flight-vs.-ground data remain unpublished."
    },
    {
      kicker: "Dominant feedstock & joining shift",
      stat: "Wire + Solid",
      unit: "displaces powder beds",
      detail: "Loose powder poses ECLSS/explosion hazards in µg. Laser-wire DED, EB wire/welding, and solid-state joining (FSW, cold welding) dominate."
    },
    {
      kicker: "Unit economics & qualification gate",
      stat: "~150×",
      unit: "lunar vs. LEO $/kg premium",
      detail: "Cancellations of OSAM-2 and FabLab's metal furnace plus ~$6.5k–$7k/kg Falcon 9 rideshare weaken LEO spares; revenue shifts to defence joining, fairing-busting trusses, NDE, and lunar logistics."
    }
  ],
  inflectionPoints: [
    "Publication of ESA/ESTEC/DTU quantitative CT, tensile, bend, and DLR Lampoldshausen 1 N thruster hot-fire results from the 5 ISS Metal 3D Printer builds.",
    "Execution of Lockheed Martin's JOINS (Mar 2027, Bishop Airlock LBW vs. FSW), NASA DISCMAN (ISS vacuum LBW), and ThinkOrbital ThinkX (2027 standoff X-ray NDE).",
    "Crossing the CM4QC VVUQ 'Valley of Death' to augment NASA-STD-6030 / ECSS-Q-ST-70-80C without Earth return of 1,800+ coupons per build."
  ]
};

export const ACTIVITY_ROWS = [
  {
    id: "esa-airbus",
    player: "ESA / Airbus DS / AddUp (with Cranfield, Highftech, ESTEC, DTU, DLR)",
    shortName: "ESA / Airbus LW-DED",
    process: "Laser-wire DED (LW-DED; 300 W max, 0.6 mm wire, 0.88 bar N₂, <0.5% O₂; EDR2 5×8 cm envelope)",
    processCategory: "DED (Laser-wire)",
    alloy: "AISI 316L stainless steel (1,000 g spool; Sample 5 alloy not re-specified in press releases)",
    platform: "ISS Columbus (EDR2), ~400–408 km LEO",
    regime: "orbital",
    altitudeKm: 408,
    lat: 28,
    lon: -42,
    date: "Launched 30 Jan 2024; 1st print 7 Aug 2024; 5th returned SpX-34 by Jul 2026; hot-fire plans Dec 2026",
    yearSort: 2026,
    trl: "TRL 6–7 (flight TD; NASA rates laser AM TRL 5)",
    trlNum: 6.5,
    keyResult: "5 builds (80–200 g each; ~4 h/day acoustic cap): Specimen A tensile/bend coupons (25 print days), B cylinders, C tool, D DTU CTE mirror support, E two DLR 1 N thrusters (hot-fire at Lampoldshausen). Initial ESTEC briefings report properties in line with DED 316L and porosity tied to scan strategy; peer-reviewed ground-vs-flight dataset unpublished.",
    flags: ["CP", "PRESS", "CONFLICT"],
    sources: [
      { tag: "CP", label: "TU Wien/ESA Lecture (Nov 2025)", url: "https://www.tuwien.at/fileadmin/ACE/News/Advenit_Makaya_Public_Lecture_TU_Wien_2025-11-13_PDF.pdf" },
      { tag: "PRESS", label: "ESA Autonomy (Jul 2026)", url: "https://www.esa.int/articles/3d-printed-metal-unlocking-crew-autonomy" },
      { tag: "PRESS", label: "Metal AM (Jul 2026)", url: "https://www.metal-am.com/esa-reaches-fifth-iss-metal-additive-manufacturing-milestone/" },
      { tag: "PRESS", label: "3DPI Thrusters (Dec 2026)", url: "https://3dprintingindustry.com/news/first-thrusters-made-in-space-return-to-earth-for-hot-fire-testing-257793/" },
      { tag: "PRESS", label: "Airbus (2024)", url: "https://www.airbus.com/en/newsroom/stories/2024-09-behind-the-scenes-of-the-first-metal-part-to-be-3d-printed-aboard-the-iss" }
    ]
  },
  {
    id: "lockheed-joins",
    player: "Lockheed Martin / NASA / Voyager (JOINS)",
    shortName: "Lockheed JOINS",
    process: "Robotic Laser Beam Welding (LBW) & Friction Stir Welding (FSW) with camera inspection",
    processCategory: "Laser Welding / FSW",
    alloy: "Aluminium & stainless steel (grades undisclosed)",
    platform: "ISS Voyager Bishop Airlock (exposed space vacuum), LEO",
    regime: "orbital",
    altitudeKm: 408,
    lat: 12,
    lon: -62,
    date: "Launched 29 Nov 2026 (Cygnus XL); orbital tests planned Mar 2027 [tests unexecuted]",
    yearSort: 2026.9,
    trl: "TRL 5–6 (on-orbit hardware, pre-demo)",
    trlNum: 5.5,
    keyResult: "$9.1M NASA Tipping Point award. First robotic comparison of fusion (LBW) vs. solid-state (FSW) welding in exposed orbital vacuum; coupons to return for ground metallurgy and feed STRATOS robotic assembly.",
    flags: ["PRESS", "UNFLOWN"],
    sources: [
      { tag: "PRESS", label: "Lockheed Martin (Nov 2026)", url: "https://www.lockheedmartin.com/en-us/news/features/2026/welding-the-future-in-space.html" },
      { tag: "PRESS", label: "NASA JOINS", url: "https://www.nasa.gov/technology/joining-demonstrations-in-space/" },
      { tag: "PRESS", label: "Unite.AI (Nov 2026)", url: "https://www.unite.ai/lockheed-martin-sends-robotic-welding-payload-to-space-station/" }
    ]
  },
  {
    id: "astrobeat",
    player: "MCAST / SETU (ASTROBEAT)",
    shortName: "ASTROBEAT Cold Weld",
    process: "Controlled solid-state cold welding (hull repair)",
    processCategory: "Solid-State",
    alloy: "Candidates: Indium foil (1–3 mm), SS 17-7PH, AA2024 (flight coupon exact alloy undisclosed)",
    platform: "ISS (launched SpaceX CRS-31), LEO",
    regime: "orbital",
    altitudeKm: 408,
    lat: 36,
    lon: 14,
    date: "Launched 5 Nov 2024; ASTROBEAT 2 announced Oct 2025",
    yearSort: 2025.8,
    trl: "TRL 6–7 (ISS experiment)",
    trlNum: 6.5,
    keyResult: "Demonstrated controlled solid-state cold welding for hypervelocity-impact hull repair; ground near-vacuum trials bonded at <100 N load. Peer-reviewed ISS bond-strength dataset pending.",
    flags: ["PR", "CP"],
    sources: [
      { tag: "PR", label: "Acta Astronautica (2023)", url: "https://www.researchgate.net/publication/369891157_Cold_welding_adhesion_for_spacecraft_repair_Experiment_design_and_roadmap" },
      { tag: "CP", label: "ASTROBEAT (2025)", url: "https://www.researchgate.net/publication/397015344_From_Earth_to_Orbit_ASTROBEAT's_interdisciplinary_approach_to_space_exploration_and_public_engagement" }
    ]
  },
  {
    id: "thinkorbital-f1",
    player: "ThinkOrbital / TWI (with CisLunar 20 kV PSU)",
    shortName: "ThinkOrbital F1 / ThinkX",
    process: "Autonomous Electron-Beam Welding (EBW, 1 cm spot weld); ThinkX X-ray NDE planned 2027",
    processCategory: "EB Welding",
    alloy: "Aerospace aluminium alloys (grade undisclosed)",
    platform: "Falcon 9 first stage B1069, suborbital (Flight-1); ThinkX [UNFLOWN]",
    regime: "suborbital",
    altitudeKm: 180,
    lat: 34,
    lon: -120,
    date: "6 May 2024 (Flight-1); ThinkX planned 2027",
    yearSort: 2024,
    trl: "TRL 5–6 (suborbital)",
    trlNum: 5.5,
    keyResult: "First autonomous space EBW (1 cm spot weld); samples sent to ESTEC and NASA for XCT, microscopy, and hardness testing; no metallurgical results published as of Dec 2026. Awarded 2026 SpaceWERX STRATFI and NASA SBIRs.",
    flags: ["PRESS", "CONFLICT"],
    sources: [
      { tag: "PRESS", label: "ESA Weld Lab (Oct 2024)", url: "https://www.esa.int/articles/space-made-weld-scrutinised-in-esa-lab" },
      { tag: "PRESS", label: "ThinkOrbital", url: "https://thinkorbital.com/news/launch-of-first-welding-system/" },
      { tag: "PRESS", label: "AIAA ThinkX (May 2026)", url: "https://aerospaceamerica.aiaa.org/thinkorbital-preps-for-first-on-orbit-x-rays-scans/" }
    ]
  },
  {
    id: "thinkorbital-f2",
    player: "ThinkOrbital (Flight-2 Free Flyer)",
    shortName: "ThinkOrbital F2",
    process: "Electron-beam weld, cut and X-ray experiments",
    processCategory: "EB Welding",
    alloy: "n/s",
    platform: "39.4 kg free flyer, ~510 km LEO (Flight-2)",
    regime: "orbital",
    altitudeKm: 510,
    lat: -18,
    lon: 115,
    date: "21 Dec 2024",
    yearSort: 2024.9,
    trl: "n/s",
    trlNum: -1,
    keyResult: "Operational life of a few hours; results never published. Seed round (Jan 2026, TFX Capital) positions around X-ray inspection first.",
    flags: ["PRESS", "CONFLICT"],
    sources: [
      { tag: "PRESS", label: "Gunter's Space Page", url: "https://space.skyrocket.de/doc_sdat/thinkorbital-f2.htm" },
      { tag: "PRESS", label: "Space Bandits", url: "https://www.spacebandits.io/startups/thinkorbital" }
    ]
  },
  {
    id: "cas-lihong",
    player: "CAS Institute of Mechanics (Lihong-1 Y1 & Drop/Aircraft)",
    shortName: "CAS Lihong-1 Y1",
    process: "Laser wire-fed DED (retrievable capsule); drop tower & parabolic aircraft",
    processCategory: "DED (Laser-wire)",
    alloy: "Undisclosed officially (trade claims SS for Lihong-1; aircraft tested SS, Ti, Al, HEAs)",
    platform: "Beijing Drop Tower (3.6 s); Lihong-1 Y1 suborbital (~120 km, >180 s µg); aircraft (>20 flights)",
    regime: "suborbital",
    altitudeKm: 120,
    lat: 41,
    lon: 100,
    date: "12 Jan 2026 (Lihong-1 Y1); Sep 2026 (aircraft)",
    yearSort: 2026.1,
    trl: "TRL 6–7 (suborbital)",
    trlNum: 6.5,
    keyResult: "Parachute-recovered capsule built parts autonomously; melt-pool/solidification data obtained but peer-reviewed flight metallurgy unpublished. Aircraft flights revealed droplet climb-back & higher bead curvature in µg.",
    flags: ["CP", "PRESS", "CONFLICT"],
    sources: [
      { tag: "CP", label: "FutureAM (2026)", url: "https://research.aalto.fi/files/231812487/DIGITAL-BOOKLET_V6.pdf" },
      { tag: "PRESS", label: "China Daily (Jan 2026)", url: "https://www.chinadaily.com.cn/a/202601/25/WS6975da75a310d6866eb35987.html" },
      { tag: "PRESS", label: "Panda3DP (Oct 2026)", url: "https://www.panda3dp.com/3dprint-170029-1-1.html" }
    ]
  },
  {
    id: "cas-qingzhou",
    player: "CAS IMech / IAMCAS (Qingzhou)",
    shortName: "CAS Qingzhou",
    process: "Laser wire-feed deposition & subtractive tests",
    processCategory: "DED (Laser-wire)",
    alloy: "n/s",
    platform: "Qingzhou cargo prototype (Lijian-2 Y1), 600 km LEO",
    regime: "orbital",
    altitudeKm: 600,
    lat: 22,
    lon: 138,
    date: "Launched 30 Mar 2026; orbital metal AM reported Apr 2026",
    yearSort: 2026.3,
    trl: "TRL 6–7 (orbital demo)",
    trlNum: 6.5,
    keyResult: "Completed 4-level validation pipeline (drop tower -> rocket -> 600 km orbit -> aircraft). Autonomous remote start-stop cycles executed; no sample return or peer-reviewed flight metallurgy found.",
    flags: ["CP", "PRESS"],
    sources: [
      { tag: "PRESS", label: "People's Daily (Apr 2026)", url: "https://en.people.cn/n3/2026/0416/c90000-20447211.html" },
      { tag: "PRESS", label: "CAS / Xinhua (Apr 2026)", url: "https://english.cas.cn/newsroom/cas-in-media/202604/t20260429_1158248.shtml" },
      { tag: "PRESS", label: "3DPrint.com (2026)", url: "https://3dprint.com/326012/china-becomes-latest-space-power-to-demonstrate-metal-3d-printing-in-orbit/" }
    ]
  },
  {
    id: "nasa-osu-parabolic",
    player: "NASA MSFC / LaRC / JSC / OSU (ISW, LASAR)",
    shortName: "NASA ISW / LASAR",
    process: "Vacuum LBW (1,500 W pulsed / 250 W CW)",
    processCategory: "Laser Welding",
    alloy: "AISI 316L, binary Al–Cu (AA2219 model), Ti–6Al–4V",
    platform: "Parabolic (~0.01 g & 0.17 g; 0.027 g avg); TVAC (0.01 Pa)",
    regime: "parabolic",
    altitudeKm: 12,
    lat: 35,
    lon: -86,
    date: "Aug 2024 & May 2025 (parabolic); Aug 2025 & Feb–Mar 2026 (TVAC)",
    yearSort: 2026.2,
    trl: "TRL 4 (LBW per NASA ISM baseline)",
    trlNum: 4,
    keyResult: "99/100 (and 69/70 in ISW series) parabolic welds completed; hermetic welds on all 3 alloys; porosity identified as primary µg structural shift in 316L; CW Ti-6Al-4V full penetration only in 1 g; first robotic TVAC LBW completed >12 'snowflake' truss joints (-50 °C to >30 °C); ~72% optics loss from vapour.",
    flags: ["CP", "PR"],
    sources: [
      { tag: "CP", label: "NASA TMS (Mar 2026)", url: "https://ntrs.nasa.gov/api/citations/20260002047/downloads/TMS2026_ISW_2026-03-11.pdf" },
      { tag: "CP", label: "NASA WAMS (Jun 2026)", url: "https://ntrs.nasa.gov/api/citations/20260004976/downloads/WAMS26_ISW_2026-06-09.pdf" },
      { tag: "PR", label: "doi:10.1016/j.matdes.2026.116100", url: "https://doi.org/10.1016/j.matdes.2026.116100" },
      { tag: "CP", label: "NTRS 20250008897", url: "https://ntrs.nasa.gov/citations/20250008897" }
    ]
  },
  {
    id: "nasa-discman",
    player: "NASA MSFC (DISCMAN)",
    shortName: "NASA DISCMAN",
    process: "Laser beam welding under vacuum",
    processCategory: "Laser Welding",
    alloy: "n/s",
    platform: "ISS Airlock [UNFLOWN]",
    regime: "unflown",
    altitudeKm: 408,
    lat: -8,
    lon: -75,
    date: "Late 2020s / 2025–2027 project window",
    yearSort: 2027,
    trl: "TRL 4 (laser welding generally)",
    trlNum: 4,
    keyResult: "Protoflight vacuum cartridge system funded by STMD for flight and post-flight analysis.",
    flags: ["CP", "UNFLOWN"],
    sources: [
      { tag: "CP", label: "NASA ISM Portfolio Plan", url: "https://ntrs.nasa.gov/api/citations/20250004020/downloads/ISM%20Portfolio%20Plan%20Baseline%20for%20Public%20Release%20R1c.pdf" },
      { tag: "CP", label: "NASA ISAM 2025", url: "https://ntrs.nasa.gov/api/citations/20250008988/downloads/NASA_ISAM_State_of_Play_2025_Edition.pdf" }
    ]
  },
  {
    id: "redwire-vulcan",
    player: "Redwire / Techshot (FabLab; OSAM-2/Archinaut)",
    shortName: "Redwire FabLab / OSAM-2",
    process: "Bound Metal Deposition (BMD) + sintering furnace (FabLab); Vulcan hybrid WAAM; structural extrusion (OSAM-2)",
    processCategory: "BMD / WAAM Hybrid",
    alloy: "Ti-6Al-4V (FabLab ground challenge parts); Al (Vulcan)",
    platform: "Ground EDU only (intended ISS EXPRESS) — furnace descoped FY23; OSAM-2 cancelled late 2023 [UNFLOWN]",
    regime: "unflown",
    altitudeKm: 408,
    lat: 30,
    lon: -81,
    date: "2018–2023 (US$5.9M FabLab design contract; metals descoped FY23)",
    yearSort: 2023,
    trl: "TRL 4–5 (ground EDU; NASA metal AM TRL 3)",
    trlNum: 4.5,
    keyResult: "Ground EDU produced Ti-6Al-4V wrist disconnect parts, but NASA GCD deleted the Furnace Module in FY23, retaining only electronics printing (ODME). OSAM-2 closed without flight.",
    flags: ["PR", "CP", "UNFLOWN", "CONFLICT"],
    sources: [
      { tag: "CP", label: "NASA ISAM 2025", url: "https://ntrs.nasa.gov/api/citations/20250008988/downloads/NASA_ISAM_State_of_Play_2025_Edition.pdf" },
      { tag: "CP", label: "NASA SFF (2023)", url: "https://ntrs.nasa.gov/api/citations/20230011285/downloads/SFF%20Presentation.pdf?attachment=true" },
      { tag: "PR", label: "doi:10.3390/technologies14030165", url: "https://doi.org/10.3390/technologies14030165" }
    ]
  },
  {
    id: "dlr-mars-m",
    player: "DLR / BAM and partners (MARS-M)",
    shortName: "DLR MARS-M",
    process: "PBF-LB with gas-flow powder retention",
    processCategory: "Powder Bed Fusion",
    alloy: "Zr-based metallic glass AMZ4",
    platform: "MAPHEUS sounding rockets (~6.5 min µg)",
    regime: "suborbital",
    altitudeKm: 250,
    lat: 67,
    lon: 21,
    date: "May 2021 to Jan 2022",
    yearSort: 2022,
    trl: "TRL 3–4 (3 parabolic/rocket flights; ≤2 mm walls)",
    trlNum: 3.5,
    keyResult: "Parts built in microgravity; only slight structural differences from ground builds; not fully amorphous. Gas-flow retention limits walls to ~2 mm and beds to ~80 mm.",
    flags: ["PR"],
    sources: [
      { tag: "PR", label: "doi:10.1038/s41526-023-00327-7", url: "https://doi.org/10.1038/s41526-023-00327-7" },
      { tag: "PR", label: "Metal Laser AM Review (2024)", url: "https://www.researchgate.net/publication/381561509_A_Comprehensive_Review_on_Metal_Laser_Additive_Manufacturing_in_Space_Modeling_and_Perspectives" }
    ]
  },
  {
    id: "nasa-ebf3",
    player: "NASA LaRC (EBF3 — foundational heritage)",
    shortName: "NASA EBF3 (2007)",
    process: "Electron Beam Freeform Fabrication (wire DED-EB; 3 kW portable / 15 kW ground)",
    processCategory: "EB-Wire (EBF3)",
    alloy: "AA2219, AA2319, AA2195, Ti-6Al-4V, IN718, 316 SS, Cu",
    platform: "NASA C-9 parabolic flights (0 g) & ground vacuum [orbital flight UNFLOWN]",
    regime: "parabolic",
    altitudeKm: 10,
    lat: 37,
    lon: -76,
    date: "2007 (0 g flight); US Patents 7,168,935 B1 (2007) & 8,452,073 (2013)",
    yearSort: 2007,
    trl: "TRL 5 (µg parabolic); TRL 7–8 (ground)",
    trlNum: 5,
    keyResult: "Validated wire-fed EB deposition in 0 g if wire-to-substrate distance held; 0 porosity in 45 Al-2319 sections; dual-wire compositional grading demonstrated on ground.",
    flags: ["PR", "CP", "CONFLICT"],
    sources: [
      { tag: "CP", label: "NTRS 20070005152", url: "https://ntrs.nasa.gov/api/citations/20070005152/downloads/20070005152.pdf" },
      { tag: "CP", label: "NASA LaRC MMX", url: "https://ntrs.nasa.gov/api/citations/20220012343/downloads/NASA_Russell_MMX.pdf" },
      { tag: "PR", label: "Metals (2024)", url: "https://www.mdpi.com/2075-4701/14/12/1373" }
    ]
  },
  {
    id: "space-quarters",
    player: "Space Quarters (Japan — Tohoku Univ. spin-off)",
    shortName: "Space Quarters DAIQ",
    process: "Multi-robot Electron Beam Welding (DAIQ)",
    processCategory: "EB Welding",
    alloy: "Metals & lunar regolith simulants",
    platform: "Parabolic aircraft (0 g & lunar g) & ground tests — orbital flight planned 2028 [UNFLOWN]",
    regime: "parabolic",
    altitudeKm: 11,
    lat: 38.3,
    lon: 140.9,
    date: "Mar & Jun 2026 tests; ¥910M (~$5.7M / $5M) Pre-Series A Nov 2026",
    yearSort: 2026.8,
    trl: "TRL 4–5 (parabolic & ground)",
    trlNum: 4.5,
    keyResult: "Backed by ANA Holdings and Global Brain. Demonstrated aircraft µg/lunar-g welding and ground robotic assembly/welding for fairing-busting antennas and lunar structures.",
    flags: ["PRESS", "UNFLOWN"],
    sources: [
      { tag: "PRESS", label: "AeroMorning (Nov 2026)", url: "https://aeromorning.com/en/ana-holdings-invests-in-japanese-orbital-construction-company/" },
      { tag: "PRESS", label: "Dealroom (Nov 2026)", url: "https://dealroom.co/news/172445-space-quarters-raises-5m-to-build-large-structures-in-orbit/" }
    ]
  },
  {
    id: "arcspace",
    player: "ArcSpace (France)",
    shortName: "ArcSpace",
    process: "Compact EBW & debris-free cutting (12 kg payload; 100+ s welds)",
    processCategory: "EB Welding",
    alloy: "Metals (grade undisclosed)",
    platform: "Ground vacuum only — 12 kg hosted payload planned 2027 [UNFLOWN]",
    regime: "unflown",
    altitudeKm: 550,
    lat: 48,
    lon: 2,
    date: "€2M+ Seed Aug 2026; demo 2027, commercial 2028",
    yearSort: 2027,
    trl: "TRL 4 (ground vacuum)",
    trlNum: 4,
    keyResult: "Portable weld head targeting servicing craft (reports work with Infinite Orbits). No contracted launch host or flight metallurgy yet.",
    flags: ["PRESS", "UNFLOWN"],
    sources: [
      { tag: "PRESS", label: "Frontier Signal (Sep 2026)", url: "https://frontiersignal.ai/p/arcspace-orbital-electron-beam-welding" },
      { tag: "PRESS", label: "European Spaceflight", url: "https://europeanspaceflight.com/arcspace-to-demo-on-orbit-welding-tech-in-2027" }
    ]
  },
  {
    id: "cislunar",
    player: "CisLunar Industries (USA)",
    shortName: "CisLunar MSF / PSU",
    process: "Modular Space Foundry (MSF) induction melting/casting + 20 kV PSU",
    processCategory: "Melting / Casting",
    alloy: "Aluminium (debris-to-propellant rod)",
    platform: "Parabolic flights (2022–2024); 20 kV PSU flew May 2024; MSF ISS flight [UNFLOWN]",
    regime: "parabolic",
    altitudeKm: 10,
    lat: 40,
    lon: -105,
    date: "US Patent 11,634,241 B1 (Apr 2023); 2024 continuous Al cast in µg; $2.6M Seed Mar 2026",
    yearSort: 2026,
    trl: "TRL 4–5 (MSF); TRL 6–7 (PSU)",
    trlNum: 5,
    keyResult: "Continuously cast an Al rod in parabolic µg (later consolidated via AFSD on ground); partnered with Neumann Space & Astroscale ($1.7M USSF SBIR). Shifted near-term commercial focus to power processing units (PPUs) by 2025.",
    flags: ["PR", "CP", "UNFLOWN"],
    sources: [
      { tag: "PRESS", label: "CisLunar Heritage", url: "https://www.cislunarindustries.com/post/cislunar-industries-earns-space-heritage" },
      { tag: "CP", label: "NIST SP 1500-39", url: "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.1500-39.pdf" },
      { tag: "PR", label: "doi:10.1038/s44334-025-00042-z", url: "https://doi.org/10.1038/s44334-025-00042-z" }
    ]
  },
  {
    id: "darpa-nom4d",
    player: "DARPA NOM4D (Caltech ASTRA; Univ. of Florida)",
    shortName: "DARPA NOM4D / ASTRA",
    process: "Autonomous robotic truss assembly (ASTRA); TVAC laser sheet-metal bending (UF)",
    processCategory: "Assembly / Laser Forming",
    alloy: "Aluminium joints + composite tubes + Kapton (ASTRA); sheet metal (UF)",
    platform: "LEO via Vigoride-7 / Transporter-16 (ASTRA); UF ground TVAC only [UNFLOWN]",
    regime: "orbital",
    altitudeKm: 520,
    lat: 34.1,
    lon: -118.1,
    date: "Launched 30 Mar 2026; 1st autonomous truss bay Nov 2026 (ASTRA)",
    yearSort: 2026.85,
    trl: "TRL 6–7 (ASTRA); TRL 3 (laser bending)",
    trlNum: 6.5,
    keyResult: "First autonomous robotic construction of a structural truss bay in orbit (ASTRA). UF ($1.1M DARPA Phase 3) develops TVAC laser sheet-metal forming with ICME; UIUC composite curing arrived ISS Dec 2026; DARPA clarified Mar 2026 no Moon tech pursued.",
    flags: ["PRESS", "CP"],
    sources: [
      { tag: "PRESS", label: "ScienceDaily (Nov 2026)", url: "https://www.sciencedaily.com/releases/2026/11/261108233043.htm" },
      { tag: "PRESS", label: "Space.com (Nov 2026)", url: "https://www.space.com/technology/a-robot-just-built-a-structure-autonomously-in-space-for-the-1st-time-ever" },
      { tag: "PRESS", label: "DARPA (Mar 2026)", url: "https://www.darpa.mil/news/2025/novel-tech-space-structures" }
    ]
  },
  {
    id: "orbital-levitation-racks",
    player: "ESA / DLR / NASA / JAXA / CSS Scientific Racks (EML, MSL, ELF, CMPR/HTMR)",
    shortName: "ISS-EML / ELF / CSS CMPR",
    process: "Electromagnetic & electrostatic containerless levitation; Bridgman directional solidification",
    processCategory: "Scientific Levitation",
    alloy: "Ti-6Al-4V, Vit106a, CMSX-10/4, Al-Cu, Al-Si-Cu-Fe, Nb-Si, NiNb, Ti-Fe",
    platform: "ISS Columbus (EML), Destiny (MSRR/MSL), Kibo (ELF); Tiangong (CMPR/HTMR)",
    regime: "orbital",
    altitudeKm: 400,
    lat: 45,
    lon: 11,
    date: "Continuous 2015–2026 (key benchmarks 2023–2026)",
    yearSort: 2026.4,
    trl: "TRL 9 (orbital scientific racks)",
    trlNum: 9,
    keyResult: "Benchmark liquid properties up to 3,100 °C (CSS) and diffusive CET/segregation datasets. Vit106a (2026) crystallised at >9× terrestrial CCR; CSS (2026) exposed systematic 1 g liquid-density underestimation.",
    flags: ["PR"],
    sources: [
      { tag: "PR", label: "doi:10.1038/s41526-026-00572-6", url: "https://doi.org/10.1038/s41526-026-00572-6" },
      { tag: "PR", label: "doi:10.1016/j.mtla.2024.102171", url: "https://doi.org/10.1016/j.mtla.2024.102171" },
      { tag: "PR", label: "doi:10.1038/s41597-025-06428-0", url: "https://doi.org/10.1038/s41597-025-06428-0" }
    ]
  },
  {
    id: "lunar-resources",
    player: "Lunar Resources / NASA KSC",
    shortName: "Lunar Resources MRE",
    process: "Molten regolith electrolysis",
    processCategory: "ISRU Electrolysis",
    alloy: "Fe, Si from simulant",
    platform: "Ground vacuum chamber",
    regime: "ground",
    altitudeKm: 0,
    lat: 28.5,
    lon: -80.6,
    date: "Dec 2024 (announced Apr 2025)",
    yearSort: 2025,
    trl: "TRL 4–5 (ground simulants)",
    trlNum: 4.5,
    keyResult: "25 kg simulant processed over 36 hours in vacuum; $3M+ NSF/SBIR awards.",
    flags: ["PRESS"],
    sources: [
      { tag: "PRESS", label: "EIN Presswire", url: "https://www.einpresswire.com/article/805563291/lunar-resources-and-nasa-achieve-historic-breakthrough-in-lunar-oxygen-and-metal-extraction-from-regolith-simulant" }
    ]
  },
  {
    id: "isru-blue-metalysis",
    player: "Blue Origin (Blue Alchemist) & Metalysis / ESA (FFC Cambridge)",
    shortName: "Blue Alchemist & Metalysis",
    process: "Molten Regolith Electrolysis (>1,600 °C) & solid-state molten-salt electrolysis (FFC)",
    processCategory: "ISRU Electrolysis",
    alloy: "Extracted Fe, Al, Si, Ti alloys from lunar regolith simulants",
    platform: "Ground TVAC / laboratory [lunar use UNFLOWN]",
    regime: "ground",
    altitudeKm: 0,
    lat: 47.4,
    lon: -122.2,
    date: "2023–2026 (CDR passed; Metalysis €1M ESA grant)",
    yearSort: 2026,
    trl: "TRL 4–5 (ground simulants)",
    trlNum: 4.5,
    keyResult: "Blue Alchemist demonstrated end-to-end extraction of Fe, Al, Si, O₂, solar cells, and Al wire from simulants; Metalysis FFC reduces regolith oxides directly to alloy powders. No lunar flight conducted yet.",
    flags: ["PRESS", "UNFLOWN"],
    sources: [
      { tag: "PRESS", label: "NASA Lunar Tech", url: "https://www.nasa.gov/lunar-surface-technology/" },
      { tag: "CP", label: "UKSA ISRU Review", url: "https://www.gov.uk/government/publications/uk-in-situ-resource-utilisation-isru-technology-review/uk-isru-technology-review" },
      { tag: "PRESS", label: "Metalysis ESA", url: "https://metalysis.com/media-release/newest/metalysis-esa-funding-sustainable-titanium-supply-chain/" }
    ]
  }
];

export const CONTEXT_NOTES = [
  {
    title: "Japan (Kibo) & Chinese Space Station (Tiangong)",
    body: "No evidence found of an orbital metal AM or welding payload flown on Kibo or Tiangong as of Dec 2026. Kibo hosts ISS-ELF (levitation science) and Tiangong hosts CMPR (to 3,100 °C) and HTMR. JAXA's Space Strategy Fund projects with Nikon (12-laser L-PBF/DED) and Shimizu (2.5 m WAAM tanks) target terrestrial launch manufacturing, while JAXA + Mitsubishi Electric ran ground Mg-alloy wire-laser DED (Jun 2024). China's 2026 tests flew on uncrewed Lihong-1 Y1 and Qingzhou free-flyers.",
    sources: [
      { tag: "CP", label: "COSPAR China (Jul 2026)", url: "https://cosparhq.cnes.fr/assets/uploads/2026/07/China_2024-2026.pdf" },
      { tag: "PRESS", label: "JAXA Fund PR", url: "https://fund.jaxa.jp/content/uploads/1st_term_PR_sheets_EN.pdf" },
      { tag: "PRESS", label: "JAXA (Jun 2024)", url: "https://www.jaxa.jp/press/2024/06/20240613-1_j.html" }
    ]
  },
  {
    title: "Foundational Plastic Heritage & DARPA NOM4D",
    body: "Orbital thermoplastic extrusion (Made In Space Zero-G Printer 2014, AMF 2016) preceded metallic fusion by a decade. DARPA NOM4D's Caltech ASTRA payload achieved the first autonomous robotic structural truss bay assembly in orbit in Nov 2026 (Al joints + composite tubes + Kapton), while UIUC composite curing arrived at ISS Dec 2026; UF's TVAC laser sheet-metal bending remains ground-only (TRL 3).",
    sources: [
      { tag: "PR", label: "doi:10.3390/technologies14030165", url: "https://doi.org/10.3390/technologies14030165" },
      { tag: "PRESS", label: "ScienceDaily (Nov 2026)", url: "https://www.sciencedaily.com/releases/2026/11/261108233043.htm" },
      { tag: "PRESS", label: "DARPA (Mar 2026)", url: "https://www.darpa.mil/news/2025/novel-tech-space-structures" }
    ]
  }
];

export const CONFLICTING_DATA = [
  {
    id: "conflict-1",
    topic: "What the ESA printer is & commissioning timeline",
    claimA: "Airbus & ESA TU Wien log: 300 W laser-wire DED (0.6 mm 316L wire, 0.88 bar N₂), launched 30 Jan 2024 (NG-20), Feb install, May commissioning, 7 Aug 1st print.",
    sourceA: { label: "TU Wien / ESA Lecture (Nov 2025)", url: "https://www.tuwien.at/fileadmin/ACE/News/Advenit_Makaya_Public_Lecture_TU_Wien_2025-11-13_PDF.pdf" },
    claimB: "A NASA roadmap paper misdescribes it as 'metal powder encapsulated in a polymer matrix', and trade press cites Jan install / Jun print; Sample 4 vs 5 caption also diverged in Jul 2026.",
    sourceB: { label: "NTRS 20240015070 / Fabbaloo", url: "https://ntrs.nasa.gov/api/citations/20240015070/downloads/Roadmap_Next_Final_v1.pdf" },
    assessment: "Developer & ESA GSTP engineering log (laser-wire DED, 5 samples) should be preferred; quantitative ESTEC/DTU metrics remain unpublished as of Dec 2026."
  },
  {
    id: "conflict-2",
    topic: "ThinkOrbital Flight-1: 'Orbital' vs. suborbital Falcon 9 stage",
    claimA: "ThinkOrbital, TWI, and ESA press releases characterise the 6 May 2024 Flight-1 Al weld as an 'in-space' or 'orbital' weld validated by NASA & ESA.",
    sourceA: { label: "ESA Weld Lab (Oct 2024)", url: "https://www.esa.int/articles/space-made-weld-scrutinised-in-esa-lab" },
    claimB: "Technical reporting confirms the twin-canister payload flew on a SpaceX Falcon 9 first stage (B1069) suborbital hop and landed with the booster; no metallurgical results published.",
    sourceB: { label: "Frontier Signal (Sep 2026)", url: "https://frontiersignal.ai/p/arcspace-orbital-electron-beam-welding" },
    assessment: "Flight-1 was suborbital; Flight-2 (Dec 2024) operated briefly at 510 km LEO, also without published results."
  },
  {
    id: "conflict-3",
    topic: "China Lihong-1 Y1 vehicle & 'in-orbit first' claims",
    claimA: "CGTN called Lihong-1 Y1 China's 'first in-orbit metal 3D printing experiment' and Metal AM misnamed the vehicle 'Lijian-1 Y1'.",
    sourceA: { label: "CGTN (Jan 2026)", url: "https://news.cgtn.com/news/2026-01-25/China-conducts-first-in-orbit-metal-3D-printing-experiment-1KdYsonQRqg/p.html" },
    claimB: "CAS FutureAM abstracts confirm Lihong-1 Y1 (Jan 2026) was suborbital (~120 km, >180 s µg) and post-dated ESA's Aug 2024 ISS print; Qingzhou achieved 600 km orbital AM in Apr 2026.",
    sourceB: { label: "FutureAM (2026)", url: "https://research.aalto.fi/files/231812487/DIGITAL-BOOKLET_V6.pdf" },
    assessment: "Suborbital Lihong-1 Y1 (>180 s) vs. Qingzhou (600 km orbital) must be separated."
  },
  {
    id: "conflict-4",
    topic: "Redwire FabLab metal heritage & cancellation",
    claimA: "A March 2026 peer-reviewed review (Technologies) and Redwire FY24 Form 10-K describe FabLab as an active ISS multi-material/metal platform; a survey lists it 'demonstrated'.",
    sourceA: { label: "doi:10.3390/technologies14030165", url: "https://doi.org/10.3390/technologies14030165" },
    claimB: "Primary NASA records (ISAM State of Play 2025, SFF briefing, ISM Plan) confirm GCD descoped FabLab in FY23, deleted the Furnace Module (metal AM TRL 3), and cancelled OSAM-2.",
    sourceB: { label: "NASA ISAM State of Play (2025)", url: "https://ntrs.nasa.gov/api/citations/20250008988/downloads/NASA_ISAM_State_of_Play_2025_Edition.pdf" },
    assessment: "No Redwire metal print has flown in orbit; only ODME electronics printing was retained."
  },
  {
    id: "conflict-5",
    topic: "Porosity sign in reduced gravity (316L vs. DED-arc vs. EBF3)",
    claimA: "Reduced-gravity pulsed 316L vacuum laser welds had 38% and 69% LESS pore volume and rounder pores than ground welds; 2007 EBF3 Al-2319 showed zero pores in 45 sections.",
    sourceA: { label: "Mat. & Des. (2026)", url: "https://doi.org/10.1016/j.matdes.2026.116100" },
    claimB: "NASA/WAMS (Jun 2026) highlights porosity as the major µg structural shift in 316L; drop-tower DED-arc showed pores coalescing into larger hovering voids; solder/arc studies report higher µg porosity.",
    sourceB: { label: "NASA WAMS (Jun 2026)", url: "https://ntrs.nasa.gov/api/citations/20260004976/downloads/WAMS26_ISW_2026-06-09.pdf" },
    assessment: "Top critical gap: outcome depends on pulse regime, Marangoni trapping, and vacuum volatilisation; ESA XCT data remain unpublished."
  },
  {
    id: "conflict-6",
    topic: "Specific Energy Consumption (SEC) boundary & duty-cycle conflicts",
    claimA: "Process-only WAAM SEC is 3.6–36.0 MJ/kg (derived beam-only EBF3: 1.6–5.3 MJ/kg); yet a Ti-6Al-4V LCA cites 574.9 MJ/kg and Cozzolino cites a 7,708 MJ/kg DED outlier.",
    sourceA: { label: "HAL (2025) / LCA (2023)", url: "https://hal.science/hal-05122243v1/document" },
    claimB: "574.9 MJ/kg folds in ~644 MJ/kg primary Ti extraction, and 7,708 MJ/kg reflects near-zero cladding rates; meanwhile ESA's 300 W ISS printer (~4 h/day cap) implies 135–1,350 MJ/kg optical energy alone.",
    sourceB: { label: "TU Wien/ESA (Nov 2025)", url: "https://www.tuwien.at/fileadmin/ACE/News/Advenit_Makaya_Public_Lecture_TU_Wien_2025-11-13_PDF.pdf" },
    assessment: "Never translate terrestrial wall-plug SEC directly to spacecraft budgets without isolating duty cycle and embodied extraction."
  },
  {
    id: "conflict-7",
    topic: "Vit106a critical cooling rate & 1 g density bias",
    claimA: "Terrestrial 1.5–3 mm Vit106a spheres have a critical cooling rate (CCR) of 1.75 K/s, and standard Mills reference sets Ti-6Al-4V Cp at 0.83 J/(g·K).",
    sourceA: { label: "doi:10.1038/s41526-026-00572-6", url: "https://elib.dlr.de/226250/1/s41526-026-00572-6.pdf" },
    claimB: "2026 ISS-EML 6.51 mm Vit106a crystallised fully at 16 K/s (>9× terrestrial CCR); Ti-6Al-4V Cp is ~10% higher (0.93 J/(g·K)); CSS CMPR (2026) proved 1 g gravity distorts droplets and underestimates NiNb/oxide density.",
    sourceB: { label: "doi:10.1038/s41597-025-06428-0", url: "https://www.researchgate.net/publication/399846730_Materials_dataset_from_microgravity_levitation_experiments_on_the_China_Space_Station" },
    assessment: "Terrestrial thermophysical tables carry systematic 1 g biases; flight-calibrated property cards are required."
  },
  {
    id: "conflict-8",
    topic: "ISM market forecasts vs. zero production & FY36+ horizon",
    claimA: "Vendor estimates span $150.9M (2025) -> $2.54B (2035, Astute Analytica), $1.5B–$3.51B (2030, R&M), up to $4.6B–$62.8B (2040, MarketsandMarkets).",
    sourceA: { label: "Astute Analytica / MarketsandMarkets", url: "https://www.astuteanalytica.com/industry-report/in-space-manufacturing-market" },
    claimB: "IAC 2024 survey of 303 entities found zero recurring production; NASA MSFC's ISM roadmap explicitly places commercial transition at FY36+, and VC favours biopharma/semiconductor return (Varda, Space Forge).",
    sourceB: { label: "NASA ISM Plan / Factories in Space", url: "https://ntrs.nasa.gov/api/citations/20250004020/downloads/ISM%20Portfolio%20Plan%20Baseline%20for%20Public%20Release%20R1c.pdf" },
    assessment: "Near-term metal revenue relies on defence joining, NDE, fairing-busting trusses, and qualification data—not LEO commodity spares."
  }
];

export const PROCESS_ROUTES = [
  {
    id: "laser-wire-ded",
    route: "DED-LB Wire (LW-DED)",
    category: "Wire Melt",
    simMode: "wire-ded",
    energy: "High intermittent orbital SEC (135–1,350 MJ/kg optical est. for 300 W ESA M3DP); 85% lower deposition-stage energy than powder in steel study [CP/PR]",
    trl: "TRL 6–7 (ESA ISS; China Lihong-1 & Qingzhou; NASA rates laser AM TRL 5) [CP]",
    feedstock: "Excellent: continuous spooled wire eliminates loose powder/carrier gas; stability hinges on capillary liquid bridge [PR]",
    vacuum: "High: operates in N₂/Ar (0.88 bar) or exposed vacuum (0.01 Pa); requires vapour shielding for optics (~72% transmission loss risk) [CP]",
    post: "Required: rough bead finish, skin removal, and residual stress demand CNC machining/stress relief [CP/PRESS]",
    sources: [
      { tag: "CP", label: "TU Wien/ESA (Nov 2025)", url: "https://www.tuwien.at/fileadmin/ACE/News/Advenit_Makaya_Public_Lecture_TU_Wien_2025-11-13_PDF.pdf" },
      { tag: "CP", label: "NASA ISM-ASTRO (2026)", url: "https://ntrs.nasa.gov/api/citations/20260009314/downloads/ISM-ASTRO%20Stategic%20Pathways%20Advancing%20ISM%20Metal%201.pdf" },
      { tag: "PR", label: "doi:10.3389/frspt.2022.880012", url: "https://doi.org/10.3389/frspt.2022.880012" }
    ]
  },
  {
    id: "ebf3",
    route: "DED-EB Wire (EBF3 / EBW)",
    category: "Wire Melt",
    simMode: "ebf3",
    energy: "1.6–5.3 MJ/kg (beam-only derived at 2–6 kW, 1.36–13.6 kg/h) to ~30–48 MJ/kg (3 kW portable); 45–63% EB steel efficiency [CP/PR]",
    trl: "TRL 5 (0 g parabolic EBF3); EBW joining TRL 5–6 (ThinkOrbital F1/F2) [CP/PRESS]",
    feedstock: "Excellent: 0.76–2.29 mm wire; dual-wire compositional grading demonstrated; standoff critical in 0 g (molten tip spheres) [CP]",
    vacuum: "Ideal: requires vacuum (<5×10⁻³ mbar); space eliminates pumps, but generates X-rays (shielding) & vacuum heat coarsens grains [CP/PR]",
    post: "Substantial CNC machining (bead width 2.5–6.4 mm, tolerance ±1.3–2.5 mm) plus heat treatment [CP]",
    sources: [
      { tag: "CP", label: "NASA LaRC MMX", url: "https://ntrs.nasa.gov/api/citations/20220012343/downloads/NASA_Russell_MMX.pdf" },
      { tag: "PR", label: "Welding World (2025)", url: "https://www.researchgate.net/publication/398288901_Influence_of_electron_beam_modulation_on_deposition_characteristics_in_directed_energy_deposition-electron_beam_additive_manufacturing_DED-EB_of_titanium" },
      { tag: "CP", label: "NTRS 20070005152", url: "https://ntrs.nasa.gov/api/citations/20070005152/downloads/20070005152.pdf" }
    ]
  },
  {
    id: "pbf-lb",
    route: "PBF-LB (SLM / DMLS)",
    category: "Powder Bed",
    simMode: "pbf",
    energy: "115.2–360.0 MJ/kg (up to 600 MJ/kg in some studies; 31 kWh/kg 316L = ~112 MJ/kg) [CP/PR]",
    trl: "TRL 3–4 (3 parabolic/sounding-rocket flights via gas-flow retention; ≤2 mm walls, ~80 mm beds) [PR]",
    feedstock: "Severe hazard: floating explosive/inhalable powder; requires continuous gas-stream hold-down [PR]",
    vacuum: "Poor: relies on 850–950 mbar N₂ bed stabilisation; vacuum exacerbates spatter and denudation [PR]",
    post: "De-powdering (major crewed ECLSS debris hazard), support removal, stress relief, HIP [PR]",
    sources: [
      { tag: "CP", label: "HAL SEC Review (2025)", url: "https://hal.science/hal-05122243v1/document" },
      { tag: "PR", label: "doi:10.1038/s44334-026-00071-2", url: "https://doi.org/10.1038/s44334-026-00071-2" },
      { tag: "PR", label: "Metal Laser AM (2024)", url: "https://www.researchgate.net/publication/381561509_A_Comprehensive_Review_on_Metal_Laser_Additive_Manufacturing_in_Space_Modeling_and_Perspectives" }
    ]
  },
  {
    id: "pbf-eb",
    route: "PBF-EB (EBM)",
    category: "Powder Bed",
    simMode: "pbf",
    energy: "50.1–79.2 MJ/kg (17 kWh/kg Ti-6Al-4V = ~61 MJ/kg) [PR/CP]",
    trl: "TRL 2–3 (no evidence found of µg flight test) [CP]",
    feedstock: "Severe hazard: powder floating plus electrostatic repulsion in vacuum [CP]",
    vacuum: "Native vacuum (<10⁻³ mbar); high bed preheat (up to 1,600 °C) lowers residual stress [PR]",
    post: "Sinter-cake removal (particulate hazard) & finish machining; closed-loop PBF-EB outside NASA-STD-6030 [CP/PR]",
    sources: [
      { tag: "PR", label: "PMC9821371", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9821371/" },
      { tag: "CP", label: "NASA ISM-ASTRO (2026)", url: "https://ntrs.nasa.gov/api/citations/20260009314/downloads/ISM-ASTRO%20Stategic%20Pathways%20Advancing%20ISM%20Metal%201.pdf" }
    ]
  },
  {
    id: "laser-powder-ded",
    route: "DED-LB Powder (LENS)",
    category: "Powder Blown",
    simMode: "pbf",
    energy: "54.0–151.2 MJ/kg (process SEC; 7,708 MJ/kg outlier reflects near-zero cladding rate) [CP]",
    trl: "TRL 3–4 (Einstein-Elevator drop-tower tests, 300 shots/day capacity) [PR/CP]",
    feedstock: "Poor: carrier gas and uncaptured overspray powder contaminate habitats and optics [CP]",
    vacuum: "Poor: carrier gas disrupts vacuum; vapour interaction alters plume stability [CP]",
    post: "Finish CNC machining (swarf containment hazard in µg), stress relief [CP]",
    sources: [
      { tag: "CP", label: "HAL SEC Review (2025)", url: "https://hal.science/hal-05122243v1/document" },
      { tag: "CP", label: "Leibniz Univ. Hannover", url: "https://repo.uni-hannover.de/items/171c1b80-a3f5-4d8a-911c-0ad2e9113082" }
    ]
  },
  {
    id: "waam",
    route: "WAAM (DED-Arc)",
    category: "Wire Melt",
    simMode: "wire-ded",
    energy: "3.6–36.0 MJ/kg process-only (316L 9.77; AA2319 6.3; Ti64 14.9–33.4; LCA w/ Ti extraction 574.9 MJ/kg) [CP/PR]",
    trl: "TRL 2–3 (no orbital flight; shredder/extruder TRL 2; NASA moving from WAAM to LW-DED) [CP]",
    feedstock: "Good wire feed, poor consumables: requires 15–20 L/min shielding gas; droplets change in 2.5 s drop tests [PR]",
    vacuum: "Poor: electric arc requires ionisable gas; vacuum arc stability unresolved (MSFC CMT-WAAM without public data) [CP]",
    post: "Heavy CNC machining (Ra 100–500 µm), stress relief, optional HIP [PR]",
    sources: [
      { tag: "CP", label: "HAL SEC Review (2025)", url: "https://hal.science/hal-05122243v1/document" },
      { tag: "PR", label: "doi:10.1115/1.4066669", url: "https://doi.org/10.1115/1.4066669" }
    ]
  },
  {
    id: "bmd",
    route: "BMD (Bound Metal Deposition / FabLab)",
    category: "Wire Melt",
    simMode: "wire-ded",
    energy: "High furnace sintering load; published SEC scarce [CP]",
    trl: "TRL 4–5 (ground EDU; ISS metal furnace descoped FY23) [CP]",
    feedstock: "Good: polymer-bound metal filament eliminates loose powder [CP]",
    vacuum: "Poor for habitats: toxic binder off-gassing during debinding threatens ECLSS; heavy furnace [CP]",
    post: "Multi-step washing, debinding, sintering with large volumetric shrinkage [CP]",
    sources: [
      { tag: "CP", label: "NASA TechPort 11874", url: "https://techport.nasa.gov/projects/11874" },
      { tag: "CP", label: "NASA ISM-ASTRO (2026)", url: "https://ntrs.nasa.gov/api/citations/20260009314/downloads/ISM-ASTRO%20Stategic%20Pathways%20Advancing%20ISM%20Metal%201.pdf" }
    ]
  },
  {
    id: "fsw",
    route: "FSW (Friction Stir Welding)",
    category: "Solid-State",
    simMode: "solid-state",
    energy: "No direct space MJ/kg (related friction surfacing 5.0–24.1 MJ/kg; lower torque under lunar cooling) [PR]",
    trl: "TRL 5–6 (Lockheed JOINS on ISS for Mar 2027 demo; SLS ground TRL 9) [PRESS/CP]",
    feedstock: "Autogenous solid plate; gravity non-limiting, but severe fixturing penalty from high axial forging forces [CP]",
    vacuum: "Excellent: avoids melt vapour, keyhole pores, and 2xxx/7xxx Al cracking; 6.8% UTS drop in simulated lunar cooling of AA6061-T6 [PR]",
    post: "Minimal (light flash removal; wrought-like dynamically recrystallised nugget) [CP]",
    sources: [
      { tag: "PR", label: "doi:10.1016/j.actaastro.2023.05.035", url: "https://doi.org/10.1016/j.actaastro.2023.05.035" },
      { tag: "PRESS", label: "Lockheed JOINS (Nov 2026)", url: "https://www.lockheedmartin.com/en-us/news/features/2026/welding-the-future-in-space.html" }
    ]
  },
  {
    id: "afsd",
    route: "AFSD (Additive Friction Stir)",
    category: "Solid-State",
    simMode: "solid-state",
    energy: "3.5–30.5 MJ/kg (AA6063 swarf 3.5; Al-Mn-Cu 14.2; general 20.3–30.5 MJ/kg) [PR]",
    trl: "TRL 2–3 (ground only; untested in vacuum or µg) [PR]",
    feedstock: "Excellent (solid bars or recycled cast/swarf stock), but high axial reaction forces suit anchored lunar rigs over light orbital arms [CP/PR]",
    vacuum: "Promising (no melting/vaporisation; fine equiaxed CDRX grains); vacuum tool wear unvalidated [PR]",
    post: "Finish machining (flash/rough surfaces) plus solution/ageing heat treatment for precipitate gradients [PR]",
    sources: [
      { tag: "PR", label: "doi:10.1038/s44334-025-00042-z", url: "https://doi.org/10.1038/s44334-025-00042-z" },
      { tag: "PR", label: "AA6063 Swarf (ASME)", url: "https://www.researchgate.net/publication/364591847_Precipitation_in_AA6063_produced_from_swarf_using_additive_friction_stir_deposition" }
    ]
  },
  {
    id: "cold-spray",
    route: "Cold Spray (CSAM)",
    category: "Powder Solid-State",
    simMode: "pbf",
    energy: "225.1–373.0 MJ/kg (Al at 0.273–0.550 kg/h) [PR]",
    trl: "TRL 2–3 (ground 6 kPa vacuum chamber tests; no µg flight test) [CP]",
    feedstock: "Severe hazard: heavy high-pressure gas tanks, supersonic recoil thrust, unbonded rebound powder [CP]",
    vacuum: "Poor: jet becomes under-expanded (higher particle velocity); powder recovery & attitude disturbance unresolved [CP]",
    post: "Annealing/stress relief to restore ductility, plus machining [CP]",
    sources: [
      { tag: "PR", label: "Cold Spray Energy (2022)", url: "https://www.researchgate.net/publication/365133168_Environmental_impact_of_cold_sprayed_3D-Printed_aluminium_metal_parts" },
      { tag: "CP", label: "Sapienza / EUCASS (2025)", url: "https://iris.uniroma1.it/handle/11573/1750282" }
    ]
  },
  {
    id: "cold-welding",
    route: "Controlled Cold Welding (ASTROBEAT)",
    category: "Solid-State",
    simMode: "solid-state",
    energy: "Negligible (<100 N load in near-vacuum trials) [PR]",
    trl: "TRL 6–7 (ISS ASTROBEAT launched CRS-31, Nov 2024) [CP]",
    feedstock: "Foil/patch delivery (In, SS 17-7PH, AA2024 candidates); requires clean oxide-free mating surfaces [PR/CP]",
    vacuum: "Ideal: vacuum (<10⁻³ mbar) prevents re-oxidation, enabling zero-heat hull repairs [CP]",
    post: "None; strictly limited to compatible ductile pairs and simple patch geometries [CP]",
    sources: [
      { tag: "PR", label: "Acta Astronautica (2023)", url: "https://www.researchgate.net/publication/369891157_Cold_welding_adhesion_for_spacecraft_repair_Experiment_design_and_roadmap" },
      { tag: "CP", label: "Cold Welding (Feb 2026)", url: "https://nhsjs.com/2026/cold-welding-in-space-limitations-and-opportunities/" }
    ]
  }
];

export const SOLIDIFICATION_PILLARS = [
  {
    id: "cetsol",
    label: "CET, Dendritic Growth & Segregation",
    kicker: "MSL-CETSOL · MICAST · Skylab M551 · Tiangong-2 / CSS",
    summary: "Orbital directional furnaces isolate diffusive growth (G ≈ 1–10 K/mm), while rapid melt pools (G ≈ 500+ K/mm) show alloy-specific divergence in macrosegregation and grain structure.",
    findings: [
      "CETSOL (Materialia Aug 2024): Grain-refined Al–4 wt% Cu shows sharp CET; Al–10 and 20 wt% Cu solidify fully equiaxed (~3× finer grains than unrefined µg Al-Cu). Al–7 wt% Si transitions at lower front velocity in space; secondary arms follow t^(1/3).",
      "MICAST: SQF 7.9×276 mm Al-6Si-4Cu-(1/2)Fe & Al-Si rods show larger primary dendrite spacing in space and anchor 2025–2026 deep-learning 3D CT reconstructions.",
      "Skylab M551 (1973, 0.01 Pa EBW): AA2219-T87 exhibited central equiaxed zones, elevated Cu centreline macrosegregation, and hot tearing absent on Earth (confounded by orthogonal 1 g baseline), whereas 304L SS showed uniform composition.",
      "Tiangong-2 Al-Bi-Sn yielded finer, denser µg grains; CSS Nb-Si hit 437 K undercooling; vacuum multi-layer DED-EB of Ti-6Al-4V suffers radiative heat build-up coarsening grains and raising β-phase fraction."
    ],
    sources: [
      { tag: "PR", label: "doi:10.1016/j.mtla.2024.102171", url: "https://doi.org/10.1016/j.mtla.2024.102171" },
      { tag: "PR", label: "doi:10.3390/cryst15090778", url: "https://doi.org/10.3390/cryst15090778" },
      { tag: "CP", label: "NASA CR (1977) Skylab", url: "https://ntrs.nasa.gov/api/citations/19770024270/downloads/19770024270.pdf" },
      { tag: "PR", label: "doi:10.1093/nsr/nwac189", url: "https://academic.oup.com/nsr/article/9/12/nwac189/6693720" }
    ]
  },
  {
    id: "xrmon",
    label: "Marangoni, Surfactants & In-Situ X-Ray",
    kicker: "Ma = -(∂σ/∂T)ΔT L/(μα) · XRMON · Porosity & Volatilisation",
    summary: "When Bo → 0, capillary/Marangoni shear and ppm O/S surfactants dictate penetration, while non-buoyant bubbles and vacuum volatilisation govern porosity and optics loss.",
    findings: [
      "Surfactant ∂σ/∂T inversion: ppm O or S flips ∂σ/∂T from negative (shallow/wide) to positive (deep/narrow keyhole); intact oxide films suppress Marangoni shear altogether (NASA WAMS Jun 2026).",
      "Vacuum vs. gravity: Dropping pressure 1,000 → 10 mbar raises Al6061-T6 keyhole penetration up to 147.8% (plume suppression), but drives Mg/Zn/Mn evaporation (AA5052 penetration regression & ~72% optics transmission loss).",
      "XRMON (MASER/MAXUS/MAPHEUS, now ML-accelerated 2025–2026) & SubOrbital Express-5 (Sep 2026): Zero grain flotation, fewer broken dendrites, equiaxed nucleation farther ahead in un-swept solute layer.",
      "Hot cracking remedies (1 vol% TiC inoculation → 626 MPa UTS; Sc/Zr; ramp-down pulse shaping → ~50% fewer AA6061 cracks) lack µg flight validation; 40 K (PSR) to 400 K (sunlight) baseplates shift cooling rates ∝ T₀²."
    ],
    sources: [
      { tag: "PR", label: "doi:10.3390/technologies14020121", url: "https://doi.org/10.3390/technologies14020121" },
      { tag: "CP", label: "NASA WAMS (Jun 2026)", url: "https://ntrs.nasa.gov/api/citations/20260004976/downloads/WAMS26_ISW_2026-06-09.pdf" },
      { tag: "PR", label: "doi:10.1038/s41526-023-00321-z", url: "https://doi.org/10.1038/s41526-023-00321-z" },
      { tag: "PR", label: "Comm. Materials (2024)", url: "https://www.researchgate.net/publication/380879743_In_situ_observation_and_reduction_of_hot-cracks_in_laser_additive_manufacturing" }
    ]
  },
  {
    id: "eml",
    label: "Thermophysical Data (ISS-EML, ELF, CMPR)",
    kicker: "Containerless Levitation up to 3,100 °C · Systematic 1 g Biases Exposed",
    summary: "ISS-EML (>50 samples), JAXA ISS-ELF (~30 samples), and China's CSS CMPR (to 3,100 °C) expose systematic 1 g errors in Cp, density, and critical cooling rate.",
    findings: [
      "Ti-6Al-4V (ISS-EML): Cp = 0.93 ± 0.02 J/(g·K) (~10% higher than Mills 0.83 J/(g·K)); η = 5–8 mPa·s (lower than parabolic flights due to lower O₂ pickup); ±0.6% σ, ±1.9% η accuracy.",
      "Vit106a conflict (2026): 6.51 mm sphere crystallised fully at 16 K/s (>9× the 1.75 K/s terrestrial CCR for 1.5–3 mm spheres).",
      "CSS CMPR (2026): NiNb ρ_l measured 8.08–8.19 g/cm³ in orbit vs. 7.94–8.02 ground (viscous melt 6.67–6.86 vs. 6.14–6.32) — 1 g gravity distorts droplets and systematically underestimates density.",
      "Fe-Cr-Ni shear & evaporation: Melt shear accelerates ferrite→austenite nucleation; vacuum evaporation modelled 8.41 mg vs. 8.9 mg measured (Cr-rich deposits)."
    ],
    sources: [
      { tag: "PR", label: "doi:10.1002/adem.202000169", url: "https://iris.cnr.it/retrieve/6964223e-057e-4fb2-b3df-2b1125165d6f/prod_441385-doc_158430.pdf" },
      { tag: "PR", label: "doi:10.1038/s41526-026-00572-6", url: "https://elib.dlr.de/226250/1/s41526-026-00572-6.pdf" },
      { tag: "PR", label: "doi:10.1038/s41597-025-06428-0", url: "https://www.researchgate.net/publication/399846730_Materials_dataset_from_microgravity_levitation_experiments_on_the_China_Space_Station" },
      { tag: "PR", label: "PMC11271529", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11271529/" }
    ]
  },
  {
    id: "meltpool",
    label: "Ground Analogues & The TEMHD Trap",
    kicker: "Drop Towers · Parabolic · Sounding Rockets · Why Static Magnets Fail",
    summary: "Six-order-of-magnitude timescale ladder separates 3.6–4.7 s drop towers from orbital builds, while static magnetic fields trigger parasitic TEMHD convection.",
    findings: [
      "Drop towers: Einstein-Elevator Hannover (40 m, 1,000 kg, 1.7×2 m vacuum chamber, up to 300 shots/day for LMD/regolith); ZARM Bremen (4.7 s, 120 m, 50 g decel); Beijing (3.6 s, <10⁻⁵ g).",
      "Parabolic & Rockets: Aircraft give ~22 s µg (10⁻³–10⁻² g; NASA-OSU avg 0.027 g), ~30 s lunar (0.16–0.17 g), ~40 s Mars (0.38 g), w/ 1.5–2.5 g pull-up; TEXUS 6 min, MAXUS 12 min, MASER 3–20 min, Lihong-1 >180 s (~13 g, ~3 Hz).",
      "TEMHD / TEMC Magnetic-Damping Trap: Steep laser gradients (~500 K/mm) drive Seebeck currents (j ≈ 10⁶ A/m²); crossing static magnetic fields (0.1–0.4 T in Sn-10 wt% Pb) excites vigorous TEMC convection (∝ B) that tilts/branches dendrites rather than mimicking 0 g.",
      "Melt-pool welds: Pulsed 316L vacuum welds match 1 g width/grain size (Mat. & Des. 2026) while CW Ti-6Al-4V needs 1 g for full penetration."
    ],
    sources: [
      { tag: "PR", label: "ASME In-Space AM (2023)", url: "https://asmedigitalcollection.asme.org/manufacturingscience/article/145/2/020801/1146197/In-Space-Additive-Manufacturing-A-Review" },
      { tag: "PR", label: "Metals TEMHD (Dec 2025)", url: "https://www.mdpi.com/2075-4701/15/12/1344" },
      { tag: "PR", label: "Materials SMF (Jun 2025)", url: "https://www.mdpi.com/1996-1944/18/12/2886" },
      { tag: "PR", label: "doi:10.1016/j.matdes.2026.116100", url: "https://doi.org/10.1016/j.matdes.2026.116100" }
    ]
  },
  {
    id: "models",
    label: "Multiphysics CFD / ICME & Validation Gaps",
    kicker: "LaserbeamFoam · ExaCA · PRISMS-PF · CPFE · PINNs",
    summary: "Coupled VOF ray-tracing CFD + CA/Phase-Field/CPFE pipelines predict longer pools, thinner liquid bridges, and 31% slower cooling (Al 6061), but lack two-way µg validation.",
    findings: [
      "Solver stacks: VOF ray-tracing (LaserbeamFoam in OpenFOAM, FLOW-3D AM/WELD, CFD-ACE+) coupled to ExaCA/CAFE, PRISMS-PF/MOOSE/NASA GPU-PF, DNN, CPFE (Gong 2026), and PIML/PINNs.",
      "Gap A — One-way coupling: Open-source pipelines (LaserbeamFoam → ExaCA for Al6061) omit two-way advection of solute plumes and detached dendrite fragments in Marangoni vortices.",
      "Gap B — Scale & alloy mismatch: Flight ICME anchors (CETSOL, MICAST, DECLIC-DSI) span slow cast solidification rather than rapid multicomponent AM alloys.",
      "Gap C — Uncalibrated boundary physics: Surfactant-dependent ∂σ/∂T, non-recondensing vacuum recoil, volatile ablation, and strain-coupled hot-cracking remain unvalidated in orbit."
    ],
    sources: [
      { tag: "CP", label: "arXiv:2511.15725", url: "https://www.researchgate.net/publication/397823853_Process_Microstructure_Coupling_in_Reduced_Gravity_Laser_Welding_via_Open-Source_Multiphysics_Simulation_Framework" },
      { tag: "CP", label: "NASA BPS ICME (2025)", url: "https://ntrs.nasa.gov/api/citations/20250010969/downloads/ASGSR25%20ICME%20presentation_final.pdf?attachment=true" },
      { tag: "PR", label: "doi:10.3390/met16010124", url: "https://www.mdpi.com/2075-4701/16/1/124" },
      { tag: "PR", label: "doi:10.1016/j.actaastro.2024.06.027", url: "https://doi.org/10.1016/j.actaastro.2024.06.027" }
    ]
  }
];

export const THERMOPHYSICAL_BENCHMARKS = [
  {
    alloy: "Ti-6Al-4V (Ti64)",
    facility: "ISS-EML (Columbus)",
    sigma: "(1.493 ± 0.008) − (1.9 ± 0.5)×10⁻⁴(T − 1933 K) N/m",
    viscosity: "5–8 mPa·s (1,700–1,850 K); ~4 mPa·s at T_liq",
    densityCp: "ρ_l = (4.087±0.001) − (0.204±0.007)×10⁻³(T−T_liq) g/cm³; Cp = 0.93±0.02 J/(g·K)",
    insight: "Cp is ~10% higher than Mills reference (0.83 J/(g·K)); lower η than parabolic flights due to lower O₂ pickup.",
    url: "https://iris.cnr.it/retrieve/6964223e-057e-4fb2-b3df-2b1125165d6f/prod_441385-doc_158430.pdf"
  },
  {
    alloy: "Vit106a (Zr₅₈.₅Cu₁₅.₆Ni₁₂.₈Al₁₀.₃Nb₂.₈)",
    facility: "ISS-EML (Columbus)",
    sigma: "1.557 − 4.36×10⁻⁵(T − 1106 K) N/m",
    viscosity: "VFT fragile-to-strong (D* = 9.8 high-T vs 21.6 low-T)",
    densityCp: "ρ = 6.73 g/cm³; Cp & ε via AC calorimetry",
    insight: "CONFLICT: 6.51 mm sphere crystallised fully at 16 K/s (>9× the 1.75 K/s terrestrial CCR for 1.5–3 mm spheres).",
    url: "https://elib.dlr.de/226250/1/s41526-026-00572-6.pdf"
  },
  {
    alloy: "CMSX-10, LEK94, MC2 (+ Batches 3–4)",
    facility: "ISS-EML (Columbus)",
    sigma: "Linear σ(T) (~30 s undercooled vs ~10 s parabolic)",
    viscosity: "At T_liq: 9.8 mPa·s (LEK94), 7.8 mPa·s (CMSX-10)",
    densityCp: "Full ρ, Cp, ε, resistivity; Batches 3–4 added Al-22.5Cu, IN626/718",
    insight: "Weak positioning fields suppress turbulent stirring damping bias seen in 1 g EML.",
    url: "https://taskbook.nasaprs.com/tbp/index.cfm?action=public_query_taskbook_content&TASKID=3CD50FFC9B999912753AC2FFD0637DEB"
  },
  {
    alloy: "NiNb, Ti-Fe & Oxide Melts (to 3,100 °C)",
    facility: "CSS CMPR (Tiangong) & JAXA ISS-ELF",
    sigma: "Axisymmetric oscillating drop (up to 3,100 °C on CSS)",
    viscosity: "Optical decay models; ELF handles viscous oxides",
    densityCp: "CSS NiNb ρ_l: 8.08–8.19 g/cm³ (orbit) vs 7.94–8.02 (ground)",
    insight: "Systematic 1 g bias exposed: Earth gravity distorts droplets and underestimates liquid density across all 3 CSS systems.",
    url: "https://www.researchgate.net/publication/399846730_Materials_dataset_from_microgravity_levitation_experiments_on_the_China_Space_Station"
  }
];

export const TOP_GAPS = [
  {
    rank: 1,
    title: "Non-buoyant porosity retention, Marangoni trapping & vacuum volatilisation",
    severity: "Critical · Gates Hermetic & Fatigue Hardware",
    body: "Suppressing buoyancy halts bubble rise so voids coalesce or freeze via Marangoni vortices—identified as the main µg shift in NASA's 2024 316L flights, yet pulsed 316L showed 38–69% less pore volume and EBF3 Al-2319 showed zero pores while DED-arc showed coalescence. Concurrently, vacuum volatilises Mg/Zn/Mn, causing up to ~72% optics loss and AA5052 regression. ESA XCT data remain unpublished.",
    sources: [
      { tag: "CP", label: "NASA WAMS (Jun 2026)", url: "https://ntrs.nasa.gov/api/citations/20260004976/downloads/WAMS26_ISW_2026-06-09.pdf" },
      { tag: "PR", label: "Mat. & Des. (2026)", url: "https://doi.org/10.1016/j.matdes.2026.116100" },
      { tag: "PR", label: "ASME DED-Arc", url: "https://doi.org/10.1115/1.4066669" }
    ]
  },
  {
    rank: 2,
    title: "Trace surfactant chemistry (∂σ/∂T inversion by O/S) & liquid thermophysics",
    severity: "High · Gates Repeatability & Recycled Stock",
    body: "In capillary-dominated µg pools, ppm O or S flips ∂σ/∂T from outward to inward, abruptly shifting keyhole penetration and lack-of-fusion thresholds. Above-liquidus σ(T, O/S), η(T), and ε(T) remain unmeasured for 316L/Al AM grades and impure debris/regolith melts—while Vit106a (>9× CCR) and CSS NiNb prove 1 g property tables are systematically biased.",
    sources: [
      { tag: "PR", label: "Additive Mfg. (2024)", url: "https://www.researchgate.net/publication/379083667_Experimental_Quantification_of_Inward_Marangoni_Convection_and_Its_Impact_on_Keyhole_Threshold_in_Laser_Powder_Bed_Fusion_of_Stainless_Steel" },
      { tag: "PR", label: "doi:10.1038/s41597-025-06428-0", url: "https://www.researchgate.net/publication/399846730_Materials_dataset_from_microgravity_levitation_experiments_on_the_China_Space_Station" }
    ]
  },
  {
    rank: 3,
    title: "Solidification cracking & macrosegregation in 2xxx/6xxx/7xxx Al alloys",
    severity: "High · Gates Primary Spacecraft Structures",
    body: "Skylab M551 AA2219-T87 showed Cu centreline segregation and hot tearing absent on Earth, whereas EBF3 Al-2319 showed columnar grains. No µg verification exists for additive cracking remedies (1 vol% TiC, Sc/Zr, ramp-down laser pulses) under 40–400 K boundary extremes; NASA is shifting to reduced-order Al-Cu next.",
    sources: [
      { tag: "CP", label: "NASA CR (1977)", url: "https://ntrs.nasa.gov/api/citations/19770024270/downloads/19770024270.pdf" },
      { tag: "CP", label: "arXiv:2511.15725", url: "https://arxiv.org/pdf/2511.15725" },
      { tag: "PR", label: "Metals (2026)", url: "https://www.mdpi.com/2075-4701/16/9/983" }
    ]
  },
  {
    rank: 4,
    title: "Radiation-only multi-layer thermal build-up, CET grading & distortion",
    severity: "High · Gates Tolerance & Closed-Loop Control",
    body: "Without convective gas cooling, successive DED layers trap heat (coarsening Ti-6Al-4V grains, grading β-phase, and shifting CET) while thin liquid bridges drift. Airbus/ESA corrected layer height from the ground and altered procedures after Specimen A, clashing with NASA-STD-6030's ban on closed-loop control.",
    sources: [
      { tag: "PR", label: "Welding World (2025)", url: "https://www.researchgate.net/publication/398288901_Influence_of_electron_beam_modulation_on_deposition_characteristics_in_directed_energy_deposition-electron_beam_additive_manufacturing_DED-EB_of_titanium" },
      { tag: "CP", label: "NASA-STD-6030 WP (2026)", url: "https://ntrs.nasa.gov/api/citations/20260009117/downloads/ISM-ASTRO%20White%20Paper%20Augmenting%20NASA-STD-6030.pdf" }
    ]
  },
  {
    rank: 5,
    title: "Two-way fluid–microstructure VVUQ & ground-analogue fidelity",
    severity: "Medium-High · Gates Digital-Twin Certification",
    body: "Crossing the CM4QC VVUQ 'Valley of Death' (ICME currently TRL 3–4) demands two-way VOF-solute/cracking validation on multicomponent AM alloys beyond CETSOL/MICAST, plus avoiding parasitic TEMHD convection in static-magnetic-field studies and accounting for 0.027 g parabolic / 2.5–4.7 s drop-tower limits.",
    sources: [
      { tag: "CP", label: "NASA CM4QC (Mar 2026)", url: "https://ntrs.nasa.gov/api/citations/20260001729/downloads/NASATM-20260001729.pdf" },
      { tag: "PR", label: "Metals TEMHD (Dec 2025)", url: "https://www.mdpi.com/2075-4701/15/12/1344" }
    ]
  }
];

export const QUALIFICATION_DATA = {
  pillars: [
    {
      title: "1. Allowables Without Earth Return",
      badge: "NASA-STD-6030 / 6033",
      points: [
        "Terrestrial QMP/PPP locks equipment (NASA-STD-6033, revalidated Jan 2026) and requires 99/95 design allowables (≥100 tensile coupons, up to 1,800+ coupons per build on large-format machines).",
        "Mass, power, downmass ($>40k/kg ISS), and crew-time preclude large destructive matrices in orbit.",
        "NASA's 2026 white paper recommends confining early orbital metal parts to Class C / redundant roles with generous safety margins."
      ],
      source: { label: "Augmenting NASA-STD-6030 (2026)", url: "https://ntrs.nasa.gov/api/citations/20260009117/downloads/ISM-ASTRO%20White%20Paper%20Augmenting%20NASA-STD-6030.pdf" }
    },
    {
      title: "2. Ex-Situ NDE vs. Passive IPM Limits",
      badge: "NASA-STD-5009 / Closed-Loop Clash",
      points: [
        "NASA-STD-6030 mandates full-volume NDE (NASA-STD-5009) for Class A and SPC/witness NDE for Class B, stating passive In-Situ Process Monitoring (IPM) cannot replace ex-situ NDE.",
        "XCT hardware is prohibitive to fly, needs SQEP operators, and suffers defect-shape POD blind spots; frozen-process rules directly block closed-loop drift control (needed on ISS).",
        "Emerging bridge: IPM-to-XCT POD correlations, EMAT non-contact NDE, and standoff orbital X-ray (ThinkOrbital ThinkX)."
      ],
      source: { label: "NASA CNDE / NDE Briefs", url: "https://ntrs.nasa.gov/api/citations/20230008450/downloads/F2F_TDT_NDE.pdf" }
    },
    {
      title: "3. CM4QC VVUQ & Materials Passports",
      badge: "NASA/TM-20260001729 & NIST",
      points: [
        "NASA's March 2026 CM4QC roadmap notes ICME models sit at TRL 3–4 outside regulatory acceptance—facing a VVUQ 'Valley of Death'.",
        "IMQCAM (5 years from Dec 2023) and Weld-ASSIST build digital threads correlating SWIR/optical telemetry with XCT.",
        "NIST SP 1500-39 (Sep 2026) flags missing docking standards, digital 'materials passports' for scrap alloy chemistry, and salvage liability law."
      ],
      source: { label: "NASA CM4QC (Mar 2026)", url: "https://ntrs.nasa.gov/api/citations/20260001729/downloads/NASATM-20260001729.pdf" }
    }
  ],
  standards: [
    { code: "NASA-STD-6030 & 6033", scope: "Spaceflight AM & Equipment Control (6033 revalidated Jan 2026; 6030 5-yr review Apr 2026)", status: "Requires Significant Tailoring", url: "https://standards.nasa.gov/standard/NASA/NASA-STD-6030" },
    { code: "ECSS-Q-ST-70-80C", scope: "European space AM product assurance (references ISO/ASTM 52941)", status: "Terrestrial Facility Baseline", url: "https://ecss.nl/wp-content/uploads/2021/08/ECSS-Q-ST-70-80C(30July2021).pdf" },
    { code: "SAE AMS7032 & ISO/ASTM 52904/20/30/43-2/45", scope: "IQ/OQ/PQ, critical PBF, site qual, wire-arc DED aerospace", status: "Active (Terrestrial)", url: "https://www.iso.org/standard/75761.html" },
    { code: "ISO/ASTM 52900:2021 & 52941:2020", scope: "AM terminology; aerospace PBF-LB machine qualification (52941 withdrawn/revised)", status: "52941 Revised", url: "https://www.iso.org/standard/74514.html" },
    { code: "In-Space Metal AM / Circular Space Standard", scope: "Dedicated orbital certification or materials passports", status: "None Exists (per NASA & NIST 2026)", url: "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.1500-39.pdf" }
  ]
};

export const COMMERCIAL_DATA = {
  structure: [
    { metric: "$150.9M → $2.54B", label: "Total ISM market (2025–2035, Astute Analytica)", note: "32.6% CAGR inside $1.8T WEF 2035 space economy; 303 entities / 0 recurring production (IAC 2024)." },
    { metric: "FY36+", label: "NASA MSFC commercial metal transition", note: "Federal spend $10M (FY24) → $80M/yr (FY29) + $200M (FY31–35) before commercial handoff." },
    { metric: "~10,000 t", label: "Metallic orbital debris feedstock (NIST 2026)", note: "Blocked by capture logistics, power, missing materials passports, and salvage law." }
  ],
  launchArbitrage: [
    { destination: "Falcon 9 Rideshare / Dedicated", cost: "$6,500–$7,000/kg (~$3,250/kg dedicated)", impact: "Compresses LEO spare-parts ROI; Starship ($100–$200/kg aspirational; 28 Sep 2026 orbit) further challenges mass-replacement." },
    { destination: "ISS Pressurised Cargo", cost: "$20,000/kg upmass · >$40,000/kg downmass", impact: "Makes returning 1,800+ tensile coupons prohibitive; drives in-situ NDE & QaaS." },
    { destination: "Lunar Orbit / CLPS Surface", cost: "$300,000/kg (orbit) · $1.0M–$1.2M/kg (surface)", impact: "~150× LEO premium: printing/welding 100 kg on the Moon avoids $100M–$120M in landed mass." }
  ],
  funding: [
    { org: "Varda Space & Space Forge (Biopharma/Semi)", round: "Varda $251M Series D ($1.6B val., Sep 2026) · Space Forge £22.6M Ser. A + £10M ESA", focus: "VC concentrates on Return-to-Earth payloads (~70% Varda 2027 gov customers), not orbital metals.", url: "https://pomegra.io/startups/varda-space-raises-250m-series-d-at-1-6b-valuation-2026-10-05" },
    { org: "Lockheed Martin JOINS / DARPA NOM4D", round: "$9.1M NASA Tipping Point (JOINS) · $1.1M DARPA Ph.3 (UF)", focus: "Defence & agency anchor awards driving orbital robotics (ASTRA Nov 2026) and Bishop Airlock LBW/FSW.", url: "https://www.lockheedmartin.com/en-us/news/features/2026/welding-the-future-in-space.html" },
    { org: "ThinkOrbital", round: "~$8.19M disclosed (PitchBook): Jan 2026 TFX Seed, SpaceWERX STRATFI, NASA SBIRs", focus: "Positioned around ThinkX standoff X-ray inspection and autonomous EBW.", url: "https://pitchbook.com/profiles/company/483624-64" },
    { org: "Space Quarters (Japan)", round: "¥910M (~$5.7M / $5M) Pre-Series A (Nov 2026, Global Brain & ANA)", focus: "DAIQ multi-robot EBW for fairing-busting orbital & lunar structures (2028 demo).", url: "https://dealroom.co/news/172445-space-quarters-raises-5m-to-build-large-structures-in-orbit/" },
    { org: "ArcSpace (France) & Metalysis (UK)", round: "ArcSpace €2M+ Seed (Aug 2026) · Metalysis €1M ESA grant", focus: "12 kg EBW servicing head (2027 demo); FFC Cambridge regolith alloy reduction.", url: "https://frontiersignal.ai/p/arcspace-orbital-electron-beam-welding" },
    { org: "CisLunar Industries & Lunar Resources", round: "CisLunar $2.6M Seed + $1.7M USSF SBIR · Lunar Resources $3M+ NSF/SBIR", focus: "CisLunar pivoted near-term focus to PPUs; Redwire Q2 2026 rev $117.1M (-$41.0M net loss).", url: "https://www.factoriesinspace.com/cislunar-industries" }
  ],
  australia: {
    summary: "Despite A$150M Moon to Mars funding and 3 completed Varda/Southern Launch recovery missions (W-7..W-9), zero ASA grants fund an orbital metal printer or welder. Australian awards anchor adjacent propulsion, lunar ISRU, and ground AM.",
    items: [
      { label: "Neumann Space (Adelaide)", detail: "Solid-metal electric propulsion flown on SpIRIT (2023–24) and paired with CisLunar & Astroscale in debris-to-rod propulsion.", url: "https://www.space.gov.au/electric-propulsion-system-and-manufacturing-facility" },
      { label: "Roo-ver Trailblazer & Fleet Space", detail: "A$42M Trailblazer lunar rover (Dec 2024, w/ Titomic cold spray, RMIT, Adelaide, ANU); Fleet Space A$4M Demonstrator w/ Titomic.", url: "https://www.aumanufacturing.com.au/winner-named-for-42-million-lunar-rover-contract" },
      { label: "Conflux & Raytracer (Moon to Mars)", detail: "Conflux A$1M (ground AM rocket heat exchangers) & Raytracer A$2.89M (on-orbit servicing C2 software); SPEE3D/Titomic MMI 2021.", url: "https://www.confluxtechnology.com/resources/press-releases/conflux-awarded-aud1m-in-moon-to-mars-initiative-to-develop-aerospace-heat-exchangers/" },
      { label: "CSIRO, Swinburne & NSQN", detail: "CSIRO/Swinburne Mars regolith Fe extraction (Aug 2025) + lunar MRE; National Space Qualification Network (NSQN) supports Tier 1 TVAC.", url: "https://www.csiro.au/en/news/all/articles/2025/august/metals-out-of-martian-dirt" },
      { label: "Varda / Southern Launch", detail: "Three completed microgravity return missions hosted in Australia (W-7, W-8, W-9).", url: "https://www.space.gov.au/list/australian-space-activities" }
    ]
  },
  opportunities: [
    {
      rank: 1,
      opportunity: "Autonomous On-Orbit Joining & Repair Toolkits + Standoff NDE (EBW/LBW + ThinkX)",
      buyer: "USSF/SpaceWERX (STRATFI), AFRL, DARPA, ESA; satellite servicers (Infinite Orbits, SpaceLogistics); underwriters.",
      why: "Insulated from launch-cost compression; damaged satellites & servicing joints cannot launch pre-welded. Standoff X-ray NDE monetises earliest.",
      timeline: "Flight demos 2027–2028 (JOINS Mar 2027, ThinkX 2027, ArcSpace 2027, Space Quarters 2028); B2G/servicer contracts 2028–2031.",
      sources: [
        { tag: "PRESS", label: "Frontier Signal (Sep 2026)", url: "https://frontiersignal.ai/p/arcspace-orbital-electron-beam-welding" },
        { tag: "PRESS", label: "AIAA ThinkX (May 2026)", url: "https://aerospaceamerica.aiaa.org/thinkorbital-preps-for-first-on-orbit-x-rays-scans/" }
      ]
    },
    {
      rank: 2,
      opportunity: "Fairing-Busting Ultra-Large Orbital Structures (100 m–km RF antennas, solar/radiators, trusses)",
      buyer: "Defence cislunar surveillance (DARPA/DoD), D2D telecom, commercial LEO stations (Starlab, Orbital Reef), orbital compute.",
      why: "Breaks rocket fairing volume & launch-load limits regardless of Starship $/kg; avoids Earth launch loads for higher mass efficiency.",
      timeline: "Sub-scale demos 2026–2029 (Caltech ASTRA Nov 2026, JOINS 2027, Space Quarters 2028); commercial deployments 2030–2035.",
      sources: [
        { tag: "PRESS", label: "Space.com ASTRA (Nov 2026)", url: "https://www.space.com/technology/a-robot-just-built-a-structure-autonomously-in-space-for-the-1st-time-ever" },
        { tag: "PRESS", label: "EEDesignIt DARPA (2026)", url: "https://www.eedesignit.com/darpas-moving-space-manufacturing-from-concept-to-reality/" }
      ]
    },
    {
      rank: 3,
      opportunity: "Microgravity Materials-Qualification Data Packages & Digital-Twin Certification (QaaS)",
      buyer: "Primes (Airbus, Lockheed, Blue Origin), agencies (NASA STMD/BPS, ESA GSTP), commercial stations, insurers.",
      why: "'The product is the certified joint, not the weld bead.' Owning VVUQ property cards & IPM-to-XCT POD databases avoids factory capex.",
      timeline: "Agency R&D/SBIR/GSTP 2026–2029 (IMQCAM to ~2028); commercial QaaS 2029–2033.",
      sources: [
        { tag: "CP", label: "Augmenting NASA-STD-6030", url: "https://ntrs.nasa.gov/api/citations/20260009117/downloads/ISM-ASTRO%20White%20Paper%20Augmenting%20NASA-STD-6030.pdf" },
        { tag: "CP", label: "NASA ISM Plan", url: "https://ntrs.nasa.gov/api/citations/20250004020/downloads/ISM%20Portfolio%20Plan%20Baseline%20for%20Public%20Release%20R1c.pdf" }
      ]
    },
    {
      rank: 4,
      opportunity: "Lunar-Surface Metal Joining, Habitat Outfitting & Point-of-Need Spares (Wire first, ISRU post-2035)",
      buyer: "NASA Artemis/CLPS, ESA Moonlight/Argonaut, CNSA, lunar surface infrastructure contractors.",
      why: "$1.0M–$1.2M/kg CLPS delivery (~150× LEO): 100 kg local hardware avoids >$100M landed mass; MRE/FFC unlock regolith alloys post-2035.",
      timeline: "TVAC & ISS pathfinders 2026–2029; initial lunar demos 2030–2033; regolith-derived metal AM 2035+.",
      sources: [
        { tag: "CP", label: "Lunar Economy Field Guide", url: "https://www.airuniversity.af.edu/Portals/10/AUPress/Books/B_186_Nayak_Lunar_Economy_Field_Guide.pdf" },
        { tag: "PRESS", label: "Tressler ISRU (2026)", url: "https://tresslersgroup.com/insights/extraterrestrial-isru-technological-economic-legal-2026" }
      ]
    },
    {
      rank: 5,
      opportunity: "Orbital Debris-to-Propellant Rod Upcycling (Foundries + Solid-Metal Electric Propulsion)",
      buyer: "ADR operators, USSF/DIU logistics, space tugs, constellation compliance programmes.",
      why: "~10,000 t LEO debris; propellant rods (CisLunar MSF + Neumann Drive) need far lower metallurgical qualification than structural parts.",
      timeline: "Ground/orbital demos 2026–2030; contingent on materials passports & salvage law; commercial 2031–2036+.",
      sources: [
        { tag: "CP", label: "NIST SP 1500-39 (Sep 2026)", url: "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.1500-39.pdf" },
        { tag: "PRESS", label: "ASA Neumann Facility", url: "https://www.space.gov.au/electric-propulsion-system-and-manufacturing-facility" }
      ]
    }
  ]
};

export const IMPLICATIONS = {
  note: "Author inferences combining both reviews — not directly sourced findings.",
  phd: [
    "Avoid 3 crowded traps: terrestrial 1 g CFD using constant textbook properties, slow Bridgman casting (saturated by CETSOL/MICAST), and static magnetic fields as a naive µg analogue without isolating parasitic TEMHD convection.",
    "Focus on Laser-Wire DED (LW-DED) under variable gravity & vacuum vs. inert gas — the only AM class with 2024–2026 orbital heritage yet zero peer-reviewed flight solidification datasets.",
    "Two top alloy tracks: (1) AISI 316L wire doped with controlled ppm S/O to isolate surfactant ∂σ/∂T inversion vs. non-buoyant porosity; or (2) nanoparticle-inoculated Al-Cu (AA2219 + TiC or Sc/Zr) testing hot-tearing/Cu-segregation suppression under vacuum.",
    "Pair multi-orientation 1 g controls (flat, vertical-up, overhead) with short-duration µg (Einstein-Elevator / ZARM for single-track bridge; parabolic 22 s for porosity/CET), reporting Bond (Bo) and Marangoni (Ma) numbers.",
    "Computationally extend LaserbeamFoam (OpenFOAM) → ExaCA / PRISMS-PF with two-way solute/bubble advection, vacuum recoil, and SWIR-to-XCT POD correlation aligned to NASA CM4QC.",
    "Keep thesis scope resilient to ESA's pending ESTEC/DTU sample release."
  ],
  cro: [
    "Do not build captive orbital metal factories (high cancellation risk seen in OSAM-2/FabLab). Sell Qualification-as-a-Service (QaaS): standardised NASA-STD-6030/6033 & ECSS-Q-ST-70-80C data packages.",
    "Tier 1 (Immediate B2G/B2B, 2026–2028): Pre-flight TVAC (40–400 K, 10⁻²–10⁻⁵ Pa), multi-orientation & surfactant-dependent σ(T,O/S), η(T), ε(T) solver decks for FLOW-3D/OpenFOAM (leveraging facilities like Australia's NSQN).",
    "Tier 2 (2027–2030): Pooled drop-tower, parabolic, suborbital, and hosted orbital coupon campaigns (Bishop Airlock, commercial stations, recoverable capsules) with ground-twin XCT/EBSD/mechanical testing.",
    "Tier 3 (2029–2033+): Turnkey Digital-Twin Qualification Dossiers correlating seeded-defect IPM (SWIR, optical, EMAT) to XCT POD for underwriters and operators (ArcSpace, Space Quarters, ThinkOrbital).",
    "In Australia, pair 3 completed Varda/Southern Launch recovery missions and NSQN infrastructure with foreign agency/prime buyers (NASA STMD, SpaceWERX, ESA GSTP) ahead of NASA's FY36+ commercial transition."
  ]
};

export const LIMITS = [
  "No peer-reviewed quantitative mechanical, microstructural, or XCT dataset has been published for any 2024–2026 orbital metal printing or welding flight (ESA, ThinkOrbital, CAS, ASTROBEAT) as of December 2026.",
  "Chinese-language primary technical journals were not systematically searched (English CAS/FutureAM/state & trade reports were used); one Japanese search and Space Quarters/JAXA Fund sheets were covered.",
  "Several orbital payloads remain unflown or unexecuted as of Dec 2026 (Lockheed JOINS orbital demos Mar 2027, DISCMAN, ThinkX, ArcSpace 2027, Space Quarters 2028, Blue Alchemist lunar).",
  "TRLs reflect NASA portfolio baselines and review estimates; terrestrial SEC values do not directly equal orbital wall-plug budgets without duty-cycle and cooling adjustments.",
  "Not investigated in depth: individual patent prosecution histories beyond PatSnap Apr 2026 summaries and unreleased ESA TDE/GSTP internal deliverables."
];
