/* Real-time 3D hero: a house with rooftop solar, built from code (Three.js).
   If WebGL or the library fails to load, the flat SVG illustration stays in place. */
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

const host = document.getElementById("scene");
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
const touch = !matchMedia("(hover:hover)").matches;
try { if (host) boot(); } catch (e) { console.warn("3D scene skipped:", e); }

function boot() {
  const canvas = document.createElement("canvas");
  canvas.id = "gl"; canvas.setAttribute("aria-hidden", "true");
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(devicePixelRatio, touch ? 1.5 : 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

  const camera = new THREE.PerspectiveCamera(30, 16 / 9, 0.1, 100);
  const target = new THREE.Vector3(0.9, 1.3, 0.4);

  /* ---------- lights ---------- */
  scene.add(new THREE.HemisphereLight(0xfff4de, 0xc9d3b8, 0.55));
  const sun = new THREE.DirectionalLight(0xfff0d2, 2.7);
  sun.position.set(-9, 10.5, 7.5);
  sun.castShadow = true;
  const sm = touch ? 1024 : 2048;
  sun.shadow.mapSize.set(sm, sm);
  Object.assign(sun.shadow.camera, { left: -11, right: 11, top: 11, bottom: -11, near: 1, far: 40 });
  sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.03; sun.shadow.radius = 4;
  scene.add(sun);

  /* ---------- helpers ---------- */
  const std = (color, rough = 0.8, metal = 0, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal, ...extra });
  const add = (parent, geo, mat, x = 0, y = 0, z = 0, shadow = true) => {
    const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z);
    m.castShadow = shadow; m.receiveShadow = true; parent.add(m); return m;
  };
  const glowTex = (() => {
    const c = document.createElement("canvas"); c.width = c.height = 64;
    const g = c.getContext("2d"), r = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    r.addColorStop(0, "rgba(255,240,190,1)"); r.addColorStop(.35, "rgba(255,200,100,.55)"); r.addColorStop(1, "rgba(255,180,60,0)");
    g.fillStyle = r; g.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c);
  })();

  const world = new THREE.Group(); scene.add(world);
  const GY = 0.08;                         // lawn surface height

  /* ---------- soft ground shadow + slab + lawn ---------- */
  {
    const c = document.createElement("canvas"); c.width = c.height = 128;
    const g = c.getContext("2d"), r = g.createRadialGradient(64, 64, 10, 64, 64, 64);
    r.addColorStop(0, "rgba(40,30,10,.38)"); r.addColorStop(1, "rgba(40,30,10,0)");
    g.fillStyle = r; g.fillRect(0, 0, 128, 128);
    const blob = new THREE.Mesh(new THREE.PlaneGeometry(22, 18), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false }));
    blob.rotation.x = -Math.PI / 2; blob.position.y = -0.95; world.add(blob);
  }
  add(world, new THREE.BoxGeometry(14.6, 0.14, 11.6), std(0xc99a4b, 0.35, 0.9), 0, -0.62, 0);
  add(world, new THREE.BoxGeometry(14.2, 0.55, 11.2), std(0xf2ecdc, 0.95), 0, -0.28, 0);
  add(world, new THREE.BoxGeometry(13.6, 0.1, 10.6), std(0xa5bc84, 1), 0, GY - 0.05, 0);
  add(world, new THREE.BoxGeometry(1.7, 0.03, 4.2), std(0xdcd4c0, 0.95), 0.4, GY + 0.01, 4.1);   // path

  /* ---------- house ---------- */
  const house = new THREE.Group(); world.add(house);
  const plaster = std(0xf6f1e6, 0.92);
  add(house, new THREE.BoxGeometry(6.3, 0.35, 4.9), std(0xcdc4ae, 0.95), 0, GY + 0.175, 0);
  add(house, new THREE.BoxGeometry(6, 3.2, 4.6), plaster, 0, GY + 1.6, 0);
  const bodyTop = GY + 3.2;

  const rs = new THREE.Shape(); rs.moveTo(-2.75, 0); rs.lineTo(2.75, 0); rs.lineTo(0, 1.9); rs.closePath();
  const roofGeo = new THREE.ExtrudeGeometry(rs, { depth: 6.8, bevelEnabled: false });
  roofGeo.translate(0, 0, -3.4); roofGeo.rotateY(Math.PI / 2);
  add(house, roofGeo, std(0x7a5844, 0.85, 0.05), 0, bodyTop, 0);
  const gs = new THREE.Shape(); gs.moveTo(-2.3, 0); gs.lineTo(2.3, 0); gs.lineTo(0, 1.55); gs.closePath();
  const gGeo = new THREE.ExtrudeGeometry(gs, { depth: 0.04, bevelEnabled: false }); gGeo.rotateY(Math.PI / 2);
  [-3.41, 3.4].forEach(x => add(house, gGeo, plaster, x, bodyTop + 0.01, 0, false));
  add(house, new THREE.BoxGeometry(6.9, 0.14, 0.2), std(0x4d3a2d, 0.8), 0, bodyTop + 1.9, 0);       // ridge cap
  add(house, new THREE.BoxGeometry(6.9, 0.12, 0.1), std(0xffffff, 0.7), 0, bodyTop - 0.02, 2.78);   // front fascia

  // door, windows, step
  add(house, new THREE.BoxGeometry(1.15, 2.2, 0.12), std(0xfaf6ec, 0.7), 0.5, GY + 1.1 + 0.35, 2.34);
  add(house, new THREE.BoxGeometry(0.95, 2.05, 0.1), std(0x4a3426, 0.55), 0.5, GY + 1.03 + 0.35, 2.4);
  add(house, new THREE.SphereGeometry(0.05, 16, 12), std(0xc99a4b, 0.3, 1), 0.82, GY + 1.45, 2.47, false);
  add(house, new THREE.BoxGeometry(1.7, 0.14, 0.8), std(0xcdc4ae, 0.95), 0.5, GY + 0.07, 2.8);
  const glassMat = new THREE.MeshPhysicalMaterial({ color: 0x9fc3df, roughness: 0.05, metalness: 0.1, clearcoat: 1, emissive: 0xffd9a0, emissiveIntensity: 0.16, envMapIntensity: 1.6 });
  [-1.75, 2.15].forEach(x => {
    add(house, new THREE.BoxGeometry(1.3, 1.35, 0.1), std(0xffffff, 0.7), x, GY + 2.0, 2.33);
    add(house, new THREE.BoxGeometry(1.1, 1.15, 0.06), glassMat, x, GY + 2.0, 2.39, false);
    add(house, new THREE.BoxGeometry(0.05, 1.15, 0.08), std(0xffffff, 0.7), x, GY + 2.0, 2.42, false);
    add(house, new THREE.BoxGeometry(1.1, 0.05, 0.08), std(0xffffff, 0.7), x, GY + 2.0, 2.42, false);
    add(house, new THREE.BoxGeometry(1.45, 0.08, 0.2), std(0xffffff, 0.7), x, GY + 1.3, 2.4);       // sill
  });

  /* ---------- solar panels on the front roof slope ---------- */
  const cellTex = (() => {
    const c = document.createElement("canvas"); c.width = 256; c.height = 352;
    const g = c.getContext("2d");
    const gr = g.createLinearGradient(0, 0, 256, 352); gr.addColorStop(0, "#21456f"); gr.addColorStop(1, "#0a1830");
    g.fillStyle = gr; g.fillRect(0, 0, 256, 352);
    const cw = 256 / 6, ch = 352 / 9;
    for (let r = 0; r < 9; r++) for (let q = 0; q < 6; q++) {
      g.fillStyle = `rgba(${30 + (r + q) % 3 * 6},${66 + (r * q) % 4 * 4},${112 + (q % 2) * 8},.55)`;
      g.fillRect(q * cw + 2, r * ch + 2, cw - 4, ch - 4);
      g.strokeStyle = "rgba(170,200,235,.35)"; g.lineWidth = 1;
      g.beginPath(); g.moveTo(q * cw + cw / 3, r * ch + 2); g.lineTo(q * cw + cw / 3, (r + 1) * ch - 2);
      g.moveTo(q * cw + cw * 2 / 3, r * ch + 2); g.lineTo(q * cw + cw * 2 / 3, (r + 1) * ch - 2); g.stroke();
    }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
  })();
  const glassPV = new THREE.MeshPhysicalMaterial({ map: cellTex, roughness: 0.16, metalness: 0.3, clearcoat: 1, clearcoatRoughness: 0.04, envMapIntensity: 1.5, emissive: 0x2a63b8, emissiveIntensity: 0.06 });
  const frameMat = std(0xcfd4da, 0.35, 0.9);
  const L = Math.hypot(2.75, 1.9), sinT = 1.9 / L, cosT = 2.75 / L, theta = Math.atan2(1.9, 2.75);
  const panels = [];
  const frameGeo = new THREE.BoxGeometry(1.1, 0.05, 1.45), glassGeo = new THREE.PlaneGeometry(1.0, 1.35);
  for (let row = 0; row < 2; row++) for (let col = 0; col < 5; col++) {
    const d = 0.875 + row * 1.51, x = -2.32 + col * 1.16;
    const p = new THREE.Group();
    p.position.set(x + 0, bodyTop + d * sinT + 0.09 * cosT, 2.75 - d * cosT + 0.09 * sinT);
    p.rotation.x = theta;
    add(p, frameGeo, frameMat, 0, 0, 0);
    const gl = new THREE.Mesh(glassGeo, glassPV); gl.rotation.x = -Math.PI / 2; gl.position.y = 0.027; gl.receiveShadow = true; p.add(gl);
    p.scale.setScalar(0.001);
    p.userData.delay = 1.2 + (row * 5 + col) * 0.12;
    house.add(p); panels.push(p);
  }

  /* ---------- inverter, meter, wires, pole ---------- */
  const inv = add(house, new THREE.BoxGeometry(0.24, 0.85, 0.62), std(0xf3f3ef, 0.45, 0.25), 3.12, GY + 1.95, 0.6);
  add(house, new THREE.BoxGeometry(0.02, 0.7, 0.08), std(0xc99a4b, 0.35, 0.9), 3.255, GY + 1.95, 0.6, false);
  const led = add(house, new THREE.SphereGeometry(0.04, 12, 10), new THREE.MeshBasicMaterial({ color: 0x66e08a }), 3.26, GY + 2.25, 0.82, false);
  add(house, new THREE.BoxGeometry(0.2, 0.55, 0.42), std(0xe8e6e0, 0.5, 0.2), 3.1, GY + 1.85, 1.45);
  add(house, new THREE.BoxGeometry(0.02, 0.25, 0.28), glassMat, 3.215, GY + 1.95, 1.45, false);

  const wireMat = std(0x262626, 0.6);
  const wire = (pts, r = 0.03) => {
    const curve = new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p)));
    add(world, new THREE.TubeGeometry(curve, 48, r, 6, false), wireMat, 0, 0, 0, true); return curve;
  };
  const cRoof = wire([[2.95, 3.78, 2.15], [3.52, 3.64, 2.15], [3.62, 3.1, 1.6], [3.5, 2.7, 0.95], [3.3, 2.5, 0.68], [3.2, 2.42, 0.62]]);
  const cMeter = wire([[3.22, 1.8, 0.62], [3.42, 1.8, 1.0], [3.3, 1.95, 1.4]], 0.025);
  const pole = (x, z) => {
    add(world, new THREE.CylinderGeometry(0.08, 0.12, 4.5, 12), std(0x8a7a64, 0.9), x, GY + 2.25, z);
    add(world, new THREE.BoxGeometry(0.1, 0.1, 1.5), std(0x6b5b48, 0.9), x, GY + 4.2, z);
    [-0.6, 0, 0.6].forEach(o => add(world, new THREE.CylinderGeometry(0.04, 0.05, 0.16, 8), std(0xe9e4d8, 0.4), x, GY + 4.33, z + o, false));
  };
  pole(6.0, 1.7); pole(6.0, -3.8);
  const sag = (a, b, drop) => {
    const m = a.clone().lerp(b, 0.5); m.y -= drop;
    return new THREE.QuadraticBezierCurve3(a, m, b);
  };
  const cGrid = (() => {
    const a = new THREE.Vector3(3.3, 2.1, 1.4), b = new THREE.Vector3(6.0, GY + 4.38, 1.7);
    const c = sag(a, b, 0.55); add(world, new THREE.TubeGeometry(c, 40, 0.022, 6, false), wireMat); return c;
  })();
  [-0.6, 0, 0.6].forEach(o => {
    const c = sag(new THREE.Vector3(6.0, GY + 4.38, 1.7 + o), new THREE.Vector3(6.0, GY + 4.38, -3.8 + o), 0.5);
    add(world, new THREE.TubeGeometry(c, 40, 0.02, 6, false), wireMat);
  });

  /* ---------- energy pulses ---------- */
  const flows = [];
  const flow = (curve, n, speed) => {
    const dots = [];
    for (let i = 0; i < n; i++) {
      const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }));
      s.scale.setScalar(0.5); world.add(s); dots.push({ s, o: i / n });
    }
    flows.push({ curve, dots, speed });
  };
  flow(cRoof, 4, 0.22); flow(cMeter, 2, 0.35); flow(cGrid, 4, 0.2);

  /* ---------- garden ---------- */
  const leaf = std(0x6f9a5a, 0.9, 0, { flatShading: true }), leaf2 = std(0x86ad6c, 0.9, 0, { flatShading: true });
  const tree = (x, z, s, m) => {
    const t = new THREE.Group(); t.position.set(x, GY, z); t.scale.setScalar(s); world.add(t);
    add(t, new THREE.CylinderGeometry(0.1, 0.16, 1.3, 8), std(0x6b4e37, 0.95), 0, 0.65, 0);
    add(t, new THREE.IcosahedronGeometry(0.95, 1), m, 0, 1.75, 0);
    add(t, new THREE.IcosahedronGeometry(0.65, 1), m, 0.35, 2.35, 0.1);
  };
  tree(-5.1, 1.6, 1.15, leaf); tree(-5.6, -1.9, 0.9, leaf2); tree(4.9, -2.2, 0.8, leaf);
  [[-2.7, 3.1, 0.5], [-3.5, 3.0, 0.38], [2.9, 3.2, 0.45]].forEach(([x, z, r]) => add(world, new THREE.IcosahedronGeometry(r, 1), leaf2, x, GY + r * 0.8, z));

  /* ---------- sizing, input, loop ---------- */
  host.prepend(canvas);
  const resize = () => {
    const w = host.clientWidth, h = host.clientHeight; if (!w || !h) return;
    renderer.setSize(w, h, false); camera.aspect = w / h;
    camera.fov = w / h < 1.25 ? 40 : 30; camera.updateProjectionMatrix();
  };
  new ResizeObserver(resize).observe(host); resize();

  let az = 0, azT = 0, drag = null, par = 0, parT = 0;
  if (!touch) {
    canvas.style.cursor = "grab";
    canvas.addEventListener("pointerdown", e => { drag = { x: e.clientX, a: azT }; canvas.setPointerCapture(e.pointerId); canvas.style.cursor = "grabbing"; });
    canvas.addEventListener("pointermove", e => { if (drag) azT = Math.max(-0.75, Math.min(0.75, drag.a + (e.clientX - drag.x) * 0.006)); });
    const up = () => { drag = null; canvas.style.cursor = "grab"; };
    canvas.addEventListener("pointerup", up); canvas.addEventListener("pointercancel", up);
    document.getElementById("hero").addEventListener("pointermove", e => { parT = (e.clientX / innerWidth - 0.5) * 0.16; });
  }
  host.classList.add("gl-on");

  let visible = true;
  new IntersectionObserver(e => visible = e[0].isIntersecting).observe(host);
  const clock = new THREE.Clock();
  const ease = k => 1 - Math.pow(1 - k, 3);
  const back = k => { const c = 1.7; return 1 + (c + 1) * Math.pow(k - 1, 3) + c * Math.pow(k - 1, 2); };

  function render() {
    const t = still ? 6 : clock.getElapsedTime();
    const r = 21.5 + (1 - ease(Math.min(1, t / 2.4))) * 7;
    az += (azT - az) * 0.08; par += (parT - par) * 0.05;
    const sway = still || drag ? 0 : Math.sin(t * 0.35) * 0.06;
    const a = 0.585 + az + par + sway;
    camera.position.set(target.x + Math.sin(a) * r * 0.8, 7.6 + (1 - ease(Math.min(1, t / 2.4))) * 3, target.z + Math.cos(a) * r);
    camera.lookAt(target);

    if (!still) sun.position.set(-9 + Math.sin(t * 0.18) * 3.2, 10.5 + Math.sin(t * 0.11) * 1.2, 7.5 + Math.cos(t * 0.18) * 1.5);
    glassPV.emissiveIntensity = 0.06 + 0.05 * (0.5 + 0.5 * Math.sin(t * 1.6));
    led.material.color.setHex(Math.sin(t * 3) > -0.3 ? 0x66e08a : 0x1f5a33);
    for (const p of panels) { const k = Math.max(0, Math.min(1, (t - p.userData.delay) / 0.7)); p.scale.setScalar(Math.max(0.001, back(k))); }
    for (const f of flows) for (const d of f.dots) {
      const u = (t * f.speed + d.o) % 1;
      d.s.position.copy(f.curve.getPoint(u)); d.s.material.opacity = Math.sin(Math.PI * u) * (t > 2.6 ? 1 : 0);
    }
    renderer.render(scene, camera);
  }
  const loop = () => { requestAnimationFrame(loop); if (visible && !document.hidden) render(); };
  still ? render() : loop();
  addEventListener("resize", () => still && render());
}
