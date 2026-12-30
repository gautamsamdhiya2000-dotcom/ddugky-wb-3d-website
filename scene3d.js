/**
 * NASA-Style 3D Satellite Earth Globe -> Continuous 4-Stage Zoom Into Balai Gachh Building.
 * - Stage 0 (0%–26%): NASA Blue Marble Earth Globe (deep space orbit over India / WB)
 * - Stage 1 (26%–48%): North Bengal z=8 satellite view (all 5 Target Districts)
 * - Stage 2 (48%–68%): Siliguri–Balai Gachh–Jalpaiguri corridor z=12
 * - Stage 3 (68%–84%): Balai Gachh neighborhood z=16
 * - Stage 4 (84%–100%): Ultra-close z=18 Building / Street Approach view (HGP4+98Q)
 */

export const CENTER_CONFIG = {
  name: "DDU-GKY Skill Training Center - Balai Gachh",
  nameHi: "DDU-GKY स्किल ट्रेनिंग सेंटर - बलाई गाछ",
  area: "HGP4+98Q, Balai Gachh, Majhiali GP, Rajganj, Jalpaiguri, WB 735135",
  areaHi: "HGP4+98Q, बलाई गाछ, मझियाली GP, राजगंज, जलपाईगुड़ी, पश्चिम बंगाल 735135",
  lat: 26.585853,
  lon: 88.506155,
  plusCode: "HGP4+98Q",
  mapsUrl: "https://www.google.com/maps/place/DDU-GKY+Skill+Training+Center+-+Balai+Gachh/@26.5859375,88.5058125,17z/data=!3m1!4b1!4m6!3m5!1s0x88f04a064a0311c3:0xc2d326fd48b053fe!8m2!3d26.5859375!4d88.5058125!16s%2Fg%2F11_2sgkzx9",
  streetViewUrl: "https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=26.585853,88.506155",
  shortMapsUrl: "https://maps.app.goo.gl/VqSro7WvvDoQXnnt6",
  embedSatelliteUrl: "https://maps.google.com/maps?q=26.585853,88.506155&t=k&z=19&ie=UTF8&iwloc=&output=embed",
  embedStreetViewUrl: "https://maps.google.com/maps?layer=c&cbll=26.585853,88.506155&cbp=12,0,0,0,0&output=svembed",
};
window.DDUGKY_CENTER = CENTER_CONFIG;

const canvas = document.getElementById("bg-canvas");
const hudAlt = document.getElementById("hud-alt");
const hudLabel = document.getElementById("hud-label");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function updateGeoHud(s) {
  if (!hudAlt || !hudLabel) return;
  const lang = document.documentElement.getAttribute("data-lang") || "en";
  const hi = lang === "hi";
  const bn = lang === "bn";
  const latStr = `${CENTER_CONFIG.lat.toFixed(4)}° N`;
  const lonStr = `${CENTER_CONFIG.lon.toFixed(4)}° E`;

  let altText;
  let label;
  if (s < 0.20) {
    const km = Math.round(14200 - (s / 0.20) * 8200);
    altText = `ALT ${km.toLocaleString("en-US")} KM`;
    label = bn ? "মহাকাশ দৃশ্য · ভারত" : hi ? "अंतरिक्ष दृश्य · भारत" : "SPACE ORBIT · INDIA";
  } else if (s < 0.34) {
    const km = Math.round(6000 - ((s - 0.20) / 0.14) * 5300);
    altText = `ALT ${km.toLocaleString("en-US")} KM`;
    label = bn ? "পশ্চিমবঙ্গ · ৫টি নির্বাচিত জেলা" : hi ? "पश्चिम बंगाल · 5 लक्षित जिले" : "WEST BENGAL · 5 TARGET DISTRICTS";
  } else if (s < 0.54) {
    const km = Math.round(700 - ((s - 0.34) / 0.20) * 640);
    altText = `ALT ${km.toLocaleString("en-US")} KM`;
    label = bn ? "উত্তরবঙ্গ · স্যাটেলাইট ম্যাপ" : hi ? "उत्तर बंगाल · सैटेलाइट मैप" : "NORTH BENGAL · SATELLITE";
  } else if (s < 0.70) {
    const km = Math.round(60 - ((s - 0.54) / 0.16) * 54);
    altText = `ALT ${km.toLocaleString("en-US")} KM`;
    label = bn ? "রাজগঞ্জ · বলাই গাছ" : hi ? "राजगंज · बलाई गाछ कॉरिडोर" : "RAJGANJ · BALAI GACHH";
  } else if (s < 0.84) {
    const m = Math.round(6000 - ((s - 0.70) / 0.14) * 5200);
    altText = `ALT ${m.toLocaleString("en-US")} M`;
    label = `${CENTER_CONFIG.plusCode} · ${latStr}, ${lonStr}`;
  } else {
    const m = Math.round(800 - ((Math.min(1, s) - 0.84) / 0.16) * 620);
    altText = `STREET VIEW · ${m} M`;
    label = bn ? `বিল্ডিং দৃশ্য · ${latStr}, ${lonStr}` : hi ? `बिल्डिंग दृश्य · ${latStr}, ${lonStr}` : `BUILDING VIEW · ${latStr}, ${lonStr}`;
  }

  hudAlt.textContent = altText;
  hudLabel.textContent = label.normalize ? label.normalize("NFC") : label;
}

function startFallback2D() {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const resize = () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  };
  resize();
  window.addEventListener("resize", resize);
  const stars = Array.from({ length: 140 }, () => ({
    x: Math.random(),
    y: Math.random(),
    r: 0.8 + Math.random() * 1.9,
    c: Math.random() > 0.35 ? "#38bdf8" : "#f5b942",
  }));
  const draw = () => {
    const t = window.scrollY / Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    updateGeoHud(t);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const g = ctx.createRadialGradient(
      canvas.width * 0.5,
      canvas.height * 0.52,
      40,
      canvas.width * 0.5,
      canvas.height * 0.52,
      Math.max(canvas.width, canvas.height) * 0.65
    );
    g.addColorStop(0, "rgba(56, 189, 248, 0.22)");
    g.addColorStop(0.35, "rgba(18, 45, 92, 0.35)");
    g.addColorStop(1, "rgba(4, 7, 18, 0.98)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    stars.forEach((s, i) => {
      const y = ((s.y - t * 0.15) % 1 + 1) % 1;
      ctx.globalAlpha = 0.35 + 0.4 * Math.sin(performance.now() * 0.001 + i);
      ctx.fillStyle = s.c;
      ctx.beginPath();
      ctx.arc(s.x * canvas.width, y * canvas.height, s.r, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.globalAlpha = 1;
    if (!reducedMotion) requestAnimationFrame(draw);
  };
  draw();
}

function makeSoftCircleTexture(THREE) {
  const c = document.createElement("canvas");
  c.width = 64;
  c.height = 64;
  const ctx = c.getContext("2d");
  const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, "rgba(255,255,255,1)");
  g.addColorStop(0.3, "rgba(255,255,255,0.85)");
  g.addColorStop(0.62, "rgba(255,255,255,0.22)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
}

function makeCloudTexture(THREE) {
  const c = document.createElement("canvas");
  c.width = 1024;
  c.height = 512;
  const ctx = c.getContext("2d");
  ctx.clearRect(0, 0, c.width, c.height);
  for (let i = 0; i < 240; i++) {
    const x = Math.random() * c.width;
    const y = Math.random() * c.height;
    const rx = 25 + Math.random() * 95;
    const ry = 8 + Math.random() * 24;
    const alpha = 0.04 + Math.random() * 0.11;
    const g = ctx.createRadialGradient(x, y, 2, x, y, rx);
    g.addColorStop(0, `rgba(235, 246, 255, ${alpha})`);
    g.addColorStop(1, "rgba(235, 246, 255, 0)");
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(1, ry / rx);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, rx, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  return tex;
}

function makeFeatheredAlphaMap(THREE, inner = 0.48, outer = 0.96) {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext("2d");
  const g = ctx.createRadialGradient(256, 256, 256 * inner, 256, 256, 256 * outer);
  g.addColorStop(0, "rgb(255,255,255)");
  g.addColorStop(0.65, "rgb(220,220,220)");
  g.addColorStop(1, "rgb(0,0,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 512);
  return new THREE.CanvasTexture(c);
}

function latLonToVec3(THREE, latDeg, lonDeg, radius) {
  const phi = (lonDeg + 180) * (Math.PI / 180);
  const theta = (90 - latDeg) * (Math.PI / 180);
  const x = -radius * Math.cos(phi) * Math.sin(theta);
  const y = radius * Math.cos(theta);
  const z = radius * Math.sin(phi) * Math.sin(theta);
  return new THREE.Vector3(x, y, z);
}

async function initThree() {
  let THREE;
  try {
    THREE = await import("https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js");
  } catch (err) {
    console.warn("Three.js CDN unavailable, switching to 2D fallback:", err);
    startFallback2D();
    return;
  }

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  } catch (err) {
    console.warn("WebGL unavailable, switching to 2D fallback:", err);
    startFallback2D();
    return;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, window.innerWidth < 640 ? 1.5 : 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x040712, 0.011);

  const camera = new THREE.PerspectiveCamera(46, window.innerWidth / window.innerHeight, 0.1, 240);
  camera.position.set(0, 4.2, 13.8);

  scene.add(new THREE.AmbientLight(0x88a8dc, 0.72));
  const sunLight = new THREE.DirectionalLight(0xfff1d6, 2.35);
  sunLight.position.set(16, 10, 18);
  scene.add(sunLight);

  const rimLight = new THREE.DirectionalLight(0x38bdf8, 1.05);
  rimLight.position.set(-14, 6, -12);
  scene.add(rimLight);

  const loader = new THREE.TextureLoader();
  const loadTex = (url, srgb = true) =>
    loader.load(url, (t) => {
      if (srgb) t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
    });

  // LAYER 1: SOFT ROUND BOKEH STARFIELD
  const starCount = 2100;
  const sPos = new Float32Array(starCount * 3);
  const sCol = new Float32Array(starCount * 3);
  const cGold = new THREE.Color(0xf5b942);
  const cCyan = new THREE.Color(0x7dd3fc);
  const cWhite = new THREE.Color(0xf1f5f9);
  for (let i = 0; i < starCount; i++) {
    const r = 36 + Math.random() * 68;
    const th = Math.random() * Math.PI * 2;
    const ph = Math.acos(2 * Math.random() - 1);
    sPos[i * 3] = r * Math.sin(ph) * Math.cos(th);
    sPos[i * 3 + 1] = r * Math.cos(ph);
    sPos[i * 3 + 2] = r * Math.sin(ph) * Math.sin(th);
    const p = Math.random();
    const col = p < 0.2 ? cGold : p < 0.45 ? cCyan : cWhite;
    sCol[i * 3] = col.r;
    sCol[i * 3 + 1] = col.g;
    sCol[i * 3 + 2] = col.b;
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute("position", new THREE.BufferAttribute(sPos, 3));
  starGeo.setAttribute("color", new THREE.BufferAttribute(sCol, 3));
  const starMat = new THREE.PointsMaterial({
    size: 0.42,
    map: makeSoftCircleTexture(THREE),
    alphaTest: 0.02,
    vertexColors: true,
    transparent: true,
    opacity: 0.82,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const stars = new THREE.Points(starGeo, starMat);
  scene.add(stars);

  // LAYER 2: NASA BLUE MARBLE 3D EARTH GLOBE
  const R = 4.25;
  const earthGroup = new THREE.Group();
  const baseRotY = -(90 + CENTER_CONFIG.lon) * (Math.PI / 180);
  earthGroup.rotation.y = baseRotY;
  scene.add(earthGroup);

  const earthMat = new THREE.MeshStandardMaterial({
    map: loadTex("assets/textures/earth-blue-marble.jpg", true),
    bumpMap: loadTex("assets/textures/earth-topology.png", false),
    bumpScale: 0.14,
    roughnessMap: loadTex("assets/textures/earth-water.png", false),
    roughness: 0.72,
    metalness: 0.12,
    emissiveMap: loadTex("assets/textures/earth-night.jpg", true),
    emissive: new THREE.Color(0xffc96b),
    emissiveIntensity: 0.34,
    transparent: true,
    opacity: 1,
  });
  earthGroup.add(new THREE.Mesh(new THREE.SphereGeometry(R, 96, 64), earthMat));

  const cloudMat = new THREE.MeshBasicMaterial({
    map: makeCloudTexture(THREE),
    transparent: true,
    opacity: 0.52,
    depthWrite: false,
  });
  const cloudMesh = new THREE.Mesh(new THREE.SphereGeometry(R * 1.018, 64, 48), cloudMat);
  earthGroup.add(cloudMesh);

  const atmosMat = new THREE.ShaderMaterial({
    vertexShader: `
      varying vec3 vNormal;
      void main() {
        vNormal = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform float uOpacity;
      varying vec3 vNormal;
      void main() {
        float intensity = pow(0.68 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 3.0);
        vec3 glow = mix(vec3(0.18, 0.62, 1.0), vec3(0.96, 0.74, 0.28), 0.18);
        gl_FragColor = vec4(glow, clamp(intensity * 1.15, 0.0, 1.0) * uOpacity);
      }
    `,
    uniforms: { uOpacity: { value: 1.0 } },
    blending: THREE.AdditiveBlending,
    side: THREE.BackSide,
    transparent: true,
    depthWrite: false,
  });
  earthGroup.add(new THREE.Mesh(new THREE.SphereGeometry(R * 1.16, 64, 48), atmosMat));

  const orbitRing1 = new THREE.Mesh(
    new THREE.TorusGeometry(R * 1.24, 0.012, 12, 128),
    new THREE.MeshBasicMaterial({ color: 0xf5b942, transparent: true, opacity: 0.34 })
  );
  orbitRing1.rotation.set(1.32, 0.25, 0.15);
  earthGroup.add(orbitRing1);

  const orbitRing2 = new THREE.Mesh(
    new THREE.TorusGeometry(R * 1.34, 0.01, 12, 128),
    new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.25 })
  );
  orbitRing2.rotation.set(0.62, -0.35, 0.3);
  earthGroup.add(orbitRing2);

  // Target beacon on globe at exact Balai Gachh coordinates
  const targetLocal = latLonToVec3(THREE, CENTER_CONFIG.lat, CENTER_CONFIG.lon, R * 1.008);
  const targetNormal = targetLocal.clone().normalize();
  const globePinGroup = new THREE.Group();
  globePinGroup.position.copy(targetLocal);
  globePinGroup.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), targetNormal);

  const gPinCore = new THREE.Mesh(
    new THREE.SphereGeometry(0.085, 20, 20),
    new THREE.MeshBasicMaterial({ color: 0xffd475, transparent: true, opacity: 1 })
  );
  const gPinBeam = new THREE.Mesh(
    new THREE.CylinderGeometry(0.014, 0.022, 0.85, 12),
    new THREE.MeshBasicMaterial({ color: 0xf5b942, transparent: true, opacity: 0.78 })
  );
  gPinBeam.rotation.x = Math.PI / 2;
  gPinBeam.position.z = 0.42;

  const gPulse1 = new THREE.Mesh(
    new THREE.RingGeometry(0.12, 0.17, 48),
    new THREE.MeshBasicMaterial({ color: 0xf5b942, side: THREE.DoubleSide, transparent: true, opacity: 0.9 })
  );
  const gPulse2 = new THREE.Mesh(
    new THREE.RingGeometry(0.18, 0.22, 48),
    new THREE.MeshBasicMaterial({ color: 0x38bdf8, side: THREE.DoubleSide, transparent: true, opacity: 0.75 })
  );
  globePinGroup.add(gPinCore, gPinBeam, gPulse1, gPulse2);
  earthGroup.add(globePinGroup);

  // LAYER 3: 4-SCALE ESRI SATELLITE ZOOM STACK (z=8 -> z=12 -> z=16 -> z=18 Building!)
  const satGroup = new THREE.Group();
  satGroup.position.set(0, 0, 0);
  satGroup.rotation.x = -Math.PI * 0.44;
  scene.add(satGroup);

  const alphaOuter = makeFeatheredAlphaMap(THREE, 0.35, 0.95);
  const alphaMid = makeFeatheredAlphaMap(THREE, 0.42, 0.94);

  const matNB = new THREE.MeshBasicMaterial({
    map: loadTex("assets/textures/sat_north_bengal.jpg", true),
    alphaMap: alphaOuter,
    transparent: true,
    opacity: 0,
    depthWrite: false,
  });
  const planeNB = new THREE.Mesh(new THREE.PlaneGeometry(36, 36), matNB);
  planeNB.position.z = -0.09;
  satGroup.add(planeNB);

  const matSJ = new THREE.MeshBasicMaterial({
    map: loadTex("assets/textures/sat_siliguri_jalpaiguri.jpg", true),
    alphaMap: alphaMid,
    transparent: true,
    opacity: 0,
    depthWrite: false,
  });
  const planeSJ = new THREE.Mesh(new THREE.PlaneGeometry(18, 18), matSJ);
  planeSJ.position.z = -0.06;
  satGroup.add(planeSJ);

  const matCenter = new THREE.MeshBasicMaterial({
    map: loadTex("assets/textures/sat_center_zoom.jpg", true),
    alphaMap: alphaMid,
    transparent: true,
    opacity: 0,
    depthWrite: false,
  });
  const planeCenter = new THREE.Mesh(new THREE.PlaneGeometry(10.5, 10.5), matCenter);
  planeCenter.position.z = -0.03;
  satGroup.add(planeCenter);

  const matBldg = new THREE.MeshBasicMaterial({
    map: loadTex("assets/textures/sat_building_zoom.jpg", true),
    alphaMap: alphaMid,
    transparent: true,
    opacity: 0,
    depthWrite: false,
  });
  const planeBldg = new THREE.Mesh(new THREE.PlaneGeometry(6.2, 6.2), matBldg);
  planeBldg.position.z = 0;
  satGroup.add(planeBldg);

  // 3D Center Building Beacon
  const satBeaconGroup = new THREE.Group();
  satBeaconGroup.position.set(0, 0, 0.02);

  const bRing1Mat = new THREE.MeshBasicMaterial({ color: 0xf5b942, transparent: true, opacity: 0, side: THREE.DoubleSide });
  const bRing1 = new THREE.Mesh(new THREE.RingGeometry(0.24, 0.30, 64), bRing1Mat);

  const bRing2Mat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0, side: THREE.DoubleSide });
  const bRing2 = new THREE.Mesh(new THREE.RingGeometry(0.52, 0.56, 64), bRing2Mat);

  const bReticleMat = new THREE.MeshBasicMaterial({ color: 0xfde68a, transparent: true, opacity: 0, side: THREE.DoubleSide });
  const bReticle = new THREE.Mesh(new THREE.RingGeometry(0.95, 0.98, 64), bReticleMat);

  const bPillarMat = new THREE.MeshBasicMaterial({ color: 0xf5b942, transparent: true, opacity: 0 });
  const bPillar = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.05, 1.35, 16), bPillarMat);
  bPillar.rotation.x = Math.PI / 2;
  bPillar.position.z = 0.67;

  const bOrbMat = new THREE.MeshBasicMaterial({ color: 0xffd475, transparent: true, opacity: 0 });
  const bOrb = new THREE.Mesh(new THREE.SphereGeometry(0.14, 20, 20), bOrbMat);
  bOrb.position.z = 1.36;

  satBeaconGroup.add(bRing1, bRing2, bReticle, bPillar, bOrb);
  satGroup.add(satBeaconGroup);

  // SCROLL + POINTER
  let targetScroll = 0;
  let smoothScroll = 0;
  let pointerX = 0;
  let pointerY = 0;

  const updateTargetScroll = () => {
    const maxS = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    targetScroll = Math.min(1, Math.max(0, window.scrollY / maxS));
  };
  updateTargetScroll();
  window.addEventListener("scroll", updateTargetScroll, { passive: true });
  window.addEventListener("pointermove", (e) => {
    pointerX = (e.clientX / window.innerWidth - 0.5) * 2;
    pointerY = (e.clientY / window.innerHeight - 0.5) * 2;
  }, { passive: true });
  let lastW = window.innerWidth;
  window.addEventListener("resize", () => {
    const nw = window.innerWidth;
    const nh = window.innerHeight;
    // Always update projection cleanly; avoid mobile address-bar micro-jitter only
    if (nw !== lastW || Math.abs(nh - renderer.domElement.height / Math.max(1, renderer.getPixelRatio())) > 80) {
      lastW = nw;
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, nw < 640 ? 1.5 : 2));
      renderer.setSize(nw, nh);
    }
  });

  const clamp01 = (v) => Math.max(0, Math.min(1, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const smoothstep = (e0, e1, x) => {
    const t = clamp01((x - e0) / (e1 - e0));
    return t * t * (3 - 2 * t);
  };

  const targetDir = targetNormal.clone().applyAxisAngle(new THREE.Vector3(0, 1, 0), baseRotY).normalize();
  const clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);
    const elapsed = clock.getElapsedTime();
    const speed = reducedMotion ? 0.12 : 1.0;

    smoothScroll += (targetScroll - smoothScroll) * 0.068;
    const s = smoothScroll;
    updateGeoHud(s);

    const lockFactor = smoothstep(0.02, 0.22, s);
    earthGroup.rotation.y = baseRotY + Math.sin(elapsed * 0.18 * speed) * 0.09 * (1 - lockFactor);
    cloudMesh.rotation.y = elapsed * 0.015 * speed;
    orbitRing1.rotation.z += 0.0024 * speed;
    orbitRing2.rotation.z -= 0.0018 * speed;

    const earthFade = 1 - smoothstep(0.28, 0.42, s);
    earthGroup.visible = earthFade > 0.01;
    earthMat.opacity = earthFade;
    cloudMat.opacity = 0.52 * earthFade;
    atmosMat.uniforms.uOpacity.value = earthFade;
    orbitRing1.material.opacity = 0.34 * earthFade;
    orbitRing2.material.opacity = 0.25 * earthFade;
    gPinCore.material.opacity = earthFade;
    gPinBeam.material.opacity = 0.78 * earthFade;

    const p1 = (elapsed * 0.8 * speed) % 1;
    gPulse1.scale.setScalar(1 + p1 * 3.0);
    gPulse1.material.opacity = (1 - p1) * 0.85 * earthFade;
    const p2 = (elapsed * 0.8 * speed + 0.5) % 1;
    gPulse2.scale.setScalar(1 + p2 * 3.4);
    gPulse2.material.opacity = (1 - p2) * 0.65 * earthFade;

    // 4-stage satellite dissolve down to exact Balai Gachh building (z=18)
    const nbFade = smoothstep(0.26, 0.40, s) * (1 - smoothstep(0.68, 0.84, s) * 0.5);
    const sjFade = smoothstep(0.42, 0.56, s);
    const cenFade = smoothstep(0.58, 0.72, s);
    const bldgFade = smoothstep(0.74, 0.88, s);
    satGroup.visible = nbFade > 0.01 || sjFade > 0.01 || cenFade > 0.01 || bldgFade > 0.01;
    matNB.opacity = nbFade * 0.9;
    matSJ.opacity = sjFade * 0.94;
    matCenter.opacity = cenFade * 0.96;
    matBldg.opacity = bldgFade * 0.98;

    const beaconAlpha = smoothstep(0.58, 0.74, s);
    bPillarMat.opacity = beaconAlpha * 0.85;
    bOrbMat.opacity = beaconAlpha;
    bReticleMat.opacity = beaconAlpha * 0.58;
    bReticle.rotation.z = elapsed * 0.3 * speed;
    bOrb.scale.setScalar(0.92 + Math.sin(elapsed * 3.1 * speed) * 0.16);

    const bp1 = (elapsed * 0.75 * speed) % 1;
    bRing1.scale.setScalar(0.8 + bp1 * 2.5);
    bRing1Mat.opacity = (1 - bp1) * 0.9 * beaconAlpha;
    const bp2 = (elapsed * 0.75 * speed + 0.5) % 1;
    bRing2.scale.setScalar(0.8 + bp2 * 2.3);
    bRing2Mat.opacity = (1 - bp2) * 0.7 * beaconAlpha;

    const portraitBoost = camera.aspect < 0.85 ? Math.min(1.65, 0.94 / camera.aspect) : 1.0;

    if (s < 0.38) {
      const k = smoothstep(0.0, 0.38, s);
      const dist = lerp(13.6 * portraitBoost, 5.2 * Math.min(portraitBoost, 1.28), k);
      const camDir = new THREE.Vector3()
        .copy(targetDir)
        .lerp(new THREE.Vector3(0, 0.26, 1).normalize(), 0.35 * (1 - k))
        .normalize();
      camera.position.set(
        camDir.x * dist + pointerX * 0.65 * (1 - k * 0.5) * speed,
        camDir.y * dist - pointerY * 0.4 * (1 - k * 0.5) * speed,
        camDir.z * dist
      );
      camera.lookAt(targetDir.clone().multiplyScalar(R * k));
    } else {
      // Smooth continuous aerial descent into low-angle Street / Building orbit at bottom!
      const k = smoothstep(0.38, 0.84, s);
      const streetDive = smoothstep(0.84, 1.0, s);
      const camDist = (lerp(16.2, 4.3, k) - streetDive * 0.85) * Math.min(portraitBoost, 1.25);
      const orbitAngle = (elapsed * 0.14 * speed) * streetDive;
      const tiltHeight = lerp(camDist * 0.95, 2.35, k) - streetDive * 1.15;
      const backZ = lerp(camDist * 0.32, 3.85, k);

      const x = Math.sin(orbitAngle) * backZ * 0.65 + pointerX * 0.38 * speed;
      const z = Math.cos(orbitAngle) * backZ;
      camera.position.set(x, Math.max(0.85, tiltHeight) - pointerY * 0.22 * speed, z);
      camera.lookAt(0, lerp(0.1, 0.45, streetDive), 0);
    }

    stars.rotation.y = elapsed * 0.008 * speed;
    renderer.render(scene, camera);
  }

  animate();
}

initThree();
