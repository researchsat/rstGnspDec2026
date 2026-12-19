/* ResearchSat — content data. All copy transcribed verbatim from the v2 build spec. */

export type Route =
  | "home"
  | "why-space"
  | "evidence"
  | "roi"
  | "magrise"
  | "adi-lab"
  | "how-it-works"
  | "applications"
  | "first-mission"
  | "flight-heritage"
  | "adi-cellvoyage"
  | "cellvoyage-explorer"
  | "about"
  | "contact"
  | "faq"
  | "references"
  | "privacy"
  | "terms";

/** A rich text run: [text, optional claim id to cite]. */
export type RichPart = [text: string, sourceId?: string];

export type Claim = {
  id: string;
  claim: string;
  pages: string;
  limit: string;
};

export type Source = {
  n: number;
  text: string;
  links: [label: string, url: string][];
};

export type CaseStudy = {
  id: string;
  n: number;
  org: string;
  year: string;
  title: string;
  env: string[];
  industry: string;
  stage: string;
  problem: RichPart[];
  removed: string;
  result: RichPart[];
  carried: RichPart[];
  commercial: string;
  caveat: string;
  caveatSrc?: string;
};

export type NavEntry =
  | { label: string; route: Route; items?: undefined }
  | { label: string; route?: undefined; items: { label: string; route: Route; d: string }[] };

export const CLAIM_SOURCES: Record<string, number[]> = {
  R1: [1, 2], R2: [1, 3], R3: [4, 5], R4: [6, 7, 4], R5: [8, 9, 10],
  R6: [11], R7: [12, 13, 14], R8: [15, 16, 17], R9: [18, 19],
  R10: [20, 21, 22], R11: [23, 24], R12: [25, 26, 27], R13: [28, 29, 30],
  R14: [32, 33], R15: [34], R16: [35, 36], R17: [37], R18: [1]
};

export const CLAIMS: Claim[] = [
  { id: "R1", claim: "Merck pembrolizumab crystallised on ISS (CRS-10, 2017) gave uniform, lower-viscosity suspensions vs. ground controls", pages: "Home, Evidence, Applications", limit: "Research result. Never say it produced the marketed subcutaneous Keytruda." },
  { id: "R2", claim: "Merck translated insight to a ground process: 1–5 µm suspensions, <12 cP", pages: "Evidence, ROI", limit: "Attribute to the 2019 paper." },
  { id: "R3", claim: "Most H-PGDS crystals grown in orbit diffracted better; one complex reached 1.1 Å", pages: "Evidence", limit: "\"Most\", not \"all\"." },
  { id: "R4", claim: "Structures guided TFC-007 and TAS-205; TAS-205 missed its Phase 3 primary endpoint (July 2025)", pages: "Evidence", limit: "Always show both halves together." },
  { id: "R5", claim: "Varda W-1 produced ritonavir Form III in orbit; flight samples stable after reentry", pages: "Evidence", limit: "Form III was also found on the ground; say so." },
  { id: "R6", claim: "Varda holds US12318370B2 on processes for preparing solid-state forms", pages: "Evidence, Messaging", limit: "Describe the patent title only; no claim about scope." },
  { id: "R7", claim: "Amgen, NASA Ames and BioServe flew mice on three Shuttle missions; sclerostin antibody improved bone in 2011 flight", pages: "Home, Evidence", limit: "\"Contributed to\", not \"led to\" approvals." },
  { id: "R8", claim: "P&G ACE experiments on ISS since 2013; NASA reports product innovations and patents", pages: "Evidence", limit: "Attribute to NASA." },
  { id: "R9", claim: "LambdaVision: nine ISS investigations; orbital films better on uniformity, optics, reproducibility", pages: "Evidence", limit: "Note pre-approval status." },
  { id: "R10", claim: "ZBLAN: 11.9 km drawn on ISS Feb–Mar 2024; 1,141 m in a day vs. prior 25 m record; preforms from University of Adelaide IPAS", pages: "Home, Evidence, About", limit: "Do not claim optical-loss performance." },
  { id: "R11", claim: "ISS-EML gives container-free benchmark thermophysical data for process simulation; ThermoLab serves industry", pages: "Home, Evidence, Why Space", limit: "Product is data, not metal." },
  { id: "R12", claim: "CETSOL: diffusive solidification database; models agree fairly well; refined Al-Cu grains about 3× smaller", pages: "Evidence", limit: "Use \"about three times\"." },
  { id: "R13", claim: "hiPSC-cardiomyocytes proliferated more in ISS microgravity than ISS 1G controls; Cedars-Sinai spheroids and US$10M NASA grant", pages: "Evidence, Applications", limit: "Early-stage; no product claims." },
  { id: "R14", claim: "Wake Shield Facility: first crystalline semiconductor films in space vacuum; ~10⁻¹⁰ torr achieved; 10⁻¹⁴ torr predicted", pages: "Why Space, Evidence", limit: "Separate predicted from achieved." },
  { id: "R15", claim: "Ground MBE base pressures reach ~10⁻¹² torr", pages: "Why Space", limit: "Used only to keep the vacuum claim honest." },
  { id: "R16", claim: "Magnetic fields can tune effective gravity and damp convection in protein crystal growth", pages: "MagRise", limit: "Physical systems only." },
  { id: "R17", claim: "Magnetic fields can mask microgravity effects in gravity-sensing single-celled organisms", pages: "MagRise, Applications", limit: "Use to explain MagRise limits." },
  { id: "R18", claim: "Antibody viscosity rises sharply above ~100 mg/mL; SC target 150–200 mg in 1 mL", pages: "Applications, Evidence", limit: "Attribute to Reichert et al. 2019." }
];

export const SOURCES: Source[] = [
  { n: 1, text: "Reichert P. et al. Pembrolizumab microgravity crystallization experimentation. npj Microgravity 5:28 (2019).", links: [["PMC", "https://pmc.ncbi.nlm.nih.gov/articles/PMC6889310"], ["PubMed", "https://pubmed.ncbi.nlm.nih.gov/31815178/"]] },
  { n: 2, text: "ISS National Lab. Published results from crystallization experiments could help Merck improve cancer drug delivery (2019).", links: [["Link", "https://issnationallab.org/?p=36083"]] },
  { n: 3, text: "Varda. Summary of the pembrolizumab paper.", links: [["Link", "https://www.varda.com/science/pembrolizumab-microgravity-crystallization-experimentation"]] },
  { n: 4, text: "Tanaka H. et al. Improvement in the quality of H-PGDS crystals in a microgravity environment (2011).", links: [["PMC", "https://pmc.ncbi.nlm.nih.gov/articles/PMC3004263"]] },
  { n: 5, text: "High-quality crystals of human H-PGDS with novel inhibitors. Acta Cryst F 66:846 (2010).", links: [["PMC", "https://pmc.ncbi.nlm.nih.gov/articles/PMC2898477"]] },
  { n: 6, text: "Urade Y. et al. Orphan drug development for DMD by protein crystallization in space. IAC-16.", links: [["Link", "https://iafastro.directory/iac/archive/browse/IAC-16/B3/3/33934/"]] },
  { n: 7, text: "Taiho Pharmaceutical. REACH-DMD Phase 3 results release (8 July 2025).", links: [["Link", "https://taiho.co.jp/en/release/2025/20250708.html"]] },
  { n: 8, text: "Varda. A study on the stability of ritonavir Form III processed in orbit and returned to Earth (npj Microgravity, 2026).", links: [["Link", "https://www.varda.com/science/a-study-on-the-stability-of-ritonavir-form-iii-processed-in-orbit-and-returned-to-earth"]] },
  { n: 9, text: "Varda. Ritonavir Form III: a coincidental concurrent discovery.", links: [["Link", "https://varda.com/science/ritonavir-form-iii-a-coincidental-concurrent-discovery"]] },
  { n: 10, text: "Space.com. Varda W-1 return and ritonavir results (2024).", links: [["Link", "https://space.com/varda-space-microgravity-pharmaceutical-production-success"]] },
  { n: 11, text: "US Patent US12318370B2, Processes for preparing solid state forms (Varda).", links: [["Link", "https://patents.google.com/patent/US12318370"]] },
  { n: 12, text: "NASA. Mice studies in space offer clues on bone loss.", links: [["Link", "https://www.nasa.gov/?p=95001"]] },
  { n: 13, text: "NASA Spinoff 2016. Rodent research contributes to osteoporosis treatments.", links: [["Link", "https://spinoff.nasa.gov/Spinoff2016/hm_1.html"]] },
  { n: 14, text: "NASA. CBTM-3 (STS-135).", links: [["Link", "https://www.nasa.gov/missions/space-shuttle/sts-135/cbtm-3-sts-135/"]] },
  { n: 15, text: "NASA. ACE: Stacking the deck in our favor.", links: [["Link", "https://www.nasa.gov/general/ace-stacking-the-deck-in-our-favor"]] },
  { n: 16, text: "ISS National Lab. How P&G is using space to improve customer experience (2016).", links: [["Link", "https://issnationallab.org/?p=35251"]] },
  { n: 17, text: "NASA. A pathway to patents: how Procter & Gamble’s work with NASA led to product innovations.", links: [["Link", "https://science.nasa.gov/science-research/biological-physical-sciences/a-pathway-to-patents-how-procter-gamble-s-work-with-nasa-led-to-product-innovations"]] },
  { n: 18, text: "ISS National Lab. Advancing artificial retinas, case study.", links: [["Link", "https://issnationallab.org/?p=60395"]] },
  { n: 19, text: "ISS National Lab. Release, June 2026.", links: [["Link", "https://issnationallab.org/?p=60347"]] },
  { n: 20, text: "NASA. Optical fiber production (2024).", links: [["Link", "https://www.nasa.gov/humans-in-space/optical-fiber-production/"]] },
  { n: 21, text: "NASA. Flawless Space Fibers-1.", links: [["Link", "https://www.nasa.gov/mission/iss-research/news/optical-fiber-production/"]] },
  { n: 22, text: "University of Adelaide IPAS. First commercial-grade optical fibres fabricated in space (2024).", links: [["Link", "https://adelaide.edu.au/ipas/news/list/2024/04/08/first-commercial-grade-optical-fibres-fabricated-in-space"]] },
  { n: 23, text: "Mohr M. et al. EML containerless processing of metallic materials in microgravity: thermophysical properties. npj Microgravity (2023).", links: [["Link", "https://www.nature.com/articles/s41526-023-00281-4.pdf"]] },
  { n: 24, text: "ESA. Electromagnetic levitator (2014).", links: [["Link", "https://www.esa.int/articles/electromagnetic-levitator"]] },
  { n: 25, text: "Zimmermann G. et al. CETSOL overview, with industry partners.", links: [["Link", "https://core.ac.uk/download/482025926.pdf"]] },
  { n: 26, text: "SP17 proceedings.", links: [["Link", "https://www.tara.tcd.ie/items/f455d1d1-0a8d-467a-bcf9-adeb06a4a55f"]] },
  { n: 27, text: "Materialia (2024).", links: [["Link", "https://hal.sorbonne-universite.fr/GDR_MFA/hal-04655530v1"]] },
  { n: 28, text: "Space microgravity improves proliferation of human iPSC-derived cardiomyocytes. Stem Cell Reports 17:2272 (2022).", links: [["PMC", "https://pmc.ncbi.nlm.nih.gov/articles/PMC9561632"]] },
  { n: 29, text: "Cedars-Sinai. New stem cell data from space (2024).", links: [["Link", "https://www.cedars-sinai.org/newsroom/new-stem-cell-data-from-space/"]] },
  { n: 30, text: "Cedars-Sinai. New stem cell experiments and NASA grant (2026).", links: [["Link", "https://www.cedars-sinai.org/newsroom/cedars-sinai-sends-new-stem-cell-experiments-to-space/"]] },
  { n: 31, text: "Grimm D. et al. The fight against cancer by microgravity: the multicellular spheroid as a metastasis model. IJMS (2022).", links: [["Link", "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8953941/"]] },
  { n: 32, text: "Wake Shield Facility overview.", links: [["Link", "https://en.wikipedia.org/wiki/Wake_Shield_Facility"]] },
  { n: 33, text: "Exploring the limits of ultracold atoms in space (wake shield vacuum levels).", links: [["arXiv", "https://arxiv.org/pdf/2302.11548"]] },
  { n: 34, text: "Molecular beam epitaxy of ultra-high-quality AlGaAs/GaAs heterostructures (MBE base pressure).", links: [["arXiv", "https://arxiv.org/pdf/1309.2717"]] },
  { n: 35, text: "Magnetically controlled gravity for protein crystal growth. Applied Physics Letters 90:264105 (2007).", links: [["Link", "https://vsc.science.ru.nl/2007/07-11.html"]] },
  { n: 36, text: "In-situ observation of protein crystals under quasi-microgravity on Earth. Scientific Reports (2016).", links: [["PMC", "https://pmc.ncbi.nlm.nih.gov/articles/PMC4768258"]] },
  { n: 37, text: "Magnetic levitation vs. real microgravity in gravitactic organisms. Astrobiology 14:205 (2014).", links: [["PMC", "https://pmc.ncbi.nlm.nih.gov/articles/PMC3952527"]] }
];

export const ENV_LABELS: Record<string, string> = {
  convection: "Convection",
  sedimentation: "Sedimentation",
  containerless: "Containerless",
  vacuum: "Vacuum",
  unloading: "Unloading"
};

export const CASES: CaseStudy[] = [
  {
    id: "merck-pembrolizumab", n: 1, org: "Merck", year: "2017 flight, 2019 paper",
    title: "Crystalline pembrolizumab for injectable delivery",
    env: ["sedimentation", "convection"], industry: "Biologics",
    stage: "Ground process designed from space insight",
    problem: [["Antibody solutions turn very viscous above about 100 mg/mL", "R18"], [" while a subcutaneous dose ideally packs 150–200 mg into 1 mL. Crystalline suspensions can hold a high dose at a far lower viscosity, but antibodies are large and flexible and hard to crystallise uniformly.", "R1"]],
    removed: "Sedimentation and convection, during crystallisation runs on the ISS flown on SpaceX CRS-10 in February 2017.",
    result: [["Orbital runs produced suspensions with a single, narrow particle-size peak around 39 µm, in high yield. They were more uniform and less viscous than ground controls.", "R1"]],
    carried: [["Merck applied what it learned to a ground process that made uniform 1–5 µm suspensions with viscosity under 12 cP and syringeability suited to an injectable.", "R2"]],
    commercial: "A space experiment found the conditions; a ground process captured the value. This is the model ResearchSat follows.",
    caveat: "A published research result, not a marketed formulation."
  },
  {
    id: "jaxa-hpgds", n: 2, org: "JAXA and Taiho", year: "2003–2013 flights",
    title: "Space-grown crystals to a clinical candidate",
    env: ["convection"], industry: "Small molecule", stage: "Clinical candidate; Phase 3 missed endpoint",
    problem: [["Designing a selective inhibitor for haematopoietic prostaglandin D synthase (H-PGDS), an enzyme found in damaged muscle fibres in Duchenne muscular dystrophy, required very detailed structures of the enzyme bound to drug candidates.", "R3"]],
    removed: "Convection during crystal growth, in JAXA’s high-quality protein crystal growth program on the ISS.",
    result: [["H-PGDS was crystallised in orbit with 22 inhibitors, and most space-grown crystals diffracted better than ground-grown ones", "R3"], [" One inhibitor complex reached 1.1 Å resolution.", "R3"]],
    carried: [["The structures guided the design of the potent inhibitors TFC-007 and TAS-205, and TAS-205 entered clinical trials sponsored by Taiho Pharmaceutical.", "R4"]],
    commercial: "Space shortened the path to a well-designed molecule. It cannot de-risk clinical biology. ResearchSat states this distinction in every proposal.",
    caveat: "In July 2025, Taiho reported that the Phase 3 REACH-DMD trial of TAS-205 (pizuglanstat) showed no significant difference on its primary endpoint.",
    caveatSrc: "R4"
  },
  {
    id: "varda-ritonavir", n: 3, org: "Varda", year: "2023–2024",
    title: "A metastable drug form processed in orbit and returned",
    env: ["convection", "sedimentation"], industry: "Small molecule", stage: "Orbital processing and return demonstrated",
    problem: [["Ritonavir is a well-known case of a drug whose crystal form changed after launch. Form control matters for bioavailability and supply.", "R5"]],
    removed: "Convection and sedimentation, during melt/cool crystallisation inside Varda’s W-1 capsule, launched June 2023 and returned February 2024.",
    result: [["The metastable Form III was produced in orbit and recovered after reentry. Flight samples and controls of Forms I, II, III and amorphous ritonavir all showed excellent physical and chemical stability.", "R5"]],
    carried: [["Showed that drug material can survive launch, orbit and reentry intact, a precondition for any orbital processing business. Varda also holds a granted US patent on processes for preparing solid-state forms.", "R6"]],
    commercial: "A granted process patent is the clearest example on the site of a mission producing a defensible asset rather than a press cycle.",
    caveat: "Form III was also found on the ground in 2022. The flight proved process feasibility and stability, not a form that only space can make.",
    caveatSrc: "R5"
  },
  {
    id: "amgen-bone", n: 4, org: "Amgen", year: "2001–2011",
    title: "Orbit as an accelerated bone-loss model",
    env: ["unloading"], industry: "Biologics", stage: "Supported drugs later approved",
    problem: [["Osteoporosis drug candidates need animal models of bone loss, which take time to develop on Earth.", "R7"]],
    removed: "Mechanical loading. NASA Ames, BioServe (University of Colorado Boulder) and Amgen flew groups of 15 young mice for two-week Shuttle missions on three occasions.",
    result: [["On the final Shuttle flight in 2011, mice given Amgen’s sclerostin antibody before launch showed increased bone formation and better bone structure and strength than controls.", "R7"]],
    carried: [["NASA credits this rodent research with contributing to osteoporosis treatments. The antibody class tested became Evenity; earlier flights supported the work behind Prolia.", "R7"]],
    commercial: "Ten years of flights, three missions, one question: does an antibody change bone loss? That is what a hypothesis-driven program looks like.",
    caveat: "Spaceflight was one preclinical input among many in long development programs."
  },
  {
    id: "pg-colloids", n: 5, org: "Procter & Gamble", year: "2013–2023",
    title: "Shelf-life physics without settling",
    env: ["sedimentation"], industry: "Consumer", stage: "Product innovations and patents",
    problem: [["Gels, creams and liquid products slowly coarsen and separate. On Earth, settling hides the particle interactions formulators need to understand.", "R8"]],
    removed: "Sedimentation and buoyancy-driven flow, in the Advanced Colloids Experiments on the ISS, starting with ACE-M-1 (October 2013 to March 2014).",
    result: [["Separation happened slowly enough to watch the stabilising particle networks directly, with fewer confounding factors than any ground test.", "R8"]],
    carried: [["After ten years and six rounds of ISS experiments, NASA reports that product innovations from the work are moving toward market, with patents resulting.", "R8"]],
    commercial: "Six flights, ten years, patents. The return was not one result but a body of understanding that compounds.",
    caveat: "The value came from basic understanding over many flights, not one mission."
  },
  {
    id: "lambdavision", n: 6, org: "LambdaVision", year: "2016–2026",
    title: "Artificial retinas assembled in orbit",
    env: ["sedimentation", "convection"], industry: "Medical device", stage: "Improved films; pre-approval",
    problem: [["LambdaVision’s retinal implant is built from hundreds of alternating layers of a light-activated protein. On Earth, settling and buoyancy disturb layer uniformity and waste material.", "R9"]],
    removed: "Sedimentation and convection, across nine ISS investigations over a decade using Space Tango hardware.",
    result: [["Films made in orbit showed markedly better uniformity, optical performance and reproducibility, along with better stability and biocompatibility, while using less raw material.", "R9"]],
    carried: [["A clear case of a product whose manufacturing quality improves in orbit, with a path to in-space production.", "R9"]],
    commercial: "Nine investigations before a product. This is what a decade-long commitment to one hypothesis buys.",
    caveat: "The implant is still in development and not yet approved."
  },
  {
    id: "zblan-fibre", n: 7, org: "Flawless Photonics and University of Adelaide", year: "2024",
    title: "Optical fibre drawn in orbit",
    env: ["convection", "sedimentation"], industry: "Materials", stage: "11.9 km drawn in orbit",
    problem: [["ZBLAN glass could carry far more data than silica fibre, but on Earth tiny crystals form as it is drawn, which scatters light and makes the fibre brittle.", "R10"]],
    removed: "The gravity-driven effects that speed crystal formation. NASA notes that crystals grow more slowly in microgravity.",
    result: [["From mid-February to mid-March 2024, the ISS facility drew 11.9 km of fibre. Eight draws exceeded 700 m, and 1,141 m was drawn in one day against a previous in-space record of 25 m.", "R10"]],
    carried: [["The glass preforms were made at the University of Adelaide’s Institute for Photonics and Advanced Sensing. The first demonstration of commercial lengths of fibre made in space, with an Adelaide supply chain.", "R10"]],
    commercial: "Distance to orbit for this program: the preforms were fabricated in the city ResearchSat is based in.",
    caveat: "Production economics at scale are not yet established."
  },
  {
    id: "esa-eml", n: 8, org: "ESA ISS-EML and ThermoLab", year: "2014–present",
    title: "Container-free melts for casting models",
    env: ["containerless"], industry: "Materials", stage: "Benchmark data for casting models",
    problem: [["Casting, welding and additive-manufacturing simulations need accurate properties of liquid alloys. On Earth, crucibles contaminate hot melts and gravity distorts the measurement.", "R11"]],
    removed: "The container. ESA’s Electromagnetic Levitator on the ISS holds and heats metal samples with no crucible.",
    result: [["Precise benchmark measurements of thermophysical properties and deep undercooling, which a review describes as achievable only without a container.", "R11"]],
    carried: [["ESA’s ThermoLab project feeds industrial casting and solidification models; industrial partners want to make existing alloys faster, cheaper and with less waste.", "R11"]],
    commercial: "The product is data, not metal. The value depends on industry adopting the improved models.",
    caveat: "Not a materials business. It is a measurement business, and the customer is the simulation team."
  },
  {
    id: "esa-cetsol", n: 9, org: "ESA CETSOL", year: "2009–present",
    title: "How grains really form in a casting",
    env: ["convection", "sedimentation"], industry: "Materials", stage: "Model calibration database",
    problem: [["Whether an alloy casting grows long columnar grains or small equiaxed ones decides its strength. On Earth, melt flow and floating or sinking crystals blur the physics.", "R12"]],
    removed: "Convection, sedimentation and flotation. Aluminium-silicon and aluminium-copper alloys were solidified on the ISS under purely diffusive conditions.",
    result: [["A unique database for calibrating grain-structure models. Model predictions agreed fairly well with the flight data, and grain-refined Al-Cu alloys in microgravity produced equiaxed grains about three times smaller than non-refined ones.", "R12"]],
    carried: [["Industry partners, including Hydro Aluminium, joined to improve the casting models they use every day.", "R12"]],
    commercial: "Fifteen years of missions, and the deliverable is a better constant in somebody’s simulation.",
    caveat: "Long programs; value accrues to model accuracy over years."
  },
  {
    id: "stem-cells", n: 10, org: "iPSC cardiomyocytes and Cedars-Sinai", year: "2022–2026",
    title: "Stem cells and heart cells in orbit",
    env: ["unloading"], industry: "Cell & tissue", stage: "Early-stage; NASA-funded follow-on",
    problem: [["Cell therapies and disease models need large, uniform batches of stem-cell-derived cells and 3D tissues.", "R13"]],
    removed: "Mechanical loading and sedimentation in culture.",
    result: [["On the ISS, human iPSC-derived cardiomyocytes proliferated more than matched 1G controls on the station, with appropriate structure and function.", "R13"]],
    carried: [["Cedars-Sinai reported iPSCs forming 3D spheroids in orbit and in 2026 received a US$10 million NASA grant for six more missions.", "R13"]],
    commercial: "Early signs that microgravity could become a biomanufacturing step for cells and organoids.",
    caveat: "Early-stage research; no product yet."
  },
  {
    id: "wake-shield", n: 11, org: "NASA Wake Shield Facility", year: "1994–1996",
    title: "Vacuum behind a shield",
    env: ["vacuum"], industry: "Semiconductors", stage: "Concept proven; program ended",
    problem: [["Growing semiconductor thin films needs extremely clean vacuum.", "R14"]],
    removed: "The atmosphere. A 3.7 m stainless-steel disk flew on three Shuttle missions (STS-60, STS-69, STS-80) and created ultra-high vacuum in its wake.",
    result: [["The first crystalline semiconductor thin films grown in space vacuum, including GaAs and AlGaAs. The shield reached about 10⁻¹⁰ torr, likely limited by its own outgassing.", "R14"]],
    carried: [["Proved the concept of vacuum manufacturing in orbit.", "R14"]],
    commercial: "Included because the idea is sound and the program still ended. Not every good experiment becomes a business.",
    caveat: "The program ended and ground epitaxy kept improving. Included for completeness."
  }
];

export const NAV: NavEntry[] = [
  { label: "Why Space", route: "why-space" },
  { label: "Evidence", route: "evidence" },
  {
    label: "Services", items: [
      { label: "MagRise", route: "magrise", d: "Ground screening · available now" },
      { label: "ADI-Lab", route: "adi-lab", d: "Orbital platform · ISS 2027" }
    ]
  },
  { label: "How It Works", route: "how-it-works" },
  { label: "Applications", route: "applications" },
  { label: "About", route: "about" }
];

export const ROUTE_TITLES: Record<Route, string> = {
  home: "ResearchSat | Microgravity CRO for Pharma, Biotech and Materials",
  "why-space": "Why Space? Five Physical Conditions You Can’t Hold on Earth | ResearchSat",
  evidence: "Microgravity Research Case Studies: NASA, ESA, JAXA and Industry | ResearchSat",
  roi: "The ROI of Microgravity Research: A Go/No-Go Framework | ResearchSat",
  magrise: "MagRise: Ground-Based Simulated Microgravity Screening | ResearchSat",
  "adi-lab": "ADI-Lab: Orbital Microgravity Experiments, Sub-orbital to ISS | ResearchSat",
  "how-it-works": "How a Microgravity Program Works: Stages and Go/No-Go Gates | ResearchSat",
  applications: "Microgravity Applications: Biologics, Small Molecules, Cells and Materials | ResearchSat",
  "first-mission": "Your First Space Research Mission: Start With a Question | ResearchSat",
  "flight-heritage": "Flight Heritage | ResearchSat",
  "adi-cellvoyage": "ADI-CellVoyage | ISS Research by ResearchSat",
  "cellvoyage-explorer": "CellVoyage 3D Microfluidic Chip Explorer | ResearchSat",
  about: "About ResearchSat | Microgravity CRO/CDMO, Adelaide",
  contact: "Contact ResearchSat | Book a Feasibility Call",
  faq: "Microgravity Research FAQ: Science, Cost, Data and Timelines | ResearchSat",
  references: "References and Claim Register | ResearchSat",
  privacy: "Privacy Policy | ResearchSat",
  terms: "Terms of Use | ResearchSat",
};

export const SITE = {
  name: "ResearchSat",
  legalName: "ResearchSat Pty Ltd",
  url: "https://researchsat.space",
  description:
    "Remove gravity as a variable in your process. Screen on the ground with MagRise, confirm in orbit with ADI-Lab, and leave with a go/no-go decision."
};

export const OFFICIAL_DOMAINS = [
  "https://researchsat.space",
  "https://researchsat.com.au",
  "https://researchsat.org",
  "https://researchsat.com"
] as const;

/** Company identity and contact details (sources: researchsat.space/contact, ABN Lookup). */
export const CONTACT = {
  legalName: "ResearchSat Pty Ltd",
  abn: "59 625 554 510",
  acn: "625 554 510",
  founded: "2018",
  email: "info@researchsat.space",
  linkedin: "https://www.linkedin.com/company/researchsat/",
  street: "9 Light Square",
  locality: "Adelaide SA 5000, Australia"
};
