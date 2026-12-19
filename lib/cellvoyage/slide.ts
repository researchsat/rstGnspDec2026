import * as T from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { CHIPS, type ChipDef, type ChipLayerKey } from "./catalog";
import { createOptics } from "./optics";

const V = T.Vector3;
const pi = Math.PI;

type HoleSpec = [x: number, z: number, r: number];

type BatchEntry = {
  layer: ChipLayerKey;
  order: number;
  mat: T.Material;
  list: T.BufferGeometry[];
};

type TraceSpec = {
  path: T.CatmullRomCurve3;
  y: number;
  size: number;
  rate: number;
  len: number;
  n: number;
  l: "core" | "upper";
  mode: number;
  offset: number;
  samples?: T.Vector3[];
};

export type ChipPin3D = {
  pos: T.Vector3;
  layer: ChipLayerKey;
};

export type BuiltChip = {
  root: T.Group;
  groups: Record<ChipLayerKey, T.Group>;
  levels: Record<ChipLayerKey, number>;
  pins: ChipPin3D[];
  explode: (f: number) => void;
  tick: (t: number) => void;
  free: () => void;
};

function outline(w: number, h: number, r: number): T.Shape {
  const x = w / 2;
  const z = h / 2;
  const rad = Math.min(r, x * 0.99, z * 0.99);
  const s = new T.Shape();
  s.moveTo(x - rad, -z);
  s.absarc(x - rad, -z + rad, rad, -pi / 2, 0, false);
  s.absarc(x - rad, z - rad, rad, 0, pi / 2, false);
  s.absarc(-x + rad, z - rad, rad, pi / 2, pi, false);
  s.absarc(-x + rad, -z + rad, rad, pi, pi * 1.5, false);
  s.closePath();
  return s;
}

function block(w: number, d: number, h: number, r: number, b = 0.04, holes: HoleSpec[] = []): T.ExtrudeGeometry {
  const bev = Math.min(b, w * 0.12, d * 0.12, h * 0.33);
  const s = outline(w - 2 * bev, d - 2 * bev, Math.max(0.015, r - bev));
  holes.forEach(([x, z, hr]) => {
    const path = new T.Path();
    path.absarc(x, -z, hr, 0, 2 * pi, true);
    s.holes.push(path);
  });
  const geo = new T.ExtrudeGeometry(s, {
    depth: h - 2 * bev,
    bevelEnabled: bev > 0,
    bevelSize: bev,
    bevelThickness: bev,
    bevelSegments: 3,
    curveSegments: 8
  });
  geo.rotateX(-pi / 2);
  geo.translate(0, bev - h / 2, 0);
  return geo;
}

function lettering(chip: ChipDef): T.MeshBasicMaterial {
  const can = document.createElement("canvas");
  can.width = 3072;
  can.height = 1024;
  const c = can.getContext("2d");
  if (c) {
    c.scale(3072 / 75, 3072 / 75);
    c.translate(37.5, 12.5);
    c.strokeStyle = "#D4ECEA";
    c.fillStyle = "#E8F6F5";
    c.lineWidth = 0.035;
    c.font = "600 0.89px 'Sans', 'Public Sans', Arial, sans-serif";
    c.fillText("RESEARCHSAT", -33, -10.65);
    c.font = "500 0.87px 'Sans', 'Public Sans', Arial, sans-serif";
    c.fillText(`CV-${chip.id}`.toUpperCase(), 23.1, -10.65);
    c.font = "0.66px 'Mono', ui-monospace, monospace";
    c.fillText(`CELLVOYAGE     /     0${chip.index + 1}`, -33, 11.46);
    c.fillText("75 × 25   MM", 24.4, 11.46);

    for (let i = -18; i <= 18; i++) {
      const h = i % 5 === 0 ? 0.69 : 0.31;
      for (const j of [-1, 1]) {
        c.beginPath();
        c.moveTo(i, 11.52 * j);
        c.lineTo(i, (11.52 - h) * j);
        c.stroke();
      }
    }
    for (const x of [-35.45, 35.45]) {
      for (const z of [-10.83, 10.83]) {
        c.beginPath();
        c.arc(x, z, 0.41, 0, 2 * pi);
        c.moveTo(x - 0.7, z);
        c.lineTo(x + 0.7, z);
        c.moveTo(x, z - 0.7);
        c.lineTo(x, z + 0.7);
        c.stroke();
      }
    }
    for (const x of [-35.45, 35.45]) {
      for (let i = -6; i <= 6; i++) {
        c.beginPath();
        c.moveTo(x, i * 1.25);
        c.lineTo(x + Math.sign(x) * (i % 3 === 0 ? -0.61 : -0.32), i * 1.25);
        c.stroke();
      }
    }
  }
  const tx = new T.CanvasTexture(can);
  tx.anisotropy = 8;
  tx.colorSpace = T.SRGBColorSpace;
  return new T.MeshBasicMaterial({ map: tx, transparent: true, opacity: 0.86, depthWrite: false });
}

export function makeChip(i: number, clock: { value: number }): BuiltChip {
  const chip = CHIPS[i];
  const root = new T.Group();
  const groups = {} as Record<ChipLayerKey, T.Group>;
  const batches = new Map<string, BatchEntry>();
  const m = createOptics(clock);
  const anim: ((t: number) => void)[] = [];
  const paths: TraceSpec[] = [];
  const holes: HoleSpec[] = [];
  const pins: ChipPin3D[] = [];
  const zs = [-7.45, 0, 7.45];

  let seed = 2377 + i;
  const rnd = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  const layerIds: ChipLayerKey[] = ["base", "wafer", "core", "film", "upper", "cover", "ports", "dome"];
  for (const id of layerIds) {
    const g = new T.Group();
    g.name = id;
    groups[id] = g;
    root.add(g);
  }

  const steel = m(3, 0xc4d7e5);
  const bright = m(3, 0xecfcff);
  const dark = m(7, 0x0a1422);
  const seal = m(7, 0x142436);
  const copper = m(3, 0xffac65);
  const edge = m(4, 0x7bcbdc, 0.75);
  const pale = m(4, 0xa9e6ee, 0.91);
  const shade = m(7, 0x051933, 0.76);
  const aqua = 0x04bcff;
  const mint = 0x07e8c6;
  const amber = 0xff9846;
  const pink = 0xff82b4;
  const lav = 0xb090ff;
  const wet = (c: number, alpha = 0.87) => m(5, c, alpha);

  function addStatic(layer: ChipLayerKey, geo: T.BufferGeometry, mat: T.Material, order: number, x = 0, y = 0, z = 0) {
    geo.translate(x, y, z);
    const id = `${layer}:${order}:${mat.uuid}`;
    const existing = batches.get(id);
    if (existing) existing.list.push(geo);
    else batches.set(id, { layer, order, mat, list: [geo] });
  }

  function addLive(layer: ChipLayerKey, geo: T.BufferGeometry, mat: T.Material, order: number, x = 0, y = 0, z = 0) {
    const a = new T.Mesh(geo, mat);
    a.position.set(x, y, z);
    a.renderOrder = order;
    groups[layer].add(a);
    return a;
  }

  const disk = (l: ChipLayerKey, x: number, y: number, z: number, r: number, h: number, mat: T.Material, k: number, seg = 40) =>
    addStatic(l, new T.CylinderGeometry(r, r, h, seg), mat, k, x, y, z);

  const tor = (l: ChipLayerKey, x: number, y: number, z: number, r: number, w: number, mat: T.Material, k: number, seg = 48) =>
    addStatic(l, new T.TorusGeometry(r, w, 8, seg).rotateX(pi / 2), mat, k, x, y, z);

  const orb = (layer: ChipLayerKey, x: number, y: number, z: number, r: number, col: T.Material, k: number, scaleY = 1, n = 12) =>
    addStatic(layer, new T.SphereGeometry(r, n, Math.ceil(n * 0.67)).scale(1, scaleY, 1), col, k, x, y, z);

  const rect = (l: ChipLayerKey, x: number, y: number, z: number, len: number, wid: number, h: number, r: number, mat: T.Material, k: number) =>
    addStatic(l, block(len, wid, h, r, 0.055), mat, k, x, y, z);

  const line = (pts: [number, number][]) =>
    new T.CatmullRomCurve3(
      pts.map(([x, z]) => new V(x, 0, z)),
      false,
      "centripetal"
    );

  const tube = (l: ChipLayerKey, path: T.CatmullRomCurve3, y: number, r: number, mat: T.Material, k: number, flat = 0.7) => {
    const geo = new T.TubeGeometry(path, Math.max(18, path.points.length * 7), r, 12, false);
    geo.scale(1, flat, 1);
    addStatic(l, geo, mat, k, 0, y, 0);
  };

  function trace(pts: [number, number][], y: number, size: number, rate = 1, l: "core" | "upper" = "core", mode = 0) {
    const path = line(pts);
    const len = path.getLength();
    const n = Math.max(2, Math.floor(len / 3.2));
    paths.push({ path, y, size, rate, len, n, l, mode, offset: rnd() });
  }

  function track(
    pts: [number, number][],
    rad = 0.39,
    col = aqua,
    l: "core" | "upper" = "core",
    y = 0.06,
    flow = true,
    rate = 1
  ) {
    const path = line(pts);
    const rank = l === "upper" ? 18 : 7;
    tube(l, path, y - 0.32, rad + 0.43, m(4, col, 0.17), rank, 0.51);
    tube(l, path, y - 0.17, rad + 0.27, shade, rank, 0.41);
    tube(l, path, y - 0.09, rad + 0.12, edge, rank + 1, 0.42);
    tube(l, path, y, rad, wet(col, 0.96), rank + 2, 0.58);
    tube(l, path, y + rad * 0.37, rad * 0.31, wet(col, 0.7), rank + 3, 0.48);
    if (flow) trace(pts, y + rad * 0.61 + 0.02, Math.min(0.138, rad * 0.49), rate, l);
  }

  function port(x: number, z: number, col = aqua, scale = 1) {
    const s = scale;
    const l: ChipLayerKey = "ports";
    const y = 1.53;
    holes.push([x, z, 0.77 * s]);
    const upperPort = i === 5 && col === aqua;
    const mount: ChipLayerKey = upperPort ? "upper" : "core";
    const yy = upperPort ? 0.39 : 0;
    const level = upperPort ? 20 : 13;
    disk(mount, x, 0.06 + yy, z, 1.09 * s, 0.68, shade, level);
    tor(mount, x, 0.37 + yy, z, 0.91 * s, 0.123 * s, edge, level + 1);
    disk(mount, x, 0.58 + yy, z, 0.57 * s, 0.83, wet(col), level + 2);
    disk(mount, x, 0.25 + yy, z, 0.71 * s, 0.57, edge, level + 1);
    disk(l, x, y - 1, z, 0.65 * s, 1.12, steel, 27);
    disk(l, x, y - 0.6, z, 0.86 * s, 1.08, seal, 28);
    disk(l, x, y + 0.04, z, 1.75 * s, 0.15, seal, 29);
    tor(l, x, y + 0.12, z, 1.58 * s, 0.105 * s, steel, 30);
    disk(l, x, y + 0.35 * s, z, 1.45 * s, 0.52 * s, steel, 31, 12);
    tor(l, x, y + 0.64 * s, z, 1.3 * s, 0.11 * s, bright, 32);
    tor(l, x, y + 0.69 * s, z, 1.13 * s, 0.088 * s, wet(col, 1), 32);
    disk(l, x, y + 0.96 * s, z, 1.02 * s, 0.72 * s, steel, 33);
    tor(l, x, y + 1.08 * s, z, 1.015 * s, 0.046 * s, dark, 34);
    tor(l, x, y + 1.32 * s, z, 0.95 * s, 0.1 * s, bright, 35);
    disk(l, x, y + 1.33 * s, z, 0.81 * s, 0.075 * s, dark, 36);
    tor(l, x, y + 1.38 * s, z, 0.67 * s, 0.052 * s, steel, 37);
    disk(l, x, y + 1.38 * s, z, 0.49 * s, 0.021 * s, wet(col, 0.67), 38);
  }

  function bed(x: number, z: number, L: number, W: number, col: number, r = 0.7) {
    rect("core", x, -0.38, z, L + 0.38, W + 0.38, 0.16, r + 0.2, pale, 5);
    rect("core", x, -0.29, z, L + 0.15, W + 0.15, 0.14, r + 0.1, shade, 6);
    rect("core", x, -0.15, z, L, W, 0.22, r, wet(col, 0.52), 7);
  }

  function serp(x1: number, x2: number, z: number, amp: number, turns: number): [number, number][] {
    const pts: [number, number][] = [[x1, z]];
    const step = (x2 - x1) / (turns * 2 + 1);
    for (let j = 0; j < turns; j++) {
      const k = x1 + step * (1 + j * 2);
      const v = j % 2 ? -1 : 1;
      pts.push(
        [k, z + amp * v * 0.76],
        [k + 0.28 * step, z + amp * v],
        [k + 0.72 * step, z + amp * v],
        [k + step, z + amp * v * 0.76]
      );
    }
    pts.push([x2, z]);
    return pts;
  }

  function edgeRim(y: number, l: ChipLayerKey, k: number, a: number, b: number) {
    const pts = outline(74.65, 24.65, 1.2).getPoints(10).map((p) => new V(p.x, y, -p.y));
    const geo = new T.BufferGeometry().setFromPoints(pts);
    const o = new T.LineLoop(
      geo,
      new T.LineBasicMaterial({ color: a, opacity: b, transparent: true, depthWrite: false })
    );
    o.renderOrder = k;
    groups[l].add(o);
  }

  // Glass, tracks, and cover are separable. All dimensions here are in display mm.
  addStatic("base", block(75, 25, 1.7, 1.6, 0.26), m(0, 0x215876, 0.82), 1, 0, -1.49, 0);
  edgeRim(-2.15, "base", 2, 0x85eaff, 0.88);
  edgeRim(-0.77, "base", 2, 0xb1eeff, 0.58);
  addStatic("wafer", block(74.94, 24.94, 1.31, 1.56, 0.16), m(1, 0x24658a, 0.15), 3, 0, 0.04, 0);
  edgeRim(0.58, "wafer", 4, 0xb3ffff, 0.62);

  if (i === 0) {
    zs.forEach((z) => {
      bed(0, z, 25, 6, 0x0aaee0, 0.64);
      for (const sign of [-1, 1]) {
        const vec = (a: [number, number][]) => (sign < 0 ? a : a.slice().reverse());
        track(vec([[32.5 * sign, z], [25 * sign, z], [21 * sign, z]]), 0.41);
        for (const side of [-1, 1]) {
          track(
            vec([[21 * sign, z], [19.8 * sign, z + side * 0.2], [17 * sign, z + side * 1.32], [16.7 * sign, z + side * 1.32]]),
            0.29
          );
          for (const end of [-1, 1]) {
            const dz = side * (1.32 + end * 0.75);
            track(vec([[16.7 * sign, z + side * 1.32], [15.6 * sign, z + side * 1.32], [13.8 * sign, z + dz], [12.25 * sign, z + dz]]), 0.235);
          }
        }
        port(sign * 32.5, z);
      }
      for (let j = 0; j < 6; j++) {
        for (let q = 0; q < 29; q++) {
          const x = -11.8 + 0.82 * q + (j % 2) * 0.32;
          const d = z - 2.28 + j * 0.91 + (rnd() - 0.5) * 0.24;
          orb("core", x, -0.005, d, 0.29 + rnd() * 0.094, m(6, q % 3 ? 0xf7ae5c : 0xffcc79, 0.9), 10, 0.32, 8);
          orb("core", x, 0.1, d, 0.124, m(6, 0xffe7b3), 11, 0.5, 6);
        }
      }
      for (const b of [-2.07, -0.57, 0.57, 2.07]) {
        trace([[-12.35, z + b], [-8, z + b * 1.07], [8, z + b * 1.07], [12.35, z + b]], 0.32, 0.134, 0.64);
      }
    });
  }

  if (i === 1) {
    zs.forEach((z, row) => {
      bed(0, z, 18, 6, 0x148dba, 0.8);
      for (const sign of [-1, 1]) {
        const order = (a: [number, number][]) => (sign < 0 ? a : a.slice().reverse());
        track(order([[32.5 * sign, z], [27 * sign, z], [23 * sign, z], [19 * sign, z]]), 0.48);
        for (const d of [-1, 1]) {
          track(
            order([
              [19 * sign, z],
              [17.3 * sign, z + d * 0.23],
              [14 * sign, z + 1.86 * d],
              [12.4 * sign, z + 2.13 * d],
              [8.84 * sign, z + 2.13 * d]
            ]),
            0.43
          );
        }
        port(32.5 * sign, z);
      }
      rect("core", 0, 0.045, z, 18, 2.24, 0.43, 0.4, m(5, 0x5c78e4, 0.54), 10);
      for (const d of [-1, 1]) {
        const mid = z + d * 2.13;
        track([[-8.92, mid], [0, mid], [8.92, mid]], 0.71, 0x00cff6, "core", 0.02, true, 0.7);
        for (let q = 0; q < 49; q++) {
          const x = -8.62 + q * 0.36;
          disk("core", x, 0.15, z + 1.2 * d, 0.109, 0.87, pale, 12, 10);
          disk("core", x, 0.593, z + 1.2 * d, 0.082, 0.025, bright, 13, 10);
        }
      }
      for (let j = 0; j < 7; j++) {
        const x = (j - 3) * 2.42;
        tor("core", x, 0.26, z, 0.85, 0.071, edge, 11, 28);
        disk("core", x, 0.22, z, 0.79, 0.09, shade, 11, 24);
        orb("core", x, 0.39, z, 0.564, m(6, 0xff913e), 12, 0.86, 20);
        for (let n = 0; n < 30; n++) {
          const b = 1 - (2 * (n + 0.5)) / 30;
          const a = n * 2.4 + row + j * 0.43;
          const rr = 0.51 * Math.sqrt(1 - b * b);
          orb("core", x + rr * Math.cos(a), 0.38 + b * 0.43, z + rr * Math.sin(a), 0.15 + 0.08 * rnd(), m(6, n % 3 === 0 ? 0xffcc61 : 0xff8936), 13, 1, 8);
        }
      }
    });
  }

  if (i === 2) {
    zs.forEach((z) => {
      port(-30, z, amber);
      port(32.5, z);
      disk("core", -30, -0.02, z, 3.01, 0.48, wet(amber), 9);
      tor("core", -30, 0.24, z, 3.01, 0.14, pale, 10);
      tor("core", -30, 0.26, z, 2.77, 0.055, copper, 11);
      const loop = serp(-26.95, -12.9, z, 2.28, 5);
      track(loop, 0.288, amber, "core", 0.1, true, 0.92);
      track([[-12.96, z], [-11.3, z], [-9.4, z]], 0.153, amber);
      for (const d of [-1, 1]) rect("core", -12, 0.075, z + 0.46 * d, 1.46, 0.42, 0.58, 0.2, bright, 11);
      for (const [extra, mat, y, k] of [
        [0.22, pale, -0.2, 5],
        [0.1, shade, -0.08, 6],
        [0, m(9, 0x0ebdd6, 0.93), 0.08, 7]
      ] as [number, T.Material, number, number][]) {
        const s = new T.Shape();
        s.absellipse(0, 0, 11 + extra, 3.4 + extra, 0, pi * 2, false, 0);
        const geo = new T.ExtrudeGeometry(s, { depth: 0.12, bevelEnabled: false, curveSegments: 60 }).rotateX(-pi / 2);
        addStatic("core", geo, mat, k, 1, y, z);
      }
      for (const j of [-1, -0.48, 0, 0.48, 1]) {
        trace([[-9.65, z], [-5, z + j * 2.2], [1, z + j * 2.73], [7, z + j * 2.2], [11.65, z]], 0.32, 0.115, 1.01);
      }
      track([[11.72, z], [16, z], [26, z], [32.5, z]], 0.42, 0x20ddeb);
    });
  }

  if (i === 3) {
    zs.forEach((z) => {
      for (const d of [-1, 1]) {
        port(-32.5, z + 1.88 * d, d < 0 ? aqua : pink, 0.84);
        track([[-32.5, z + d * 1.88], [-26, z + d * 1.88], [-24, z + d * 1.66], [-20, z]], 0.34, d < 0 ? aqua : pink);
      }
      track([[-20, z], [-14, z], [-9.9, z]], 0.43, mint);
      bed(-0.9, z, 18, 5.05, 0x1284af);
      for (let q = 0; q < 68; q++) {
        const x = -9.32 + rnd() * 10.81;
        const u = z + (rnd() - 0.5) * 4.23;
        const r = 0.162 + rnd() * 0.16;
        const cell = addLive("core", new T.SphereGeometry(r, 10, 7).scale(1, 0.92, 1), m(6, q % 3 ? 0xf565a0 : 0xffa3ac), 11, x, 0.19, u);
        anim.push((t) => {
          cell.position.y = 0.19 + 0.085 * Math.sin(q + t * 1.33);
          cell.position.x = x + 0.088 * Math.sin(t * 1.57 + q * 3);
        });
        const centre = addLive("core", new T.SphereGeometry(r * 0.39, 8, 6).scale(1, 0.53, 1), m(6, 0xffc6d8), 12, x, 0.19 + r * 0.82, u);
        anim.push(() => {
          centre.position.copy(cell.position);
          centre.position.y += r * 0.82;
        });
      }
      for (const x of [2.18, 4.25, 6.32]) {
        for (let j = -5; j <= 5; j++) {
          const b = x - 0.235 * Math.abs(j);
          disk("core", b, 0.22, z + j * 0.431, 0.156, 0.85, pale, 11, 12);
          disk("core", b, 0.655, z + j * 0.431, 0.124, 0.02, bright, 12, 12);
        }
      }
      for (const dz of [-1.51, -0.65, 0.65, 1.51]) {
        trace([[-9.9, z], [-7, z + dz], [6.6, z + dz], [8.2, z]], 0.57, 0.106, 0.45);
      }
      track([[8.1, z], [18, z], [32.5, z]], 0.41, mint);
      port(32.5, z, mint);
    });
  }

  if (i === 4) {
    port(-32.5, 0, mint, 1.24);
    port(32.5, 0, mint, 1.24);
    const loop = serp(-32.5, -11.12, 0, 7.05, 6);
    track(loop, 0.54, mint, "core", 0.1, true, 1.58);
    const x = -8.2;
    track([[-11.4, 0], [x, 0.62], [-4.65, 0]], 0.62, mint);
    disk("core", x, 0.05, 0, 3.04, 0.41, wet(0x0abda0), 10);
    bed(10.5, 0, 30, 1.56, 0x13eebb);
    track([[-4.65, 0], [6, 0], [25.5, 0]], 0.58, mint, "core", 0.08, true, 1.56);
    for (let t = 0; t < 67; t++) {
      for (const d of [-1, 1]) {
        orb("core", -4.22 + t * 0.448, 0.17, d * 0.58, 0.156, m(6, 0xffcb83), 12, 0.59, 8);
      }
    }
    track([[25.5, 0], [29, 0], [32.5, 0]], 0.44, mint);
    for (const d of [-1, 1]) {
      for (let j = 0; j <= 30; j++) {
        rect("wafer", j - 4.5, 0.61, 2.15 * d, 0.047, j % 5 === 0 ? 0.89 : 0.45, 0.045, 0.021, edge, 6);
      }
    }
    holes.push([x, 0, 2.95]);
    tor("dome", x, 1.73, 0, 3.12, 0.32, steel, 29);
    tor("dome", x, 1.87, 0, 2.97, 0.11, bright, 30);
    const dome = new T.SphereGeometry(3, 54, 26, 0, 2 * pi, 0, pi / 2).scale(1, 1.47, 1);
    addStatic("dome", dome, m(8, 0x68efff, 0.98), 34, x, 1.83, 0);
    rect("dome", x + 0.17, 2.68, 0, 0.3, 4.22, 3.41, 0.15, pale, 31);
    tor("dome", x, 5.92, 0, 1.19, 0.15, steel, 35);
    disk("dome", x, 6.03, 0, 1.11, 0.28, pale, 36);
    for (let j = 0; j < 12; j++) {
      const a = (j * pi) / 6;
      disk("dome", x + 0.79 * Math.cos(a), 6.19, 0.79 * Math.sin(a), 0.086, 0.05, dark, 37, 10);
    }
    for (let j = 0; j < 18; j++) {
      const ph = rnd() * 6.28;
      const r = 0.16 + rnd() * 0.36;
      const xx = x - 1.01 + rnd() * 0.38;
      const zz = (rnd() - 0.5) * 2.51;
      const yy = 1.95 + rnd() * 2.75;
      const ball = addLive("dome", new T.SphereGeometry(r, 14, 10), m(8, 0xffffff, 1), 32, xx, yy, zz);
      anim.push((t) => {
        ball.position.set(xx + 0.29 * Math.sin(t * 2 + ph), yy + 0.26 * Math.cos(t * 1.35 + ph), zz + 0.32 * Math.sin(ph + t * 1.45));
      });
    }
  }

  if (i === 5) {
    for (const d of [-1, 1]) {
      const l: "upper" | "core" = d === -1 ? "upper" : "core";
      const y = d === -1 ? 0.55 : -0.31;
      const col = d === -1 ? aqua : 0xff7547;
      for (const sign of [-1, 1]) port(sign * 32.5, d * 5.5, col, 1.1);
      const ps: [number, number][] = [
        [-32.5, 5.5 * d],
        [-21, 5.5 * d],
        [-17, 4.94 * d],
        [-11, 0.39 * d],
        [-9, 0.12 * d],
        [9, 0.12 * d],
        [11, 0.39 * d],
        [17, 4.94 * d],
        [21, 5.5 * d],
        [32.5, 5.5 * d]
      ];
      track(ps, 0.59, col, l, y, true, d < 0 ? 0.75 : 1.34);
      rect(l, 0, y - 0.19, 0.12 * d, 18, 1.92, 0.1, 0.44, wet(col, 0.41), l === "upper" ? 18 : 6);
      const vac = addLive("core", block(18, 1.9, 0.73, 0.85, 0.1), m(4, 0x6e78c2, 0.8), 12, 0, 0.02, d * 3.2);
      const bar = addLive("core", block(17.48, 1.34, 0.56, 0.58, 0.1), m(7, 0x1e2354, 0.97), 13, 0, 0.18, d * 3.2);
      anim.push((t) => {
        vac.position.z = bar.position.z = d * (3.21 + 0.24 * Math.sin(t * 1.45));
        bar.scale.z = 1 - 0.11 * Math.sin(t * 1.45);
      });
      track([[-23, 8.68 * d], [-13, 8.68 * d], [-10.8, 8.33 * d], [-7.8, 3.2 * d]], 0.27, lav, "core", 0.03, false);
      port(-23, d * 8.68, lav, 0.71);
    }
    rect("film", 0, 0.087, 0, 18.51, 3.18, 0.165, 0.46, m(4, 0xcfb4f3, 0.76), 14);
    for (let j = 0; j < 36; j++) {
      for (let d = -2; d <= 2; d++) {
        disk("film", j * 0.49 - 8.59, 0.173, 0.56 * d, 0.108, 0.02, shade, 15, 10);
      }
    }
    anim.push((t) => {
      groups.film.scale.z = 1 + 0.11 * Math.sin(t * 1.45);
    });
  }

  if (i === 6) {
    for (const d of [-1, 1]) {
      rect("wafer", 0, 0.67, 10.59 * d, 46, 0.59, 0.32, 0.3, copper, 7);
      for (const n of [-1, 1]) {
        for (let p = 0; p < 7; p++) {
          rect("wafer", n * (22.77 - p * 0.57), 0.71, d * 10.59, 0.3, 1, 0.25, 0.058, bright, 8);
        }
      }
    }
    for (const z of [-7.2, 0, 7.2]) {
      port(-32.5, z, aqua, 1.03);
      track([[-32.5, z], [-28, z], [-24, z]], 0.43, aqua, "core", 0, false);
      for (const d of [-1, 1]) {
        const b = z + d * 1.8;
        track([[-24, z], [-22.3, z + d * 0.22], [-19.2, b], [-17.5, b]], 0.27, aqua, "core", 0.05, false);
        rect("core", 0, -0.17, b, 35.55, 1.15, 0.16, 0.43, pale, 8);
        rect("core", 0, -0.04, b, 35.38, 0.98, 0.19, 0.35, shade, 9);
        rect("core", 0, 0.12, b, 35, 0.73, 0.31, 0.3, m(10, 0x80dffd, 0.97), 10);
        track([[17.5, b], [22, b], [30, b]], 0.285, lav, "core", 0.03, false);
        disk("core", 30, 0.01, b, 1.25, 0.52, wet(0x8b58fc), 11);
        tor("core", 30, 0.268, b, 1.23, 0.115, pale, 12);
        rect("core", 0, 0.31, b, 4, 1.12, 0.28, 0.21, m(4, 0xf1d7ff, 0.47), 13);
        for (const at of [-2, 2]) rect("core", at, 0.42, b, 0.09, 1.29, 0.21, 0.04, bright, 14);
        for (let j = 0; j < 10; j++) {
          const x = (j < 5 ? -1 : 1) * (3 + rnd() * 12.9);
          const ph = rnd() * 6.28;
          const s = 0.16 + rnd() * 0.38;
          const crystal = addLive("core", new T.OctahedronGeometry(s).scale(1.3, 1, 1), m(6, j % 2 ? 0xffc68a : 0xe0f5ff), 14, x, 0.43, b);
          crystal.rotation.y = ph;
          crystal.rotation.z = ph;
          anim.push((t) => {
            crystal.scale.setScalar(0.67 + 0.32 * Math.sin(0.68 * t + ph));
          });
        }
        trace([[-17.5, b], [0, b], [17.5, b]], 0.42, 0.088, 1, "core", 1);
      }
    }
  }

  addStatic("cover", block(75, 25, 0.82, 1.58, 0.16, holes), m(2, 0x75c0df, 0.1), 24, 0, 1.12, 0);
  edgeRim(1.42, "cover", 25, 0xe3ffff, 0.95);
  edgeRim(0.78, "cover", 25, 0x90c9fa, 0.66);
  addStatic("cover", new T.PlaneGeometry(75, 25).rotateX(-pi / 2), lettering(chip), 26, 0, 1.548, 0);

  // Each static material pass is batched, including repeated cells and microstructures.
  for (const { layer, order, mat, list } of batches.values()) {
    const flat = list.map((g) => (g.index ? g.toNonIndexed() : g));
    const geo = flat.length > 1 ? mergeGeometries(flat) : flat[0];
    if (!geo) continue;
    const obj = new T.Mesh(geo, mat);
    obj.renderOrder = order;
    groups[layer].add(obj);
  }

  const dummy = new T.Object3D();
  const axis = new V(1, 0, 0);
  const vec = new V();
  for (const l of ["core", "upper"] as const) {
    const specs = paths.filter((p) => p.l === l);
    if (!specs.length) continue;
    const total = specs.reduce((s, p) => s + p.n, 0);
    const cloud = new T.InstancedMesh(
      new T.SphereGeometry(1, 10, 6),
      new T.MeshBasicMaterial({ color: 0xf6fffa, transparent: true, depthWrite: false }),
      total
    );
    cloud.frustumCulled = false;
    cloud.renderOrder = l === "core" ? 16 : 23;
    groups[l].add(cloud);
    // Sample each centreline once. Distance, not spline parameter, advances the tracers.
    specs.forEach((p) => {
      p.samples = p.path.getSpacedPoints(Math.max(120, Math.ceil(p.len * 10)));
    });
    anim.push((t) => {
      let index = 0;
      for (const p of specs) {
        const samples = p.samples;
        if (!samples) continue;
        for (let j = 0; j < p.n; j++) {
          const u = (j + p.offset) / p.n;
          let f = p.mode ? u + 0.021 * Math.sin(j * 7.32 + t * 1.28) : (u + (t * 8.6 * p.rate) / p.len) % 1;
          f = Math.max(0.001, Math.min(f, 0.999)) * (samples.length - 1);
          const q = Math.floor(f);
          const v = samples[q];
          const w = samples[q + 1];
          dummy.position.lerpVectors(v, w, f - q);
          dummy.position.y = p.y;
          dummy.quaternion.setFromUnitVectors(axis, vec.subVectors(w, v).normalize());
          dummy.scale.set(p.size * (p.mode ? 1 : 2.37), p.size * 0.87, p.size);
          dummy.updateMatrix();
          cloud.setMatrixAt(index++, dummy.matrix);
        }
      }
      cloud.instanceMatrix.needsUpdate = true;
    });
  }

  const levels: Record<ChipLayerKey, number> = {
    base: -7.9,
    wafer: -3.6,
    core: i === 5 ? -1.6 : 0,
    film: 1.25,
    upper: 4,
    cover: i === 5 ? 8 : 6.3,
    ports: i === 5 ? 11 : 10,
    dome: 6.3
  };

  function explode(f: number) {
    for (const [id, g] of Object.entries(groups) as [ChipLayerKey, T.Group][]) {
      g.position.y = levels[id] * f;
    }
  }

  function tick(t: number) {
    clock.value = t;
    for (const run of anim) run(t);
  }

  function free() {
    const mats = new Set<T.Material>();
    root.traverse((o) => {
      const obj = o as T.Mesh | T.LineLoop | T.InstancedMesh;
      if (obj.geometry) obj.geometry.dispose();
      if ("isInstancedMesh" in obj && obj.isInstancedMesh) obj.dispose();
      if (obj.material) {
        if (Array.isArray(obj.material)) obj.material.forEach((mat) => mats.add(mat));
        else mats.add(obj.material);
      }
    });
    for (const a of mats) {
      const basic = a as T.MeshBasicMaterial;
      if (basic.map) basic.map.dispose();
      a.dispose();
    }
  }

  for (const p of chip.pins) {
    pins.push({
      pos: new V(p.x, p.layer === "ports" ? 2.88 : p.layer === "dome" ? 4 : 0.41, p.z),
      layer: p.layer
    });
  }

  tick(clock.value);
  explode(0);
  return { root, groups, levels, pins, explode, tick, free };
}
