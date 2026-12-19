export type ChipLayerKey =
  | "base"
  | "wafer"
  | "core"
  | "film"
  | "upper"
  | "cover"
  | "ports"
  | "dome";

export type ExplorerViewMode = "angled" | "top";

export const SPEED_STEPS = [0.25, 0.5, 1, 1.5, 2] as const;

export type ChipPin = {
  label: string;
  x: number;
  z: number;
  description: string;
  factLabel: string;
  factValue: string;
  layer: ChipLayerKey;
};

export type ChipDef = {
  index: number;
  id: string;
  name: string;
  subtitle: string;
  type: string;
  detail: string;
  legend: [string, string];
  colours: [string, string];
  specs: [string, string][];
  pins: ChipPin[];
  thumb: string;
  still: string;
  motionLabel: "Flow" | "Exchange" | "Diffusion";
};

function makeChipDef(
  index: number,
  raw: {
    id: string;
    name: string;
    subtitle: string;
    type: string;
    detail: string;
    legend: [string, string];
    colours: [string, string];
    specs: [string, string][];
    pins: [string, number, number, string, string, string, ChipLayerKey?][];
  }
): ChipDef {
  return {
    index,
    ...raw,
    pins: raw.pins.map(([label, x, z, description, factLabel, factValue, layer]) => ({
      label,
      x,
      z,
      description,
      factLabel,
      factValue,
      layer: layer ?? "core"
    })),
    thumb: `/images/cellvoyage/thumbs/${index}.jpg`,
    still: `/images/cellvoyage/stills/${index}.jpg`,
    motionLabel: index === 6 ? "Diffusion" : index === 2 ? "Exchange" : "Flow"
  };
}

// Nominal reference values from the supplied CellVoyage design brief, sections 2.1–2.7.
// These describe the concept. They do not measure the display mesh.
export const CHIPS: ChipDef[] = [
  makeChipDef(0, {
    id: "Adherent",
    name: "Adherent",
    subtitle: "Surface culture",
    type: "Parallel flow",
    detail:
      "Three shallow chambers spread the incoming stream across a flat culture surface. The branches at each end show how a single inlet can serve a wider bed.",
    legend: ["Feed path", "Surface layer"],
    colours: ["#37dffe", "#ffc26a"],
    specs: [
      ["Chambers", "3 independent"],
      ["Bed length × width", "25 × 6 mm"],
      ["Chamber height", "0.67 mm"],
      ["Volume per chamber", "≈100 µL"]
    ],
    pins: [
      [
        "Inlet tree",
        -18,
        0,
        "One feed divides into four branches. The branches open into the shallow bed at different points across its width.",
        "Diffuser half-angle",
        "20°"
      ],
      [
        "Culture surface",
        0,
        -7.45,
        "Amber islands represent cells attached to the glass floor. The luminous traces pass over them through the shallow liquid layer.",
        "Surface area",
        "150 mm² per bed"
      ],
      [
        "Outlet tree",
        18,
        7.45,
        "The branches rejoin at the outlet of each chamber. The three outlet paths stay separate across the slide.",
        "Fluid paths",
        "3 isolated returns"
      ],
      [
        "Docking port",
        32.5,
        -7.45,
        "A collar marks the interface between the glass cover and the external fluid line. The bore and seals are enlarged to show the joint.",
        "Position",
        "Cover glass",
        "ports"
      ]
    ]
  }),
  makeChipDef(1, {
    id: "Tissue3D",
    name: "Tissue3D",
    subtitle: "3D tissue retention",
    type: "Lateral flow",
    detail:
      "Two side channels carry fluid past a central gel lane. Rows of glass pillars mark its edges, keeping the tissue sites apart from the main streams.",
    legend: ["Side channels", "Tissue sites"],
    colours: ["#46e8ff", "#ffab73"],
    specs: [
      ["Circuits", "3 independent"],
      ["Active length", "18 mm"],
      ["Gel lane width", "2.4 mm"],
      ["Nominal volume", "≈151 µL / circuit"]
    ],
    pins: [
      [
        "Inlet split",
        -17.5,
        0,
        "The inlet divides around the gel lane. Follow the two cyan streams along opposite sides of the central tissue sites.",
        "Side channels",
        "2 × 1.8 mm"
      ],
      [
        "Microwells",
        0,
        -7.45,
        "Each amber cluster marks a recessed site in the gel. The clusters are enlarged to show where the spheroids sit relative to the two side channels.",
        "Well diameter",
        "500 µm"
      ],
      [
        "Pillar array",
        3.9,
        6.25,
        "These repeated glass posts form an open boundary between the gel and the side channels. The gaps allow exchange along the length of the lane.",
        "Nominal gap",
        "100 µm"
      ],
      [
        "Outlet",
        32.5,
        0,
        "The two side streams rejoin before reaching the outlet. Each of the three circuits has its own return port.",
        "Return paths",
        "3 independent",
        "ports"
      ]
    ]
  }),
  makeChipDef(2, {
    id: "Endpoint",
    name: "Endpoint",
    subtitle: "Timed preservation",
    type: "Displacement",
    detail:
      "One fluid displaces another in each tapered chamber. The moving colour boundary repeats so you can follow the exchange.",
    legend: ["Incoming fluid", "Existing fluid"],
    colours: ["#ffae6d", "#4fdde6"],
    specs: [
      ["Chambers", "3 independent"],
      ["Length × max. width", "22 × 6.8 mm"],
      ["Chamber height", "0.85 mm"],
      ["Nominal volume", "≈100 µL / chamber"]
    ],
    pins: [
      [
        "Reservoir",
        -30,
        0,
        "The amber inlet pocket represents the connection to a dedicated reservoir. Its drawn size does not represent the full storage volume.",
        "Reservoir allocation",
        "3.5 × chamber volume"
      ],
      [
        "Resistor",
        -21,
        -7.45,
        "A folded path fits extra channel length upstream of each chamber. The narrow section at its exit represents the capillary valve.",
        "Valve neck",
        "0.25 mm"
      ],
      [
        "Exchange front",
        1,
        7.45,
        "The narrow light band tracks the idealised boundary between two liquids. Actual mixing and residual pockets are not resolved here.",
        "View",
        "Looped single exchange"
      ],
      [
        "Outlet",
        32.5,
        0,
        "The tapered exit leads to an individual waste connection. Each chamber has its own collection path.",
        "Waste paths",
        "3 independent",
        "ports"
      ]
    ]
  }),
  makeChipDef(3, {
    id: "Immune",
    name: "Immune",
    subtitle: "Suspension retention",
    type: "Filtration",
    detail:
      "A pair of inlet branches meets before each suspension chamber. Liquid passes the chevron barriers towards the outlet while the illustrated cells stay upstream.",
    legend: ["Liquid path", "Retained cells"],
    colours: ["#50e7df", "#fa9aba"],
    specs: [
      ["Chambers", "3 independent"],
      ["Length × width", "18 × 5 mm"],
      ["Chamber height", "0.9 mm"],
      ["Volume per chamber", "≈81 µL"]
    ],
    pins: [
      [
        "Y-junction",
        -20,
        0,
        "Separate inlet branches converge into a common path within each circuit. Colour identifies the two incoming streams.",
        "Layout",
        "2 inlets per circuit"
      ],
      [
        "Suspension bed",
        -2,
        -7.45,
        "The pink spheres indicate suspended cells. Their small oscillations help distinguish them from the faster moving fluid tracers.",
        "Illustration",
        "Cells enlarged"
      ],
      [
        "Chevron weirs",
        5.4,
        7.45,
        "The repeated V-shaped barriers span the chamber. The posts and gaps are enlarged so the arrangement remains visible from above.",
        "Nominal gap",
        "2.5 µm"
      ],
      [
        "Filtrate outlet",
        32.5,
        0,
        "The downstream line carries the illustrated filtrate to its own collection port. The view does not predict retention efficiency.",
        "Flow path",
        "Downstream of weirs",
        "ports"
      ]
    ]
  }),
  makeChipDef(4, {
    id: "Perfusion",
    name: "Perfusion",
    subtitle: "Vascular perfusion",
    type: "Continuous flow",
    detail:
      "A serpentine inlet feeds the bubble trap and the straight vascular channel. An external return line completes this circuit.",
    legend: ["Liquid path", "Gas pockets"],
    colours: ["#56edcd", "#e8f7ff"],
    specs: [
      ["View", "1 circuit"],
      ["Vascular channel", "30 × 1.5 mm"],
      ["Channel height", "0.25 mm"],
      ["Channel volume", "≈11.3 µL"]
    ],
    pins: [
      [
        "Damper",
        -22,
        1,
        "The long folded inlet precedes the dome. Its role in the concept is to smooth pump pulses before fluid reaches the straight channel.",
        "Geometry",
        "Serpentine inlet"
      ],
      [
        "Bubble trap",
        -8.2,
        0,
        "The transparent dome exposes a partition and a vent cap. The gas markers collect by the partition to illustrate capture without relying on buoyant rise.",
        "Dome Ø × height",
        "6 × 4.5 mm",
        "dome"
      ],
      [
        "Vascular channel",
        10.5,
        0,
        "The long central ribbon is the observation region. Tracers indicate the direction of travel along the lining, without estimating wall shear.",
        "Channel length",
        "30 mm"
      ],
      [
        "Return port",
        32.5,
        0,
        "The exit is the connection to external recirculation hardware. A pump and tubing would complete the circuit off the chip.",
        "Connection",
        "Off-slide return",
        "ports"
      ]
    ]
  }),
  makeChipDef(5, {
    id: "Multiculture",
    name: "Multiculture",
    subtitle: "Dual-channel barrier",
    type: "Paired flow",
    detail:
      "An upper channel and a lower channel overlap across a porous film. Side cavities illustrate cyclic stretching. Switch to the exploded view to see both paths.",
    legend: ["Apical channel", "Basal channel"],
    colours: ["#56e5fa", "#ff987f"],
    specs: [
      ["Configuration", "2 stacked channels"],
      ["Overlap length", "18 mm"],
      ["Membrane thickness", "20 µm"],
      ["Volume per channel", "≈2.9 µL"]
    ],
    pins: [
      [
        "Apical line",
        -20,
        -5.5,
        "The upper cyan line crosses the top of the membrane. It has its own inlet and outlet, separate from the lower orange line.",
        "Nominal section",
        "0.8 × 0.2 mm",
        "upper"
      ],
      [
        "Porous film",
        0,
        0,
        "The film sits between the overlapping channels. Open the layers to see its position. The illustrated pores and film thickness are enlarged.",
        "Pore diameter",
        "7 µm",
        "film"
      ],
      [
        "Stretch cavity",
        6,
        -3.2,
        "Two flanking cavities move beside the central barrier. The animation exaggerates this displacement to make the cycle visible.",
        "Arrangement",
        "2 side cavities"
      ],
      [
        "Basal line",
        20,
        5.5,
        "The orange path crosses beneath the membrane and then separates from the upper path on its way to a dedicated exit.",
        "Nominal section",
        "0.8 × 0.2 mm"
      ]
    ]
  }),
  makeChipDef(6, {
    id: "Protein",
    name: "Protein",
    subtitle: "Counter-diffusion",
    type: "Diffusion",
    detail:
      "Six capillaries link paired loading branches to separate reservoirs. Colour fronts spread towards each other by diffusion.",
    legend: ["Protein side", "Precipitant side"],
    colours: ["#60dcfb", "#c1a0ff"],
    specs: [
      ["Capillaries", "6 in 3 pairs"],
      ["Length", "35 mm"],
      ["Nominal section", "0.25 × 0.25 mm"],
      ["Volume per capillary", "≈2.2 µL"]
    ],
    pins: [
      [
        "Loading tree",
        -23,
        0,
        "Three separate loading branches each serve two capillaries. The paired layout is an interpretation of the brief’s six-channel array.",
        "Arrangement",
        "3 pairs"
      ],
      [
        "Gel gate",
        0,
        -5.4,
        "A short section in the middle of each capillary marks the interface. The cool and violet colours show opposite sides of this gate.",
        "Gate length",
        "4 mm"
      ],
      [
        "Crystal sites",
        8.4,
        5.4,
        "Faceted shapes show possible crystal locations. The loop illustrates a changing diffusion field and does not predict nucleation or growth.",
        "Scale",
        "Crystals enlarged"
      ],
      [
        "Reservoir",
        30,
        -1.8,
        "Each capillary ends in a separate violet reservoir. The two copper-coloured edge rails represent thermal control hardware.",
        "Volume per reservoir",
        "15 µL"
      ]
    ]
  })
];

export type LayerRow = {
  keys: ChipLayerKey[];
  title: string;
  description: string;
};

export function getLayerRows(chipIndex: number): LayerRow[] {
  return [
    {
      keys: chipIndex === 4 ? ["ports", "dome"] : ["ports"],
      title: chipIndex === 4 ? "Fittings and dome" : "Fittings",
      description: "Docking collars and seals"
    },
    {
      keys: ["cover"],
      title: "Cover glass",
      description: "Port openings and etched markings"
    },
    ...(chipIndex === 5
      ? [
          { keys: ["upper"] as ChipLayerKey[], title: "Apical channel", description: "Upper fluid path" },
          { keys: ["film"] as ChipLayerKey[], title: "Porous membrane", description: "Barrier between channels" }
        ]
      : []),
    {
      keys: ["core"],
      title: chipIndex === 5 ? "Basal channel and cavities" : "Fluid circuit",
      description: chipIndex === 6 ? "Capillaries, gates and reservoirs" : "Channels and internal features"
    },
    {
      keys: ["wafer"],
      title: "Middle glass",
      description: "Patterned central layer"
    },
    {
      keys: ["base"],
      title: "Base glass",
      description: "Optical substrate"
    }
  ];
}
