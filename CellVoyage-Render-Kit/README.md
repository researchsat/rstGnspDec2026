# CellVoyage | ResearchSat

Open **CellVoyage-Explorer.html** in a browser with WebGL 2. The viewer runs offline. It opens on CV-Tissue3D. The thumbnail strip selects any of the seven slides. Without WebGL 2 the file switches to a still-image viewer.

## Inspect a model

- Select an on-screen label, a feature in the Inspector or a part of the model to focus on it. **Overview** returns to the whole chip.
- Drag to rotate, use the scroll wheel or pinch to zoom, and right-drag or use two fingers to pan.
- Select **Top** for the plan view. **Explode** separates the assembly. In **Layers**, adjust the separation or hide individual parts.
- The playback button pauses motion. Select the speed to cycle through 0.25×, 0.5×, 1×, 1.5× and 2×. The multiple applies to the animation only. Reduced-motion preferences start playback paused.
- **Export PNG** saves the current camera view without labels, with 2,560 pixels on the longer edge.
- Use the arrow keys to switch chips, Space for playback, E to separate layers, R to reframe and Escape to leave a close-up or expanded view.

## Included images

The Assembled and Exploded folders each contain seven 2,560 × 1,536 PNGs. The sequence follows the design report.

| Index | Model | Visual cue |
| --- | --- | --- |
| 01 | CV-Adherent | Split feeds and surface chambers |
| 02 | CV-Tissue3D | Side flow, posts and tissue sites |
| 03 | CV-Endpoint | A repeating single displacement front |
| 04 | CV-Immune | Inlet junctions and chevron barriers |
| 05 | CV-Perfusion | Serpentine inlet and a transparent trap |
| 06 | CV-Multiculture | Paired channels, a membrane and stretch cavities |
| 07 | CV-Protein | Six capillaries with spreading colour fronts |

## Interpreting the scenes

The reference slide is 75 × 25 mm. Nominal values come from the supplied CellVoyage Parametric Microfluidic Design Research Report, sections 2.1–2.7, with project scope from the 18 December 2026 CEO strategy brief. The scenes use schematic routing and enlarged details. Fittings, layer thickness, colours, pillar counts and biological shapes are visual interpretations. Perfusion and Multiculture each show a representative circuit. The six Protein paths are drawn as three pairs.

White tracers indicate direction in flowing sections. In the Protein model, the moving points and blended colours illustrate diffusion. The animation uses display time and has no calibrated relationship to transport rates, biological outcomes or crystal growth. These concepts have no CFD, fabrication or flight validation.

## Editable Three.js source

The Source directory contains the scene builders, custom glass shaders, feature descriptions, interaction code, styles, embedded image resources and licence notices. To rebuild with Node.js 22, open a terminal in Source and run the following commands.

```sh
npm install
npm run build
```

Open the resulting dist/CellVoyage-Explorer.html. Rebuilds use the supplied thumbnails and fallback images. If the geometry changes, replace those JPEGs as well. The working viewer supplied at the top level needs no installation.
