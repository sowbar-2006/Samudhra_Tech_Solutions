/* ==========================================================================
   Samudhra Tech Solutions (STS) — True Scroll-Controlled 7-Stage 3D Engine
   Every 3D action (power-on, component assembly, connection flows, QA scan,
   cloud upload, 360° circular globe) progresses & reverses strictly with scroll.
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  initMiniPortalInteractions();
  initHeroStageCard3D(prefersReduced);
  initScrollControlled3DWorld(prefersReduced);
  initFinalWhiteBrowserReveal(prefersReduced);
});

const clamp01 = (v) => Math.max(0, Math.min(1, v));
const band = (p, a, b) => clamp01((p - a) / (b - a));

/* --------------------------------------------------------------------------
   1. Interactive Sample Website Controls Inside the Final White & Blue Browser
   -------------------------------------------------------------------------- */
function initMiniPortalInteractions() {
  const tabBtns = document.querySelectorAll(".dw-mini-tab");
  const views = document.querySelectorAll(".dw-mini-view");

  function switchMiniTab(target) {
    tabBtns.forEach((btn) => btn.classList.toggle("active", btn.dataset.miniTab === target));
    views.forEach((view) => {
      const match = view.id === `dw-view-${target}`;
      view.hidden = !match;
      view.classList.toggle("active", match);
    });
  }

  tabBtns.forEach((btn) => btn.addEventListener("click", () => switchMiniTab(btn.dataset.miniTab)));
  document.querySelectorAll("[data-mini-jump]").forEach((btn) => {
    btn.addEventListener("click", () => switchMiniTab(btn.dataset.miniJump));
  });

  const planSummary = document.getElementById("dw-plan-summary");
  document.querySelectorAll(".dw-plan-opt").forEach((opt) => {
    opt.addEventListener("click", () => {
      document.querySelectorAll(".dw-plan-opt").forEach((p) => p.classList.remove("active"));
      opt.classList.add("active");
      if (planSummary) {
        planSummary.innerHTML = `<strong>${opt.dataset.plan} Plan — ${opt.dataset.price}:</strong> ${opt.dataset.feat}`;
      }
    });
  });
}

/* --------------------------------------------------------------------------
   1B. Stage 1 Crisp Laptop Showcase — Guaranteed Visible & Moves Left/Right in 3D
   -------------------------------------------------------------------------- */
function initHeroStageCard3D(prefersReduced) {
  const heroEl = document.getElementById("hero");
  const cardEl = document.getElementById("hero-stage-card");
  const heroGlow = document.getElementById("hero-scroll-glow");
  if (!heroEl || !cardEl) return;

  if (prefersReduced) {
    if (heroGlow) heroGlow.style.opacity = "0.75";
    return;
  }

  const heroVideo = document.getElementById("hero-stage-video");
  if (heroVideo) {
    heroVideo.muted = true;
    heroVideo.play().catch(() => {});
  }

  let mx = 0;
  let my = 0;
  let p = 0;

  function applyHeroTransform() {
    const isMob = window.innerWidth <= 1024;
    const lr = Math.sin(p * Math.PI * 2);
    const tx = lr * (isMob ? 8 : 26) + mx * (isMob ? 2 : 8);
    const ry = lr * (isMob ? 9 : 16) + mx * (isMob ? 3 : 7);
    const rx = -my * (isMob ? 2.5 : 5);
    cardEl.style.transform = `perspective(1200px) translate3d(${tx.toFixed(1)}px, 0, 0) rotateY(${ry.toFixed(2)}deg) rotateX(${rx.toFixed(2)}deg)`;
    if (heroGlow) {
      heroGlow.style.opacity = String(Math.min(0.95, 0.25 + p * 0.75));
    }
  }

  applyHeroTransform();

  window.addEventListener("pointermove", (e) => {
    mx = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
    my = (e.clientY / Math.max(1, window.innerHeight)) * 2 - 1;
    applyHeroTransform();
  }, { passive: true });

  if (window.gsap && window.ScrollTrigger) {
    window.gsap.registerPlugin(window.ScrollTrigger);
    window.ScrollTrigger.create({
      trigger: heroEl,
      start: "top top",
      end: "80% top",
      scrub: true,
      onUpdate: (self) => {
        p = self.progress;
        applyHeroTransform();
      }
    });
  } else {
    window.addEventListener("scroll", () => {
      p = clamp01(-heroEl.getBoundingClientRect().top / Math.max(1, heroEl.offsetHeight * 0.8));
      applyHeroTransform();
    }, { passive: true });
  }
}

/* --------------------------------------------------------------------------
   2. Subtle 3D Perspective Entrance for the White & Blue Final Browser Window
   -------------------------------------------------------------------------- */
function initFinalWhiteBrowserReveal(prefersReduced) {
  const finalEl = document.getElementById("final-reveal");
  const browser = document.getElementById("dw-browser-3d");
  if (!finalEl || !browser || prefersReduced) return;

  function updateRevealTilt() {
    const rect = finalEl.getBoundingClientRect();
    const p = clamp01(1 - (rect.top - window.innerHeight * 0.25) / Math.max(1, window.innerHeight * 0.6));
    const rotY = (1 - p) * -14;
    const rotX = (1 - p) * 9;
    const scale = 0.90 + p * 0.10;
    browser.style.transform = `rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
  }

  updateRevealTilt();
  if (window.gsap && window.ScrollTrigger) {
    window.gsap.registerPlugin(window.ScrollTrigger);
    window.ScrollTrigger.create({
      trigger: finalEl,
      start: "top 95%",
      end: "center 45%",
      scrub: true,
      onUpdate: updateRevealTilt
    });
  } else {
    window.addEventListener("scroll", updateRevealTilt, { passive: true });
  }
}

/* --------------------------------------------------------------------------
   3. Transparent Background-Keyed Texture Loader & Luminance Z-Relief Helpers
   -------------------------------------------------------------------------- */
function loadRealisticStageAssets(THREE, url, onReady) {
  const img = new Image();
  img.onload = () => {
    const w = Math.min(860, img.naturalWidth || 860);
    const aspect = (img.naturalHeight || 484) / Math.max(1, img.naturalWidth || 860);
    const h = Math.round(w * aspect);

    const sharpCanvas = document.createElement("canvas");
    sharpCanvas.width = w;
    sharpCanvas.height = h;
    const sctx = sharpCanvas.getContext("2d");
    if (sctx) {
      sctx.drawImage(img, 0, 0, w, h);
      const imgD = sctx.getImageData(0, 0, w, h);
      const px = imgD.data;
      for (let i = 0; i < px.length; i += 4) {
        const mx = Math.max(px[i], px[i + 1], px[i + 2]);
        if (mx < 20) {
          px[i + 3] = 0;
        } else if (mx < 46) {
          px[i + 3] = Math.round(((mx - 20) / 26) * 255);
          px[i] = Math.min(255, px[i] + 10);
          px[i + 1] = Math.min(255, px[i + 1] + 16);
          px[i + 2] = Math.min(255, px[i + 2] + 36);
        }
      }
      sctx.putImageData(imgD, 0, 0);
    }
    const sharpTex = new THREE.CanvasTexture(sharpCanvas);
    if ("SRGBColorSpace" in THREE) sharpTex.colorSpace = THREE.SRGBColorSpace;
    sharpTex.needsUpdate = true;

    const softCanvas = document.createElement("canvas");
    softCanvas.width = w;
    softCanvas.height = h;
    const fctx = softCanvas.getContext("2d");
    if (fctx) {
      fctx.drawImage(img, 0, 0, w, h);
      const baseData = fctx.getImageData(0, 0, w, h);
      const d = baseData.data;
      for (let y = 0; y < h; y++) {
        const ny = (y / h) * 2 - 1;
        for (let x = 0; x < w; x++) {
          const nx = (x / w) * 2 - 1;
          const dist = Math.sqrt(nx * nx + ny * ny);
          const edgeAlpha = clamp01(1 - Math.max(0, dist - 0.56) / 0.42);
          const idx = (y * w + x) * 4;
          const r = d[idx];
          const g = d[idx + 1];
          const b = d[idx + 2];
          const maxCh = Math.max(r, g, b);
          const bgAlpha = maxCh < 26 ? 0 : clamp01((maxCh - 26) / 52);

          if (maxCh < 75) {
            d[idx] = Math.min(255, r + 14);
            d[idx + 1] = Math.min(255, g + 26);
            d[idx + 2] = Math.min(255, b + 58);
          }
          d[idx + 3] = Math.round(255 * Math.min(edgeAlpha, bgAlpha * 0.92 + edgeAlpha * 0.08) * edgeAlpha);
        }
      }
      fctx.putImageData(baseData, 0, 0);
    }
    const softTex = new THREE.CanvasTexture(softCanvas);
    if ("SRGBColorSpace" in THREE) softTex.colorSpace = THREE.SRGBColorSpace;
    softTex.needsUpdate = true;

    const dw = 72;
    const dh = 48;
    const dCanvas = document.createElement("canvas");
    dCanvas.width = dw;
    dCanvas.height = dh;
    const dctx = dCanvas.getContext("2d");
    let lumData = null;
    if (dctx) {
      dctx.drawImage(img, 0, 0, dw, dh);
      lumData = dctx.getImageData(0, 0, dw, dh).data;
    }

    onReady({ sharpTex, softTex, lumData, dw, dh, aspect });
    window.dispatchEvent(new CustomEvent("sts:stage-texture-ready"));
  };
  img.src = url;
}

function applyLuminanceRelief(geo, lumData, dw, dh, u0 = 0, v0 = 0, u1 = 1, v1 = 1, reliefScale = 0.42, curveFactor = 0.16) {
  if (!lumData) return;
  const pos = geo.attributes.position;
  const uv = geo.attributes.uv;
  for (let i = 0; i < pos.count; i++) {
    const u = u0 + uv.getX(i) * (u1 - u0);
    const v = v0 + uv.getY(i) * (v1 - v0);
    const px = Math.min(dw - 1, Math.max(0, Math.round(u * (dw - 1))));
    const py = Math.min(dh - 1, Math.max(0, Math.round((1 - v) * (dh - 1))));
    const idx = (py * dw + px) * 4;
    const lum = (lumData[idx] * 0.299 + lumData[idx + 1] * 0.587 + lumData[idx + 2] * 0.114) / 255;

    const nx = uv.getX(i) * 2 - 1;
    const ny = uv.getY(i) * 2 - 1;
    const dome = Math.max(0, 1 - (nx * nx + ny * ny) * 0.45) * curveFactor;
    pos.setZ(i, lum * reliefScale + dome);
  }
  pos.needsUpdate = true;
  geo.computeVertexNormals();
}

function createUvCropped3DSlice(THREE, tex, fullW, fullH, u0, v0, u1, v1, edgeHex = 0x38bdf8, segX = 16, segY = 12) {
  const sliceW = fullW * (u1 - u0);
  const sliceH = fullH * (v1 - v0);
  const geo = new THREE.PlaneGeometry(sliceW, sliceH, segX, segY);

  const uv = geo.attributes.uv;
  for (let i = 0; i < uv.count; i++) {
    const nu = u0 + uv.getX(i) * (u1 - u0);
    const nv = v0 + uv.getY(i) * (v1 - v0);
    uv.setXY(i, nu, nv);
  }
  uv.needsUpdate = true;

  const mat = new THREE.MeshStandardMaterial({
    map: tex,
    emissive: 0xffffff,
    emissiveMap: tex,
    emissiveIntensity: 0.36,
    metalness: 0.18,
    roughness: 0.22,
    transparent: true,
    alphaTest: 0.03,
    side: THREE.DoubleSide
  });

  const group = new THREE.Group();
  const frontMesh = new THREE.Mesh(geo, mat);
  group.add(frontMesh);

  let rimMat = null;
  if (edgeHex !== null) {
    const borderGeo = new THREE.EdgesGeometry(new THREE.BoxGeometry(sliceW, sliceH, 0.035));
    rimMat = new THREE.LineBasicMaterial({ color: edgeHex, transparent: true, opacity: 0.7 });
    const rim = new THREE.LineSegments(borderGeo, rimMat);
    rim.position.z = -0.02;
    group.add(rim);
  }

  return { group, mesh: frontMesh, geo, mat, rimMat, width: sliceW, height: sliceH };
}

function addStageLighting(THREE, scene) {
  scene.add(new THREE.AmbientLight(0xe0f2fe, 1.4));
  const key = new THREE.DirectionalLight(0xffffff, 1.25);
  key.position.set(4, 6, 8);
  scene.add(key);

  const cyan = new THREE.PointLight(0x38bdf8, 2.1, 24);
  cyan.position.set(3.2, 2.0, 4.2);
  scene.add(cyan);

  const violet = new THREE.PointLight(0x8b5cf6, 1.9, 24);
  violet.position.set(-3.2, 1.8, 4.0);
  scene.add(violet);
}

/* Scroll-controlled particle stream (rises/advances strictly with scroll p) */
function addScrollParticles(THREE, group, count, colorHex, spreadX = 3.8, spreadY = 2.4) {
  const pos = new Float32Array(count * 3);
  const seeds = Array.from({ length: count }, (_, i) => ({
    x: (Math.random() - 0.5) * spreadX,
    baseY: -1.15 + Math.random() * 1.4,
    z: 0.18 + Math.random() * 0.75,
    spd: 1.2 + (i % 5) * 0.35
  }));
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const mat = new THREE.PointsMaterial({ color: colorHex, size: 0.072, transparent: true, opacity: 0 });
  const pts = new THREE.Points(geo, mat);
  group.add(pts);

  return {
    mat,
    update(p) {
      mat.opacity = band(p, 0.08, 0.35) * 0.9;
      const arr = geo.attributes.position.array;
      for (let i = 0; i < count; i++) {
        const s = seeds[i];
        const rise = p * s.spd * 2.1;
        arr[i * 3] = s.x + Math.sin(p * 8 + i) * 0.1;
        arr[i * 3 + 1] = ((s.baseY + rise + 1.25) % spreadY) - spreadY * 0.5;
        arr[i * 3 + 2] = s.z + p * 0.22;
      }
      geo.attributes.position.needsUpdate = true;
    }
  };
}

/* --------------------------------------------------------------------------
   STAGE 01 — Exact Crisp Laptop Image As-Is Moving Left & Right in 3D
   -------------------------------------------------------------------------- */
function buildStage1Realistic(THREE) {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, 1.4, 0.1, 50);
  camera.position.set(0, 0, 5.9);

  const root = new THREE.Group();
  scene.add(root);

  const fullW = 4.6;
  const loader = new THREE.TextureLoader();
  loader.load("assets/stages/stage-1.jpg?v=20261216h", (tex) => {
    if ("SRGBColorSpace" in THREE) tex.colorSpace = THREE.SRGBColorSpace;
    const aspect = tex.image && tex.image.width ? tex.image.height / tex.image.width : 9 / 16;
    const fullH = fullW * aspect;

    const card = new THREE.Mesh(
      new THREE.PlaneGeometry(fullW, fullH),
      new THREE.MeshBasicMaterial({ map: tex, side: THREE.DoubleSide })
    );
    addNeonEdges(THREE, card, new THREE.BoxGeometry(fullW, fullH, 0.03), 0x38bdf8, 0.35);
    root.add(card);
  });

  return {
    scene,
    camera,
    update(p, mx, my) {
      camera.position.z = Math.max(5.8, 5.75 / Math.max(0.8, camera.aspect));

      // Pure Left & Right 3D horizontal movement & yaw tilt (image stays crisp as it is)
      const lr = Math.sin(p * Math.PI * 2);
      root.position.x = lr * 0.28;
      root.position.y = 0;
      root.rotation.y = lr * 0.34 + mx * 0.12;
      root.rotation.x = -my * 0.06;
    }
  };
}

/* --------------------------------------------------------------------------
   STAGE 02 — Scroll Assembles Frontend, Backend, Database & API Step by Step
   -------------------------------------------------------------------------- */
function buildStage2Realistic(THREE, isMobile) {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, 1.4, 0.1, 50);
  camera.position.set(0, 0.1, 5.4);
  addStageLighting(THREE, scene);

  const root = new THREE.Group();
  scene.add(root);

  const fullW = 4.6;
  const fullH = 2.6;
  let baseLayer = null;
  let centerHub = null;
  const quadBlocks = [];

  const routes = [
    [new THREE.Vector3(0, 0.05, 0.46), new THREE.Vector3(-1.15, 0.72, 0.38)],
    [new THREE.Vector3(0, 0.05, 0.46), new THREE.Vector3(1.18, 0.72, 0.38)],
    [new THREE.Vector3(0, 0.05, 0.46), new THREE.Vector3(-1.12, -0.58, 0.42)],
    [new THREE.Vector3(0, 0.05, 0.46), new THREE.Vector3(1.18, -0.58, 0.42)]
  ];
  const pkts = routes.map(([a, b], i) => {
    const s = new THREE.Mesh(
      new THREE.SphereGeometry(0.07, 10, 10),
      new THREE.MeshBasicMaterial({ color: i % 2 === 0 ? 0x38bdf8 : 0xa855f7, transparent: true, opacity: 0 })
    );
    root.add(s);
    return { s, a, b, off: i * 0.18 };
  });

  const particles = addScrollParticles(THREE, root, isMobile ? 35 : 70, 0x0ea5e9, 4.0, 2.5);

  loadRealisticStageAssets(THREE, "assets/stages/stage-2.jpg?v=20261216h", ({ sharpTex, softTex, lumData, dw, dh }) => {
    const baseGeo = new THREE.PlaneGeometry(fullW, fullH, 60, 40);
    applyLuminanceRelief(baseGeo, lumData, dw, dh, 0, 0, 1, 1, 0.36, 0.12);
    baseLayer = new THREE.Mesh(
      baseGeo,
      new THREE.MeshStandardMaterial({ map: softTex, emissive: 0xffffff, emissiveMap: softTex, emissiveIntensity: 0.3, transparent: true, opacity: 0.08, depthWrite: false })
    );
    root.add(baseLayer);

    centerHub = createUvCropped3DSlice(THREE, sharpTex, fullW, fullH, 0.40, 0.42, 0.60, 0.66, 0x38bdf8);
    centerHub.group.position.set(0, (0.54 - 0.5) * fullH, 0.32);
    root.add(centerHub.group);

    // 1. FRONTEND -> 2. BACKEND -> 3. DATABASE -> 4. API
    const specs = [
      { u0: 0.11, v0: 0.60, u1: 0.39, v1: 0.96, sx: -2.2, sy: 1.4, tilt: 0.24, hex: 0x38bdf8 },
      { u0: 0.62, v0: 0.56, u1: 0.92, v1: 0.96, sx: 2.2, sy: 1.4, tilt: -0.24, hex: 0xa855f7 },
      { u0: 0.10, v0: 0.08, u1: 0.42, v1: 0.58, sx: -2.2, sy: -1.4, tilt: 0.22, hex: 0x38bdf8 },
      { u0: 0.59, v0: 0.08, u1: 0.93, v1: 0.56, sx: 2.2, sy: -1.4, tilt: -0.22, hex: 0xa855f7 }
    ];

    specs.forEach((sp, i) => {
      const card = createUvCropped3DSlice(THREE, sharpTex, fullW, fullH, sp.u0, sp.v0, sp.u1, sp.v1, sp.hex);
      const tx = ((sp.u0 + sp.u1) * 0.5 - 0.5) * fullW;
      const ty = ((sp.v0 + sp.v1) * 0.5 - 0.5) * fullH;
      root.add(card.group);
      quadBlocks.push({
        group: card.group,
        mat: card.mat,
        rimMat: card.rimMat,
        start: new THREE.Vector3(tx + sp.sx, ty + sp.sy, 1.15),
        target: new THREE.Vector3(tx, ty, 0.38),
        tilt: sp.tilt,
        idx: i
      });
    });
  });

  return {
    scene,
    camera,
    update(p, mx, my) {
      root.rotation.y = -0.24 + p * 0.48 + mx * 0.18;
      root.rotation.x = 0.14 - p * 0.24 - my * 0.1;

      if (centerHub) {
        const ct = band(p, 0.0, 0.25);
        centerHub.group.position.z = 0.08 + ct * 0.3;
        centerHub.group.scale.setScalar(0.55 + ct * 0.45);
        centerHub.group.rotation.y = (1 - ct) * Math.PI * 0.35;
      }

      quadBlocks.forEach((qb) => {
        const startA = qb.idx * 0.12;
        const endA = startA + 0.24;
        const t = band(p, startA, endA);
        qb.group.position.lerpVectors(qb.start, qb.target, t);
        qb.group.rotation.y = qb.tilt * (1.6 - t * 0.6);
        qb.group.scale.setScalar(0.42 + t * 0.58);
        qb.mat.opacity = 0.22 + t * 0.76;
        if (qb.rimMat) qb.rimMat.opacity = 0.22 + t * 0.58;
      });

      const linkT = band(p, 0.45, 0.92);
      if (baseLayer) {
        baseLayer.material.opacity = 0.26 + band(p, 0.0, 0.55) * 0.66;
      }
      pkts.forEach((pk) => {
        pk.s.material.opacity = linkT;
        const u = clamp01((linkT * 2 + pk.off) % 1);
        pk.s.position.lerpVectors(pk.a, pk.b, u);
      });
      particles.update(p);
    }
  };
}

/* --------------------------------------------------------------------------
   STAGE 03 — Scroll Builds Frontend Website + Populates 6 UI/Code Cards
   -------------------------------------------------------------------------- */
function buildStage3Realistic(THREE, isMobile) {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, 1.4, 0.1, 50);
  camera.position.set(0, 0.08, 5.4);
  addStageLighting(THREE, scene);

  const root = new THREE.Group();
  scene.add(root);

  const fullW = 4.6;
  const fullH = 2.6;
  let baseLayer = null;
  let laptopSlice = null;
  const floatCards = [];

  const ringGlow = new THREE.Mesh(
    new THREE.TorusGeometry(1.75, 0.026, 10, 64),
    new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.25 })
  );
  ringGlow.rotation.x = Math.PI / 2.15;
  ringGlow.position.set(0, -0.92, 0.18);
  root.add(ringGlow);

  const particles = addScrollParticles(THREE, root, isMobile ? 40 : 80, 0x38bdf8, 4.0, 2.5);

  loadRealisticStageAssets(THREE, "assets/stages/stage-3.jpg?v=20261216h", ({ sharpTex, softTex, lumData, dw, dh }) => {
    const baseGeo = new THREE.PlaneGeometry(fullW, fullH, 60, 40);
    applyLuminanceRelief(baseGeo, lumData, dw, dh, 0, 0, 1, 1, 0.36, 0.14);
    baseLayer = new THREE.Mesh(
      baseGeo,
      new THREE.MeshStandardMaterial({ map: softTex, emissive: 0xffffff, emissiveMap: softTex, emissiveIntensity: 0.25, transparent: true, opacity: 0.12, depthWrite: false })
    );
    root.add(baseLayer);

    laptopSlice = createUvCropped3DSlice(THREE, sharpTex, fullW, fullH, 0.18, 0.08, 0.72, 0.84, null, 28, 20);
    applyLuminanceRelief(laptopSlice.geo, lumData, dw, dh, 0.18, 0.08, 0.72, 0.84, 0.25, 0.1);
    laptopSlice.group.position.set((0.45 - 0.5) * fullW, (0.46 - 0.5) * fullH, 0.2);
    root.add(laptopSlice.group);

    const specs = [
      { u0: 0.12, v0: 0.68, u1: 0.32, v1: 0.97, sx: -1.8, sy: 1.2, tilt: 0.24, hex: 0x38bdf8 },
      { u0: 0.06, v0: 0.41, u1: 0.24, v1: 0.72, sx: -2.1, sy: 0.2, tilt: 0.26, hex: 0x0ea5e9 },
      { u0: 0.04, v0: 0.19, u1: 0.26, v1: 0.42, sx: -1.9, sy: -1.1, tilt: 0.22, hex: 0x38bdf8 },
      { u0: 0.72, v0: 0.72, u1: 0.93, v1: 0.96, sx: 1.8, sy: 1.2, tilt: -0.24, hex: 0xa855f7 },
      { u0: 0.76, v0: 0.48, u1: 0.96, v1: 0.73, sx: 2.1, sy: 0.2, tilt: -0.26, hex: 0x8b5cf6 },
      { u0: 0.72, v0: 0.20, u1: 0.94, v1: 0.48, sx: 1.9, sy: -1.1, tilt: -0.22, hex: 0x38bdf8 }
    ];

    specs.forEach((sp, i) => {
      const card = createUvCropped3DSlice(THREE, sharpTex, fullW, fullH, sp.u0, sp.v0, sp.u1, sp.v1, sp.hex);
      const tx = ((sp.u0 + sp.u1) * 0.5 - 0.5) * fullW;
      const ty = ((sp.v0 + sp.v1) * 0.5 - 0.5) * fullH;
      root.add(card.group);
      floatCards.push({
        group: card.group,
        mat: card.mat,
        rimMat: card.rimMat,
        start: new THREE.Vector3(tx + sp.sx, ty + sp.sy, 1.05),
        target: new THREE.Vector3(tx, ty, 0.38),
        tilt: sp.tilt,
        idx: i
      });
    });
  });

  return {
    scene,
    camera,
    update(p, mx, my) {
      root.rotation.y = -0.22 + p * 0.44 + mx * 0.18;
      root.rotation.x = 0.08 - p * 0.14 - my * 0.1;

      ringGlow.scale.setScalar(0.35 + band(p, 0.0, 0.35) * 0.65);
      ringGlow.material.opacity = 0.2 + p * 0.7;
      ringGlow.rotation.z = p * Math.PI * 2;

      if (baseLayer) {
        baseLayer.material.opacity = 0.26 + band(p, 0.0, 0.5) * 0.64;
      }
      if (laptopSlice) {
        const lt = band(p, 0.0, 0.34);
        laptopSlice.group.position.z = -0.05 + lt * 0.34;
        laptopSlice.group.scale.setScalar(0.68 + lt * 0.32);
        laptopSlice.mat.emissiveIntensity = 0.18 + lt * 0.4;
      }

      floatCards.forEach((fc) => {
        const startA = 0.04 + fc.idx * 0.09;
        const t = band(p, startA, startA + 0.24);
        fc.group.position.lerpVectors(fc.start, fc.target, t);
        fc.group.rotation.y = fc.tilt * (1.6 - t * 0.6);
        fc.group.scale.setScalar(0.38 + t * 0.62);
        fc.mat.opacity = 0.2 + t * 0.78;
        if (fc.rimMat) fc.rimMat.opacity = 0.2 + t * 0.58;
      });
      particles.update(p);
    }
  };
}

/* --------------------------------------------------------------------------
   STAGE 04 — Scroll Opens Middleware Layers & Drives API Packet Streams
   -------------------------------------------------------------------------- */
function buildStage4Realistic(THREE, isMobile) {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, 1.4, 0.1, 50);
  camera.position.set(0, 0.05, 5.4);
  addStageLighting(THREE, scene);

  const root = new THREE.Group();
  scene.add(root);

  const fullW = 4.6;
  const fullH = 2.6;
  let baseLayer = null;
  const popLayers = [];

  const curveA = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-1.85, 0.35, 0.38),
    new THREE.Vector3(-0.35, 0.05, 0.65),
    new THREE.Vector3(1.65, 0.15, 0.32)
  ]);
  const curveB = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-1.85, -0.45, 0.38),
    new THREE.Vector3(-0.35, -0.1, 0.65),
    new THREE.Vector3(1.65, -0.25, 0.32)
  ]);
  const pkts = Array.from({ length: isMobile ? 10 : 20 }, (_, i) => {
    const sph = new THREE.Mesh(
      new THREE.SphereGeometry(0.06, 8, 8),
      new THREE.MeshBasicMaterial({ color: i % 2 === 0 ? 0x38bdf8 : 0xe879f9, transparent: true, opacity: 0 })
    );
    root.add(sph);
    return { sph, curve: i % 2 === 0 ? curveA : curveB, off: i / (isMobile ? 10 : 20) };
  });

  loadRealisticStageAssets(THREE, "assets/stages/stage-4.jpg?v=20261216h", ({ sharpTex, softTex, lumData, dw, dh }) => {
    const baseGeo = new THREE.PlaneGeometry(fullW, fullH, 60, 40);
    applyLuminanceRelief(baseGeo, lumData, dw, dh, 0, 0, 1, 1, 0.44, 0.14);
    baseLayer = new THREE.Mesh(
      baseGeo,
      new THREE.MeshStandardMaterial({ map: softTex, emissive: 0xffffff, emissiveMap: softTex, emissiveIntensity: 0.3, transparent: true, opacity: 0.12, depthWrite: false })
    );
    root.add(baseLayer);

    const specs = [
      { u0: 0.02, v0: 0.16, u1: 0.14, v1: 0.92, tz: 0.34, tilt: 0.24, hex: 0x38bdf8 },
      { u0: 0.22, v0: 0.32, u1: 0.44, v1: 0.76, tz: 0.56, tilt: 0.34, hex: 0xa855f7 },
      { u0: 0.44, v0: 0.28, u1: 0.76, v1: 0.78, tz: 0.42, tilt: -0.22, hex: 0x38bdf8 }
    ];
    specs.forEach((sp, i) => {
      const card = createUvCropped3DSlice(THREE, sharpTex, fullW, fullH, sp.u0, sp.v0, sp.u1, sp.v1, sp.hex);
      const tx = ((sp.u0 + sp.u1) * 0.5 - 0.5) * fullW;
      const ty = ((sp.v0 + sp.v1) * 0.5 - 0.5) * fullH;
      card.group.position.set(tx, ty, 0);
      root.add(card.group);
      popLayers.push({ group: card.group, mat: card.mat, rimMat: card.rimMat, tz: sp.tz, tilt: sp.tilt, idx: i });
    });
  });

  return {
    scene,
    camera,
    update(p, mx, my) {
      root.rotation.y = -0.22 + p * 0.44 + mx * 0.18;
      root.rotation.x = 0.08 - p * 0.14 - my * 0.1;

      if (baseLayer) {
        baseLayer.material.opacity = 0.28 + band(p, 0.0, 0.5) * 0.64;
      }
      popLayers.forEach((pl) => {
        const startA = pl.idx * 0.14;
        const t = band(p, startA, startA + 0.28);
        pl.group.position.z = t * pl.tz;
        pl.group.rotation.y = pl.tilt * t;
        pl.group.scale.setScalar(0.55 + t * 0.45);
        pl.mat.opacity = 0.3 + t * 0.7;
        if (pl.rimMat) pl.rimMat.opacity = 0.25 + t * 0.55;
      });

      const flowVis = band(p, 0.08, 0.96);
      pkts.forEach((pk) => {
        pk.sph.material.opacity = flowVis > 0.02 ? 0.95 : 0;
        const u = (p * 3.2 + pk.off) % 1;
        pk.sph.position.copy(pk.curve.getPointAt(u));
        pk.sph.scale.setScalar(0.35 + flowVis * 0.65);
      });
    }
  };
}

/* --------------------------------------------------------------------------
   STAGE 05 — Scroll Sweeps QA Laser Scanner & Progressively Passes Tests
   -------------------------------------------------------------------------- */
function buildStage5Realistic(THREE, isMobile) {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, 1.4, 0.1, 50);
  camera.position.set(0, 0.05, 5.4);
  addStageLighting(THREE, scene);

  const root = new THREE.Group();
  scene.add(root);

  const fullW = 4.6;
  const fullH = 2.6;
  let baseLayer = null;
  const qaPanels = [];

  const scanBeam = new THREE.Mesh(
    new THREE.BoxGeometry(0.065, 1.95, 0.55),
    new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.85 })
  );
  root.add(scanBeam);

  const progBar = new THREE.Mesh(
    new THREE.BoxGeometry(3.2, 0.09, 0.08),
    new THREE.MeshBasicMaterial({ color: 0x22c55e })
  );
  progBar.position.set(0, -1.18, 0.45);
  root.add(progBar);

  const particles = addScrollParticles(THREE, root, isMobile ? 35 : 70, 0x22c55e, 3.6, 2.2);

  loadRealisticStageAssets(THREE, "assets/stages/stage-5.jpg?v=20261216o", ({ sharpTex, softTex, lumData, dw, dh }) => {
    const baseGeo = new THREE.PlaneGeometry(fullW, fullH, 48, 32);
    applyLuminanceRelief(baseGeo, lumData, dw, dh, 0, 0, 1, 1, 0.25, 0.1);
    baseLayer = new THREE.Mesh(
      baseGeo,
      new THREE.MeshStandardMaterial({ map: softTex, emissive: 0xffffff, emissiveMap: softTex, emissiveIntensity: 0.26, transparent: true, opacity: 0.1, depthWrite: false })
    );
    root.add(baseLayer);

    const panels = [
      { u0: 0.02, v0: 0.38, u1: 0.28, v1: 0.94, tilt: 0.26, tz: 0.36, hex: 0x38bdf8 },
      { u0: 0.27, v0: 0.20, u1: 0.72, v1: 0.94, tilt: 0.0, tz: 0.44, hex: 0xa855f7 },
      { u0: 0.72, v0: 0.62, u1: 0.98, v1: 0.95, tilt: -0.24, tz: 0.40, hex: 0x38bdf8 },
      { u0: 0.72, v0: 0.28, u1: 0.98, v1: 0.62, tilt: -0.24, tz: 0.48, hex: 0x22c55e },
      { u0: 0.34, v0: 0.04, u1: 0.66, v1: 0.20, tilt: 0.0, tz: 0.54, hex: 0x22c55e }
    ];
    panels.forEach((sp, i) => {
      const card = createUvCropped3DSlice(THREE, sharpTex, fullW, fullH, sp.u0, sp.v0, sp.u1, sp.v1, sp.hex);
      const tx = ((sp.u0 + sp.u1) * 0.5 - 0.5) * fullW;
      const ty = ((sp.v0 + sp.v1) * 0.5 - 0.5) * fullH;
      root.add(card.group);
      qaPanels.push({ group: card.group, mat: card.mat, rimMat: card.rimMat, tx, ty, tz: sp.tz, tilt: sp.tilt, idx: i });
    });
  });

  return {
    scene,
    camera,
    update(p, mx, my) {
      root.rotation.y = -0.2 + p * 0.4 + mx * 0.18;
      root.rotation.x = 0.06 - p * 0.1 - my * 0.1;

      if (baseLayer) baseLayer.material.opacity = 0.28 + band(p, 0.0, 0.45) * 0.65;

      qaPanels.forEach((qp) => {
        const startA = qp.idx * 0.1;
        const t = band(p, startA, startA + 0.24);
        qp.group.position.set(qp.tx, qp.ty + (1 - t) * -0.5, -0.3 + t * (qp.tz + 0.3));
        qp.group.rotation.y = qp.tilt * (1.6 - t * 0.6);
        qp.group.scale.setScalar(0.35 + t * 0.65);
        qp.mat.opacity = 0.2 + t * 0.78;
        if (qp.rimMat) qp.rimMat.opacity = 0.2 + t * 0.6;
      });

      const scanT = band(p, 0.08, 0.92);
      scanBeam.position.set(-1.95 + scanT * 3.9, 0.05, 0.56);
      scanBeam.visible = p > 0.05 && p < 0.96;
      progBar.scale.x = Math.max(0.05, band(p, 0.04, 0.92));
      particles.update(p);
    }
  };
}

/* --------------------------------------------------------------------------
   STAGE 06 — Scroll Raises Launch Cube & Assembles Cloud Deployment Structure
   -------------------------------------------------------------------------- */
function buildStage6Realistic(THREE, isMobile) {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, 1.4, 0.1, 50);
  camera.position.set(0, 0.08, 5.4);
  addStageLighting(THREE, scene);

  const root = new THREE.Group();
  scene.add(root);

  const fullW = 4.6;
  const fullH = 2.6;
  let baseLayer = null;
  let cloudSlice = null;
  let cubeSlice = null;
  let leftFrame = null;
  let rightFrame = null;
  const particles = addScrollParticles(THREE, root, isMobile ? 55 : 105, 0x0284c7, 1.4, 2.2);
  particles.mat.size = 0.086;

  function boostStage6Colors(srcCanvas, isBase) {
    const out = document.createElement("canvas");
    out.width = srcCanvas.width;
    out.height = srcCanvas.height;
    const octx = out.getContext("2d");
    if (octx) {
      octx.drawImage(srcCanvas, 0, 0);
      const imgD = octx.getImageData(0, 0, out.width, out.height);
      const d = imgD.data;
      for (let i = 0; i < d.length; i += 4) {
        const a = d[i + 3];
        if (a === 0) continue;
        let r = d[i];
        let g = d[i + 1];
        let b = d[i + 2];
        const avg = (r + g + b) / 3;
        const satBoost = 1.85;
        r = Math.min(255, Math.max(0, Math.round(avg + (r - avg) * satBoost)));
        g = Math.min(255, Math.max(0, Math.round(avg + (g - avg) * satBoost)));
        b = Math.min(255, Math.max(0, Math.round(avg + (b - avg) * satBoost)));
        const mx = Math.max(r, g, b);
        if (mx < 90) {
          // Deepen dark core panels into rich royal indigo instead of washed-out grey on white
          d[i] = Math.min(255, Math.round(r * 0.72 + 12));
          d[i + 1] = Math.min(255, Math.round(g * 0.78 + 22));
          d[i + 2] = Math.min(255, Math.round(b * 1.15 + 58));
          d[i + 3] = isBase ? a : Math.min(255, Math.round(a * 1.35));
        } else {
          // Vivid cobalt-cyan & royal violet highlights
          d[i] = Math.min(255, Math.round(r * 1.08));
          d[i + 1] = Math.min(255, Math.round(g * 1.05));
          d[i + 2] = Math.min(255, Math.round(b * 1.16));
          d[i + 3] = Math.min(255, Math.round(a * 1.2));
        }
      }
      octx.putImageData(imgD, 0, 0);
    }
    const tex = new THREE.CanvasTexture(out);
    if ("SRGBColorSpace" in THREE) tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    return tex;
  }

  loadRealisticStageAssets(THREE, "assets/stages/stage-6.jpg?v=20261216h", ({ sharpTex, softTex, lumData, dw, dh }) => {
    const vividSharpTex = sharpTex && sharpTex.image ? boostStage6Colors(sharpTex.image, false) : sharpTex;
    const vividSoftTex = softTex && softTex.image ? boostStage6Colors(softTex.image, true) : softTex;

    const baseGeo = new THREE.PlaneGeometry(fullW, fullH, 56, 36);
    applyLuminanceRelief(baseGeo, lumData, dw, dh, 0, 0, 1, 1, 0.34, 0.12);
    baseLayer = new THREE.Mesh(
      baseGeo,
      new THREE.MeshStandardMaterial({ map: vividSoftTex, emissive: 0xffffff, emissiveMap: vividSoftTex, emissiveIntensity: 0.38, transparent: true, opacity: 0.25, depthWrite: false })
    );
    root.add(baseLayer);

    cloudSlice = createUvCropped3DSlice(THREE, vividSharpTex, fullW, fullH, 0.30, 0.48, 0.68, 0.94, 0x0284c7, 20, 14);
    cloudSlice.mat.emissiveIntensity = 0.48;
    applyLuminanceRelief(cloudSlice.geo, lumData, dw, dh, 0.30, 0.48, 0.68, 0.94, 0.25, 0.08);
    root.add(cloudSlice.group);

    cubeSlice = createUvCropped3DSlice(THREE, vividSharpTex, fullW, fullH, 0.39, 0.06, 0.61, 0.42, 0x7c3aed);
    cubeSlice.mat.emissiveIntensity = 0.5;
    root.add(cubeSlice.group);

    leftFrame = createUvCropped3DSlice(THREE, vividSharpTex, fullW, fullH, 0.06, 0.24, 0.31, 0.86, 0x6d28d9);
    leftFrame.mat.emissiveIntensity = 0.46;
    rightFrame = createUvCropped3DSlice(THREE, vividSharpTex, fullW, fullH, 0.67, 0.24, 0.92, 0.84, 0x1d4ed8);
    rightFrame.mat.emissiveIntensity = 0.46;
    root.add(leftFrame.group, rightFrame.group);
  });

  return {
    scene,
    camera,
    update(p, mx, my) {
      const isDark = document.body.classList.contains("dark");
      particles.mat.color.setHex(isDark ? 0x38bdf8 : 0x1d4ed8);
      if (cloudSlice?.rimMat) cloudSlice.rimMat.color.setHex(isDark ? 0x38bdf8 : 0x0284c7);
      if (cubeSlice?.rimMat) cubeSlice.rimMat.color.setHex(isDark ? 0xd946ef : 0x7c3aed);
      if (leftFrame?.rimMat) leftFrame.rimMat.color.setHex(isDark ? 0xa855f7 : 0x6d28d9);
      if (rightFrame?.rimMat) rightFrame.rimMat.color.setHex(isDark ? 0x38bdf8 : 0x1d4ed8);

      root.rotation.y = -0.2 + p * 0.4 + mx * 0.18;
      root.rotation.x = 0.06 - p * 0.12 - my * 0.1;

      if (baseLayer) baseLayer.material.opacity = 0.34 + band(p, 0.0, 0.5) * 0.62;

      if (cloudSlice) {
        const ct = band(p, 0.02, 0.62);
        cloudSlice.group.position.set(0, 0.3 + ct * 0.3, 0.05 + ct * 0.42);
        cloudSlice.group.scale.setScalar(0.52 + ct * 0.48);
        cloudSlice.mat.opacity = 0.35 + ct * 0.65;
      }
      if (cubeSlice) {
        const up = band(p, 0.0, 0.85);
        cubeSlice.group.position.set(0, -0.82 + up * 0.46, 0.15 + up * 0.32);
        cubeSlice.group.rotation.y = (0.5 - up) * 0.55;
      }
      if (leftFrame && rightFrame) {
        const ft = band(p, 0.06, 0.72);
        leftFrame.group.position.set(-1.42 - (1 - ft) * 0.9, 0.12, 0.32);
        leftFrame.group.rotation.y = 0.26 + (1 - ft) * 0.3;
        leftFrame.mat.opacity = 0.24 + ft * 0.72;

        rightFrame.group.position.set(1.38 + (1 - ft) * 0.9, 0.12, 0.32);
        rightFrame.group.rotation.y = -0.26 - (1 - ft) * 0.3;
        rightFrame.mat.opacity = 0.24 + ft * 0.72;
      }
      particles.update(p);
    }
  };
}

/* --------------------------------------------------------------------------
   STAGE 07 — Scroll Drives 360° Circular Rotation of 3D Globe & Satellites
   -------------------------------------------------------------------------- */
function buildStage7Realistic(THREE, isMobile) {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, 1.4, 0.1, 50);
  camera.position.set(0, 0.05, 5.4);
  addStageLighting(THREE, scene);

  const root = new THREE.Group();
  scene.add(root);

  const fullW = 4.6;
  const fullH = 2.6;
  let baseLayer = null;
  let globeSphere = null;

  const globeAura = new THREE.Mesh(
    new THREE.SphereGeometry(0.98, 22, 16),
    new THREE.MeshBasicMaterial({ color: 0x38bdf8, wireframe: true, transparent: true, opacity: 0.28 })
  );
  globeAura.position.set(0, 0.12, 0.36);
  root.add(globeAura);

  const ringCyan = new THREE.Mesh(
    new THREE.TorusGeometry(1.42, 0.024, 10, 64),
    new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.82 })
  );
  ringCyan.rotation.x = Math.PI / 2.25;
  ringCyan.rotation.y = 0.15;
  ringCyan.position.set(0, 0.12, 0.36);

  const ringMagenta = new THREE.Mesh(
    new THREE.TorusGeometry(1.58, 0.022, 10, 64),
    new THREE.MeshBasicMaterial({ color: 0xd946ef, transparent: true, opacity: 0.78 })
  );
  ringMagenta.rotation.x = Math.PI / 2.15;
  ringMagenta.rotation.y = -0.22;
  ringMagenta.position.set(0, 0.12, 0.36);
  root.add(ringCyan, ringMagenta);

  const sats = [0, 1, 2, 3].map((i) => {
    const orb = new THREE.Mesh(
      new THREE.SphereGeometry(0.068, 10, 10),
      new THREE.MeshBasicMaterial({ color: i % 2 === 0 ? 0x38bdf8 : 0xe879f9 })
    );
    root.add(orb);
    return { orb, phase: (i * Math.PI) / 2, rad: i % 2 === 0 ? 1.42 : 1.58 };
  });

  const particles = addScrollParticles(THREE, root, isMobile ? 45 : 85, 0x7dd3fc, 4.0, 2.5);

  loadRealisticStageAssets(THREE, "assets/stages/stage-7.jpg?v=20261216h", ({ sharpTex, softTex, lumData, dw, dh }) => {
    const baseGeo = new THREE.PlaneGeometry(fullW, fullH, 56, 36);
    applyLuminanceRelief(baseGeo, lumData, dw, dh, 0, 0, 1, 1, 0.35, 0.12);
    baseLayer = new THREE.Mesh(
      baseGeo,
      new THREE.MeshStandardMaterial({ map: softTex, emissive: 0xffffff, emissiveMap: softTex, emissiveIntensity: 0.3, transparent: true, opacity: 0.16, depthWrite: false })
    );
    root.add(baseLayer);

    const srcImg = sharpTex.image;
    const eqCanvas = document.createElement("canvas");
    eqCanvas.width = 512;
    eqCanvas.height = 256;
    const ectx = eqCanvas.getContext("2d");
    if (ectx && srcImg) {
      const sw = srcImg.width * 0.42;
      const sh = srcImg.height * 0.72;
      const sx = srcImg.width * 0.29;
      const sy = srcImg.height * 0.12;
      ectx.drawImage(srcImg, sx, sy, sw, sh, 0, 0, 256, 256);
      ectx.save();
      ectx.translate(512, 0);
      ectx.scale(-1, 1);
      ectx.drawImage(srcImg, sx, sy, sw, sh, 0, 0, 256, 256);
      ectx.restore();
    }
    const globeTex = new THREE.CanvasTexture(eqCanvas);
    if ("SRGBColorSpace" in THREE) globeTex.colorSpace = THREE.SRGBColorSpace;
    globeTex.wrapS = THREE.RepeatWrapping;
    globeTex.needsUpdate = true;

    globeSphere = new THREE.Mesh(
      new THREE.SphereGeometry(0.92, 40, 28),
      new THREE.MeshStandardMaterial({
        map: globeTex,
        emissive: 0x38bdf8,
        emissiveMap: globeTex,
        emissiveIntensity: 0.78,
        roughness: 0.2,
        metalness: 0.2,
        transparent: true,
        opacity: 0.96
      })
    );
    globeSphere.position.set(0, 0.12, 0.36);
    root.add(globeSphere);
  });

  return {
    scene,
    camera,
    update(p, mx, my) {
      root.rotation.y = -0.16 + p * 0.32 + mx * 0.18;
      root.rotation.x = 0.06 - p * 0.1 - my * 0.1;

      if (baseLayer) baseLayer.material.opacity = 0.26 + band(p, 0.0, 0.5) * 0.68;

      const scaleIn = 0.62 + band(p, 0.0, 0.42) * 0.38;
      const spinAngle = p * Math.PI * 3.5;

      if (globeSphere) {
        globeSphere.scale.setScalar(scaleIn);
        globeSphere.rotation.y = spinAngle;
        globeSphere.rotation.z = 0.12;
      }
      globeAura.scale.setScalar(scaleIn);
      globeAura.rotation.y = spinAngle * 0.85;

      const ringScale = 0.35 + band(p, 0.08, 0.48) * 0.65;
      ringCyan.scale.setScalar(ringScale);
      ringMagenta.scale.setScalar(ringScale);
      ringCyan.rotation.z = -p * Math.PI * 2.5;
      ringMagenta.rotation.z = p * Math.PI * 2.0;

      sats.forEach((s, i) => {
        const a = spinAngle * (i % 2 === 0 ? 1 : -1) + s.phase;
        s.orb.scale.setScalar(band(p, 0.1, 0.45));
        s.orb.position.set(
          Math.cos(a) * s.rad * ringScale,
          0.12 + Math.sin(a) * 0.32 * ringScale,
          0.36 + Math.sin(a) * s.rad * 0.75 * ringScale
        );
      });
      particles.update(p);
    }
  };
}

/* --------------------------------------------------------------------------
   4. GSAP ScrollTrigger Unpinned Controller + Multi-Viewport WebGL Engine
   -------------------------------------------------------------------------- */
function initScrollControlled3DWorld(prefersReduced) {
  const canvas = document.getElementById("world-3d-canvas");
  const heroGlow = document.getElementById("hero-scroll-glow");
  const slots = Array.from(document.querySelectorAll(".dw-stage-slot"));
  if (!canvas || !slots.length || !window.THREE) return;

  const THREE = window.THREE;
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  } catch (err) {
    return;
  }

  const isMobile = window.innerWidth <= 1024;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.2 : 1.75));
  renderer.setSize(window.innerWidth, window.innerHeight, false);
  renderer.setClearColor(0x000000, 0);
  if ("SRGBColorSpace" in THREE) renderer.outputColorSpace = THREE.SRGBColorSpace;

  const factories = {
    hero: () => buildStage1Realistic(THREE, isMobile),
    arch: () => buildStage2Realistic(THREE, isMobile),
    frontend: () => buildStage3Realistic(THREE, isMobile),
    billing: () => buildStage3Realistic(THREE, isMobile),
    backend: () => buildStage4Realistic(THREE, isMobile),
    qa: () => buildStage5Realistic(THREE, isMobile),
    cloud: () => buildStage6Realistic(THREE, isMobile),
    live: () => buildStage7Realistic(THREE, isMobile)
  };

  const progressMap = {};
  const smoothMap = {};
  const slotEntries = slots
    .map((el) => {
      const key = el.dataset.scene;
      const factory = factories[key];
      if (!factory) return null;
      progressMap[key] = prefersReduced ? 1 : 0;
      smoothMap[key] = progressMap[key];
      const builtItem = factory();
      return {
        el,
        key,
        section: el.closest("section") || el,
        item: builtItem,
        baseZ: builtItem.camera.position.z
      };
    })
    .filter(Boolean);

  let pointerX = 0;
  let pointerY = 0;
  let smoothMx = 0;
  let smoothMy = 0;
  window.addEventListener("pointermove", (e) => {
    pointerX = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
    pointerY = (e.clientY / Math.max(1, window.innerHeight)) * 2 - 1;
  }, { passive: true });

  const hasGsap = !!(window.gsap && window.ScrollTrigger);
  if (hasGsap && !prefersReduced) {
    window.gsap.registerPlugin(window.ScrollTrigger);

    // Every 3D stage stays pinned cleanly inside its own section column from top to bottom
    slotEntries.forEach(({ key, section }) => {
      window.ScrollTrigger.create({
        trigger: section,
        start: key === "hero" ? "top top" : "top 82%",
        end: key === "hero" ? "75% top" : "bottom 25%",
        scrub: true,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          progressMap[key] = self.progress;
        }
      });
    });

    window.addEventListener("load", () => {
      window.ScrollTrigger.refresh();
    });
  }

  let lastCanW = canvas.clientWidth || window.innerWidth;
  let lastCanH = canvas.clientHeight || window.innerHeight;
  renderer.setSize(lastCanW, lastCanH, false);

  window.addEventListener("resize", () => {
    lastCanW = canvas.clientWidth || window.innerWidth;
    lastCanH = canvas.clientHeight || window.innerHeight;
    renderer.setSize(lastCanW, lastCanH, false);
    if (hasGsap) window.ScrollTrigger.refresh();
  });

  function renderFrame() {
    if (!prefersReduced) {
      smoothMx += (pointerX - smoothMx) * 0.06;
      smoothMy += (pointerY - smoothMy) * 0.06;
    }

    const canvasW = canvas.clientWidth || window.innerWidth;
    const canvasH = canvas.clientHeight || window.innerHeight;
    if (canvasW !== lastCanW || canvasH !== lastCanH) {
      lastCanW = canvasW;
      lastCanH = canvasH;
      renderer.setSize(canvasW, canvasH, false);
    }

    renderer.setScissorTest(false);
    renderer.clear();
    renderer.setScissorTest(true);

    slotEntries.forEach(({ el, key, section, item, baseZ }) => {
      const rect = el.getBoundingClientRect();
      if (rect.bottom <= 0 || rect.top >= canvasH || rect.right <= 0 || rect.left >= canvasW) return;

      const w = rect.right - rect.left;
      const h = rect.bottom - rect.top;
      if (w < 10 || h < 10) return;

      if (!prefersReduced) {
        const sRect = section.getBoundingClientRect();
        const fallbackP = key === "hero"
          ? clamp01(-sRect.top / Math.max(1, section.offsetHeight * 0.75))
          : clamp01((canvasH * 0.82 - sRect.top) / Math.max(1, section.offsetHeight + canvasH * 0.57));
        const targetP = hasGsap ? clamp01(progressMap[key] ?? fallbackP) : fallbackP;
        smoothMap[key] += (targetP - smoothMap[key]) * 0.16;
      }

      const p = prefersReduced ? 1 : clamp01(smoothMap[key] || 0);
      if (key === "hero" && heroGlow) {
        heroGlow.style.opacity = String(Math.min(0.95, 0.25 + p * 0.75));
      }

      const aspect = w / h;
      item.camera.aspect = aspect;
      item.camera.position.z = baseZ * (aspect < 1.38 ? Math.min(1.45, 1.38 / Math.max(0.75, aspect)) : 1);
      item.camera.updateProjectionMatrix();
      item.update(p, smoothMx, smoothMy);

      const bottom = canvasH - rect.bottom;
      renderer.setViewport(rect.left, bottom, w, h);
      renderer.setScissor(rect.left, bottom, w, h);
      renderer.render(item.scene, item.camera);
    });

    if (!prefersReduced) {
      requestAnimationFrame(renderFrame);
    }
  }

  if (prefersReduced) {
    window.addEventListener("sts:stage-texture-ready", () => {
      requestAnimationFrame(renderFrame);
    });
  }

  renderFrame();
}
