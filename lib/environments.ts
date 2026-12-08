export type Environment = {
  id: string;
  num: string;
  title: string;
  earth: string;
  orbit: string;
  worth: string;
  ground: string;
  evidence: [label: string, caseId: string][];
  avail: string;
  availTbc?: boolean;
};

export const ENVIRONMENTS: Environment[] = [
  {
    id: "convection", num: "01", title: "No buoyancy-driven convection",
    earth: "As a crystal grows, the fluid next to it loses solute and becomes lighter. It rises, fresh solution flows in, and the crystal grows in uneven pulses. In a cooling metal, hot and cold melt churn and push growing crystals around.",
    orbit: "Without buoyancy, the depleted zone stays put. Growth is controlled by diffusion, which is slower and steadier.",
    worth: "More uniform crystals with fewer defects for structure work and formulation; clean benchmark data on how solidification fronts really advance, which casting and additive-manufacturing models need for calibration.",
    ground: "Gels, capillaries and magnetic damping reduce convection in small volumes. MagRise uses magnetic levitation to cut effective gravity in the sample. These help, but none remove convection fully across a whole sample.",
    evidence: [["JAXA protein crystals for drug design", "jaxa-hpgds"], ["ESA CETSOL alloy solidification", "esa-cetsol"], ["Merck pembrolizumab", "merck-pembrolizumab"]],
    avail: "MagRise (ground) and ADI-Lab (orbit)."
  },
  {
    id: "sedimentation", num: "02", title: "No sedimentation",
    earth: "Crystals, particles, droplets and cells sink. Big ones sink faster, so a sample sorts itself by size within minutes to hours. Shelf-life tests mix two effects at once: particles coarsening and particles settling.",
    orbit: "Everything stays where it formed. Particles grow while suspended, and you can watch slow ageing processes on their own.",
    worth: "Narrow particle-size distributions and lower-viscosity crystalline suspensions; true colloidal stability data for shelf life; even layers in thin-film assembly; cells that organise in 3D rather than flattening on the dish floor.",
    ground: "Stirring, rotating vessels and density matching. Each adds shear or chemistry of its own.",
    evidence: [["Merck pembrolizumab", "merck-pembrolizumab"], ["Procter & Gamble colloids", "pg-colloids"], ["LambdaVision artificial retina", "lambdavision"]],
    avail: "MagRise (ground) and ADI-Lab (orbit)."
  },
  {
    id: "containerless", num: "03", title: "No container needed",
    earth: "Molten metals and glasses must sit in a crucible. The wall reacts with the melt, adds impurities and triggers crystals to form early. Many high-temperature melts cannot be measured accurately at all.",
    orbit: "A small sample can float, held in place by gentle electromagnetic or acoustic forces, with nothing touching it.",
    worth: "Accurate thermophysical data (surface tension, viscosity, density) for liquid alloys, which feed casting, welding and additive-manufacturing simulations. Deep undercooling for studying how and when crystals start, and access to metastable phases.",
    ground: "Electromagnetic and electrostatic levitators on Earth work for short times and small samples, but the strong fields needed to fight gravity also stir the melt.",
    evidence: [["ESA ISS-EML and ThermoLab", "esa-eml"], ["Flawless Photonics ZBLAN fibre", "zblan-fibre"]],
    avail: "Through partner facilities.", availTbc: true
  },
  {
    id: "vacuum", num: "04", title: "Ultra-high vacuum at scale",
    earth: "The best molecular-beam epitaxy chambers reach base pressures around 10⁻¹² torr, but only after long bake-outs, in small volumes, with walls that keep outgassing.",
    orbit: "Ambient pressure in low Earth orbit is already very low. Behind a moving shield, pre-flight calculations predicted pressures as low as 10⁻¹⁴ torr, and NASA’s Wake Shield Facility reached about 10⁻¹⁰ torr in practice, limited by its own outgassing.",
    worth: "The honest case is not “lower than Earth” but “large and wall-free”: effectively unlimited pumping speed over a large area, which matters for thin-film growth and surface science at scale.",
    ground: "Excellent and cheaper for most work. This is a niche, long-horizon capability.",
    evidence: [["NASA Wake Shield Facility, 1994–1996", "wake-shield"]],
    avail: "Not offered today. Listed for completeness.", availTbc: true
  },
  {
    id: "unloading", num: "05", title: "Mechanical unloading",
    earth: "Bones, muscles and many cells are shaped by constant loading. Disease models for osteoporosis, muscle wasting and some cardiovascular changes take months to develop.",
    orbit: "Without loading, bone and muscle loss start within days, and cells change how they grow, divide and organise.",
    worth: "An accelerated, reversible model for testing treatments; 3D tissue formation without scaffolds; stem cells that may expand with less unwanted differentiation.",
    ground: "Hindlimb unloading in animals, random positioning machines and clinostats. Useful, but each adds its own artefacts, and results should be checked in real microgravity.",
    evidence: [["Amgen bone antibodies", "amgen-bone"], ["iPSC-derived cardiomyocytes on the ISS", "stem-cells"], ["Cancer spheroid research", "stem-cells"]],
    avail: "ADI-Lab (orbit); random positioning on the ground.", availTbc: true
  }
];
