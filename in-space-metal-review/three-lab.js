// Interactive Three.js 3D Observatory & Solidification Physics Lab
// Imports Three.js via importmap defined in index.html.

export async function initThreeLab({ container, hudEl, onSelectMission, onPhysicsChange }) {
  let THREE, OrbitControls;
  try {
    THREE = await import("three");
    ({ OrbitControls } = await import("three/addons/controls/OrbitControls.js"));
  } catch (err) {
    renderFallback(container, "3D WebGL view requires Three.js module loading (offline or CDN blocked). All report data, charts, and tables remain fully interactive below.");
    return null;
  }

  // Test WebGL support safely
  const canvas = document.createElement("canvas");
  const gl = canvas.getContext("webgl2") || canvas.getContext("webgl");
  if (!gl) {
    renderFallback(container, "WebGL is unavailable in this browser context. All report data and interactive sections remain available.");
    return null;
  }

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  const state = {
    mode: "orbital", // 'orbital' | 'meltpool' | 'feedstock'
    gravity: 1e-6,   // 1.0 | 0.16 | 0.027 | 1e-6
    atmosphere: "vacuum", // 'n2' | 'vacuum'
    laserMode: "pulsed",  // 'pulsed' | 'cw'
    paused: reducedMotion.matches,
    selectedMissionId: "esa-airbus",
    hoveredMissionId: null
  };

  // Scene setup
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 150);
  camera.position.set(0, 3.1, 7.6);

  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true,
    powerPreference: "high-performance"
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  container.innerHTML = "";
  container.appendChild(renderer.domElement);
  renderer.domElement.setAttribute("aria-label", "Interactive 3D visualization of orbital manufacturing platforms and microgravity metal solidification");

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.06;
  controls.minDistance = 3.2;
  controls.maxDistance = 16;
  controls.maxPolarAngle = Math.PI * 0.92;

  // Lighting
  const ambientLight = new THREE.AmbientLight(0xdbe8ef, 0.85);
  scene.add(ambientLight);

  const keyLight = new THREE.DirectionalLight(0xfff5e4, 1.85);
  keyLight.position.set(6, 8, 6);
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0x5ebdb9, 1.1);
  rimLight.position.set(-7, -3, -5);
  scene.add(rimLight);

  // Subtle starfield / telemetry backdrop
  const starGeo = new THREE.BufferGeometry();
  const starCount = 420;
  const starPos = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount; i++) {
    const r = 22 + Math.random() * 28;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    starPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    starPos[i * 3 + 1] = r * Math.cos(phi);
    starPos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
  }
  starGeo.setAttribute("position", new THREE.BufferAttribute(starPos, 3));
  const starMat = new THREE.PointsMaterial({ color: 0x8fb5b8, size: 0.09, transparent: true, opacity: 0.45 });
  const stars = new THREE.Points(starGeo, starMat);
  scene.add(stars);

  // Groups for each mode
  const orbitalGroup = new THREE.Group();
  const meltpoolGroup = new THREE.Group();
  const feedstockGroup = new THREE.Group();
  scene.add(orbitalGroup, meltpoolGroup, feedstockGroup);

  // =========================================================================
  // MODE 1: ORBITAL & PLATFORM GLOBE
  // =========================================================================
  const EARTH_R = 1.65;
  const earthMat = new THREE.MeshStandardMaterial({
    color: 0x152936,
    roughness: 0.78,
    metalness: 0.15
  });
  const earthMesh = new THREE.Mesh(new THREE.SphereGeometry(EARTH_R, 42, 32), earthMat);
  orbitalGroup.add(earthMesh);

  const wireMat = new THREE.MeshBasicMaterial({
    color: 0x4ca6a3,
    wireframe: true,
    transparent: true,
    opacity: 0.22
  });
  const earthWire = new THREE.Mesh(new THREE.SphereGeometry(EARTH_R + 0.012, 24, 16), wireMat);
  orbitalGroup.add(earthWire);

  const atmoMat = new THREE.MeshBasicMaterial({
    color: 0x5ebdb9,
    transparent: true,
    opacity: 0.08,
    side: THREE.BackSide
  });
  orbitalGroup.add(new THREE.Mesh(new THREE.SphereGeometry(EARTH_R * 1.12, 32, 24), atmoMat));

  // Orbit rings
  function addOrbitRing(radius, color, tiltX = 0, tiltZ = 0, dashed = false) {
    const pts = [];
    const segs = 96;
    for (let i = 0; i <= segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      pts.push(new THREE.Vector3(Math.cos(a) * radius, 0, Math.sin(a) * radius));
    }
    const geo = new THREE.BufferGeometry().setFromPoints(pts);
    const mat = dashed
      ? new THREE.LineDashedMaterial({ color, dashSize: 0.14, gapSize: 0.09, transparent: true, opacity: 0.5 })
      : new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.45 });
    const line = new THREE.Line(geo, mat);
    if (dashed) line.computeLineDistances();
    line.rotation.set(tiltX, 0, tiltZ);
    orbitalGroup.add(line);
    return line;
  }

  // ISS ~408 km, Free-flyer ~510 km, Suborbital ~120-250 km
  addOrbitRing(2.38, 0x5ebdb9, 0.36, 0.12, false);       // ISS 51.6 deg-ish inclination feel
  addOrbitRing(2.72, 0xffaa44, -0.52, -0.2, true);       // Free-flyer LEO (~510 km / planned)
  addOrbitRing(2.04, 0x9db2b0, 0.12, -0.32, true);       // Suborbital ~120-250 km

  // Mission Beacons
  const beaconMeshes = [];
  const beaconMap = new Map();
  let missionDataRef = [];

  const regimeColor = (regime) => {
    if (regime === "orbital") return 0x5ebdb9;
    if (regime === "suborbital" || regime === "parabolic") return 0xff9f43;
    if (regime === "unflown") return 0xff4d5a;
    return 0x8ea4a2; // ground
  };

  const regimeRadius = (regime) => {
    if (regime === "orbital") return 2.42;
    if (regime === "unflown") return 2.72;
    if (regime === "suborbital") return 2.04;
    if (regime === "parabolic") return 1.84;
    return EARTH_R + 0.05; // ground
  };

  function latLonToVec3(lat, lon, r) {
    const phi = (90 - lat) * (Math.PI / 180);
    const theta = (lon + 180) * (Math.PI / 180);
    return new THREE.Vector3(
      -r * Math.sin(phi) * Math.cos(theta),
      r * Math.cos(phi),
      r * Math.sin(phi) * Math.sin(theta)
    );
  }

  function populateMissions(missions) {
    missionDataRef = missions;
    for (const m of beaconMeshes) orbitalGroup.remove(m.parentGroup);
    beaconMeshes.length = 0;
    beaconMap.clear();

    missions.forEach((m) => {
      const r = regimeRadius(m.regime);
      const pos = latLonToVec3(m.lat, m.lon, r);
      const col = regimeColor(m.regime);

      const group = new THREE.Group();
      group.position.copy(pos);

      const core = new THREE.Mesh(
        new THREE.SphereGeometry(m.regime === "orbital" ? 0.085 : 0.072, 18, 14),
        new THREE.MeshStandardMaterial({
          color: col,
          emissive: col,
          emissiveIntensity: 0.65,
          roughness: 0.25
        })
      );
      core.userData = { missionId: m.id };
      group.add(core);

      const halo = new THREE.Mesh(
        new THREE.RingGeometry(0.11, 0.145, 24),
        new THREE.MeshBasicMaterial({ color: col, side: THREE.DoubleSide, transparent: true, opacity: 0.55 })
      );
      halo.lookAt(pos.clone().multiplyScalar(2));
      group.add(halo);

      // Tether line down to Earth surface
      const surfacePos = latLonToVec3(m.lat, m.lon, EARTH_R);
      const tetherGeo = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(0, 0, 0),
        surfacePos.clone().sub(pos)
      ]);
      const tether = new THREE.Line(
        tetherGeo,
        new THREE.LineBasicMaterial({ color: col, transparent: true, opacity: 0.28 })
      );
      group.add(tether);

      orbitalGroup.add(group);
      beaconMeshes.push({ core, halo, parentGroup: group, mission: m, baseScale: 1 });
      beaconMap.set(m.id, { core, halo, parentGroup: group, mission: m });
    });
    updateMissionSelectionVisuals();
  }

  function updateMissionSelectionVisuals() {
    beaconMeshes.forEach(({ core, halo, mission }) => {
      const isSelected = mission.id === state.selectedMissionId;
      const isHovered = mission.id === state.hoveredMissionId;
      const s = isSelected ? 1.55 : isHovered ? 1.3 : 1.0;
      core.scale.setScalar(s);
      halo.scale.setScalar(isSelected ? 1.85 : isHovered ? 1.45 : 1.0);
      core.material.emissiveIntensity = isSelected ? 1.35 : isHovered ? 1.0 : 0.55;
      halo.material.opacity = isSelected ? 0.95 : 0.45;
    });
  }

  // =========================================================================
  // MODE 2: MICROGRAVITY WIRE-DED MELT-POOL SIMULATOR
  // =========================================================================
  // Substrate block
  const substrateMat = new THREE.MeshStandardMaterial({
    color: 0x5c6f7b,
    metalness: 0.65,
    roughness: 0.38
  });
  const substrate = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.72, 2.2), substrateMat);
  substrate.position.set(0, -0.85, 0);
  meltpoolGroup.add(substrate);

  // Solidified deposited track behind melt pool
  const trackMat = new THREE.MeshStandardMaterial({
    color: 0x8ea4b0,
    metalness: 0.72,
    roughness: 0.28
  });
  const track = new THREE.Mesh(new THREE.CapsuleGeometry(0.24, 2.3, 8, 20), trackMat);
  track.rotation.z = Math.PI / 2;
  track.scale.set(0.85, 1, 1.15);
  track.position.set(-1.35, -0.36, 0);
  meltpoolGroup.add(track);

  // Translucent molten pool (so bubbles inside are visible!)
  const poolGeo = new THREE.SphereGeometry(0.55, 32, 24);
  const poolMat = new THREE.MeshPhysicalMaterial({
    color: 0xff6b2b,
    emissive: 0xff4500,
    emissiveIntensity: 0.7,
    roughness: 0.15,
    metalness: 0.1,
    transparent: true,
    opacity: 0.74
  });
  const meltPool = new THREE.Mesh(poolGeo, poolMat);
  meltPool.position.set(0.55, -0.36, 0);
  meltpoolGroup.add(meltPool);

  // Liquid bridge between wire tip and melt pool
  const bridgeMat = new THREE.MeshStandardMaterial({
    color: 0xff9b42,
    emissive: 0xff5a1f,
    emissiveIntensity: 0.9,
    roughness: 0.2,
    transparent: true,
    opacity: 0.92
  });
  const liquidBridge = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.14, 0.58, 18), bridgeMat);
  liquidBridge.position.set(0.76, -0.02, 0);
  liquidBridge.rotation.z = -0.38;
  meltpoolGroup.add(liquidBridge);

  // Positively-fed metal wire + nozzle
  const wireGroup = new THREE.Group();
  wireGroup.position.set(1.22, 0.68, 0);
  wireGroup.rotation.z = -0.62;
  const wireMesh = new THREE.Mesh(
    new THREE.CylinderGeometry(0.065, 0.065, 2.0, 16),
    new THREE.MeshStandardMaterial({ color: 0xcbd8df, metalness: 0.85, roughness: 0.22 })
  );
  wireMesh.position.y = 0.25;
  wireGroup.add(wireMesh);

  const nozzleMesh = new THREE.Mesh(
    new THREE.CylinderGeometry(0.14, 0.18, 0.55, 18),
    new THREE.MeshStandardMaterial({ color: 0xb87333, metalness: 0.78, roughness: 0.32 })
  );
  nozzleMesh.position.y = 0.72;
  wireGroup.add(nozzleMesh);
  meltpoolGroup.add(wireGroup);

  // Laser head + optics lens at top
  const laserHead = new THREE.Mesh(
    new THREE.CylinderGeometry(0.28, 0.22, 0.65, 24),
    new THREE.MeshStandardMaterial({ color: 0x2a3942, metalness: 0.5, roughness: 0.4 })
  );
  laserHead.position.set(0.55, 2.25, 0);
  meltpoolGroup.add(laserHead);

  const opticsLens = new THREE.Mesh(
    new THREE.CylinderGeometry(0.2, 0.2, 0.06, 24),
    new THREE.MeshStandardMaterial({ color: 0x5ebdb9, emissive: 0x107e7d, emissiveIntensity: 0.35, roughness: 0.15 })
  );
  opticsLens.position.set(0.55, 1.9, 0);
  meltpoolGroup.add(opticsLens);

  // Laser beam cone
  const beamMat = new THREE.MeshBasicMaterial({
    color: 0xffb347,
    transparent: true,
    opacity: 0.52,
    side: THREE.DoubleSide
  });
  const laserBeam = new THREE.Mesh(new THREE.ConeGeometry(0.2, 2.25, 20, 1, true), beamMat);
  laserBeam.position.set(0.55, 0.78, 0);
  meltpoolGroup.add(laserBeam);

  // Gas pores / bubbles inside melt pool
  const bubbleCount = 16;
  const bubbles = [];
  const bubbleMat = new THREE.MeshStandardMaterial({
    color: 0xf4fcff,
    emissive: 0x99e6ff,
    emissiveIntensity: 0.45,
    roughness: 0.1
  });
  for (let i = 0; i < bubbleCount; i++) {
    const b = new THREE.Mesh(new THREE.SphereGeometry(0.032 + (i % 3) * 0.012, 12, 10), bubbleMat);
    b.userData = {
      angle: (i / bubbleCount) * Math.PI * 2,
      phase: Math.random() * 10,
      rad: 0.12 + (i % 4) * 0.08,
      yNorm: Math.random()
    };
    meltpoolGroup.add(b);
    bubbles.push(b);
  }

  // Vapour plume particles (expand in vacuum toward optics!)
  const vaporCount = 80;
  const vaporGeo = new THREE.BufferGeometry();
  const vaporPos = new Float32Array(vaporCount * 3);
  const vaporSeeds = [];
  for (let i = 0; i < vaporCount; i++) {
    vaporSeeds.push({
      t: Math.random(),
      angle: Math.random() * Math.PI * 2,
      spread: 0.15 + Math.random() * 0.55,
      speed: 0.45 + Math.random() * 0.55
    });
  }
  vaporGeo.setAttribute("position", new THREE.BufferAttribute(vaporPos, 3));
  const vaporMat = new THREE.PointsMaterial({
    color: 0xd0e8ec,
    size: 0.055,
    transparent: true,
    opacity: 0.5
  });
  const vaporCloud = new THREE.Points(vaporGeo, vaporMat);
  meltpoolGroup.add(vaporCloud);

  // Solidification grain markers along trailing edge
  const grains = [];
  for (let i = 0; i < 12; i++) {
    const g = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.055, 0),
      new THREE.MeshStandardMaterial({ color: 0x5ebdb9, emissive: 0x107e7d, emissiveIntensity: 0.35, roughness: 0.3 })
    );
    g.userData = { idx: i };
    meltpoolGroup.add(g);
    grains.push(g);
  }

  // =========================================================================
  // MODE 3: FEEDSTOCK MECHANICS IN 0g (POWDER vs WIRE vs SOLID ROD)
  // =========================================================================
  function buildFeedstockStage() {
    // 3 pedestals side by side
    const xPositions = [-2.35, 0, 2.35];
    const plateMat = new THREE.MeshStandardMaterial({ color: 0x455863, metalness: 0.5, roughness: 0.45 });

    xPositions.forEach((x) => {
      const base = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.24, 1.45), plateMat);
      base.position.set(x, -1.05, 0);
      feedstockGroup.add(base);
    });

    // 1) Left: PBF-LB powder particles (float in 0 g!)
    const pbfCount = 180;
    const pbfGeo = new THREE.BufferGeometry();
    const pbfPos = new Float32Array(pbfCount * 3);
    const pbfSeeds = [];
    for (let i = 0; i < pbfCount; i++) {
      const sx = -2.35 + (Math.random() - 0.5) * 1.35;
      const sy = -0.88 + Math.random() * 0.22;
      const sz = (Math.random() - 0.5) * 1.1;
      pbfSeeds.push({
        sx, sy, sz,
        vx: (Math.random() - 0.5) * 0.5,
        vy: 0.35 + Math.random() * 0.9,
        vz: (Math.random() - 0.5) * 0.5,
        phase: Math.random() * Math.PI * 2
      });
    }
    pbfGeo.setAttribute("position", new THREE.BufferAttribute(pbfPos, 3));
    const pbfPoints = new THREE.Points(
      pbfGeo,
      new THREE.PointsMaterial({ color: 0xff9f43, size: 0.065, transparent: true, opacity: 0.9 })
    );
    feedstockGroup.add(pbfPoints);

    // PBF containment walls (~2 mm / 80 mm limit)
    const wallMat = new THREE.MeshBasicMaterial({ color: 0x5ebdb9, wireframe: true, transparent: true, opacity: 0.4 });
    const pbfBox = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.55, 1.18), wallMat);
    pbfBox.position.set(-2.35, -0.66, 0);
    feedstockGroup.add(pbfBox);

    // 2) Center: Wire-DED positively fed spool + bridge
    const spool = new THREE.Mesh(
      new THREE.TorusGeometry(0.32, 0.08, 12, 24),
      new THREE.MeshStandardMaterial({ color: 0x5ebdb9, metalness: 0.7, roughness: 0.25 })
    );
    spool.position.set(0.45, 0.85, 0);
    feedstockGroup.add(spool);

    const fedWire = new THREE.Mesh(
      new THREE.CylinderGeometry(0.045, 0.045, 1.55, 14),
      new THREE.MeshStandardMaterial({ color: 0xdbe6ec, metalness: 0.85, roughness: 0.2 })
    );
    fedWire.position.set(0.18, 0.02, 0);
    fedWire.rotation.z = 0.28;
    feedstockGroup.add(fedWire);

    const centerPool = new THREE.Mesh(
      new THREE.SphereGeometry(0.34, 24, 18),
      new THREE.MeshStandardMaterial({ color: 0xff6b2b, emissive: 0xff4500, emissiveIntensity: 0.75 })
    );
    centerPool.scale.set(1.35, 0.42, 0.95);
    centerPool.position.set(0, -0.82, 0);
    feedstockGroup.add(centerPool);

    // 3) Right: AFSD / FSW Solid-State rotating tool + extruded layer
    const afsdTool = new THREE.Mesh(
      new THREE.CylinderGeometry(0.24, 0.16, 1.35, 18),
      new THREE.MeshStandardMaterial({ color: 0x9db2b0, metalness: 0.8, roughness: 0.28 })
    );
    afsdTool.position.set(2.35, -0.1, 0);
    feedstockGroup.add(afsdTool);

    const afsdLayer = new THREE.Mesh(
      new THREE.BoxGeometry(1.3, 0.18, 0.52),
      new THREE.MeshStandardMaterial({ color: 0x7393a7, metalness: 0.65, roughness: 0.42 })
    );
    afsdLayer.position.set(2.35, -0.83, 0);
    feedstockGroup.add(afsdLayer);

    return { pbfGeo, pbfSeeds, pbfCount, spool, afsdTool };
  }
  const feedstockRefs = buildFeedstockStage();

  // =========================================================================
  // THEME & MODE SWITCHING
  // =========================================================================
  function getEffectiveTheme() {
    const meta = document.querySelector('meta[name="color-scheme"]')?.content || "light dark";
    if (meta === "light") return "light";
    if (meta === "dark") return "dark";
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function applyThemeToScene() {
    const isDark = getEffectiveTheme() === "dark";
    earthMat.color.setHex(isDark ? 0x142531 : 0x203b4d);
    wireMat.color.setHex(isDark ? 0x5ebdb9 : 0x107e7d);
    starMat.color.setHex(isDark ? 0x8fb5b8 : 0x456b73);
    starMat.opacity = isDark ? 0.5 : 0.22;
    substrateMat.color.setHex(isDark ? 0x4b5e6a : 0x627785);
  }
  applyThemeToScene();

  function setMode(mode) {
    state.mode = mode;
    orbitalGroup.visible = mode === "orbital";
    meltpoolGroup.visible = mode === "meltpool";
    feedstockGroup.visible = mode === "feedstock";

    if (mode === "orbital") {
      camera.position.set(0, 2.4, 7.2);
      controls.target.set(0, 0, 0);
    } else if (mode === "meltpool") {
      camera.position.set(0.3, 1.35, 5.2);
      controls.target.set(0.15, -0.1, 0);
    } else {
      camera.position.set(0, 1.4, 6.4);
      controls.target.set(0, -0.35, 0);
    }
    controls.update();
    updateHud();
  }

  function setGravity(g) {
    state.gravity = g;
    updateHud();
  }

  function setAtmosphere(atm) {
    state.atmosphere = atm;
    updateHud();
  }

  function setLaserMode(lm) {
    state.laserMode = lm;
    updateHud();
  }

  function setPaused(p) {
    state.paused = p;
  }

  function selectMission(id) {
    state.selectedMissionId = id;
    updateMissionSelectionVisuals();
    updateHud();
  }

  function updateHud() {
    if (!hudEl) return;
    if (state.mode === "orbital") {
      const m = missionDataRef.find((r) => r.id === state.selectedMissionId) || missionDataRef[0];
      if (m) {
        hudEl.innerHTML = `
          <div class="hud-kicker">ORBITAL TELEMETRY · CLICK ANY NODE</div>
          <div class="hud-title">${escapeHtml(m.shortName)} — ${escapeHtml(m.platform)}</div>
          <div class="hud-meta">${escapeHtml(m.process)} · Alloy: ${escapeHtml(m.alloy)} · ${escapeHtml(m.date)}</div>
        `;
      }
    } else if (state.mode === "meltpool") {
      const isMicroG = state.gravity <= 0.03;
      const gLabel = state.gravity === 1 ? "1.0 g (Earth)" : state.gravity === 0.16 ? "0.16 g (Lunar)" : state.gravity === 0.027 ? "0.027 g (Parabolic)" : "10⁻⁶ g (Orbital)";
      const atmLabel = state.atmosphere === "vacuum" ? "High Vacuum (vapour plume -> optics risk)" : "Sealed N₂ (850–950 mbar)";
      const bridgeNote = isMicroG ? "Elongated pool · thinner liquid bridge" : "Buoyancy active · compact pool";
      const poreNote = state.gravity < 0.05
        ? (state.laserMode === "pulsed" ? "Pulsed: rapid freeze (316L pore vol −38% to −69% vs 1 g)" : "CW / Arc: bubbles stall (risk of coalescence / incomplete penetration)")
        : "Bubbles rise via buoyancy";
      hudEl.innerHTML = `
        <div class="hud-kicker">MELT-POOL PHYSICS · ${gLabel} · ${atmLabel}</div>
        <div class="hud-title">${bridgeNote}</div>
        <div class="hud-meta">${poreNote}</div>
      `;
      if (onPhysicsChange) {
        onPhysicsChange({ gLabel, atmLabel, bridgeNote, poreNote });
      }
    } else {
      const gState = state.gravity < 0.05 ? "0 g (Microgravity)" : "1.0 g (Earth)";
      hudEl.innerHTML = `
        <div class="hud-kicker">FEEDSTOCK COMPARISON · ${gState}</div>
        <div class="hud-title">Left: PBF Powder (drifts without gas flow) · Center: Wire-DED (liquid bridge) · Right: AFSD (solid rod)</div>
        <div class="hud-meta">Toggle gravity above to watch powder dispersion vs. positive wire feed & solid-state deposition.</div>
      `;
    }
  }

  // Pointer raycasting for Orbital mode
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();

  function getPointerNDC(ev) {
    const rect = renderer.domElement.getBoundingClientRect();
    pointer.x = ((ev.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((ev.clientY - rect.top) / rect.height) * 2 + 1;
  }

  renderer.domElement.addEventListener("pointermove", (ev) => {
    if (state.mode !== "orbital") {
      renderer.domElement.style.cursor = "grab";
      return;
    }
    getPointerNDC(ev);
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(beaconMeshes.map((b) => b.core), false);
    const hitId = hits.length ? hits[0].object.userData.missionId : null;
    if (hitId !== state.hoveredMissionId) {
      state.hoveredMissionId = hitId;
      renderer.domElement.style.cursor = hitId ? "pointer" : "grab";
      updateMissionSelectionVisuals();
    }
  });

  renderer.domElement.addEventListener("click", (ev) => {
    if (state.mode !== "orbital") return;
    getPointerNDC(ev);
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(beaconMeshes.map((b) => b.core), false);
    if (hits.length) {
      const id = hits[0].object.userData.missionId;
      selectMission(id);
      if (onSelectMission) onSelectMission(id);
    }
  });

  // ResizeObserver
  const ro = new ResizeObserver(([entry]) => {
    const w = Math.max(260, entry.contentRect.width);
    const h = Math.max(300, entry.contentRect.height);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  });
  ro.observe(container);

  // Animation loop
  let t = 0;
  let lastTs = performance.now();
  let rafId = 0;

  function animate(now) {
    rafId = requestAnimationFrame(animate);
    const dt = Math.min((now - lastTs) / 1000, 0.05);
    lastTs = now;
    if (!state.paused) t += dt;

    if (state.mode === "orbital") {
      if (!state.paused) {
        orbitalGroup.rotation.y += dt * 0.075;
      }
      beaconMeshes.forEach(({ halo }, i) => {
        const pulse = 1 + 0.09 * Math.sin(t * 2.5 + i);
        if (beaconMeshes[i].mission.id === state.selectedMissionId) {
          halo.scale.setScalar(1.75 * pulse);
        }
      });
    } else if (state.mode === "meltpool") {
      // Gravity determines pool elongation & bridge thickness
      const gFactor = 1 - Math.min(1, Math.max(0, state.gravity)); // 0 at 1g, ~1 at 0g
      const poolLen = 1.35 + gFactor * 0.65;
      const poolHeight = 0.34 + gFactor * 0.14;
      meltPool.scale.set(poolLen, poolHeight, 0.92);
      meltPool.position.x = 0.55 - gFactor * 0.15;

      // Liquid bridge narrows in microgravity + vacuum
      const vacNarrow = state.atmosphere === "vacuum" ? 0.72 : 1.0;
      const bridgeRadiusScale = (1.0 - gFactor * 0.32) * vacNarrow;
      liquidBridge.scale.set(bridgeRadiusScale, 1, bridgeRadiusScale);

      // Pulsed vs CW beam
      if (state.laserMode === "pulsed") {
        const pulse = 0.3 + 0.7 * Math.pow(0.5 + 0.5 * Math.sin(t * 9.0), 3);
        beamMat.opacity = 0.12 + pulse * 0.55;
        poolMat.emissiveIntensity = 0.45 + pulse * 0.55;
      } else {
        beamMat.opacity = 0.62;
        poolMat.emissiveIntensity = 0.85;
      }

      // Bubbles inside pool: rise fast at 1 g, stall & swirl at 0 g
      bubbles.forEach((b) => {
        const riseSpeed = state.gravity * 1.15;
        if (riseSpeed > 0.05) {
          const y = ((b.userData.yNorm + t * riseSpeed * 0.45) % 1) * 0.38 - 0.52;
          b.position.set(
            meltPool.position.x + Math.cos(b.userData.angle) * b.userData.rad * poolLen * 0.7,
            y,
            Math.sin(b.userData.angle) * b.userData.rad * 0.65
          );
        } else {
          // Trapped / Marangoni swirl
          const ang = b.userData.angle + t * 0.55;
          b.position.set(
            meltPool.position.x + Math.cos(ang) * b.userData.rad * poolLen * 0.8,
            -0.38 + Math.sin(t * 0.8 + b.userData.phase) * 0.08,
            Math.sin(ang) * b.userData.rad * 0.65
          );
        }
      });

      // Vapor plume: expands strongly in vacuum toward optics
      const vacScale = state.atmosphere === "vacuum" ? 1.0 : 0.25;
      const posArr = vaporGeo.attributes.position.array;
      for (let i = 0; i < vaporCount; i++) {
        const s = vaporSeeds[i];
        const prog = (s.t + t * s.speed * (state.atmosphere === "vacuum" ? 0.65 : 0.2)) % 1;
        const height = prog * 2.1 * vacScale;
        const cone = (0.08 + prog * s.spread * (state.atmosphere === "vacuum" ? 1.35 : 0.35));
        posArr[i * 3] = 0.55 + Math.cos(s.angle + t * 0.5) * cone;
        posArr[i * 3 + 1] = -0.25 + height;
        posArr[i * 3 + 2] = Math.sin(s.angle + t * 0.5) * cone;
      }
      vaporGeo.attributes.position.needsUpdate = true;
      vaporMat.opacity = state.atmosphere === "vacuum" ? 0.62 : 0.16;
      opticsLens.material.emissive.setHex(state.atmosphere === "vacuum" ? 0xff7744 : 0x107e7d);
      opticsLens.material.emissiveIntensity = state.atmosphere === "vacuum" ? 0.55 : 0.35;

      // Grains along trailing solidification front
      grains.forEach((g, idx) => {
        const row = Math.floor(idx / 4);
        const col = idx % 4;
        g.position.set(
          -0.25 - row * 0.22 + Math.sin(t + idx) * 0.015,
          -0.46 + (col % 2) * 0.12,
          (col - 1.5) * 0.22
        );
        // More equiaxed rotation in 0g vs aligned columnar in 1g
        if (state.gravity < 0.05) {
          g.rotation.set(idx * 0.7, idx * 1.1 + t * 0.2, idx * 0.4);
          g.scale.setScalar(1.05);
        } else {
          g.rotation.set(0, 0, 0);
          g.scale.set(0.7, 1.45, 0.7);
        }
      });
    } else if (state.mode === "feedstock") {
      // Powder floats when gravity < 0.05
      const arr = feedstockRefs.pbfGeo.attributes.position.array;
      const floating = state.gravity < 0.05;
      for (let i = 0; i < feedstockRefs.pbfCount; i++) {
        const s = feedstockRefs.pbfSeeds[i];
        if (floating) {
          const drift = Math.sin(t * s.vy + s.phase) * 0.5 + 0.5;
          arr[i * 3] = s.sx + Math.sin(t * 0.9 + s.phase) * 0.28;
          arr[i * 3 + 1] = s.sy + drift * 1.45;
          arr[i * 3 + 2] = s.sz + Math.cos(t * 0.7 + s.phase) * 0.28;
        } else {
          arr[i * 3] = s.sx;
          arr[i * 3 + 1] = s.sy;
          arr[i * 3 + 2] = s.sz;
        }
      }
      feedstockRefs.pbfGeo.attributes.position.needsUpdate = true;
      feedstockRefs.spool.rotation.z = -t * 0.9;
      feedstockRefs.afsdTool.rotation.y = t * 3.5;
    }

    controls.update();
    renderer.render(scene, camera);
  }
  rafId = requestAnimationFrame(animate);

  return {
    populateMissions,
    setMode,
    setGravity,
    setAtmosphere,
    setLaserMode,
    setPaused,
    selectMission,
    applyThemeToScene,
    resetCamera: () => setMode(state.mode),
    dispose: () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      renderer.dispose();
    }
  };
}

function renderFallback(container, message) {
  container.innerHTML = `<div class="three-fallback"><p>${escapeHtml(message)}</p></div>`;
}

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}
