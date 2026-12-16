// Interactive Global Program, Facility & Flight-Regime Map
// Combines an equirectangular vector world map with orbital/testbed trajectory arcs and per-node summaries.

import { MAP_NODES } from "./graph-data.js";

const esc = (s) =>
  String(s ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

// Clean equirectangular landmass silhouettes (viewBox 0 0 1000 500: lon [-180..180], lat [90..-90])
const CONTINENT_PATHS = [
  // North America + Central America
  "M 52 72 L 125 56 L 208 58 L 288 76 L 326 112 L 295 148 L 270 182 L 245 208 L 224 226 L 200 202 L 180 176 L 156 146 L 118 118 L 72 106 Z",
  // Greenland
  "M 340 24 L 418 22 L 435 55 L 385 78 L 348 64 Z",
  // South America
  "M 252 232 L 315 245 L 385 278 L 368 338 L 322 405 L 298 446 L 278 430 L 266 360 L 245 288 Z",
  // Europe (incl. Scandinavia)
  "M 468 128 L 486 92 L 512 64 L 555 58 L 578 88 L 568 124 L 542 138 L 502 142 L 474 140 Z",
  // UK & Ireland
  "M 464 96 L 482 94 L 480 118 L 462 116 Z",
  // Africa
  "M 468 156 L 545 152 L 594 185 L 622 228 L 588 300 L 554 358 L 518 352 L 496 296 L 465 245 L 448 198 Z",
  // Madagascar
  "M 608 296 L 622 292 L 616 332 L 602 328 Z",
  // Asia
  "M 568 62 L 690 54 L 828 62 L 912 84 L 892 126 L 856 164 L 822 198 L 765 218 L 718 232 L 682 204 L 635 206 L 595 178 L 575 135 Z",
  // Japan
  "M 874 128 L 892 122 L 896 154 L 876 162 Z",
  // Maritime SE Asia
  "M 764 236 L 818 240 L 845 268 L 792 272 L 758 258 Z",
  // Australia
  "M 812 308 L 888 296 L 932 328 L 918 378 L 866 382 L 818 358 Z",
  // New Zealand
  "M 952 368 L 972 362 L 966 398 L 946 394 Z"
];

const REGION_VIEWS = {
  global: { x: 0, y: 0, w: 1000, h: 500, label: "Global" },
  "north-america": { x: 85, y: 55, w: 310, h: 205, label: "North America" },
  europe: { x: 430, y: 45, w: 205, h: 145, label: "Europe" },
  "asia-pacific": { x: 675, y: 65, w: 320, h: 350, label: "Asia-Pacific & Australia" }
};

export function initProgramMap({
  mapHostEl,
  summaryEl,
  nodeListEl,
  onJumpToKG,
  onJumpTo3D,
  onOpenMission
}) {
  const statusColors = {
    orbital: "#5EBDB9",
    suborbital: "#FF9F43",
    parabolic: "#FF9F43",
    unflown: "#FF5A64",
    ground: "#94A3B8"
  };

  const state = {
    region: "global",
    statusFilter: "all",
    selectedId: "map-esa-europe"
  };

  const SVG_NS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(SVG_NS, "svg");
  svg.setAttribute("viewBox", "0 0 1000 500");
  svg.setAttribute("class", "program-map-svg");
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", "Interactive world map of in-space metal manufacturing facilities, launch corridors, and orbital regimes");

  // Orbital/Regime Top Band
  const regimeBand = document.createElementNS(SVG_NS, "g");
  regimeBand.innerHTML = `
    <rect x="0" y="0" width="1000" height="58" class="map-regime-band"></rect>
    <line x1="0" y1="58" x2="1000" y2="58" class="map-regime-border"></line>
    <text x="16" y="20" class="map-regime-label">ORBITAL &amp; SUBORBITAL FLIGHT REGIMES (ISS ~408 km · FREE-FLYER 510–550 km · SOUNDING ROCKET 120–250 km)</text>
    <line x1="16" y1="36" x2="984" y2="36" class="map-orbit-track"></line>
  `;
  svg.appendChild(regimeBand);

  // Graticule
  const gridG = document.createElementNS(SVG_NS, "g");
  for (let lon = 100; lon < 1000; lon += 100) {
    const l = document.createElementNS(SVG_NS, "line");
    l.setAttribute("x1", lon);
    l.setAttribute("y1", 58);
    l.setAttribute("x2", lon);
    l.setAttribute("y2", 500);
    l.setAttribute("class", "map-grid-line");
    gridG.appendChild(l);
  }
  for (let lat = 125; lat < 500; lat += 62.5) {
    const l = document.createElementNS(SVG_NS, "line");
    l.setAttribute("x1", 0);
    l.setAttribute("y1", lat);
    l.setAttribute("x2", 1000);
    l.setAttribute("y2", lat);
    l.setAttribute("class", "map-grid-line");
    gridG.appendChild(l);
  }
  svg.appendChild(gridG);

  // Landmasses
  const landG = document.createElementNS(SVG_NS, "g");
  CONTINENT_PATHS.forEach((d) => {
    const p = document.createElementNS(SVG_NS, "path");
    p.setAttribute("d", d);
    p.setAttribute("class", "map-continent");
    landG.appendChild(p);
  });
  svg.appendChild(landG);

  const arcsG = document.createElementNS(SVG_NS, "g");
  const markersG = document.createElementNS(SVG_NS, "g");
  svg.appendChild(arcsG);
  svg.appendChild(markersG);

  mapHostEl.innerHTML = "";
  mapHostEl.appendChild(svg);

  // Render markers & trajectory arcs
  const markerRefs = MAP_NODES.map((m) => {
    const col = statusColors[m.status] || "#5EBDB9";

    // Curved arc up to orbital/regime band
    const arc = document.createElementNS(SVG_NS, "path");
    const ctrlX = (m.x + (m.x > 500 ? m.x - 45 : m.x + 45)) / 2;
    const ctrlY = Math.min(m.y, m.regimeY) - 18;
    arc.setAttribute("d", `M ${m.x} ${m.y} Q ${ctrlX} ${ctrlY} ${m.x} ${m.regimeY}`);
    arc.setAttribute("class", "map-arc");
    arc.setAttribute("stroke", col);
    arcsG.appendChild(arc);

    // Regime endpoint dot
    const orbDot = document.createElementNS(SVG_NS, "circle");
    orbDot.setAttribute("cx", m.x);
    orbDot.setAttribute("cy", m.regimeY);
    orbDot.setAttribute("r", 4.5);
    orbDot.setAttribute("fill", col);
    orbDot.setAttribute("class", "map-orb-dot");
    arcsG.appendChild(orbDot);

    // Map marker group
    const g = document.createElementNS(SVG_NS, "g");
    g.setAttribute("transform", `translate(${m.x}, ${m.y})`);
    g.setAttribute("class", "map-marker");
    g.setAttribute("tabindex", "0");
    g.setAttribute("role", "button");
    g.setAttribute("aria-label", `${m.title} — ${m.countryLabel}`);

    const pulse = document.createElementNS(SVG_NS, "circle");
    pulse.setAttribute("r", 14);
    pulse.setAttribute("stroke", col);
    pulse.setAttribute("class", "map-marker-ring");

    const dot = document.createElementNS(SVG_NS, "circle");
    dot.setAttribute("r", 7);
    dot.setAttribute("fill", col);
    dot.setAttribute("class", "map-marker-core");

    const label = document.createElementNS(SVG_NS, "text");
    label.setAttribute("y", m.y > 320 ? -14 : 20);
    label.setAttribute("text-anchor", "middle");
    label.setAttribute("class", "map-marker-label");
    label.textContent = m.title.split("(")[0].split("/")[0].trim();

    g.appendChild(pulse);
    g.appendChild(dot);
    g.appendChild(label);
    markersG.appendChild(g);

    const activate = () => selectMapNode(m.id);
    g.addEventListener("click", activate);
    g.addEventListener("keydown", (ev) => {
      if (ev.key === "Enter" || ev.key === " ") {
        ev.preventDefault();
        activate();
      }
    });

    return { node: m, g, arc, orbDot };
  });

  // Render accessible quick-list chips beneath/beside map
  function renderNodeSelectorList() {
    nodeListEl.innerHTML = MAP_NODES.map((m) => {
      const hidden =
        state.statusFilter !== "all" &&
        !(
          state.statusFilter === m.status ||
          (state.statusFilter === "suborbital" && m.status === "parabolic")
        );
      return `
        <button type="button" class="map-chip ${m.id === state.selectedId ? "is-active" : ""}" data-map-id="${esc(m.id)}" ${hidden ? "hidden" : ""}>
          <span class="dot ${esc(m.status === "parabolic" ? "suborbital" : m.status)}"></span>
          <span>${esc(m.title)}</span>
        </button>`;
    }).join("");

    nodeListEl.querySelectorAll(".map-chip").forEach((btn) => {
      btn.addEventListener("click", () => selectMapNode(btn.dataset.mapId));
    });
  }

  function renderSummary(nodeId) {
    const m = MAP_NODES.find((x) => x.id === nodeId) || MAP_NODES[0];
    if (!m) return;

    summaryEl.innerHTML = `
      <div class="map-sum-head">
        <div>
          <span class="mono-eyebrow">${esc(m.countryLabel)}</span>
          <h3>${esc(m.title)}</h3>
        </div>
        <div class="source-chips">
          ${m.evidence.map((ev) => `<span class="ev-badge ev-${esc(ev)}">[${esc(ev)}]</span>`).join(" ")}
        </div>
      </div>

      <div class="map-regime-pill">
        <span class="dot ${esc(m.status === "parabolic" ? "suborbital" : m.status)}"></span>
        <span>${esc(m.regimeBand)}</span>
      </div>

      <p class="map-sum-body">${esc(m.summary)}</p>

      <ul class="map-sum-highlights">
        ${m.highlights.map((h) => `<li>${esc(h)}</li>`).join("")}
      </ul>

      <div class="kg-ins-actions">
        ${m.kgNodeId ? `<button type="button" class="ctrl-btn small" data-action="kg" data-kg="${esc(m.kgNodeId)}">Inspect in Knowledge Graph</button>` : ""}
        ${m.missionId ? `<button type="button" class="ctrl-btn small" data-action="3d" data-mission="${esc(m.missionId)}">Show in 3D Globe</button>` : ""}
        ${m.missionId ? `<button type="button" class="ctrl-btn small" data-action="record" data-mission="${esc(m.missionId)}">Full Activity Record</button>` : ""}
      </div>

      <div class="source-chips" style="margin-top:0.55rem;">
        ${m.sources.map((s) => `<a class="ev-badge ev-${esc(s.tag)}" href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">[${esc(s.tag)}] ${esc(s.label)}</a>`).join(" ")}
      </div>
    `;

    summaryEl.querySelector('[data-action="kg"]')?.addEventListener("click", (e) => {
      onJumpToKG?.(e.currentTarget.dataset.kg);
    });
    summaryEl.querySelector('[data-action="3d"]')?.addEventListener("click", (e) => {
      onJumpTo3D?.(e.currentTarget.dataset.mission);
    });
    summaryEl.querySelector('[data-action="record"]')?.addEventListener("click", (e) => {
      onOpenMission?.(e.currentTarget.dataset.mission);
    });
  }

  function updateMapVisuals() {
    markerRefs.forEach(({ node, g, arc, orbDot }) => {
      const isSelected = node.id === state.selectedId;
      const statusOk =
        state.statusFilter === "all" ||
        state.statusFilter === node.status ||
        (state.statusFilter === "suborbital" && node.status === "parabolic");
      g.classList.toggle("is-selected", isSelected);
      g.classList.toggle("is-hidden", !statusOk);
      arc.classList.toggle("is-selected", isSelected && statusOk);
      arc.classList.toggle("is-hidden", !statusOk);
      orbDot.classList.toggle("is-hidden", !statusOk);
      g.setAttribute("aria-pressed", String(isSelected));
    });
    renderNodeSelectorList();
  }

  function selectMapNode(id) {
    state.selectedId = id;
    updateMapVisuals();
    renderSummary(id);
  }

  function setRegion(regionKey) {
    state.region = regionKey;
    const v = REGION_VIEWS[regionKey] || REGION_VIEWS.global;
    svg.setAttribute("viewBox", `${v.x} ${v.y} ${v.w} ${v.h}`);
  }

  function setStatusFilter(status) {
    state.statusFilter = status;
    updateMapVisuals();
  }

  selectMapNode(state.selectedId);

  return {
    selectMapNode,
    selectByMissionId: (missionId) => {
      const found = MAP_NODES.find((m) => m.missionId === missionId);
      if (found) selectMapNode(found.id);
    },
    setRegion,
    setStatusFilter
  };
}
