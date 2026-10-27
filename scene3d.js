/* Real-time 3D hero: a golden-hour landscape (house with rooftop solar, solar farm, wind turbines,
   power pylons), built from code with Three.js.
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
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(devicePixelRatio, touch ? 1.5 : 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.92;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  const HAZE = 0xf2b98c;
  scene.fog = new THREE.FogExp2(HAZE, 0.021);
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

  const camera = new THREE.PerspectiveCamera(34, 16 / 9, 0.1, 400);
  const look = new THREE.Vector3(0.5, 4.7, -3);

  /* ---------- helpers ---------- */
  const std = (color, rough = 0.8, metal = 0, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal, ...extra });
  const add = (parent, geo, mat, x = 0, y = 0, z = 0, shadow = true) => {
    const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z);
    m.castShadow = shadow; m.receiveShadow = true; parent.add(m); return m;
  };
  const canvasTex = (w, h, draw) => {
    const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
  };
  const glowTex = canvasTex(64, 64, (g) => {
    const r = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    r.addColorStop(0, "rgba(255,240,190,1)"); r.addColorStop(.35, "rgba(255,200,100,.55)"); r.addColorStop(1, "rgba(255,180,60,0)");
    g.fillStyle = r; g.fillRect(0, 0, 64, 64);
  });

  /* ---------- sky, sun, clouds, far hills ---------- */
  const skyMat = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: { top: { value: new THREE.Color(0x1d3d78) }, mid: { value: new THREE.Color(0x7f6aa0) }, pink: { value: new THREE.Color(0xe9806b) }, hor: { value: new THREE.Color(0xffd9a2) } },
    vertexShader: "varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",
    fragmentShader: `uniform vec3 top; uniform vec3 mid; uniform vec3 pink; uniform vec3 hor; varying vec3 vP;
      void main(){ float h = normalize(vP).y;
        vec3 c = mix(hor, pink, smoothstep(0.0, 0.16, h));
        c = mix(c, mid, smoothstep(0.12, 0.34, h));
        c = mix(c, top, smoothstep(0.3, 0.8, h));
        gl_FragColor = vec4(c, 1.0); }`
  });
  const sky = new THREE.Mesh(new THREE.SphereGeometry(180, 32, 16), skyMat); scene.add(sky);

  const sunSpr = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, transparent: true }));
  sunSpr.position.set(-18, 7, -120); sunSpr.scale.set(120, 120, 1); scene.add(sunSpr);
  const sunCore = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: 0xfff6dc, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, transparent: true }));
  sunCore.position.set(-18, 7, -119); sunCore.scale.set(26, 26, 1); scene.add(sunCore);

  const cloudTex = canvasTex(512, 128, (g, w, h) => {
    for (let i = 0; i < 46; i++) {
      const x = Math.random() * w, y = h / 2 + (Math.random() - .5) * 34, r = 14 + Math.random() * 34;
      const gr = g.createRadialGradient(x, y, 0, x, y, r);
      const c = Math.random() < .5 ? "255,150,95" : "238,112,120";
      gr.addColorStop(0, `rgba(${c},.34)`); gr.addColorStop(1, `rgba(${c},0)`);
      g.fillStyle = gr; g.fillRect(0, 0, w, h);
    }
  });
  const clouds = [];
  [[-40, 36, -150, 1.0], [30, 52, -160, 1.2], [-70, 66, -170, 0.9], [60, 30, -140, .8]].forEach(([x, y, z, s]) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(200 * s, 50 * s), new THREE.MeshBasicMaterial({ map: cloudTex, transparent: true, depthWrite: false, fog: false }));
    m.position.set(x, y, z); scene.add(m); clouds.push(m);
  });

  const hill = (seed, h, color, z, op) => {
    const s = new THREE.Shape(); s.moveTo(-170, -2);
    let v = seed;
    for (let x = -170; x <= 170; x += 10) { v = (v * 9301 + 49297) % 233280; s.lineTo(x, 1 + h * (0.35 + 0.65 * Math.abs(Math.sin(x * .031 + seed)) * (v / 233280 * .5 + .5))); }
    s.lineTo(170, -2); s.closePath();
    const m = new THREE.Mesh(new THREE.ShapeGeometry(s), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: op, fog: false, depthWrite: false }));
    m.position.set(0, 0, z); scene.add(m);
  };
  hill(3, 9, 0x8a7fa6, -110, 0.55); hill(9, 5.5, 0x9c86a0, -85, 0.7);

  /* ---------- lights (golden hour) ---------- */
  scene.add(new THREE.HemisphereLight(0xffd0a0, 0x6f8a4e, 0.75));
  const sun = new THREE.DirectionalLight(0xffb878, 3.2);
  sun.position.set(-13, 6.5, 10);
  sun.castShadow = true;
  const sm = touch ? 1024 : 2048;
  sun.shadow.mapSize.set(sm, sm);
  Object.assign(sun.shadow.camera, { left: -12, right: 12, top: 12, bottom: -12, near: 1, far: 50 });
  sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.03; sun.shadow.radius = 4;
  scene.add(sun);
  const rim = new THREE.DirectionalLight(0x9db8ff, 0.6); rim.position.set(8, 5, -14); scene.add(rim);

  const world = new THREE.Group(); scene.add(world);
  const GY = 0.08;

  /* ---------- ground ---------- */
  const grassTex = canvasTex(256, 256, (g, w, h) => {
    g.fillStyle = "#6b8a4a"; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 2600; i++) { const l = 36 + Math.random() * 20; g.fillStyle = `hsla(${88 + Math.random() * 18},34%,${l}%,.55)`; g.fillRect(Math.random() * w, Math.random() * h, 2, 2 + Math.random() * 3); }
  });
  grassTex.wrapS = grassTex.wrapT = THREE.RepeatWrapping; grassTex.repeat.set(36, 36); grassTex.anisotropy = 8;
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), std(0xffffff, 1, 0, { map: grassTex }));
  ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; world.add(ground);
  add(world, new THREE.BoxGeometry(11.5, 0.1, 8), std(0x86a862, 1), 0.3, GY - 0.05, 0.3, false);        // lawn
  add(world, new THREE.BoxGeometry(1.7, 0.03, 9), std(0xdcd0b8, 0.95), 0.5, GY + 0.01, 7.5, false);     // path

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
  add(house, new THREE.BoxGeometry(6.9, 0.14, 0.2), std(0x4d3a2d, 0.8), 0, bodyTop + 1.9, 0);
  add(house, new THREE.BoxGeometry(6.9, 0.12, 0.1), std(0xffffff, 0.7), 0, bodyTop - 0.02, 2.78);

  add(house, new THREE.BoxGeometry(1.15, 2.2, 0.12), std(0xfaf6ec, 0.7), 0.5, GY + 1.45, 2.34);
  add(house, new THREE.BoxGeometry(0.95, 2.05, 0.1), std(0x4a3426, 0.55), 0.5, GY + 1.38, 2.4);
  add(house, new THREE.SphereGeometry(0.05, 16, 12), std(0xc99a4b, 0.3, 1), 0.82, GY + 1.45, 2.47, false);
  add(house, new THREE.BoxGeometry(1.7, 0.14, 0.8), std(0xcdc4ae, 0.95), 0.5, GY + 0.07, 2.8);
  const glassMat = new THREE.MeshPhysicalMaterial({ color: 0x9fc3df, roughness: 0.05, metalness: 0.1, clearcoat: 1, emissive: 0xffc27a, emissiveIntensity: 0.55, envMapIntensity: 1.2 });
  [-1.75, 2.15].forEach(x => {
    add(house, new THREE.BoxGeometry(1.3, 1.35, 0.1), std(0xffffff, 0.7), x, GY + 2.0, 2.33);
    add(house, new THREE.BoxGeometry(1.1, 1.15, 0.06), glassMat, x, GY + 2.0, 2.39, false);
    add(house, new THREE.BoxGeometry(0.05, 1.15, 0.08), std(0xffffff, 0.7), x, GY + 2.0, 2.42, false);
    add(house, new THREE.BoxGeometry(1.1, 0.05, 0.08), std(0xffffff, 0.7), x, GY + 2.0, 2.42, false);
    add(house, new THREE.BoxGeometry(1.45, 0.08, 0.2), std(0xffffff, 0.7), x, GY + 1.3, 2.4);
  });

  /* ---------- rooftop solar panels ---------- */
  const cellTex = canvasTex(256, 352, (g) => {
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
  });
  cellTex.anisotropy = 8;
  const glassPV = new THREE.MeshPhysicalMaterial({ map: cellTex, roughness: 0.16, metalness: 0.3, clearcoat: 1, clearcoatRoughness: 0.04, envMapIntensity: 1.3, emissive: 0x3a7bd8, emissiveIntensity: 0.07 });
  const frameMat = std(0xcfd4da, 0.35, 0.9);
  const L = Math.hypot(2.75, 1.9), sinT = 1.9 / L, cosT = 2.75 / L, theta = Math.atan2(1.9, 2.75);
  const panels = [];
  const frameGeo = new THREE.BoxGeometry(1.1, 0.05, 1.45), glassGeo = new THREE.PlaneGeometry(1.0, 1.35);
  for (let row = 0; row < 2; row++) for (let col = 0; col < 5; col++) {
    const d = 0.875 + row * 1.51, x = -2.32 + col * 1.16;
    const p = new THREE.Group();
    p.position.set(x, bodyTop + d * sinT + 0.09 * cosT, 2.75 - d * cosT + 0.09 * sinT);
    p.rotation.x = theta;
    add(p, frameGeo, frameMat, 0, 0, 0);
    const gl = new THREE.Mesh(glassGeo, glassPV); gl.rotation.x = -Math.PI / 2; gl.position.y = 0.027; gl.receiveShadow = true; p.add(gl);
    p.scale.setScalar(0.001);
    p.userData.delay = 1.2 + (row * 5 + col) * 0.12;
    house.add(p); panels.push(p);
  }

  /* ---------- inverter, meter, wires, poles ---------- */
  add(house, new THREE.BoxGeometry(0.24, 0.85, 0.62), std(0xf3f3ef, 0.45, 0.25), 3.12, GY + 1.95, 0.6);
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
  pole(6.0, 1.7); pole(6.0, -6.5);
  const sag = (a, b, drop) => { const m = a.clone().lerp(b, 0.5); m.y -= drop; return new THREE.QuadraticBezierCurve3(a, m, b); };
  const cGrid = (() => {
    const c = sag(new THREE.Vector3(3.3, 2.1, 1.4), new THREE.Vector3(6.0, GY + 4.38, 1.7), 0.55);
    add(world, new THREE.TubeGeometry(c, 40, 0.022, 6, false), wireMat); return c;
  })();
  [-0.6, 0, 0.6].forEach(o => {
    const c = sag(new THREE.Vector3(6.0, GY + 4.38, 1.7 + o), new THREE.Vector3(6.0, GY + 4.38, -6.5 + o), 0.5);
    add(world, new THREE.TubeGeometry(c, 40, 0.02, 6, false), wireMat);
  });

  /* ---------- energy pulses ---------- */
  const flows = [];
  const flow = (curve, n, speed) => {
    const dots = [];
    for (let i = 0; i < n; i++) {
      const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, fog: false }));
      s.scale.setScalar(0.5); world.add(s); dots.push({ s, o: i / n });
    }
    flows.push({ curve, dots, speed });
  };
  flow(cRoof, 4, 0.22); flow(cMeter, 2, 0.35); flow(cGrid, 4, 0.2);

  /* ---------- solar farm behind the house ---------- */
  {
    const fieldMat = glassPV.clone(); fieldMat.emissiveIntensity = 0.1;
    const tilt = 0.5, cols = 9, rowsN = 5;
    const geo = new THREE.BoxGeometry(3.3, 0.07, 1.7), post = new THREE.CylinderGeometry(0.05, 0.05, 1.0, 6);
    const arr = new THREE.InstancedMesh(geo, fieldMat, cols * rowsN), posts = new THREE.InstancedMesh(post, std(0x888d92, 0.5, 0.8), cols * rowsN * 2);
    const dummy = new THREE.Object3D(); let i = 0, j = 0;
    for (let r = 0; r < rowsN; r++) for (let c = 0; c < cols; c++) {
      const x = -17 + c * 4.1 + (r % 2) * 1.2, z = -9 - r * 3.4;
      dummy.position.set(x, 1.05, z); dummy.rotation.set(tilt, 0, 0); dummy.updateMatrix(); arr.setMatrixAt(i++, dummy.matrix);
      [-1.2, 1.2].forEach(ox => { dummy.position.set(x + ox, 0.5, z + 0.2); dummy.rotation.set(0, 0, 0); dummy.updateMatrix(); posts.setMatrixAt(j++, dummy.matrix); });
    }
    arr.castShadow = false; arr.receiveShadow = false; world.add(arr, posts);
  }

  /* ---------- wind turbines ---------- */
  const spinners = [];
  const turbine = (x, z, s) => {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(s); world.add(g);
    const white = std(0xf4f3ee, 0.5);
    add(g, new THREE.CylinderGeometry(0.09, 0.18, 9, 12), white, 0, 4.5, 0, false);
    add(g, new THREE.BoxGeometry(0.5, 0.4, 1.0), white, 0, 9.1, 0.15, false);
    const hub = new THREE.Group(); hub.position.set(0, 9.1, 0.75); g.add(hub);
    add(hub, new THREE.SphereGeometry(0.2, 12, 10), white, 0, 0, 0, false);
    for (let k = 0; k < 3; k++) {
      const b = new THREE.Group(); b.rotation.z = k * Math.PI * 2 / 3; hub.add(b);
      const blade = add(b, new THREE.BoxGeometry(0.22, 3.9, 0.05), white, 0, 2.1, 0, false);
      blade.scale.x = 1; blade.geometry.translate(0, 0, 0);
    }
    spinners.push({ hub, speed: 0.7 + Math.random() * 0.3, ph: Math.random() * 6 });
  };
  turbine(-10, -26, 2.1); turbine(11, -34, 2.0); turbine(-3, -44, 1.9); turbine(22, -52, 1.8); turbine(-24, -56, 1.8);

  /* ---------- lattice pylons (high-voltage line) ---------- */
  const lattice = new THREE.MeshBasicMaterial({ color: 0x2f2f33, wireframe: true });
  const pylonPts = [];
  const pylon = (x, z, h) => {
    const g = new THREE.Group(); g.position.set(x, 0, z); world.add(g);
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 1.4, h, 4, 7, true), lattice); body.position.y = h / 2; body.rotation.y = Math.PI / 4; g.add(body);
    [0.62, 0.8, 0.95].forEach(k => {
      add(g, new THREE.BoxGeometry(6 * (1.1 - k * 0.3), 0.12, 0.12), std(0x3a3a3e, 0.7), 0, h * k, 0, false);
      [-1, 1].forEach(sd => { const px = sd * 3 * (1.1 - k * 0.3); add(g, new THREE.CylinderGeometry(0.06, 0.06, 0.6, 6), std(0xe9e4d8, 0.4), px, h * k - 0.35, 0, false); pylonPts.push([x + px, h * k - 0.65, z]); });
    });
  };
  pylon(15, -6, 13); pylon(18.5, -32, 13);
  for (let i = 0; i < 6; i++) {
    const a = pylonPts[i], b = pylonPts[i + 6];
    const c = sag(new THREE.Vector3(...a), new THREE.Vector3(...b), 2.4);
    add(world, new THREE.TubeGeometry(c, 40, 0.035, 5, false), wireMat, 0, 0, 0, false);
  }

  /* ---------- trees ---------- */
  const leaf = std(0x5f8a4e, 0.9, 0, { flatShading: true }), leaf2 = std(0x76a05c, 0.9, 0, { flatShading: true });
  const tree = (x, z, s, m, shadow = true) => {
    const t = new THREE.Group(); t.position.set(x, GY, z); t.scale.setScalar(s); world.add(t);
    add(t, new THREE.CylinderGeometry(0.1, 0.16, 1.3, 8), std(0x6b4e37, 0.95), 0, 0.65, 0, shadow);
    add(t, new THREE.IcosahedronGeometry(0.95, 1), m, 0, 1.75, 0, shadow);
    add(t, new THREE.IcosahedronGeometry(0.65, 1), m, 0.35, 2.35, 0.1, shadow);
  };
  tree(-5.1, 1.6, 1.15, leaf); tree(-6.4, -2.4, 0.95, leaf2); tree(4.9, -3.4, 0.85, leaf);
  [[-8, -5, 1.1], [-12, 1, 1.2], [-15, -3, 1.3], [-11, -9, 1.0], [11, 1, 1.0], [13.5, -2, 1.2], [9, 5, 0.9], [-17, 4, 1.2], [16, 6, 1.1]].forEach(([x, z, s]) => tree(x, z, s, Math.random() < .5 ? leaf : leaf2, false));
  [[-2.7, 3.1, 0.5], [-3.5, 3.0, 0.38], [2.9, 3.2, 0.45]].forEach(([x, z, r]) => add(world, new THREE.IcosahedronGeometry(r, 1), leaf2, x, GY + r * 0.8, z));

  /* ---------- sizing, input, loop ---------- */
  host.prepend(canvas);
  const resize = () => {
    const w = host.clientWidth, h = host.clientHeight; if (!w || !h) return;
    renderer.setSize(w, h, false); camera.aspect = w / h;
    camera.fov = w / h < 1.25 ? 46 : 34; camera.updateProjectionMatrix();
  };
  new ResizeObserver(resize).observe(host); resize();

  let az = 0, azT = 0, drag = null, par = 0, parT = 0;
  if (!touch) {
    canvas.style.cursor = "grab";
    canvas.addEventListener("pointerdown", e => { drag = { x: e.clientX, a: azT }; canvas.setPointerCapture(e.pointerId); canvas.style.cursor = "grabbing"; });
    canvas.addEventListener("pointermove", e => { if (drag) azT = Math.max(-0.8, Math.min(0.8, drag.a + (e.clientX - drag.x) * 0.006)); });
    const up = () => { drag = null; canvas.style.cursor = "grab"; };
    canvas.addEventListener("pointerup", up); canvas.addEventListener("pointercancel", up);
    document.getElementById("hero").addEventListener("pointermove", e => { parT = (e.clientX / innerWidth - 0.5) * 0.16; });
  }
  host.classList.add("gl-on");

  let visible = true;
  new IntersectionObserver(e => visible = e[0].isIntersecting).observe(host);
  const clock = new THREE.Clock();
  let last = 0;
  const ease = k => 1 - Math.pow(1 - k, 3);
  const back = k => { const c = 1.7; return 1 + (c + 1) * Math.pow(k - 1, 3) + c * Math.pow(k - 1, 2); };

  function render() {
    const t = still ? 6 : clock.getElapsedTime(), dt = Math.min(0.1, t - last); last = t;
    const intro = 1 - ease(Math.min(1, t / 2.6));
    const r = 19 + intro * 8;
    az += (azT - az) * 0.08; par += (parT - par) * 0.05;
    const sway = still || drag ? 0 : Math.sin(t * 0.3) * 0.05;
    const a = 0.42 + az + par + sway;
    camera.position.set(Math.sin(a) * r * 0.85, 3.2 + intro * 3, Math.cos(a) * r);
    camera.lookAt(look);

    glassPV.emissiveIntensity = 0.07 + 0.04 * (0.5 + 0.5 * Math.sin(t * 1.6));
    led.material.color.setHex(Math.sin(t * 3) > -0.3 ? 0x66e08a : 0x1f5a33);
    for (const p of panels) { const k = Math.max(0, Math.min(1, (t - p.userData.delay) / 0.7)); p.scale.setScalar(Math.max(0.001, back(k))); }
    if (!still) {
      for (const s of spinners) s.hub.rotation.z -= dt * s.speed;
      clouds.forEach((c, i) => { c.position.x += dt * (0.5 + i * 0.12); if (c.position.x > 110) c.position.x = -110; });
    }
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
