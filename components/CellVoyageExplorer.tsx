"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  CHIPS,
  SPEED_STEPS,
  getLayerRows,
  type ChipLayerKey,
  type ExplorerViewMode
} from "@/lib/cellvoyage/catalog";
import type { CellVoyageViewer } from "@/lib/cellvoyage/viewer";

type CellVoyageExplorerProps = {
  variant?: "embedded" | "page";
  initialChip?: number;
  onEnquireChip?: (chipId: string, subtitle: string) => void;
};

type PanelTab = "details" | "layers";

const fmt = (n: number) => String(n + 1).padStart(2, "0");

function getCurrentTheme(): "light" | "dark" {
  if (typeof document === "undefined") return "light";
  return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
}

function Icon({ name, size = 16 }: { name: string; size?: number }) {
  const paths: Record<string, JSX.Element> = {
    help: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M9.3 9a2.7 2.7 0 1 1 4 2.4c-.8.5-1.3.9-1.3 2.1M12 17h.01" />
      </>
    ),
    download: <path d="M12 3v12m-5-5 5 5 5-5M4 15v4a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-4" />,
    cube: <path d="m12 2 9 5v10l-9 5-9-5V7zM3 7l9 5 9-5m-9 5v10" />,
    top: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="M7 10h10M7 14h10" />
      </>
    ),
    layers: <path d="m2 7 10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5" />,
    max: <path d="M8 3H3v5m13-5h5v5M3 16v5h5m8 0h5v-5" />,
    min: <path d="M3 8h5V3m13 5h-5V3M8 21v-5H3m13 5v-5h5" />,
    back: <path d="M20 12H4m7 7-7-7 7-7" />,
    right: <path d="m9 6 6 6-6 6" />,
    pause: <path strokeWidth="3.2" d="M8.4 5v14m7.2-14v14" />,
    play: <path fill="currentColor" stroke="none" d="M6 4v16l13-8z" />,
    tag: (
      <>
        <path d="m3 12 9.5 9.5 9-9L12 3H3z" />
        <circle cx="8" cy="8" r="1.25" />
      </>
    ),
    minus: <path d="M5 12h14" />,
    plus: <path d="M5 12h14m-7-7v14" />,
    reset: <path d="M4 5v6h6M4 11a8 8 0 1 1 1.65 6" />,
    focus: (
      <>
        <path d="M8 3H5a2 2 0 0 0-2 2v3m13-5h3q2 0 2 2v3M3 16v3q0 2 2 2h3m8 0h3q2 0 2-2v-3" />
        <circle cx="12" cy="12" r="4" />
      </>
    ),
    close: <path d="M5 5l14 14M5 19 19 5" />,
    eye: (
      <>
        <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7S2 12 2 12Z" />
        <circle cx="12" cy="12" r="3" />
      </>
    ),
    hide: <path d="M3 3l18 18M9 5.3 12 5c7 0 10 7 10 7a15 15 0 0 1-3 4M5 7a18 18 0 0 0-3 5s3 7 10 7l3-.5M9 10a3 3 0 0 0 4 4" />,
    info: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 16v-5M12 7.5h.01" />
      </>
    )
  };
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

function allLayersVisible(): Record<ChipLayerKey, boolean> {
  return {
    base: true,
    wafer: true,
    core: true,
    film: true,
    upper: true,
    cover: true,
    ports: true,
    dome: true
  };
}

export function CellVoyageExplorer({
  variant = "embedded",
  initialChip = 1,
  onEnquireChip
}: CellVoyageExplorerProps) {
  const safeInitial = Math.max(0, Math.min(CHIPS.length - 1, initialChip));

  const [chipIdx, setChipIdx] = useState(safeInitial);
  const [selectedPin, setSelectedPin] = useState(-1);
  const [hoverPin, setHoverPin] = useState(-1);
  const [tab, setTab] = useState<PanelTab>("details");
  const [playing, setPlaying] = useState(true);
  const [viewMode, setViewMode] = useState<ExplorerViewMode>("angled");
  const [explode, setExplode] = useState(0);
  const [speedIdx, setSpeedIdx] = useState(2); // 1x
  const [showLabels, setShowLabels] = useState(true);
  const [expanded, setExpanded] = useState(false);
  const [visibleLayers, setVisibleLayers] = useState<Record<ChipLayerKey, boolean>>(allLayersVisible);
  const [webglState, setWebglState] = useState<"loading" | "ready" | "fallback">("loading");
  const [toast, setToast] = useState<string | null>(null);

  const rootRef = useRef<HTMLDivElement>(null);
  const areaRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const guideRef = useRef<HTMLDialogElement>(null);
  const asideScrollRef = useRef<HTMLDivElement>(null);
  const rackRef = useRef<HTMLElement>(null);
  const markerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const leadRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const tagRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const viewerRef = useRef<CellVoyageViewer | null>(null);
  const dimRef = useRef<[number, number]>([1, 1]);
  const dirtyRef = useRef(true);
  const dragRef = useRef(false);
  const checkRef = useRef(0);
  const inViewRef = useRef(true);
  const toastTimerRef = useRef<number | null>(null);
  const reducedMotionRef = useRef(false);

  // Mirror mutable UI state into refs so the 60fps animation loop reads fresh values
  const chipIdxRef = useRef(chipIdx);
  const selectedPinRef = useRef(selectedPin);
  const viewModeRef = useRef(viewMode);
  const explodeRef = useRef(explode);
  const playingRef = useRef(playing);
  const speedRef = useRef<number>(SPEED_STEPS[speedIdx]);
  const showLabelsRef = useRef(showLabels);
  const expandedRef = useRef(expanded);

  chipIdxRef.current = chipIdx;
  selectedPinRef.current = selectedPin;
  viewModeRef.current = viewMode;
  explodeRef.current = explode;
  playingRef.current = playing;
  speedRef.current = SPEED_STEPS[speedIdx];
  showLabelsRef.current = showLabels;
  expandedRef.current = expanded;

  const chip = CHIPS[chipIdx];
  const layerRows = useMemo(() => getLayerRows(chipIdx), [chipIdx]);
  const speed = SPEED_STEPS[speedIdx];
  const activePin = selectedPin >= 0 ? chip.pins[selectedPin] : null;

  const tell = useCallback((msg: string) => {
    setToast(msg);
    if (toastTimerRef.current !== null) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(null), 3400);
  }, []);

  const positionMarkers = useCallback(() => {
    const v = viewerRef.current;
    if (!v || !v.chip || !showLabelsRef.current) return;
    const [w, h] = dimRef.current;
    const idx = chipIdxRef.current;
    const sel = selectedPinRef.current;
    const mode = viewModeRef.current;
    const points = v.coords();
    const boxes: [number, number, number][] = [];
    const tiny = w < 590;

    const offsets: [number, number][] = [
      [-0.091, -0.22],
      [-0.03, -0.205],
      [0.051, 0.197],
      [0.016, 0.222]
    ];
    if (idx === 5) offsets[2] = [0.1, -0.21];
    if (idx === 4) offsets[1] = [-0.014, 0.22];
    if (idx === 6) offsets[3] = [0.014, 0.21];
    if (mode === "top") offsets[3] = [-0.018, 0.21];

    const base = tiny ? Math.min(95, h * 0.227) : Math.min(151, h * 0.252);
    const clamp = (x: number, a: number, b: number) => Math.max(a, Math.min(b, x));

    for (let j = 0; j < points.length; j++) {
      const el = markerRefs.current[j];
      const tag = tagRefs.current[j];
      const line = leadRefs.current[j];
      if (!el || !tag || !line) continue;

      const [x, y, shown] = points[j];
      const ok = shown && x > 10 && x < w - 10 && y > 10 && y < h - 10 && (sel < 0 || j === sel);
      el.hidden = !ok;
      if (!ok) continue;

      const tw = Math.max(tag.offsetWidth, 87);
      el.style.transform = `translate(${Math.round(x)}px,${Math.round(y)}px)`;
      let [dx, dy] = offsets[j];
      dx *= Math.min(w, 1200);
      dy = (dy * base) / 0.22;
      if (sel >= 0) {
        dx = w * 0.11;
        dy = -Math.min(h * 0.2, 100);
      }

      let best = Infinity;
      let tx = 0;
      let ty = 0;
      const candidates: [number, number][] = [
        [dx, dy],
        [-dx, dy],
        [dx, -dy],
        [-dx, -dy],
        [dx * 2.1, dy * 0.6],
        [dx * 2.1, -dy * 0.6],
        [-w * 0.13, -base * 0.55],
        [w * 0.13, base * 0.55],
        [0, -base * 1.45],
        [0, base * 1.45]
      ];
      for (const [ox, oy] of candidates) {
        const bx = clamp(x + ox, tw / 2 + 10, w - tw / 2 - 10);
        let by = clamp(y + oy, tiny ? 83 : 79, h - (tiny ? 66 : 82));
        if (bx < 235 && by < 133 && !tiny) by = 137;
        if (w <= 370 && by < 115 && bx + tw / 2 > w - 160) by = 115;
        let cost =
          Math.abs(ox - dx) * 0.035 +
          Math.abs(oy - dy) * 0.052 +
          0.37 * (Math.abs(x + ox - bx) + Math.abs(y + oy - by));
        for (const [a, b, ww] of boxes) {
          if (Math.abs(a - bx) < (tw + ww) / 2 + 9 && Math.abs(b - by) < 34) cost += 200;
        }
        for (const [ax, ay] of points) {
          if (Math.abs(ax - bx) < tw * 0.5 + 12 && Math.abs(ay - by) < 29) cost += 100;
        }
        if (cost < best) {
          best = cost;
          tx = bx;
          ty = by;
        }
      }

      const hideTag = best > 125 || dragRef.current;
      tag.hidden = hideTag;
      line.hidden = hideTag;
      if (hideTag) continue;

      boxes.push([tx, ty, tw]);
      const ldx = Math.round(tx - x);
      const ldy = Math.round(ty - y);
      tag.style.left = `${ldx}px`;
      tag.style.top = `${ldy}px`;
      line.style.width = `${Math.hypot(ldx, ldy)}px`;
      line.style.transform = `rotate(${Math.atan2(ldy, ldx)}rad)`;
    }
  }, []);

  const syncSize = useCallback(() => {
    const area = areaRef.current;
    if (!area) return;
    const w = Math.max(1, area.clientWidth);
    const h = Math.max(1, area.clientHeight);
    dimRef.current = [w, h];
    viewerRef.current?.size(w, h);
    dirtyRef.current = true;
    positionMarkers();
  }, [positionMarkers]);

  const moveCamera = useCallback(
    (mode: ExplorerViewMode, sel: number, exp: number, fast = false) => {
      const v = viewerRef.current;
      if (v) v.go(mode, sel, exp, fast || reducedMotionRef.current);
      dirtyRef.current = true;
    },
    []
  );

  const resetView = useCallback(() => {
    setSelectedPin(-1);
    setHoverPin(-1);
    setViewMode("angled");
    selectedPinRef.current = -1;
    viewModeRef.current = "angled";
    moveCamera("angled", -1, explodeRef.current);
    if (asideScrollRef.current) asideScrollRef.current.scrollTop = 0;
  }, [moveCamera]);

  const selectPin = useCallback(
    (j: number) => {
      if (j === selectedPinRef.current) {
        resetView();
        return;
      }
      const targetLayer = CHIPS[chipIdxRef.current].pins[j]?.layer ?? "core";
      const rows = getLayerRows(chipIdxRef.current);
      const matchingRow = rows.find((r) => r.keys.includes(targetLayer));
      if (matchingRow && viewerRef.current) {
        viewerRef.current.show(matchingRow.keys, true);
        setVisibleLayers((prev) => {
          const next = { ...prev };
          for (const k of matchingRow.keys) next[k] = true;
          return next;
        });
      }
      setSelectedPin(j);
      setHoverPin(-1);
      setTab("details");
      selectedPinRef.current = j;
      moveCamera(viewModeRef.current, j, explodeRef.current);
    },
    [moveCamera, resetView]
  );

  const pickChip = useCallback(
    (n: number) => {
      const nextIdx = ((n % CHIPS.length) + CHIPS.length) % CHIPS.length;
      setChipIdx(nextIdx);
      setSelectedPin(-1);
      setHoverPin(-1);
      setViewMode("angled");
      setExplode(0);
      setTab("details");
      setVisibleLayers(allLayersVisible());
      chipIdxRef.current = nextIdx;
      selectedPinRef.current = -1;
      viewModeRef.current = "angled";
      explodeRef.current = 0;

      if (viewerRef.current) {
        viewerRef.current.change(nextIdx);
      }
      if (asideScrollRef.current) asideScrollRef.current.scrollTop = 0;
      const rack = rackRef.current;
      const btn = rack?.querySelectorAll<HTMLButtonElement>(".cvx-tile")[nextIdx];
      if (rack && btn && window.innerWidth < 1024) {
        rack.scrollLeft = btn.offsetLeft - (rack.clientWidth - btn.clientWidth) / 2;
      }
      dirtyRef.current = true;
      requestAnimationFrame(() => positionMarkers());
    },
    [positionMarkers]
  );

  const toggleExplode = useCallback(() => {
    if (!viewerRef.current) return;
    const next = explodeRef.current > 0 ? 0 : 1;
    setExplode(next);
    setViewMode("angled");
    explodeRef.current = next;
    viewModeRef.current = "angled";
    moveCamera("angled", selectedPinRef.current, next);
  }, [moveCamera]);

  const handleSeparation = useCallback(
    (val: number) => {
      const next = Math.max(0, Math.min(1, val / 100));
      setExplode(next);
      setViewMode("angled");
      explodeRef.current = next;
      viewModeRef.current = "angled";
      moveCamera("angled", selectedPinRef.current, next, true);
    },
    [moveCamera]
  );

  const toggleLayerRow = useCallback(
    (keys: ChipLayerKey[]) => {
      const isCurrentlyVisible = keys.every((k) => visibleLayers[k]);
      if (isCurrentlyVisible) {
        const visibleRowCount = layerRows.filter((r) => r.keys.every((k) => visibleLayers[k])).length;
        if (visibleRowCount <= 1) {
          tell("Keep at least one layer visible.");
          return;
        }
      }
      const nextState = !isCurrentlyVisible;
      viewerRef.current?.show(keys, nextState);
      setVisibleLayers((prev) => {
        const next = { ...prev };
        for (const k of keys) next[k] = nextState;
        return next;
      });
      if (!nextState && selectedPinRef.current >= 0) {
        const selLayer = CHIPS[chipIdxRef.current].pins[selectedPinRef.current]?.layer;
        if (selLayer && keys.includes(selLayer)) resetView();
      }
      dirtyRef.current = true;
    },
    [layerRows, resetView, tell, visibleLayers]
  );

  const showAllLayers = useCallback(() => {
    const allKeys: ChipLayerKey[] = ["base", "wafer", "core", "film", "upper", "cover", "ports", "dome"];
    viewerRef.current?.show(allKeys, true);
    setVisibleLayers(allLayersVisible());
    dirtyRef.current = true;
  }, []);

  const handleExport = useCallback(() => {
    const c = CHIPS[chipIdxRef.current];
    const sel = selectedPinRef.current;
    const suffix =
      (sel >= 0 ? `-${c.pins[sel].label.replace(/ /g, "-")}` : "") +
      (explodeRef.current > 0 ? "-Exploded" : "");
    const link = document.createElement("a");
    if (viewerRef.current) {
      const [w, h] = dimRef.current;
      const scale = 2560 / Math.max(w, h);
      link.href = viewerRef.current.image(Math.round(w * scale), Math.round(h * scale));
      link.download = `CV-${fmt(c.index)}-${c.id}${suffix}.png`;
      tell(`Saved CV-${fmt(c.index)}-${c.id}${suffix}.png`);
    } else {
      link.href = c.still;
      link.download = `CV-${fmt(c.index)}-${c.id}${suffix}.jpg`;
      tell(`Saved CV-${fmt(c.index)}-${c.id}${suffix}.jpg`);
    }
    link.click();
  }, [tell]);

  const handleHome = useCallback(() => {
    setExplode(0);
    explodeRef.current = 0;
    setSelectedPin(-1);
    selectedPinRef.current = -1;
    setViewMode("angled");
    viewModeRef.current = "angled";
    moveCamera("angled", -1, 0);
  }, [moveCamera]);

  const openGuide = useCallback(() => {
    guideRef.current?.showModal();
  }, []);

  const closeGuide = useCallback(() => {
    guideRef.current?.close();
  }, []);

  // Read optional ?chip= query parameter in page mode without useSearchParams (static-export safe)
  useEffect(() => {
    if (variant !== "page") return;
    try {
      const q = new URLSearchParams(window.location.search).get("chip");
      if (!q) return;
      const byIndex = Number(q);
      if (Number.isInteger(byIndex) && byIndex >= 1 && byIndex <= CHIPS.length) {
        pickChip(byIndex - 1);
        return;
      }
      const lower = q.toLowerCase().replace(/^cv-/, "");
      const found = CHIPS.findIndex((c) => c.id.toLowerCase() === lower);
      if (found >= 0) pickChip(found);
    } catch {}
  }, [variant, pickChip]);

  // Respect prefers-reduced-motion on initial mount
  useEffect(() => {
    const rm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    reducedMotionRef.current = rm;
    if (rm) setPlaying(false);
  }, []);

  // Lock body scroll when expanded fullscreen
  useEffect(() => {
    if (!expanded) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const t = window.setTimeout(() => syncSize(), 0);
    return () => {
      document.body.style.overflow = prev;
      window.clearTimeout(t);
    };
  }, [expanded, syncSize]);

  // Sync size after exiting expanded view as well
  useEffect(() => {
    if (expanded) return;
    const t = window.setTimeout(() => syncSize(), 0);
    return () => window.clearTimeout(t);
  }, [expanded, syncSize]);

  // Lazy-load Three.js viewer and manage full lifecycle
  useEffect(() => {
    const canvas = canvasRef.current;
    const area = areaRef.current;
    if (!canvas || !area) return;

    let cancelled = false;
    let rafId = 0;
    let lastTime = performance.now();
    let localViewer: CellVoyageViewer | null = null;
    let pointerStart: [number, number, number] | null = null;

    const onPointerDown = (e: PointerEvent) => {
      pointerStart = [e.clientX, e.clientY, e.pointerId];
    };
    const onPointerMove = (e: PointerEvent) => {
      if (pointerStart && Math.hypot(e.clientX - pointerStart[0], e.clientY - pointerStart[1]) > 4) {
        dragRef.current = true;
      }
    };
    const onPointerUp = (e: PointerEvent) => {
      if (!dragRef.current && pointerStart && e.pointerId === pointerStart[2] && e.button === 0 && localViewer) {
        const rect = canvas.getBoundingClientRect();
        const j = localViewer.pick(e.clientX - rect.left, e.clientY - rect.top);
        if (j >= 0) selectPin(j);
      }
      pointerStart = null;
      dragRef.current = false;
      dirtyRef.current = true;
    };
    const onPointerCancel = () => {
      pointerStart = null;
      dragRef.current = false;
      dirtyRef.current = true;
    };

    const resizeObserver = new ResizeObserver(() => syncSize());
    resizeObserver.observe(area);

    const onOrbitChange = () => {
      dirtyRef.current = true;
    };

    const themeObserver = new MutationObserver(() => {
      localViewer?.setTheme(getCurrentTheme());
      dirtyRef.current = true;
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"]
    });

    const intersectionObserver =
      variant === "embedded" && rootRef.current
        ? new IntersectionObserver(
            (entries) => {
              inViewRef.current = entries.some((entry) => entry.isIntersecting);
              if (inViewRef.current) dirtyRef.current = true;
            },
            { threshold: 0.05 }
          )
        : null;
    if (intersectionObserver && rootRef.current) {
      intersectionObserver.observe(rootRef.current);
    }

    const loop = (t: number) => {
      rafId = requestAnimationFrame(loop);
      if (!localViewer) return;
      const dt = Math.max(0, Math.min(0.11, (t - lastTime) / 1000));
      lastTime = t;
      const active = (inViewRef.current || expandedRef.current) && !document.hidden;
      if (!active) return;
      const motion = playingRef.current && !guideRef.current?.open;
      if (dirtyRef.current) checkRef.current = t + 850;
      if (!motion && !dirtyRef.current && t > checkRef.current) return;
      const redraw = dirtyRef.current || t <= checkRef.current;
      dirtyRef.current = false;
      localViewer.frame(motion ? dt * speedRef.current : 0);
      if (redraw || dirtyRef.current) positionMarkers();
    };

    import("@/lib/cellvoyage/viewer")
      .then(({ createCellVoyageViewer }) => {
        if (cancelled) return;
        try {
          localViewer = createCellVoyageViewer(canvas, getCurrentTheme());
          viewerRef.current = localViewer;
          const w = Math.max(1, area.clientWidth);
          const h = Math.max(1, area.clientHeight);
          dimRef.current = [w, h];
          localViewer.size(w, h, false);
          localViewer.change(chipIdxRef.current);
          localViewer.orbit.addEventListener("change", onOrbitChange);

          canvas.addEventListener("pointerdown", onPointerDown);
          canvas.addEventListener("pointermove", onPointerMove);
          canvas.addEventListener("pointerup", onPointerUp);
          canvas.addEventListener("pointercancel", onPointerCancel);

          setWebglState("ready");
          dirtyRef.current = true;
          positionMarkers();
          rafId = requestAnimationFrame(loop);
        } catch {
          viewerRef.current = null;
          setWebglState("fallback");
        }
      })
      .catch(() => {
        if (!cancelled) setWebglState("fallback");
      });

    return () => {
      cancelled = true;
      if (rafId) cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      themeObserver.disconnect();
      intersectionObserver?.disconnect();
      canvas.removeEventListener("pointerdown", onPointerDown);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerup", onPointerUp);
      canvas.removeEventListener("pointercancel", onPointerCancel);
      if (localViewer) {
        localViewer.orbit.removeEventListener("change", onOrbitChange);
        localViewer.dispose();
        localViewer = null;
      }
      viewerRef.current = null;
      if (toastTimerRef.current !== null) window.clearTimeout(toastTimerRef.current);
    };
  }, [positionMarkers, selectPin, syncSize, variant]);

  // Safari fallback for <dialog closedby="any"> light-dismiss
  useEffect(() => {
    const dialog = guideRef.current;
    if (!dialog) return;
    if ("closedBy" in HTMLDialogElement.prototype) return;
    const onClick = (event: MouseEvent) => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      const inside =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width;
      if (!inside) dialog.close();
    };
    dialog.addEventListener("click", onClick);
    return () => dialog.removeEventListener("click", onClick);
  }, []);

  // Scoped keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (guideRef.current?.open || e.ctrlKey || e.metaKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (target && target.matches("input, textarea, select")) return;

      const isScoped =
        variant === "page" ||
        expandedRef.current ||
        Boolean(rootRef.current?.contains(document.activeElement));
      if (!isScoped) return;

      if (e.key === "Escape") {
        if (selectedPinRef.current >= 0) resetView();
        else if (expandedRef.current) setExpanded(false);
        return;
      }
      if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
        e.preventDefault();
        pickChip(chipIdxRef.current + (e.key === "ArrowLeft" ? -1 : 1));
      } else if (e.key === " ") {
        if (target?.closest("button, a")) return;
        e.preventDefault();
        if (!e.repeat && viewerRef.current) {
          setPlaying((p) => !p);
          dirtyRef.current = true;
        }
      } else if (e.key.toLowerCase() === "e") {
        toggleExplode();
      } else if (e.key.toLowerCase() === "r") {
        handleHome();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [handleHome, pickChip, resetView, toggleExplode, variant]);

  // Reposition markers when visibility toggle or selected pin changes
  useEffect(() => {
    dirtyRef.current = true;
    const id = requestAnimationFrame(() => positionMarkers());
    return () => cancelAnimationFrame(id);
  }, [chipIdx, showLabels, selectedPin, positionMarkers]);

  const fallbackStyle = useMemo(() => {
    if (webglState !== "fallback" || !activePin) return undefined;
    return {
      transformOrigin: `${(activePin.x / 88 + 0.5) * 100}% ${(0.5 - activePin.x * 0.005 + activePin.z * 0.012) * 100}%`,
      transform: "scale(1.9)"
    };
  }, [activePin, webglState]);

  const isWebGL = webglState === "ready";
  const isFallback = webglState === "fallback";
  const TitleTag = variant === "page" ? "h1" : "h2";

  return (
    <div
      ref={rootRef}
      className={`cvx${variant === "page" ? " cvx--page" : ""}${expanded ? " cvx--expanded" : ""}`}
      data-chip={chip.id}
    >
      {/* Top Instrument Bar */}
      <div className="cvx-bar">
        <div className="cvx-bar-left">
          {variant === "page" ? (
            <>
              <Link className="cvx-back-link" href="/adi-cellvoyage">
                <Icon name="back" size={14} />
                <span>ADI-CellVoyage</span>
              </Link>
              <span className="cvx-bar-sep" aria-hidden="true" />
              <span className="cvx-bar-meta">CellVoyage · 75 × 25 mm borosilicate concepts</span>
            </>
          ) : (
            <>
              <span className="cvx-bar-dot" aria-hidden="true" />
              <span className="cvx-bar-meta">75 × 25 mm borosilicate · 7 slide concepts</span>
              <Link className="cvx-full-link" href={`/adi-cellvoyage/explorer?chip=${chip.index + 1}`}>
                Open full-page explorer <span aria-hidden="true">↗</span>
              </Link>
            </>
          )}
        </div>
        <div className="cvx-bar-right">
          <button
            type="button"
            className="cvx-bar-btn"
            onClick={openGuide}
            title="Viewer guide and shortcuts"
            aria-label="Viewer guide and shortcuts"
          >
            <Icon name="help" size={15} />
            <span>Guide</span>
          </button>
          <button
            type="button"
            className="cvx-bar-btn cvx-bar-btn--accent"
            onClick={handleExport}
            title={isFallback ? "Save the still image" : "Save the current view without labels (2,560 px)"}
          >
            <Icon name="download" size={15} />
            <span>{isFallback ? "Save still" : "Export PNG"}</span>
          </button>
        </div>
      </div>

      {/* Main Split: 3D Stage + Editorial Inspector */}
      <div className="cvx-main">
        <div
          className={`cvx-stage${activePin ? " cvx-closeup" : ""}`}
          role="region"
          aria-label="Interactive 3D microfluidic chip viewer"
        >
          <div className="cvx-area" ref={areaRef}>
            <canvas
              ref={canvasRef}
              tabIndex={0}
              aria-label={`3D model of CV-${chip.id}. Drag to rotate, scroll to zoom or select a feature to inspect it.`}
              hidden={isFallback}
            />
            {/* Poster while Three.js loads & fallback when WebGL 2 is unavailable */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={chip.still}
              alt={`Rendered concept view of CV-${chip.id} microfluidic slide`}
              className={`cvx-fallback${isWebGL ? " cvx-fallback--hidden" : ""}`}
              style={fallbackStyle}
            />
            <div className="cvx-markers" hidden={!showLabels || !isWebGL}>
              {chip.pins.map((pin, j) => {
                const emphasized = j === hoverPin || j === selectedPin;
                return (
                  <div
                    key={`${chip.id}-${pin.label}`}
                    className={`cvx-marker${emphasized ? " cvx-em" : ""}`}
                    ref={(el) => {
                      markerRefs.current[j] = el;
                    }}
                    hidden
                    onPointerEnter={() => setHoverPin(j)}
                    onPointerLeave={() => setHoverPin(-1)}
                    onClick={() => selectPin(j)}
                  >
                    <span
                      className="cvx-lead"
                      ref={(el) => {
                        leadRefs.current[j] = el;
                      }}
                    />
                    <button
                      type="button"
                      className="cvx-anchor"
                      aria-label={`Inspect ${pin.label}`}
                      tabIndex={-1}
                    />
                    <button
                      type="button"
                      className="cvx-tag"
                      ref={(el) => {
                        tagRefs.current[j] = el;
                      }}
                    >
                      {pin.label}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="cvx-heading">
            <div className="cvx-kicker">Chip {fmt(chipIdx)} / 07</div>
            <TitleTag className="cvx-title">CV-{chip.id}</TitleTag>
            <div className="cvx-subtitle">{chip.subtitle}</div>
          </div>

          <div className="cvx-views">
            {!isFallback ? (
              <div className="cvx-group" role="group" aria-label="Camera views">
                <button
                  type="button"
                  aria-pressed={viewMode === "angled"}
                  onClick={() => {
                    setViewMode("angled");
                    viewModeRef.current = "angled";
                    moveCamera("angled", selectedPinRef.current, explodeRef.current);
                  }}
                  title="Perspective view"
                  aria-label="Perspective view"
                >
                  <Icon name="cube" size={15} />
                  <span>3D</span>
                </button>
                <button
                  type="button"
                  aria-pressed={viewMode === "top"}
                  onClick={() => {
                    setViewMode("top");
                    viewModeRef.current = "top";
                    moveCamera("top", selectedPinRef.current, explodeRef.current);
                  }}
                  title="View from above"
                  aria-label="View from above"
                >
                  <Icon name="top" size={15} />
                  <span>Top</span>
                </button>
                <button
                  type="button"
                  aria-pressed={explode > 0}
                  onClick={toggleExplode}
                  title="Separate or assemble the layers (E)"
                >
                  <Icon name="layers" size={15} />
                  <span>Explode</span>
                </button>
              </div>
            ) : null}
            <button
              type="button"
              className="cvx-hud-btn cvx-expand-btn"
              onClick={() => setExpanded((e) => !e)}
              title={expanded ? "Exit expanded view (Esc)" : "Expand viewer"}
              aria-label={expanded ? "Exit expanded view" : "Expand viewer"}
            >
              <Icon name={expanded ? "min" : "max"} size={16} />
            </button>
          </div>

          <div className="cvx-hint">
            {isFallback
              ? "Still view · Enable WebGL 2 for interactive 3D"
              : isWebGL
                ? "Drag to orbit · Scroll to zoom"
                : "Loading interactive 3D viewer…"}
          </div>

          {expanded && activePin ? (
            <div className="cvx-featured">
              <button type="button" className="cvx-mini" onClick={resetView}>
                <Icon name="back" size={13} />
                <span>All features</span>
              </button>
              <strong>{activePin.label}</strong>
              <p>{activePin.description}</p>
              <div className="cvx-featured-fact">
                {activePin.factLabel} · {activePin.factValue}
              </div>
            </div>
          ) : null}

          {!isFallback ? (
            <div className="cvx-transport">
              <div className={`cvx-group cvx-timebar${!playing ? " cvx-stopped" : ""}`}>
                <button
                  type="button"
                  className="cvx-play-btn"
                  onClick={() => {
                    if (!viewerRef.current) return;
                    setPlaying((p) => !p);
                    dirtyRef.current = true;
                  }}
                  aria-label={playing ? "Pause animation" : "Play animation"}
                  title={playing ? "Pause animation (Space)" : "Play animation (Space)"}
                >
                  <Icon name={playing ? "pause" : "play"} size={14} />
                </button>
                <span className="cvx-motion">{chip.motionLabel}</span>
                <span className="cvx-pulse" aria-hidden="true">
                  <b />
                  <b />
                  <b />
                  <b />
                  <b />
                  <b />
                  <b />
                  <b />
                </span>
                <button
                  type="button"
                  className="cvx-rate"
                  onClick={() => setSpeedIdx((s) => (s + 1) % SPEED_STEPS.length)}
                  title="Change playback speed"
                  aria-label={`Playback speed ${speed} times`}
                >
                  {speed}×
                </button>
              </div>

              <button
                type="button"
                className="cvx-hud-btn cvx-labels-btn"
                aria-pressed={showLabels}
                onClick={() => setShowLabels((l) => !l)}
                title="Toggle feature labels"
                aria-label="Toggle feature labels"
              >
                <Icon name="tag" size={14} />
                <span>Labels</span>
              </button>

              <div className="cvx-spacer" />

              <div className="cvx-group cvx-zoom">
                <button
                  type="button"
                  onClick={() => {
                    viewerRef.current?.zoom(1.22);
                    dirtyRef.current = true;
                  }}
                  title="Zoom out"
                  aria-label="Zoom out"
                >
                  <Icon name="minus" size={14} />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    viewerRef.current?.zoom(0.82);
                    dirtyRef.current = true;
                  }}
                  title="Zoom in"
                  aria-label="Zoom in"
                >
                  <Icon name="plus" size={14} />
                </button>
                <button
                  type="button"
                  className="cvx-home-btn"
                  onClick={handleHome}
                  title="Reset view (R)"
                  aria-label="Reset view"
                >
                  <Icon name="reset" size={14} />
                </button>
              </div>
            </div>
          ) : null}
        </div>

        {/* Side Inspector / Layers Panel */}
        <aside className="cvx-aside" aria-label="Slide inspector and layers">
          <div className="cvx-tabs" role="tablist" aria-label="Inspector views">
            <button
              type="button"
              role="tab"
              aria-selected={tab === "details"}
              aria-controls="cvx-panel-details"
              onClick={() => {
                setTab("details");
                if (asideScrollRef.current) asideScrollRef.current.scrollTop = 0;
              }}
            >
              <Icon name="focus" size={14} />
              <span>Inspector</span>
            </button>
            {!isFallback ? (
              <button
                type="button"
                role="tab"
                aria-selected={tab === "layers"}
                aria-controls="cvx-panel-layers"
                onClick={() => {
                  setTab("layers");
                  if (asideScrollRef.current) asideScrollRef.current.scrollTop = 0;
                }}
              >
                <Icon name="layers" size={14} />
                <span>Layers</span>
              </button>
            ) : null}
          </div>

          <div className="cvx-aside-body" ref={asideScrollRef}>
            {tab === "details" ? (
              <div id="cvx-panel-details" role="tabpanel" className="cvx-panel">
                <div className="cvx-panel-intro">
                  {activePin ? (
                    <>
                      <button type="button" className="cvx-mini-light" onClick={resetView}>
                        <Icon name="back" size={13} />
                        <span>Overview</span>
                      </button>
                      <h3>{activePin.label}</h3>
                      <p>{activePin.description}</p>
                      <div className="cvx-selected-fact">
                        <span>{activePin.factLabel}</span>
                        <strong>{activePin.factValue}</strong>
                      </div>
                    </>
                  ) : (
                    <>
                      <h3>{chip.type}</h3>
                      <p>{chip.detail}</p>
                      <div className="cvx-legend">
                        {chip.legend.map((label, j) => (
                          <span key={label}>
                            <b style={{ backgroundColor: chip.colours[j] }} />
                            {label}
                          </span>
                        ))}
                      </div>
                    </>
                  )}
                </div>

                <div className="cvx-sec cvx-sec-features">
                  <h4>Explore features</h4>
                  <div className="cvx-rows">
                    {chip.pins.map((pin, j) => (
                      <button
                        key={pin.label}
                        type="button"
                        className={`cvx-row${j === hoverPin ? " cvx-row--hover" : ""}`}
                        aria-pressed={selectedPin === j}
                        onClick={() => selectPin(j)}
                        onPointerEnter={() => setHoverPin(j)}
                        onPointerLeave={() => setHoverPin(-1)}
                      >
                        <span className="cvx-order">{fmt(j)}</span>
                        <span>{pin.label}</span>
                        <Icon name="right" size={13} />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="cvx-sec cvx-sec-specs">
                  <h4>Design specifications</h4>
                  <dl className="cvx-facts">
                    {chip.specs.map(([k, val]) => (
                      <div key={k}>
                        <dt>{k}</dt>
                        <dd>{val}</dd>
                      </div>
                    ))}
                    <div>
                      <dt>Borosilicate glass</dt>
                      <dd>75 × 25 mm</dd>
                    </div>
                  </dl>
                </div>

                <div className="cvx-panel-foot">
                  <p className="cvx-footnote">
                    <Icon name="info" size={13} />
                    <span>Concept model · Illustrative motion</span>
                  </p>
                  {onEnquireChip ? (
                    <button
                      type="button"
                      className="btn btn--ghost btn--sm cvx-cta"
                      onClick={() => onEnquireChip(chip.id, chip.subtitle)}
                    >
                      Discuss CV-{chip.id} for your study <span aria-hidden="true">→</span>
                    </button>
                  ) : (
                    <Link className="btn btn--ghost btn--sm cvx-cta" href="/adi-cellvoyage#enquire">
                      Discuss CV-{chip.id} for your study <span aria-hidden="true">→</span>
                    </Link>
                  )}
                </div>
              </div>
            ) : (
              <div id="cvx-panel-layers" role="tabpanel" className="cvx-panel">
                <div className="cvx-panel-intro">
                  <h3>Glass assembly</h3>
                  <p>Separate the layers or hide individual parts to see the internal paths.</p>
                </div>

                <div className="cvx-sec">
                  <label htmlFor="cvx-sep" className="cvx-sep-label">
                    <span>Layer separation</span>
                    <strong>{Math.round(explode * 100)}%</strong>
                  </label>
                  <input
                    id="cvx-sep"
                    type="range"
                    min={0}
                    max={100}
                    value={Math.round(explode * 100)}
                    onChange={(e) => handleSeparation(Number(e.target.value))}
                    className="cvx-range"
                  />
                </div>

                <div className="cvx-sec">
                  <h4>Visible parts</h4>
                  <div className="cvx-layer-list">
                    {layerRows.map((row) => {
                      const isVis = row.keys.every((k) => visibleLayers[k]);
                      return (
                        <button
                          key={row.keys.join(",")}
                          type="button"
                          className="cvx-layer"
                          aria-pressed={isVis}
                          onClick={() => toggleLayerRow(row.keys)}
                        >
                          <Icon name="layers" size={15} />
                          <span className="cvx-layer-txt">
                            <strong>{row.title}</strong>
                            <small>{row.description}</small>
                          </span>
                          <span className="cvx-layer-eye">
                            <Icon name={isVis ? "eye" : "hide"} size={15} />
                          </span>
                        </button>
                      );
                    })}
                  </div>
                  <button type="button" className="cvx-mini-light cvx-show-all" onClick={showAllLayers}>
                    Show all layers
                  </button>
                </div>
              </div>
            )}
          </div>
        </aside>
      </div>

      {/* Bottom 7-Chip Specimen Rack */}
      <nav className="cvx-rack" ref={rackRef} aria-label="Select a microfluidic chip concept">
        {CHIPS.map((item, i) => (
          <button
            key={item.id}
            type="button"
            className="cvx-tile"
            title={item.subtitle}
            aria-label={`CV-${item.id}: ${item.subtitle}`}
            aria-current={chipIdx === i ? "true" : undefined}
            onClick={() => pickChip(i)}
          >
            <span className="cvx-index">{fmt(i)}</span>
            <span className="cvx-tile-media">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={item.thumb} alt="" width={160} height={96} loading="lazy" />
            </span>
            <span className="cvx-tile-name">{item.name}</span>
          </button>
        ))}
      </nav>

      {/* Native Accessible Viewer Guide Dialog */}
      <dialog
        ref={guideRef}
        className="cvx-dialog"
        aria-labelledby="cvx-guide-title"
        {...({ closedby: "any" } as Record<string, string>)}
      >
        <div className="cvx-dialog-head">
          <h2 id="cvx-guide-title">Exploring the chips</h2>
          <button type="button" className="cvx-dialog-close" onClick={closeGuide} aria-label="Close guide">
            <Icon name="close" size={16} />
          </button>
        </div>
        <p>
          Pick a chip from the strip below. Select a label or a part of the model to focus on it. Use the Inspector to move between features.
        </p>
        <div className="cvx-keys">
          <div>
            <span>Rotate</span>
            <kbd>Drag</kbd>
          </div>
          <div>
            <span>Zoom</span>
            <kbd>Scroll or pinch</kbd>
          </div>
          <div>
            <span>Pan</span>
            <kbd>Right-drag or two fingers</kbd>
          </div>
          <div>
            <span>Switch chips</span>
            <kbd>← →</kbd>
          </div>
          <div>
            <span>Play or pause</span>
            <kbd>Space</kbd>
          </div>
          <div>
            <span>Explode layers</span>
            <kbd>E</kbd>
          </div>
          <div>
            <span>Reset view</span>
            <kbd>R</kbd>
          </div>
          <div>
            <span>Leave focus or expanded view</span>
            <kbd>Esc</kbd>
          </div>
        </div>
        <h3>Reading the model</h3>
        <p>
          Each 75 × 25 mm glass slide represents a concept from the CellVoyage parametric microfluidic design research report (§§2.1–2.7) and the ResearchSat strategy brief of 18 December 2026. Perfusion and Multiculture show a representative circuit. Protein shows six capillaries grouped into three pairs.
        </p>
        <p>
          Dimensions in the inspector are nominal. Layer thickness, paths, fittings and microscopic features are stylised for visibility. Tracers and colour fronts show the transport concept at an illustrative speed. No flow simulation, fabrication, performance prediction or flight qualification is implied.
        </p>
        <p>
          Export PNG saves the current camera view and visible layers without interface labels at 2,560 pixels on the longer edge. All seven models run locally in your browser with Three.js and WebGL 2.
        </p>
      </dialog>

      {toast ? (
        <div className="cvx-toast" role="status" aria-live="polite">
          {toast}
        </div>
      ) : null}
    </div>
  );
}
