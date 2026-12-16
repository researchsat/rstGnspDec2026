// Interactive Knowledge Graph (Causal Lanes + Force-Directed Network)
// Includes neighborhood isolation, guided story tours, drag-to-pin, zoom/pan, and rich node summaries.

import { KG_CATEGORIES, KG_NODES, KG_EDGES, KG_TOURS } from "./graph-data.js";

const esc = (s) =>
  String(s ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

export function initKnowledgeGraph({
  hostEl,
  inspectorEl,
  toursEl,
  filtersEl,
  onJumpToMap,
  onJumpTo3D
}) {
  const catColors = {
    mission: "#5EBDB9",
    process: "#FFAA44",
    alloy: "#60A5FA",
    physics: "#C084FC",
    gap: "#FF6B74",
    standard: "#34D399"
  };

  const state = {
    layout: "lanes", // 'lanes' | 'force'
    activeCategory: "all",
    activeTourId: null,
    selectedNodeId: "n-gap-porosity",
    hoveredNodeId: null,
    searchQuery: "",
    zoom: 1,
    panX: 0,
    panY: 0
  };

  const W = 920;
  const H = 560;

  // Initialize node coordinates
  const nodes = KG_NODES.map((n, i) => ({
    ...n,
    x: 110 + n.lane * 175,
    y: 90 + (i % 6) * 75,
    vx: 0,
    vy: 0,
    pinned: false
  }));
  const nodeById = new Map(nodes.map((n) => [n.id, n]));

  // Compute deterministic Causal Lanes positions
  function computeLanePositions() {
    const byLane = new Map();
    nodes.forEach((n) => {
      if (!byLane.has(n.lane)) byLane.set(n.lane, []);
      byLane.get(n.lane).push(n);
    });
    const laneCount = 5;
    const marginX = 105;
    const spanX = W - marginX * 2;
    for (let lane = 0; lane < laneCount; lane++) {
      const list = byLane.get(lane) || [];
      const x = marginX + (lane / (laneCount - 1)) * spanX;
      const topPad = 68;
      const availH = H - topPad - 52;
      list.forEach((n, idx) => {
        n.laneX = x;
        n.laneY = list.length === 1 ? H / 2 : topPad + (idx / (list.length - 1)) * availH;
        if (state.layout === "lanes") {
          n.x = n.laneX;
          n.y = n.laneY;
        }
      });
    }
  }
  computeLanePositions();

  // Adjacency helpers
  const neighborsOf = new Map();
  nodes.forEach((n) => neighborsOf.set(n.id, new Set()));
  KG_EDGES.forEach((e) => {
    neighborsOf.get(e.source)?.add(e.target);
    neighborsOf.get(e.target)?.add(e.source);
  });

  // Render filter pills
  filtersEl.innerHTML = `
    <button type="button" class="kg-pill is-active" data-cat="all" aria-pressed="true">All (${nodes.length})</button>
    ${KG_CATEGORIES.map(
      (c) => `
      <button type="button" class="kg-pill" data-cat="${esc(c.id)}" aria-pressed="false">
        <span class="kg-dot" style="background:${catColors[c.id]}"></span>${esc(c.label)}
      </button>`
    ).join("")}
  `;

  // Render guided story tours
  toursEl.innerHTML = KG_TOURS.map(
    (t) => `
    <button type="button" class="tour-btn" data-tour="${esc(t.id)}" aria-pressed="false" title="${esc(t.desc)}">
      ${esc(t.label)}
    </button>`
  ).join("");

  // Build SVG DOM
  const SVG_NS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(SVG_NS, "svg");
  svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
  svg.setAttribute("class", "kg-svg");
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", "Interactive knowledge graph of in-space metal manufacturing missions, processes, physics, gaps, and standards");

  const defs = document.createElementNS(SVG_NS, "defs");
  defs.innerHTML = `
    <marker id="kg-arrow" viewBox="0 0 10 10" refX="18" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor" opacity="0.65"></path>
    </marker>
    <marker id="kg-arrow-active" viewBox="0 0 10 10" refX="18" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#5EBDB9"></path>
    </marker>
  `;
  svg.appendChild(defs);

  const viewportG = document.createElementNS(SVG_NS, "g");
  svg.appendChild(viewportG);

  // Lane headers (visible in lanes mode)
  const laneHeadersG = document.createElementNS(SVG_NS, "g");
  const laneTitles = ["01 · MISSIONS", "02 · PROCESSES", "03 · ALLOYS & PHYSICS", "04 · GAPS & CONFLICTS", "05 · STANDARDS & BUYERS"];
  laneTitles.forEach((title, idx) => {
    const x = 105 + (idx / 4) * (W - 210);
    const txt = document.createElementNS(SVG_NS, "text");
    txt.setAttribute("x", x);
    txt.setAttribute("y", 26);
    txt.setAttribute("text-anchor", "middle");
    txt.setAttribute("class", "kg-lane-label");
    txt.textContent = title;
    laneHeadersG.appendChild(txt);
  });
  viewportG.appendChild(laneHeadersG);

  const edgesG = document.createElementNS(SVG_NS, "g");
  const nodesG = document.createElementNS(SVG_NS, "g");
  viewportG.appendChild(edgesG);
  viewportG.appendChild(nodesG);

  hostEl.innerHTML = "";
  hostEl.appendChild(svg);

  // Create edge SVG elements
  const edgeEls = KG_EDGES.map((e) => {
    const g = document.createElementNS(SVG_NS, "g");
    g.setAttribute("class", "kg-edge-group");
    const path = document.createElementNS(SVG_NS, "path");
    path.setAttribute("class", "kg-edge");
    path.setAttribute("marker-end", "url(#kg-arrow)");
    const label = document.createElementNS(SVG_NS, "text");
    label.setAttribute("class", "kg-edge-label");
    label.textContent = e.label;
    g.appendChild(path);
    g.appendChild(label);
    edgesG.appendChild(g);
    return { edge: e, g, path, label };
  });

  // Create node SVG elements
  const nodeEls = nodes.map((n) => {
    const g = document.createElementNS(SVG_NS, "g");
    g.setAttribute("class", "kg-node");
    g.setAttribute("tabindex", "0");
    g.setAttribute("role", "button");
    g.setAttribute("aria-label", `${n.label}: ${n.summary}`);

    const ring = document.createElementNS(SVG_NS, "circle");
    ring.setAttribute("r", 19);
    ring.setAttribute("class", "kg-node-ring");
    ring.setAttribute("stroke", catColors[n.category]);

    const circle = document.createElementNS(SVG_NS, "circle");
    circle.setAttribute("r", 13);
    circle.setAttribute("class", "kg-node-core");
    circle.setAttribute("fill", catColors[n.category]);

    const label = document.createElementNS(SVG_NS, "text");
    label.setAttribute("y", 27);
    label.setAttribute("text-anchor", "middle");
    label.setAttribute("class", "kg-node-label");
    label.textContent = n.label;

    g.appendChild(ring);
    g.appendChild(circle);
    g.appendChild(label);
    nodesG.appendChild(g);

    // Drag & click interactions
    let dragStart = null;
    let dragged = false;

    g.addEventListener("pointerdown", (ev) => {
      ev.stopPropagation();
      dragged = false;
      dragStart = { x: ev.clientX, y: ev.clientY, nx: n.x, ny: n.y };
      g.setPointerCapture(ev.pointerId);
    });

    g.addEventListener("pointermove", (ev) => {
      if (!dragStart) return;
      const dx = (ev.clientX - dragStart.x) / state.zoom;
      const dy = (ev.clientY - dragStart.y) / state.zoom;
      if (Math.hypot(dx, dy) > 4) dragged = true;
      n.x = Math.max(45, Math.min(W - 45, dragStart.nx + dx));
      n.y = Math.max(40, Math.min(H - 40, dragStart.ny + dy));
      n.pinned = true;
      renderPositions();
    });

    g.addEventListener("pointerup", (ev) => {
      if (!dragStart) return;
      g.releasePointerCapture(ev.pointerId);
      dragStart = null;
      if (!dragged) selectNode(n.id);
    });

    g.addEventListener("keydown", (ev) => {
      if (ev.key === "Enter" || ev.key === " ") {
        ev.preventDefault();
        selectNode(n.id);
      }
    });

    g.addEventListener("mouseenter", () => {
      state.hoveredNodeId = n.id;
      updateVisualStates();
    });
    g.addEventListener("mouseleave", () => {
      state.hoveredNodeId = null;
      updateVisualStates();
    });

    return { node: n, g, circle, ring, label };
  });

  // Panning on SVG background
  let panStart = null;
  svg.addEventListener("pointerdown", (ev) => {
    if (ev.target.closest(".kg-node")) return;
    panStart = { x: ev.clientX, y: ev.clientY, px: state.panX, py: state.panY };
    svg.setPointerCapture(ev.pointerId);
  });
  svg.addEventListener("pointermove", (ev) => {
    if (!panStart) return;
    state.panX = panStart.px + (ev.clientX - panStart.x);
    state.panY = panStart.py + (ev.clientY - panStart.y);
    applyViewportTransform();
  });
  svg.addEventListener("pointerup", (ev) => {
    if (!panStart) return;
    svg.releasePointerCapture(ev.pointerId);
    panStart = null;
  });

  function applyViewportTransform() {
    const cx = W / 2;
    const cy = H / 2;
    viewportG.setAttribute(
      "transform",
      `translate(${state.panX + cx * (1 - state.zoom)}, ${state.panY + cy * (1 - state.zoom)}) scale(${state.zoom})`
    );
  }

  function renderPositions() {
    nodeEls.forEach(({ node, g }) => {
      g.setAttribute("transform", `translate(${node.x.toFixed(1)}, ${node.y.toFixed(1)})`);
    });

    edgeEls.forEach(({ edge, path, label }) => {
      const a = nodeById.get(edge.source);
      const b = nodeById.get(edge.target);
      if (!a || !b) return;
      const mx = (a.x + b.x) / 2;
      const my = (a.y + b.y) / 2;
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const len = Math.hypot(dx, dy) || 1;
      const curve = state.layout === "lanes" ? Math.min(28, len * 0.1) : 18;
      const cx = mx - (dy / len) * curve;
      const cy = my + (dx / len) * curve;
      path.setAttribute("d", `M ${a.x.toFixed(1)} ${a.y.toFixed(1)} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${b.x.toFixed(1)} ${b.y.toFixed(1)}`);
      label.setAttribute("x", ((mx + cx) / 2).toFixed(1));
      label.setAttribute("y", ((my + cy) / 2 - 4).toFixed(1));
    });
  }

  function updateVisualStates() {
    const focusId = state.hoveredNodeId || state.selectedNodeId;
    const activeTour = KG_TOURS.find((t) => t.id === state.activeTourId);
    const tourSet = activeTour ? new Set(activeTour.nodeIds) : null;
    const q = state.searchQuery.trim().toLowerCase();

    const visibleSet = new Set();
    nodes.forEach((n) => {
      const catOk = state.activeCategory === "all" || n.category === state.activeCategory;
      const qOk = !q || (n.label + " " + n.summary + " " + n.detail).toLowerCase().includes(q);
      if (catOk && qOk) visibleSet.add(n.id);
    });

    const neighborSet = focusId ? neighborsOf.get(focusId) : new Set();

    nodeEls.forEach(({ node, g }) => {
      const isSelected = node.id === state.selectedNodeId;
      const isNeighbor = neighborSet?.has(node.id);
      const inTour = !tourSet || tourSet.has(node.id);
      const isVisible = visibleSet.has(node.id);

      const highlighted = tourSet
        ? inTour
        : focusId
        ? isSelected || isNeighbor
        : true;

      g.classList.toggle("is-selected", isSelected);
      g.classList.toggle("is-dimmed", !isVisible || !highlighted);
      g.setAttribute("aria-pressed", String(isSelected));
    });

    edgeEls.forEach(({ edge, g, path }) => {
      const bothVisible = visibleSet.has(edge.source) && visibleSet.has(edge.target);
      const touchesFocus = focusId && (edge.source === focusId || edge.target === focusId);
      const inTour = tourSet && tourSet.has(edge.source) && tourSet.has(edge.target);
      const active = tourSet ? inTour : touchesFocus;

      g.classList.toggle("is-active", Boolean(active && bothVisible));
      g.classList.toggle("is-dimmed", !bothVisible || (Boolean(focusId || tourSet) && !active));
      path.setAttribute("marker-end", active ? "url(#kg-arrow-active)" : "url(#kg-arrow)");
    });

    laneHeadersG.style.display = state.layout === "lanes" ? "" : "none";
  }

  // Force simulation step (runs when in 'force' layout)
  let forceTicks = 0;
  let forceRaf = 0;

  function stepForce() {
    if (state.layout !== "force" || forceTicks <= 0) return;
    forceTicks--;

    const kRepel = 6800;
    const kSpring = 0.016;
    const idealLen = 175;

    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      if (a.pinned) continue;
      // Gentle center pull
      a.vx += (W / 2 - a.x) * 0.0025;
      a.vy += (H / 2 - a.y) * 0.003;

      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const d2 = Math.max(400, dx * dx + dy * dy);
        const f = kRepel / d2;
        const d = Math.sqrt(d2);
        const fx = (dx / d) * f;
        const fy = (dy / d) * f;
        if (!a.pinned) { a.vx += fx; a.vy += fy; }
        if (!b.pinned) { b.vx -= fx; b.vy -= fy; }
      }
    }

    KG_EDGES.forEach((e) => {
      const a = nodeById.get(e.source);
      const b = nodeById.get(e.target);
      if (!a || !b) return;
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const d = Math.hypot(dx, dy) || 1;
      const f = (d - idealLen) * kSpring;
      const fx = (dx / d) * f;
      const fy = (dy / d) * f;
      if (!a.pinned) { a.vx += fx; a.vy += fy; }
      if (!b.pinned) { b.vx -= fx; b.vy -= fy; }
    });

    nodes.forEach((n) => {
      if (n.pinned) return;
      n.vx *= 0.82;
      n.vy *= 0.82;
      n.x = Math.max(55, Math.min(W - 55, n.x + n.vx));
      n.y = Math.max(45, Math.min(H - 45, n.y + n.vy));
    });

    renderPositions();
    if (forceTicks > 0) forceRaf = requestAnimationFrame(stepForce);
  }

  function renderInspector(nodeId) {
    const n = nodeById.get(nodeId);
    if (!n) return;
    const cat = KG_CATEGORIES.find((c) => c.id === n.category);
    const outgoing = KG_EDGES.filter((e) => e.source === n.id);
    const incoming = KG_EDGES.filter((e) => e.target === n.id);
    const activeTour = KG_TOURS.find((t) => t.id === state.activeTourId);

    inspectorEl.innerHTML = `
      ${
        activeTour
          ? `<div class="tour-banner">
              <strong>${esc(activeTour.label)}</strong>
              <p>${esc(activeTour.desc)}</p>
             </div>`
          : ""
      }
      <div class="kg-node-head">
        <span class="mono-eyebrow" style="color:${catColors[n.category]}">${esc(cat?.label || n.category)}</span>
        <div class="source-chips">
          ${n.evidence.map((ev) => `<span class="ev-badge ev-${esc(ev)}">[${esc(ev)}]</span>`).join(" ")}
        </div>
      </div>
      <h3 class="kg-ins-title">${esc(n.label)}</h3>
      <p class="kg-ins-summary">${esc(n.summary)}</p>
      <div class="kg-metrics">
        ${n.metrics.map((m) => `<span class="kg-metric-chip">${esc(m)}</span>`).join("")}
      </div>
      <p class="kg-ins-detail">${esc(n.detail)}</p>

      <div class="kg-connections">
        ${
          outgoing.length
            ? `<div class="kg-conn-block">
                <span class="mono-eyebrow">OUTGOING LINKS (${outgoing.length})</span>
                <div class="kg-conn-list">
                  ${outgoing
                    .map((e) => {
                      const t = nodeById.get(e.target);
                      return `<button type="button" class="kg-neighbor-btn" data-node="${esc(t.id)}">
                        <span class="kg-dot" style="background:${catColors[t.category]}"></span>
                        <span><em>${esc(e.label)}</em> → <strong>${esc(t.label)}</strong></span>
                      </button>`;
                    })
                    .join("")}
                </div>
              </div>`
            : ""
        }
        ${
          incoming.length
            ? `<div class="kg-conn-block">
                <span class="mono-eyebrow">INCOMING LINKS (${incoming.length})</span>
                <div class="kg-conn-list">
                  ${incoming
                    .map((e) => {
                      const s = nodeById.get(e.source);
                      return `<button type="button" class="kg-neighbor-btn" data-node="${esc(s.id)}">
                        <span class="kg-dot" style="background:${catColors[s.category]}"></span>
                        <span><strong>${esc(s.label)}</strong> → <em>${esc(e.label)}</em></span>
                      </button>`;
                    })
                    .join("")}
                </div>
              </div>`
            : ""
        }
      </div>

      <div class="kg-ins-actions">
        ${n.targetSection ? `<a class="ctrl-btn small" href="${esc(n.targetSection)}">Read Section ↓</a>` : ""}
        ${n.missionId ? `<button type="button" class="ctrl-btn small" data-action="locate-map" data-mission="${esc(n.missionId)}">Show on Map</button>` : ""}
        ${n.missionId ? `<button type="button" class="ctrl-btn small" data-action="locate-3d" data-mission="${esc(n.missionId)}">Inspect in 3D</button>` : ""}
      </div>

      ${
        n.sources?.length
          ? `<div class="source-chips" style="margin-top:0.5rem;">
              ${n.sources.map((s) => `<a class="ev-badge ev-${esc(s.tag)}" href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">[${esc(s.tag)}] ${esc(s.label)}</a>`).join(" ")}
             </div>`
          : ""
      }
    `;

    inspectorEl.querySelectorAll(".kg-neighbor-btn").forEach((btn) => {
      btn.addEventListener("click", () => selectNode(btn.dataset.node));
    });
    inspectorEl.querySelector('[data-action="locate-map"]')?.addEventListener("click", (e) => {
      onJumpToMap?.(e.currentTarget.dataset.mission, n.id);
    });
    inspectorEl.querySelector('[data-action="locate-3d"]')?.addEventListener("click", (e) => {
      onJumpTo3D?.(e.currentTarget.dataset.mission);
    });
  }

  function selectNode(nodeId) {
    if (state.activeTourId) {
      const tour = KG_TOURS.find((t) => t.id === state.activeTourId);
      if (!tour || !tour.nodeIds.includes(nodeId)) {
        state.activeTourId = null;
        toursEl.querySelectorAll(".tour-btn").forEach((b) => {
          b.classList.remove("is-active");
          b.setAttribute("aria-pressed", "false");
        });
      }
    }
    state.selectedNodeId = nodeId;
    updateVisualStates();
    renderInspector(nodeId);
  }

  function setLayout(layout) {
    state.layout = layout;
    cancelAnimationFrame(forceRaf);
    nodes.forEach((n) => {
      n.pinned = false;
      n.vx = 0;
      n.vy = 0;
    });
    if (layout === "lanes") {
      computeLanePositions();
      renderPositions();
    } else {
      forceTicks = 130;
      stepForce();
    }
    updateVisualStates();
  }

  // Filter & Tour events
  filtersEl.addEventListener("click", (ev) => {
    const btn = ev.target.closest(".kg-pill");
    if (!btn) return;
    state.activeCategory = btn.dataset.cat;
    filtersEl.querySelectorAll(".kg-pill").forEach((b) => {
      const active = b === btn;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-pressed", String(active));
    });
    updateVisualStates();
  });

  toursEl.addEventListener("click", (ev) => {
    const btn = ev.target.closest(".tour-btn");
    if (!btn) return;
    const tourId = btn.dataset.tour;
    state.activeTourId = state.activeTourId === tourId ? null : tourId;
    toursEl.querySelectorAll(".tour-btn").forEach((b) => {
      const active = b.dataset.tour === state.activeTourId;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-pressed", String(active));
    });
    if (state.activeTourId) {
      const t = KG_TOURS.find((x) => x.id === state.activeTourId);
      if (t?.nodeIds.length) state.selectedNodeId = t.nodeIds[0];
    }
    updateVisualStates();
    renderInspector(state.selectedNodeId);
  });

  renderPositions();
  updateVisualStates();
  renderInspector(state.selectedNodeId);

  return {
    selectNode,
    setLayout,
    setSearch: (q) => {
      state.searchQuery = q;
      updateVisualStates();
    },
    zoomBy: (delta) => {
      state.zoom = Math.max(0.65, Math.min(2.1, state.zoom + delta));
      applyViewportTransform();
    },
    resetView: () => {
      state.zoom = 1;
      state.panX = 0;
      state.panY = 0;
      state.activeTourId = null;
      toursEl.querySelectorAll(".tour-btn").forEach((b) => {
        b.classList.remove("is-active");
        b.setAttribute("aria-pressed", "false");
      });
      applyViewportTransform();
      setLayout(state.layout);
    }
  };
}
