import {
  REVIEW_META,
  EXEC_SUMMARY,
  ACTIVITY_ROWS,
  CONTEXT_NOTES,
  CONFLICTING_DATA,
  PROCESS_ROUTES,
  SOLIDIFICATION_PILLARS,
  THERMOPHYSICAL_BENCHMARKS,
  TOP_GAPS,
  QUALIFICATION_DATA,
  COMMERCIAL_DATA,
  IMPLICATIONS,
  LIMITS
} from "./data.js";
import { initThreeLab } from "./three-lab.js";
import { KG_NODES, MAP_NODES } from "./graph-data.js";
import { initKnowledgeGraph } from "./knowledge-graph.js";
import { initProgramMap } from "./program-map.js";

// =========================================================================
// UTILITIES
// =========================================================================
const esc = (s) =>
  String(s ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

function renderBadges(tags) {
  return tags
    .map((t) => `<span class="ev-badge ev-${esc(t)}">[${esc(t)}]</span>`)
    .join(" ");
}

function renderSourceChips(sources) {
  if (!sources || !sources.length) return "";
  return sources
    .map(
      (s) =>
        `<a class="ev-badge ev-${esc(s.tag || "PRESS")}" href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${s.tag ? `[${esc(s.tag)}] ` : ""}${esc(s.label)}</a>`
    )
    .join(" ");
}

// =========================================================================
// RENDER SECTIONS FROM DATA
// =========================================================================
function renderStaticContent() {
  // Evidence legend
  const legendList = document.getElementById("evidence-legend-list");
  legendList.innerHTML = REVIEW_META.evidenceLegend
    .map(
      (item) => `
      <li>
        <span class="ev-badge ev-${esc(item.tag)}">[${esc(item.tag)}]</span>
        <strong>${esc(item.label)}:</strong> ${esc(item.desc)}
      </li>`
    )
    .join("");

  // Hero & Executive Summary
  document.getElementById("review-scope").textContent = REVIEW_META.scope;
  document.getElementById("exec-lead").textContent = EXEC_SUMMARY.lead;

  document.getElementById("exec-stats").innerHTML = EXEC_SUMMARY.points
    .map(
      (p) => `
      <div class="stat-card">
        <div class="stat-kicker">${esc(p.kicker)}</div>
        <div class="stat-num">${esc(p.stat)}</div>
        <div class="stat-unit">${esc(p.unit)}</div>
        <p class="stat-detail">${esc(p.detail)}</p>
      </div>`
    )
    .join("");

  document.getElementById("inflection-list").innerHTML = EXEC_SUMMARY.inflectionPoints
    .map((pt) => `<li>${esc(pt)}</li>`)
    .join("");

  // Activity Table
  const allRegimeBtn = document.querySelector('.filter-btn[data-regime="all"]');
  if (allRegimeBtn) allRegimeBtn.textContent = `All (${ACTIVITY_ROWS.length})`;
  const allProcBtn = document.querySelector('.proc-filter-btn[data-cat="all"]');
  if (allProcBtn) allProcBtn.textContent = `All Routes (${PROCESS_ROUTES.length})`;
  const tbody = document.getElementById("activity-tbody");
  tbody.innerHTML = ACTIVITY_ROWS.map((row) => {
    const badgeTags = row.flags.filter((f) => f === "UNFLOWN" || f === "CONFLICT");
    return `
      <tr data-id="${esc(row.id)}" data-regime="${esc(row.regime)}" tabindex="0">
        <th scope="row">${esc(row.player)}</th>
        <td>${esc(row.process)}</td>
        <td>${esc(row.alloy)}</td>
        <td>${esc(row.platform)}</td>
        <td data-value="${row.yearSort}">${esc(row.date)}</td>
        <td data-value="${row.trlNum}">${esc(row.trl)}</td>
        <td>
          <div>${badgeTags.length ? renderBadges(badgeTags) + " " : ""}${esc(row.keyResult)}</div>
          <div class="source-chips">${renderSourceChips(row.sources)}</div>
        </td>
      </tr>`;
  }).join("");

  // Context Notes
  document.getElementById("context-notes-grid").innerHTML = CONTEXT_NOTES.map(
    (n) => `
    <article class="context-card">
      <h4>${esc(n.title)}</h4>
      <p>${esc(n.body)}</p>
      <div class="source-chips">${renderSourceChips(n.sources)}</div>
    </article>`
  ).join("");

  // Conflicting Data
  document.getElementById("conflicts-grid").innerHTML = CONFLICTING_DATA.map(
    (c, idx) => `
    <article class="conflict-card" id="${esc(c.id)}">
      <div class="conflict-topic"><span class="mono-eyebrow">CONFLICT 0${idx + 1}</span> · ${esc(c.topic)}</div>
      <div class="conflict-vs">
        <div class="claim-box">
          <strong>ACCOUNT A · <a href="${esc(c.sourceA.url)}" target="_blank" rel="noopener noreferrer">${esc(c.sourceA.label)}</a></strong>
          ${esc(c.claimA)}
        </div>
        <div class="claim-box">
          <strong>ACCOUNT B · <a href="${esc(c.sourceB.url)}" target="_blank" rel="noopener noreferrer">${esc(c.sourceB.label)}</a></strong>
          ${esc(c.claimB)}
        </div>
      </div>
      <div class="claim-assessment"><strong>Synthesis:</strong> ${esc(c.assessment)}</div>
    </article>`
  ).join("");

  // Process Landscape
  document.getElementById("process-cards-grid").innerHTML = PROCESS_ROUTES.map(
    (p) => `
    <article class="proc-card" data-category="${esc(p.category)}">
      <div class="proc-top">
        <div>
          <span class="mono-eyebrow">${esc(p.category)}</span>
          <h3 class="proc-name">${esc(p.route)}</h3>
        </div>
        <button type="button" class="ctrl-btn small simulate-proc-btn" data-sim="${esc(p.simMode)}">3D View →</button>
      </div>
      <dl class="proc-dl">
        <div><dt>Energy Intensity</dt><dd>${esc(p.energy)}</dd></div>
        <div><dt>In-Space TRL</dt><dd>${esc(p.trl)}</dd></div>
        <div><dt>Feedstock in µg</dt><dd>${esc(p.feedstock)}</dd></div>
        <div><dt>Vacuum Compatibility</dt><dd>${esc(p.vacuum)}</dd></div>
        <div><dt>Post-Processing</dt><dd>${esc(p.post)}</dd></div>
      </dl>
      <div class="source-chips">${renderSourceChips(p.sources)}</div>
    </article>`
  ).join("");

  // Solidification Tabs
  const panelsEl = document.getElementById("solidification-panels");
  panelsEl.innerHTML = SOLIDIFICATION_PILLARS.map((pillar, idx) => {
    const isFirst = idx === 0;
    return `
      <div role="tabpanel" aria-labelledby="tab-${esc(pillar.id)}" ${isFirst ? 'tabindex="0"' : 'hidden="until-found"'}>
        <div class="panel-inner">
          <span class="mono-eyebrow">${esc(pillar.kicker)}</span>
          <h3>${esc(pillar.label)}</h3>
          <p class="panel-summary">${esc(pillar.summary)}</p>
          <ul class="panel-findings">
            ${pillar.findings.map((f) => `<li>${esc(f)}</li>`).join("")}
          </ul>
          <div class="source-chips">${renderSourceChips(pillar.sources)}</div>
        </div>
      </div>`;
  }).join("");

  // Orbital Thermophysical Property Benchmarks Table
  const thermoTbody = document.getElementById("thermo-tbody");
  if (thermoTbody) {
    thermoTbody.innerHTML = THERMOPHYSICAL_BENCHMARKS.map(
      (b) => `
      <tr>
        <th scope="row">${b.url ? `<a href="${esc(b.url)}" target="_blank" rel="noopener noreferrer">${esc(b.alloy)}</a>` : esc(b.alloy)}</th>
        <td>${esc(b.facility)}</td>
        <td>${esc(b.sigma)}</td>
        <td>${esc(b.viscosity)}</td>
        <td>${esc(b.densityCp)}</td>
        <td>${esc(b.insight)}</td>
      </tr>`
    ).join("");
  }

  // Top 5 Gaps Accordion
  document.getElementById("gaps-accordion").innerHTML = TOP_GAPS.map(
    (g, idx) => `
    <details class="gap-item" ${idx === 0 ? "open" : ""}>
      <summary>
        <span class="gap-head-left">
          <span class="gap-rank">#0${g.rank}</span>
          <span>${esc(g.title)}</span>
        </span>
        <span class="ev-badge ev-CONFLICT">${esc(g.severity)}</span>
      </summary>
      <div class="gap-body">
        <p>${esc(g.body)}</p>
        <div class="source-chips">${renderSourceChips(g.sources)}</div>
      </div>
    </details>`
  ).join("");

  // Qualification & Standards
  document.getElementById("qual-pillars-grid").innerHTML = QUALIFICATION_DATA.pillars
    .map(
      (q) => `
      <article class="qual-card">
        <span class="ev-badge ev-CP">${esc(q.badge)}</span>
        <h3>${esc(q.title)}</h3>
        <ul>${q.points.map((pt) => `<li>${esc(pt)}</li>`).join("")}</ul>
        <div class="source-chips">
          <a class="ev-badge ev-CP" href="${esc(q.source.url)}" target="_blank" rel="noopener noreferrer">${esc(q.source.label)}</a>
        </div>
      </article>`
    )
    .join("");

  document.getElementById("standards-list").innerHTML = QUALIFICATION_DATA.standards
    .map(
      (st) => `
      <div class="std-card">
        <div class="std-code">${st.url ? `<a href="${esc(st.url)}" target="_blank" rel="noopener noreferrer">${esc(st.code)}</a>` : esc(st.code)}</div>
        <div class="std-scope">${esc(st.scope)}</div>
        <div class="std-status">${esc(st.status)}</div>
      </div>`
    )
    .join("");

  // Commercial Ecosystem
  document.getElementById("eco-metrics-grid").innerHTML = COMMERCIAL_DATA.structure
    .map(
      (m) => `
      <div class="stat-card">
        <div class="stat-num">${esc(m.metric)}</div>
        <div class="stat-unit">${esc(m.label)}</div>
        <p class="stat-detail">${esc(m.note)}</p>
      </div>`
    )
    .join("");

  const arbGrid = document.getElementById("launch-arbitrage-grid");
  if (arbGrid && COMMERCIAL_DATA.launchArbitrage) {
    arbGrid.innerHTML = COMMERCIAL_DATA.launchArbitrage
      .map(
        (a) => `
        <div class="stat-card">
          <div class="stat-kicker">${esc(a.destination)}</div>
          <div class="stat-num">${esc(a.cost)}</div>
          <p class="stat-detail">${esc(a.impact)}</p>
        </div>`
      )
      .join("");
  }

  document.getElementById("funding-list").innerHTML = COMMERCIAL_DATA.funding
    .map(
      (f) => `
      <div class="fund-row">
        <strong><a href="${esc(f.url)}" target="_blank" rel="noopener noreferrer">${esc(f.org)}</a></strong>
        <span class="round-amt">${esc(f.round)}</span>
        <div>${esc(f.focus)}</div>
      </div>`
    )
    .join("");

  document.getElementById("aus-summary").textContent = COMMERCIAL_DATA.australia.summary;
  document.getElementById("aus-list").innerHTML = COMMERCIAL_DATA.australia.items
    .map(
      (item) => `
      <li>
        <strong><a href="${esc(item.url)}" target="_blank" rel="noopener noreferrer">${esc(item.label)}</a>:</strong>
        ${esc(item.detail)}
      </li>`
    )
    .join("");

  document.getElementById("opportunities-list").innerHTML = COMMERCIAL_DATA.opportunities
    .map(
      (opp) => `
      <article class="opp-card">
        <div class="opp-rank">0${opp.rank}</div>
        <div>
          <strong>${esc(opp.opportunity)}</strong>
          <div class="opp-meta">
            <span><strong>Buyer:</strong> ${esc(opp.buyer)}</span>
            <span><strong>Driver:</strong> ${esc(opp.why)}</span>
          </div>
          <div style="font-size:0.86rem; color:var(--ink-muted); margin-bottom:0.45rem;"><strong>Timeline:</strong> ${esc(opp.timeline)}</div>
          <div class="source-chips">${renderSourceChips(opp.sources)}</div>
        </div>
      </article>`
    )
    .join("");

  // Implications
  document.getElementById("implications-note").textContent = IMPLICATIONS.note;
  document.getElementById("phd-implications").innerHTML = IMPLICATIONS.phd.map((i) => `<li>${esc(i)}</li>`).join("");
  document.getElementById("cro-implications").innerHTML = IMPLICATIONS.cro.map((i) => `<li>${esc(i)}</li>`).join("");

  // Limits & Deduplicated Source Register
  document.getElementById("limits-list").innerHTML = LIMITS.map((l) => `<li>${esc(l)}</li>`).join("");

  const sourceMap = new Map();
  const collectSources = (arr) => {
    for (const s of arr || []) {
      if (s?.url && !sourceMap.has(s.url)) {
        sourceMap.set(s.url, { tag: s.tag || "PRESS", label: s.label || s.url, url: s.url });
      }
    }
  };
  ACTIVITY_ROWS.forEach((r) => collectSources(r.sources));
  CONTEXT_NOTES.forEach((n) => collectSources(n.sources));
  PROCESS_ROUTES.forEach((p) => collectSources(p.sources));
  SOLIDIFICATION_PILLARS.forEach((s) => collectSources(s.sources));
  THERMOPHYSICAL_BENCHMARKS.forEach((b) => {
    if (b.url && !sourceMap.has(b.url)) sourceMap.set(b.url, { tag: "PR", label: `${b.alloy} (${b.facility})`, url: b.url });
  });
  TOP_GAPS.forEach((g) => collectSources(g.sources));
  COMMERCIAL_DATA.opportunities.forEach((o) => collectSources(o.sources));
  CONFLICTING_DATA.forEach((c) => {
    if (c.sourceA?.url && !sourceMap.has(c.sourceA.url)) sourceMap.set(c.sourceA.url, { tag: "PRESS", ...c.sourceA });
    if (c.sourceB?.url && !sourceMap.has(c.sourceB.url)) sourceMap.set(c.sourceB.url, { tag: "PRESS", ...c.sourceB });
  });
  COMMERCIAL_DATA.funding.forEach((f) => {
    if (!sourceMap.has(f.url)) sourceMap.set(f.url, { tag: "PRESS", label: f.org, url: f.url });
  });
  COMMERCIAL_DATA.australia.items.forEach((a) => {
    if (!sourceMap.has(a.url)) sourceMap.set(a.url, { tag: "PRESS", label: a.label, url: a.url });
  });
  QUALIFICATION_DATA.standards.forEach((st) => {
    if (st.url && !sourceMap.has(st.url)) sourceMap.set(st.url, { tag: "CP", label: st.code, url: st.url });
  });

  document.getElementById("source-register").innerHTML = [...sourceMap.values()]
    .map(
      (s) => `
      <div class="src-item" data-tag="${esc(s.tag)}">
        <a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer" title="${esc(s.url)}">${esc(s.label)}</a>
        <span class="ev-badge ev-${esc(s.tag)}">[${esc(s.tag)}]</span>
      </div>`
    )
    .join("");
}

// =========================================================================
// INTERACTIVE BEHAVIORS
// =========================================================================
function initThemeToggle(onThemeChange) {
  const btn = document.getElementById("theme-toggle");
  const meta = document.querySelector('meta[name="color-scheme"]');
  const mq = window.matchMedia("(prefers-color-scheme: dark)");

  const applyValue = (val) => {
    meta.content = val;
    if (onThemeChange) onThemeChange();
  };

  btn.addEventListener("click", () => {
    const sysDark = mq.matches;
    const currentEffectiveDark = meta.content === "dark" || (meta.content === "light dark" && sysDark);
    const target = currentEffectiveDark ? "light" : "dark";
    const matchesSystem = (target === "dark") === sysDark;

    try {
      if (matchesSystem) {
        localStorage.removeItem("color-scheme");
        applyValue("light dark");
      } else {
        localStorage.setItem("color-scheme", target);
        applyValue(target);
      }
    } catch {
      applyValue(matchesSystem ? "light dark" : target);
    }
  });

  mq.addEventListener("change", () => {
    if (meta.content === "light dark" && onThemeChange) onThemeChange();
  });

  window.addEventListener("storage", (e) => {
    if (e.key === "color-scheme") {
      applyValue(e.newValue === "light" || e.newValue === "dark" ? e.newValue : "light dark");
    }
  });
}

function initScrollspyAndProgress() {
  const nav = document.getElementById("scrollspy-nav");
  const links = [...nav.querySelectorAll("a")];
  const sections = [...document.querySelectorAll("main > section")];
  const progressBar = document.getElementById("read-progress");

  const updateProgress = () => {
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docH > 0 ? Math.min(100, Math.max(0, (window.scrollY / docH) * 100)) : 0;
    progressBar.style.width = `${pct.toFixed(1)}%`;
  };
  window.addEventListener("scroll", updateProgress, { passive: true });
  updateProgress();

  if (CSS.supports("scroll-target-group: auto")) {
    const syncAriaCurrent = () => {
      const active = nav.querySelector("a:target-current");
      links.forEach((a) => a.setAttribute("aria-current", a === active ? "true" : "false"));
    };
    document.addEventListener("scrollend", syncAriaCurrent);
  } else {
    const obs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            links.forEach((a) => {
              const match = a.getAttribute("href") === `#${id}`;
              a.classList.toggle("target-current", match);
              a.setAttribute("aria-current", match ? "true" : "false");
            });
          }
        }
      },
      { rootMargin: "-42% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach((s) => obs.observe(s));
  }
}

function initSortableAndFilterableTable(onInspectMission) {
  const table = document.getElementById("activity-table");
  const tbody = table.tBodies[0];
  const status = document.getElementById("table-status");
  const collator = new Intl.Collator(undefined, { numeric: true, sensitivity: "base" });

  function sortRows(rows, index, type, direction) {
    const factor = direction === "ascending" ? 1 : -1;
    const val = (r) => r.cells[index].dataset.value ?? r.cells[index].textContent.trim();
    return rows.sort((a, b) =>
      factor * (type === "number" ? Number(val(a)) - Number(val(b)) : collator.compare(val(a), val(b)))
    );
  }

  function applyOrder(rows) {
    const move = (container, row) => {
      if (typeof container.moveBefore === "function") container.moveBefore(row, null);
      else container.appendChild(row);
    };
    rows.forEach((r) => move(tbody, r));
  }

  function sortBy(button) {
    const th = button.closest("th");
    const direction = th.getAttribute("aria-sort") === "ascending" ? "descending" : "ascending";
    for (const h of table.tHead.rows[0].cells) h.removeAttribute("aria-sort");
    th.setAttribute("aria-sort", direction);

    const rows = sortRows([...tbody.rows], th.cellIndex, th.dataset.type, direction);
    applyOrder(rows);
    status.textContent = `Sorted by ${button.textContent.trim()}, ${direction}, ${rows.length} rows`;
  }

  table.addEventListener("command", (e) => {
    if (e.command === "--sort") sortBy(e.source);
  });
  if (!("commandForElement" in HTMLButtonElement.prototype)) {
    for (const btn of table.tHead.querySelectorAll('button[command="--sort"]')) {
      btn.addEventListener("click", () => sortBy(btn));
    }
  }

  // Filtering
  let activeRegime = "all";
  let searchQuery = "";
  const filterBtns = [...document.querySelectorAll(".filter-btn")];
  const searchInput = document.getElementById("table-filter-input");

  // Chronological timeline view (reuses ACTIVITY_ROWS, no duplicated data)
  const tableView = document.getElementById("activity-table-view");
  const timelineView = document.getElementById("timeline-view");
  const viewBtns = [...document.querySelectorAll(".view-btn")];

  function regimeDotClass(regime) {
    return regime === "parabolic" ? "suborbital" : regime;
  }

  function renderTimeline() {
    if (!timelineView) return;
    const ordered = [...ACTIVITY_ROWS].sort((a, b) => (a.yearSort || 0) - (b.yearSort || 0));
    let html = "";
    let lastYear = null;
    for (const r of ordered) {
      const year = Math.floor(r.yearSort || 0);
      if (year !== lastYear) {
        html += `<div class="tl-year-marker"><span class="tl-year-label">${year}</span><span class="tl-year-rule"></span></div>`;
        lastYear = year;
      }
      const badgeTags = r.flags.filter((f) => f === "UNFLOWN" || f === "CONFLICT");
      html += `
        <button type="button" class="tl-event" data-id="${esc(r.id)}" data-regime="${esc(r.regime)}">
          <span class="tl-node"><span class="dot ${esc(regimeDotClass(r.regime))}"></span></span>
          <div class="tl-card">
            <div class="tl-card-top">
              <strong>${esc(r.shortName)}</strong>
              <span class="tl-date">${esc(String(r.date).split(";")[0].split(" [")[0])}</span>
            </div>
            <div class="tl-meta"><span class="tl-regime">${esc(r.regime)}</span> · ${esc(r.processCategory || r.process)}</div>
            <div class="tl-meta tl-trl">${esc(r.trl)}</div>
            ${badgeTags.length ? `<div class="source-chips">${renderBadges(badgeTags)}</div>` : ""}
          </div>
        </button>`;
    }
    timelineView.innerHTML = html;
    timelineView.querySelectorAll(".tl-event").forEach((btn) => {
      btn.addEventListener("click", () => onInspectMission(btn.dataset.id));
    });
    updateTimelineVisibility();
  }

  function updateTimelineVisibility() {
    if (!timelineView) return;
    const q = searchQuery.trim().toLowerCase();
    let visible = 0;
    timelineView.querySelectorAll(".tl-event").forEach((el) => {
      const regMatch = activeRegime === "all" || el.dataset.regime === activeRegime;
      const textMatch = !q || el.textContent.toLowerCase().includes(q);
      el.hidden = !(regMatch && textMatch);
      if (regMatch && textMatch) visible++;
    });
    timelineView.querySelectorAll(".tl-year-marker").forEach((marker) => {
      let next = marker.nextElementSibling;
      let any = false;
      while (next && !next.classList.contains("tl-year-marker")) {
        if (!next.hidden) { any = true; break; }
        next = next.nextElementSibling;
      }
      marker.hidden = !any;
    });
    timelineView.dataset.visible = String(visible);
  }

  function setActivityView(view) {
    if (tableView) tableView.hidden = view === "timeline";
    if (timelineView) timelineView.hidden = view !== "timeline";
    viewBtns.forEach((b) => {
      const active = b.dataset.view === view;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-pressed", String(active));
    });
  }

  viewBtns.forEach((btn) => {
    btn.addEventListener("click", () => setActivityView(btn.dataset.view));
  });

  function filterRows() {
    const q = searchQuery.trim().toLowerCase();
    let visible = 0;
    for (const tr of tbody.rows) {
      const regMatch = activeRegime === "all" || tr.dataset.regime === activeRegime;
      const textMatch = !q || tr.textContent.toLowerCase().includes(q);
      const show = regMatch && textMatch;
      tr.hidden = !show;
      if (show) visible++;
    }
    status.textContent = `Showing ${visible} of ${tbody.rows.length} entries.`;
    updateTimelineVisibility();
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeRegime = btn.dataset.regime;
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      filterRows();
    });
  });

  searchInput.addEventListener("input", () => {
    searchQuery = searchInput.value;
    filterRows();
  });

  // Row selection (ignore direct clicks on external source links)
  tbody.addEventListener("click", (e) => {
    if (e.target.closest("a")) return;
    const tr = e.target.closest("tr");
    if (tr?.dataset.id) onInspectMission(tr.dataset.id);
  });
  tbody.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      const tr = e.target.closest("tr");
      if (tr?.dataset.id) {
        e.preventDefault();
        onInspectMission(tr.dataset.id);
      }
    }
  });

  renderTimeline();
}

function initTabs() {
  const container = document.getElementById("solidification-tabs");
  const tablist = container.querySelector('[role="tablist"]');
  const tabs = [...tablist.querySelectorAll('[role="tab"]')];
  const panels = [...container.querySelectorAll('[role="tabpanel"]')];

  function selectTab(tab) {
    tabs.forEach((t, i) => {
      const selected = t === tab;
      t.setAttribute("aria-selected", String(selected));
      t.toggleAttribute("focusgroupstart", selected);
      const panel = panels[i];
      if (selected) {
        panel.removeAttribute("hidden");
        panel.setAttribute("tabindex", "0");
      } else {
        panel.setAttribute("hidden", "until-found");
        panel.removeAttribute("tabindex");
      }
    });
    tab.scrollIntoView({ block: "nearest", inline: "nearest" });
  }

  tabs.forEach((t) => {
    t.addEventListener("click", () => selectTab(t));
    t.addEventListener("keydown", (e) => {
      const idx = tabs.indexOf(t);
      let next = -1;
      if (e.key === "ArrowRight") next = (idx + 1) % tabs.length;
      else if (e.key === "ArrowLeft") next = (idx - 1 + tabs.length) % tabs.length;
      else if (e.key === "Home") next = 0;
      else if (e.key === "End") next = tabs.length - 1;
      if (next >= 0) {
        e.preventDefault();
        tabs[next].focus();
        selectTab(tabs[next]);
      }
    });
  });

  panels.forEach((panel, i) => {
    panel.addEventListener("beforematch", () => selectTab(tabs[i]));
  });
}

function initProcessAndSourceFilters(onSimulateMode) {
  const procBtns = [...document.querySelectorAll(".proc-filter-btn")];
  const procCards = [...document.querySelectorAll(".proc-card")];
  procBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const cat = btn.dataset.cat;
      procBtns.forEach((b) => {
        b.classList.toggle("is-active", b === btn);
        b.setAttribute("aria-pressed", String(b === btn));
      });
      procCards.forEach((card) => {
        const cardCat = card.dataset.category;
        const match =
          cat === "all" ||
          cardCat === cat ||
          (cat === "Powder Blown" && (cardCat === "Powder Blown" || cardCat === "Powder Solid-State"));
        card.hidden = !match;
      });
    });
  });

  document.querySelectorAll(".simulate-proc-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const sim = btn.dataset.sim;
      onSimulateMode(sim === "ebf3" || sim === "wire-ded" ? "meltpool" : "feedstock");
      document.getElementById("sec-lab").scrollIntoView({ behavior: "smooth" });
    });
  });

  const srcBtns = [...document.querySelectorAll(".src-filter-btn")];
  const srcItems = [...document.querySelectorAll(".src-item")];
  srcBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const tag = btn.dataset.tag;
      srcBtns.forEach((b) => {
        b.classList.toggle("is-active", b === btn);
        b.setAttribute("aria-pressed", String(b === btn));
      });
      srcItems.forEach((item) => {
        item.hidden = !(tag === "all" || item.dataset.tag === tag);
      });
    });
  });
}

function initLensSelector() {
  const btns = [...document.querySelectorAll(".lens-btn")];
  btns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const lens = btn.dataset.lens;
      btns.forEach((b) => {
        b.classList.toggle("is-active", b === btn);
        b.setAttribute("aria-pressed", String(b === btn));
      });
      document.body.dataset.lens = lens;
      if (lens === "phd" || lens === "cro") {
        document.getElementById("sec-07").scrollIntoView({ behavior: "smooth" });
      }
    });
  });
}

function initDialogs() {
  const detailDlg = document.getElementById("detail-dialog");
  document.getElementById("dialog-close").addEventListener("click", () => detailDlg.close());
  detailDlg.addEventListener("click", (e) => {
    if (e.target === detailDlg) detailDlg.close();
  });

  const searchDlg = document.getElementById("search-dialog");
  const openSearchBtn = document.getElementById("open-search-btn");
  const searchInput = document.getElementById("global-search-input");
  const resultsList = document.getElementById("global-search-results");

  const searchCorpus = [
    ...ACTIVITY_ROWS.map((m) => ({
      kind: "Mission / Activity",
      title: m.player,
      snippet: `${m.process} · ${m.platform} · ${m.keyResult}`,
      action: () => {
        document.getElementById("sec-02").scrollIntoView();
        openMissionModal(m.id);
      }
    })),
    ...CONFLICTING_DATA.map((c) => ({
      kind: "Conflicting Data",
      title: c.topic,
      snippet: `${c.claimA} vs. ${c.claimB}`,
      action: () => document.getElementById(c.id).scrollIntoView({ block: "center" })
    })),
    ...PROCESS_ROUTES.map((p) => ({
      kind: "Process Route",
      title: p.route,
      snippet: `${p.feedstock} · ${p.vacuum}`,
      action: () => document.getElementById("sec-03").scrollIntoView()
    })),
    ...TOP_GAPS.map((g) => ({
      kind: `Scientific Gap #${g.rank}`,
      title: g.title,
      snippet: g.body,
      action: () => document.getElementById("sec-04").scrollIntoView()
    })),
    ...THERMOPHYSICAL_BENCHMARKS.map((b) => ({
      kind: "Thermophysical Benchmark",
      title: `${b.alloy} · ${b.facility}`,
      snippet: `${b.sigma} · ${b.densityCp} · ${b.insight}`,
      action: () => document.getElementById("thermo-table").scrollIntoView({ block: "center" })
    })),
    ...COMMERCIAL_DATA.launchArbitrage.map((a) => ({
      kind: "Launch Cost Arbitrage",
      title: `${a.destination} (${a.cost})`,
      snippet: a.impact,
      action: () => document.getElementById("launch-arbitrage-grid").scrollIntoView({ block: "center" })
    })),
    ...COMMERCIAL_DATA.opportunities.map((o) => ({
      kind: `Commercial Opportunity #${o.rank}`,
      title: o.opportunity,
      snippet: `${o.buyer} · ${o.timeline}`,
      action: () => document.getElementById("sec-06").scrollIntoView()
    })),
    ...KG_NODES.map((n) => ({
      kind: `Knowledge Graph (${n.category})`,
      title: n.label,
      snippet: n.summary,
      action: () => {
        knowledgeGraph?.selectNode(n.id);
        document.getElementById("sec-kg").scrollIntoView();
      }
    })),
    ...MAP_NODES.map((m) => ({
      kind: `Program Map (${m.countryLabel})`,
      title: m.title,
      snippet: m.summary,
      action: () => {
        programMap?.selectMapNode(m.id);
        document.getElementById("sec-map").scrollIntoView();
      }
    }))
  ];

  function renderSearchResults(q) {
    const term = q.trim().toLowerCase();
    const matches = term
      ? searchCorpus.filter((item) =>
          (item.title + " " + item.snippet + " " + item.kind).toLowerCase().includes(term)
        )
      : searchCorpus.slice(0, 8);

    resultsList.innerHTML = matches.length
      ? matches
          .slice(0, 14)
          .map(
            (m, i) => `
          <li>
            <button type="button" class="search-result-btn" data-idx="${i}">
              <span class="sr-kind">${esc(m.kind)}</span>
              <strong>${esc(m.title)}</strong>
              <div style="font-size:0.82rem; color:var(--ink-muted); margin-top:0.2rem;">${esc(m.snippet.slice(0, 140))}${m.snippet.length > 140 ? "…" : ""}</div>
            </button>
          </li>`
          )
          .join("")
      : `<li style="padding:0.75rem; color:var(--ink-muted);">No matching records found.</li>`;

    resultsList.querySelectorAll(".search-result-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const chosen = matches[Number(btn.dataset.idx)];
        searchDlg.close();
        chosen.action();
      });
    });
  }

  openSearchBtn.addEventListener("click", () => {
    renderSearchResults("");
    searchDlg.showModal();
    searchInput.focus();
  });
  document.getElementById("search-close").addEventListener("click", () => searchDlg.close());
  searchDlg.addEventListener("click", (e) => {
    if (e.target === searchDlg) searchDlg.close();
  });
  searchInput.addEventListener("input", () => renderSearchResults(searchInput.value));

  document.addEventListener("keydown", (e) => {
    if (
      (e.key === "/" || ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k")) &&
      !["INPUT", "TEXTAREA"].includes(document.activeElement?.tagName)
    ) {
      e.preventDefault();
      renderSearchResults("");
      searchDlg.showModal();
      searchInput.focus();
    }
  });
}

function openMissionModal(missionId) {
  const m = ACTIVITY_ROWS.find((r) => r.id === missionId);
  if (!m) return;

  // Highlight table row
  document.querySelectorAll("#activity-tbody tr").forEach((tr) => {
    tr.classList.toggle("is-selected", tr.dataset.id === missionId);
  });

  const dlg = document.getElementById("detail-dialog");
  document.getElementById("dialog-eyebrow").textContent = `MISSION RECORD · ${m.regime.toUpperCase()}`;
  document.getElementById("dialog-title").textContent = m.player;
  document.getElementById("dialog-body").innerHTML = `
    <div class="dialog-kv">
      <div><span>Process</span>${esc(m.process)}</div>
      <div><span>Alloy</span>${esc(m.alloy)}</div>
      <div><span>Platform / Orbit</span>${esc(m.platform)}</div>
      <div><span>Date</span>${esc(m.date)}</div>
      <div><span>Stated TRL</span>${esc(m.trl)}</div>
    </div>
    <div>
      <strong class="mono-eyebrow">KEY RESULT</strong>
      <p style="margin:0.35rem 0 0;">${esc(m.keyResult)}</p>
    </div>
    <div>
      <strong class="mono-eyebrow">OPENED SOURCES</strong>
      <div class="source-chips" style="margin-top:0.45rem;">${renderSourceChips(m.sources)}</div>
    </div>
  `;
  dlg.showModal();
}

// =========================================================================
// BOOTSTRAP
// =========================================================================
renderStaticContent();
initScrollspyAndProgress();
initTabs();
initLensSelector();
initDialogs();

let threeLab = null;
let knowledgeGraph = null;
let programMap = null;

initThemeToggle(() => threeLab?.applyThemeToScene());

const highlightTableRow = (id) => {
  document.querySelectorAll("#activity-tbody tr").forEach((tr) => {
    tr.classList.toggle("is-selected", tr.dataset.id === id);
  });
};

// Initialize Knowledge Graph
knowledgeGraph = initKnowledgeGraph({
  hostEl: document.getElementById("kg-canvas-host"),
  inspectorEl: document.getElementById("kg-inspector"),
  toursEl: document.getElementById("kg-tours"),
  filtersEl: document.getElementById("kg-filters"),
  onJumpToMap: (missionId) => {
    programMap?.selectByMissionId(missionId);
    document.getElementById("sec-map").scrollIntoView({ behavior: "smooth" });
  },
  onJumpTo3D: (missionId) => {
    switchLabMode("orbital");
    threeLab?.selectMission(missionId);
    document.getElementById("sec-lab").scrollIntoView({ behavior: "smooth" });
  }
});

document.querySelectorAll(".kg-layout-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".kg-layout-btn").forEach((b) => {
      const active = b === btn;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-pressed", String(active));
    });
    knowledgeGraph.setLayout(btn.dataset.layout);
  });
});
document.getElementById("kg-search-input").addEventListener("input", (e) => {
  knowledgeGraph.setSearch(e.target.value);
});
document.getElementById("kg-zoom-in").addEventListener("click", () => knowledgeGraph.zoomBy(0.2));
document.getElementById("kg-zoom-out").addEventListener("click", () => knowledgeGraph.zoomBy(-0.2));
document.getElementById("kg-reset").addEventListener("click", () => knowledgeGraph.resetView());

// Initialize Program Map
programMap = initProgramMap({
  mapHostEl: document.getElementById("program-map-host"),
  summaryEl: document.getElementById("map-summary-panel"),
  nodeListEl: document.getElementById("map-node-chips"),
  onJumpToKG: (kgNodeId) => {
    knowledgeGraph?.selectNode(kgNodeId);
    document.getElementById("sec-kg").scrollIntoView({ behavior: "smooth" });
  },
  onJumpTo3D: (missionId) => {
    switchLabMode("orbital");
    threeLab?.selectMission(missionId);
    document.getElementById("sec-lab").scrollIntoView({ behavior: "smooth" });
  },
  onOpenMission: (missionId) => openMissionModal(missionId)
});

document.querySelectorAll(".map-region-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".map-region-btn").forEach((b) => {
      const active = b === btn;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-pressed", String(active));
    });
    programMap.setRegion(btn.dataset.region);
  });
});

document.querySelectorAll(".map-status-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".map-status-btn").forEach((b) => {
      const active = b === btn;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-pressed", String(active));
    });
    programMap.setStatusFilter(btn.dataset.status);
  });
});

initSortableAndFilterableTable((id) => {
  if (threeLab) threeLab.selectMission(id);
  openMissionModal(id);
});

function switchLabMode(mode) {
  document.querySelectorAll(".mode-btn").forEach((b) => {
    const active = b.dataset.mode === mode;
    b.classList.toggle("is-active", active);
    b.setAttribute("aria-pressed", String(active));
  });
  const physBar = document.getElementById("physics-controls");
  const orbLegend = document.getElementById("orbital-legend");
  physBar.hidden = mode === "orbital";
  orbLegend.hidden = mode !== "orbital";
  document.querySelectorAll("[data-melt-only]").forEach((el) => {
    el.hidden = mode !== "meltpool";
  });
  if (threeLab) threeLab.setMode(mode);
}

initProcessAndSourceFilters((mode) => switchLabMode(mode));

// Launch Three.js Observatory
initThreeLab({
  container: document.getElementById("three-canvas-host"),
  hudEl: document.getElementById("three-hud"),
  onSelectMission: (id) => {
    highlightTableRow(id);
    openMissionModal(id);
  }
}).then((lab) => {
  threeLab = lab;
  if (!lab) return;

  lab.populateMissions(ACTIVITY_ROWS);
  lab.setMode("orbital");

  document.querySelectorAll(".mode-btn").forEach((btn) => {
    btn.addEventListener("click", () => switchLabMode(btn.dataset.mode));
  });

  document.querySelectorAll(".phys-btn[data-gravity]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".phys-btn[data-gravity]").forEach((b) => b.classList.toggle("is-active", b === btn));
      lab.setGravity(Number(btn.dataset.gravity));
    });
  });

  document.querySelectorAll(".phys-btn[data-atm]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".phys-btn[data-atm]").forEach((b) => b.classList.toggle("is-active", b === btn));
      lab.setAtmosphere(btn.dataset.atm);
    });
  });

  document.querySelectorAll(".phys-btn[data-laser]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".phys-btn[data-laser]").forEach((b) => b.classList.toggle("is-active", b === btn));
      lab.setLaserMode(btn.dataset.laser);
    });
  });

  const pauseBtn = document.getElementById("lab-pause-btn");
  let paused = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  pauseBtn.setAttribute("aria-pressed", String(paused));
  pauseBtn.textContent = paused ? "Resume Motion" : "Pause Motion";
  pauseBtn.addEventListener("click", () => {
    paused = !paused;
    pauseBtn.setAttribute("aria-pressed", String(paused));
    pauseBtn.textContent = paused ? "Resume Motion" : "Pause Motion";
    lab.setPaused(paused);
  });

  document.getElementById("lab-reset-btn").addEventListener("click", () => lab.resetCamera());
});
