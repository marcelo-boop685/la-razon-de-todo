(function () {
  // ===== "La Torre" parte 1: todo es función del tiempo t (hf-seek) =====
  const WD = 1080, HT = 1920;
  const cv = document.getElementById("cv");
  const R = new THREE.WebGLRenderer({ canvas: cv, antialias: true, preserveDrawingBuffer: true, logarithmicDepthBuffer: true });
  R.setPixelRatio(1); R.setSize(WD, HT, false);
  R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap;
  R.toneMapping = THREE.NoToneMapping;
  const cam = new THREE.PerspectiveCamera(45, WD / HT, 0.05, 200000);

  const PI = Math.PI;
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const lin = (a, b, x) => clamp((x - a) / (b - a), 0, 1);
  const sm = (a, b, x) => { const u = lin(a, b, x); return u * u * (3 - 2 * u); };
  const eo = (a, b, x) => 1 - Math.pow(1 - lin(a, b, x), 3);
  const eio = (a, b, x) => { const u = lin(a, b, x); return u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2; };
  const mix = (a, b, u) => a + (b - a) * u;
  const nz = (t, f, s) => Math.sin(t * f * 6.283 + (s || 0)) * 0.5 + Math.sin(t * f * 2.71 * 6.283 + 1.3 + (s || 0)) * 0.3 + Math.sin(t * f * 5.13 * 6.283 + 2.1 + (s || 0)) * 0.2;
  const spring = (t0, t, f, d) => { if (t < t0) return 0; const x = t - t0; return 1 - Math.exp(-x / (d || 0.18)) * Math.cos(x * (f || 18)); };
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  const T = __TIMES__; const S = T.f.map((f) => f[0]); const W = T.w; const END = T.total;
  const w = (k, d) => (W[k] != null ? W[k] : d);

  const matC = {};
  const gradT = new THREE.DataTexture(new Uint8Array([120, 120, 120, 255, 200, 200, 200, 255, 255, 255, 255, 255]), 3, 1, THREE.RGBAFormat); gradT.minFilter = gradT.magFilter = THREE.NearestFilter; gradT.needsUpdate = true;
  function TM(o) { const q = Object.assign({ gradientMap: gradT }, o); delete q.roughness; delete q.metalness; delete q.flatShading; return new THREE.MeshToonMaterial(q); }
  function M(c, o) { const k = c + "|" + JSON.stringify(o || {}); if (matC[k]) return matC[k];
    const q = Object.assign({}, o || {}); delete q.roughness; delete q.metalness; delete q.flatShading;
    return (matC[k] = new THREE.MeshToonMaterial(Object.assign({ color: c, gradientMap: gradT }, q))); }
  // contorno negro de grosor fijo en pantalla
  const OUT = new THREE.ShaderMaterial({ side: THREE.BackSide, uniforms: { w: { value: 6.0 }, res: { value: new THREE.Vector2(WD, HT) } },
    vertexShader: "#include <common>\n#include <logdepthbuf_pars_vertex>\nuniform float w; uniform vec2 res;\nvoid main(){ vec4 clip = projectionMatrix*modelViewMatrix*vec4(position,1.0); vec3 n = normalize(normalMatrix*normal); vec4 cn = projectionMatrix*vec4(n,0.0); vec2 d = cn.xy; float L = length(d); d = L > 1e-5 ? d / L : vec2(0.0); clip.xy += d * w * clip.w * 2.0 / res; gl_Position = clip;\n#include <logdepthbuf_vertex>\n}",
    fragmentShader: "#include <common>\n#include <logdepthbuf_pars_fragment>\nvoid main(){\n#include <logdepthbuf_fragment>\ngl_FragColor = vec4(0.06,0.05,0.07,1.0); }" });
  const sgC = {};
  function smoothG(g) {
    if (sgC[g.uuid]) return sgC[g.uuid]; const ty = g.type; if (ty !== "BoxGeometry" && ty !== "CylinderGeometry") return (sgC[g.uuid] = g);
    const h = g.clone(), P = h.attributes.position, N = h.attributes.normal, acc = {};
    const key = (i) => Math.round(P.getX(i) * 1e4) + "," + Math.round(P.getY(i) * 1e4) + "," + Math.round(P.getZ(i) * 1e4);
    for (let i = 0; i < P.count; i++) { const k = key(i); const a = acc[k] || (acc[k] = [0, 0, 0]); a[0] += N.getX(i); a[1] += N.getY(i); a[2] += N.getZ(i); }
    for (let i = 0; i < P.count; i++) { const a = acc[key(i)], L = Math.hypot(a[0], a[1], a[2]) || 1; N.setXYZ(i, a[0] / L, a[1] / L, a[2] / L); }
    return (sgC[g.uuid] = h);
  }
  function outline(sc) {
    const list = []; sc.traverse((o) => { if (!o.isMesh || o.isInstancedMesh || o.userData.noOut || o.userData.isOut) return; const m = o.material, g = o.geometry;
      if (!m || m.transparent || m.isShaderMaterial || m.side === THREE.DoubleSide) return; const ty = g.type; if (ty === "PlaneGeometry" || ty === "CircleGeometry" || ty === "RingGeometry") return; list.push(o); });
    list.forEach((o) => { const ol = new THREE.Mesh(smoothG(o.geometry), OUT); ol.userData.isOut = true; ol.castShadow = false; ol.receiveShadow = false; ol.frustumCulled = o.frustumCulled; o.add(ol); });
  }
  function B(c, o) { return new THREE.MeshBasicMaterial(Object.assign({ color: c }, o || {})); }
  function add(m, p, x, y, z) { m.position.set(x || 0, y || 0, z || 0); m.castShadow = true; m.receiveShadow = true; if (p) p.add(m); return m; }
  const box = (w, h, d, m, p, x, y, z) => add(new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m), p, x, y, z);
  const sph = (r, m, p, x, y, z) => add(new THREE.Mesh(new THREE.SphereGeometry(r, 24, 16), m), p, x, y, z);
  const cyl = (r1, r2, h, m, p, x, y, z, s) => add(new THREE.Mesh(new THREE.CylinderGeometry(r1, r2, h, s || 24), m), p, x, y, z);
  const capm = (r, l, m, p, x, y, z) => add(new THREE.Mesh(new THREE.CapsuleGeometry(r, l, 6, 16), m), p, x, y, z);
  const grp = (p, x, y, z) => { const g = new THREE.Group(); g.position.set(x || 0, y || 0, z || 0); if (p) p.add(g); return g; };
  const plane = (w, h, m, p, x, y, z) => { const o = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); o.position.set(x || 0, y || 0, z || 0); if (p) p.add(o); return o; };
  function ctex(w, h, draw) {
    const c = document.createElement("canvas"); c.width = w; c.height = h;
    const x = c.getContext("2d"); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
    const o = { t, last: null };
    o.up = (k, a, b) => { if (k === o.last) return; o.last = k; x.clearRect(0, 0, w, h); draw(x, a, b); t.needsUpdate = true; };
    return o;
  }
  const FONT = '"Inter", "Helvetica Neue", Arial, sans-serif';
  const glowT = ctex(128, 128, (x) => { const g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(0.25, "rgba(255,255,255,0.55)"); g.addColorStop(1, "rgba(255,255,255,0)"); x.fillStyle = g; x.fillRect(0, 0, 128, 128); });
  glowT.up(1);
  const glow = (c, s, p, x, y, z) => { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowT.t, color: c, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true })); sp.scale.set(s, s, 1); sp.position.set(x || 0, y || 0, z || 0); if (p) p.add(sp); return sp; };
  function rr(x, X, Y, w, h, r) { x.beginPath(); x.moveTo(X + r, Y); x.arcTo(X + w, Y, X + w, Y + h, r); x.arcTo(X + w, Y + h, X, Y + h, r); x.arcTo(X, Y + h, X, Y, r); x.arcTo(X, Y, X + w, Y, r); x.closePath(); }
  // letrero sprite (texto con fondo redondeado)
  function tag(p, txt, o) {
    o = o || {}; const fs = o.fs || 90, padX = 44, h = fs + 56;
    const cw = document.createElement("canvas").getContext("2d"); cw.font = "900 " + fs + "px " + FONT;
    const wd = Math.ceil(cw.measureText(txt).width) + padX * 2 + (o.warn ? fs * 1.1 : 0);
    const tx = ctex(wd, h, (x) => {
      x.fillStyle = o.bg || "#ffd23f"; rr(x, 3, 3, wd - 6, h - 6, h * 0.28); x.fill();
      if (o.stroke) { x.lineWidth = 6; x.strokeStyle = o.stroke; x.stroke(); }
      let X = padX;
      if (o.warn) { x.fillStyle = "#111"; x.beginPath(); x.moveTo(X + fs * 0.45, h * 0.2); x.lineTo(X + fs * 0.92, h * 0.8); x.lineTo(X - 0.02 * fs, h * 0.8); x.closePath(); x.fill();
        x.fillStyle = o.bg || "#ffd23f"; x.font = "900 " + fs * 0.5 + "px " + FONT; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("!", X + fs * 0.45, h * 0.6); X += fs * 1.1; }
      x.fillStyle = o.fg || "#111"; x.font = "900 " + fs + "px " + FONT; x.textAlign = "left"; x.textBaseline = "middle"; x.fillText(txt, X, h / 2 + fs * 0.06);
    }); tx.up(1);
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tx.t, transparent: true, depthWrite: false, depthTest: o.dt !== false, fog: false }));
    const sc = o.sc || 1; sp.scale.set(sc * wd / h, sc, 1); sp.renderOrder = 5; if (p) p.add(sp); return sp;
  }

  // ---------- personajes ----------
  function persona(o) {
    const P = {};
    const g = P.g = new THREE.Group(); g.scale.setScalar(o.sc || 0.78);
    const ropa = M(o.ropa), piel = M(0xfbfbfb), palo = M(0x17141a), pelo = M(o.pelo), pant = M(o.pant || 0x2b2f45), zap = M(o.zap || 0xf0f0f0), osc = M(0x1a1010);
    const hips = P.hips = grp(g, 0, 0.92, 0);
    capm(0.17, 0.12, pant, hips, 0, 0.02, 0).scale.set(1.25, 1, 0.9);
    const torso = P.torso = grp(hips, 0, 0.05, 0);
    capm(0.27, 0.36, ropa, torso, 0, 0.36, 0).scale.set(1, 1, 0.82);
    if (o.hood) { const hd = add(new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.075, 10, 20), ropa), torso, 0, 0.8, -0.06); hd.rotation.x = PI / 2 - 0.35;
      box(0.018, 0.17, 0.018, M(0xffffff), torso, -0.06, 0.6, 0.215); box(0.018, 0.17, 0.018, M(0xffffff), torso, 0.06, 0.6, 0.215); }
    if (o.robe) { // bata
      capm(0.3, 0.5, ropa, torso, 0, 0.22, 0).scale.set(1.02, 1, 0.85);
      const belt = add(new THREE.Mesh(new THREE.TorusGeometry(0.29, 0.03, 8, 32), M(0xd8b04a)), torso, 0, 0.2, 0); belt.rotation.x = PI / 2; belt.scale.set(1, 0.85, 1);
      const l1 = box(0.04, 0.4, 0.02, M(0xd8b04a), torso, -0.06, 0.52, 0.245); l1.rotation.z = 0.3; const l2 = box(0.04, 0.4, 0.02, M(0xd8b04a), torso, 0.06, 0.52, 0.245); l2.rotation.z = -0.3;
    }
    if (o.uniforme) { box(0.56, 0.07, 0.46, M(0x111111), torso, 0, 0.08, 0); sph(0.045, M(0xffd23f, { metalness: 0.6, roughness: 0.3 }), torso, 0.12, 0.52, 0.22); }
    if (o.delantal) box(0.42, 0.6, 0.03, M(0xffffff), torso, 0, 0.25, 0.225);
    const head = P.head = grp(torso, 0, 0.86, 0); head.scale.setScalar(1.32);
    P.skull = sph(0.25, piel, head, 0, 0.18, 0); P.skull.scale.set(0.95, 1.05, 0.95);
    if (o.pelo != null && !o.calvo) { const hair = add(new THREE.Mesh(new THREE.SphereGeometry(0.262, 22, 12, 0, PI * 2, 0, PI * 0.5), pelo), head, 0, 0.21, -0.02); hair.rotation.x = -0.28;
      if (o.copete) { const c = sph(0.13, pelo, head, 0.03, 0.42, 0.06); c.scale.set(1.3, 0.6, 1.2); } }
    P.ears = [sph(0.055, piel, head, -0.24, 0.16, 0), sph(0.055, piel, head, 0.24, 0.16, 0)];
    P.eyes = []; P.pup = []; P.brows = [];
    for (const s of [-1, 1]) {
      const e = sph(0.068, M(0xffffff), head, s * 0.09, 0.2, 0.19); e.scale.set(1, 1.15, 0.6); P.eyes.push(e); e.userData.noOut = true;
      const rim = add(new THREE.Mesh(new THREE.RingGeometry(0.066, 0.078, 32), new THREE.MeshBasicMaterial({ color: 0x17141a })), e, 0, 0, 0.069); rim.userData.noOut = true; if (o.lentes) { e.visible = false; }
      const pp = sph(0.03, M(0x111111), head, s * 0.09, 0.2, 0.226); pp.scale.set(1, 1, 0.5); P.pup.push(pp);
      const ld = add(new THREE.Mesh(new THREE.SphereGeometry(0.074, 20, 10, 0, PI * 2, 0, PI * 0.5), M(0xa9a9b2)), head, s * 0.09, 0.2, 0.19); ld.scale.set(1, 1.15, 0.66); ld.rotation.x = 0.55; ld.userData.noOut = true; (P.lids = P.lids || []).push(ld);
      P.brows.push(box(0.1, 0.024, 0.03, osc, head, s * 0.09, 0.29, 0.215));
    }
    P.mouth = box(0.09, 0.018, 0.02, M(0x5a2a22), head, 0, 0.03, 0.225);
    P.mouthIn = box(0.07, 0.05, 0.02, M(0x3a0f12), head, 0, 0.03, 0.222); P.mouthIn.visible = false;
    P.teeth = box(0.072, 0.014, 0.02, M(0xffffff), head, 0, 0.05, 0.226); P.teeth.visible = false;
    if (o.lentes) { P.lentes = grp(head, 0, 0.21, 0.25); P.lids.forEach((l) => (l.userData.hideL = true)); P.pup.forEach((q) => (q.userData.hideL = true)); P.lids.forEach((l) => (l.visible = false)); P.pup.forEach((q) => (q.visible = false));
      for (const s of [-1, 1]) box(0.15, 0.09, 0.03, M(0x111111, { roughness: 0.2, metalness: 0.4 }), P.lentes, s * 0.085, 0, 0);
      box(0.32, 0.02, 0.02, M(0x111111), P.lentes, 0, 0.03, 0); }
    if (o.bigote) box(0.14, 0.035, 0.03, M(0x2a1a12), head, 0, 0.075, 0.24);
    if (o.hat === "cap") { const c = cyl(0.25, 0.26, 0.12, M(o.hatC || 0x1b2a4a), head, 0, 0.4, 0); box(0.26, 0.02, 0.18, M(0x111111), head, 0, 0.35, 0.22); sph(0.035, M(0xffd23f, { metalness: 0.6 }), head, 0, 0.42, 0.25); c.scale.set(1, 1, 1); }
    if (o.hat === "chef") { cyl(0.2, 0.2, 0.18, M(0xffffff), head, 0, 0.44, 0); for (const [x, z] of [[-0.1, 0], [0.1, 0], [0, 0.08], [0, -0.08], [0, 0]]) sph(0.14, M(0xffffff), head, x, 0.6, z); }
    if (o.cadena) { const c = add(new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.022, 8, 24), M(0xffc83a, { metalness: 0.3, roughness: 0.25, emissive: 0x5a3c00 })), torso, 0, 0.72, 0.1); c.rotation.x = PI / 2 - 0.5; }
    P.arm = []; P.fore = []; P.hand = [];
    for (const s of [-1, 1]) {
      const sh = grp(torso, s * 0.3, 0.62, 0); capm(0.075, 0.18, ropa, sh, 0, -0.15, 0);
      const el = grp(sh, 0, -0.36, 0); capm(0.028, 0.26, palo, el, 0, -0.15, 0); P.hand.push(sph(0.06, palo, el, 0, -0.34, 0));
      P.arm.push(sh); P.fore.push(el);
    }
    P.leg = []; P.knee = [];
    for (const s of [-1, 1]) {
      const lg = grp(hips, s * 0.12, 0, 0); capm(0.07, 0.24, o.robe ? palo : pant, lg, 0, -0.2, 0);
      const kn = grp(lg, 0, -0.42, 0); capm(0.032, 0.3, palo, kn, 0, -0.18, 0);
      const zp = sph(0.09, zap, kn, 0, -0.42, 0.06); zp.scale.set(0.9, 0.55, 1.5);
      P.leg.push(lg); P.knee.push(kn);
    }
    return P;
  }
  function face(P, open, happy, worry) {
    if (P.lids) P.lids.forEach((l) => { l.visible = !l.userData.hideL; l.rotation.x = 0.55 - open * 1.6; });
    P.eyes.forEach((e) => e.scale.set(1 + open * 0.15, 1.15 + open * 0.35, 0.6));
    P.pup.forEach((p, i) => { p.visible = !p.userData.hideL; p.scale.set(1 - open * 0.3, 1 - open * 0.3, 0.5); p.position.set((i ? 1 : -1) * 0.09, 0.2, 0.226); });
    P.brows.forEach((b, i) => { const s = i ? 1 : -1; b.position.y = 0.29 + open * 0.035; b.rotation.z = s * (happy || 0) * 0.2 - s * (worry || 0) * 0.45; });
    P.mouth.visible = true; P.mouth.scale.set(1 + (happy || 0) * 0.6, 1 + open * 2.6, 1); P.mouthIn.visible = false; P.teeth.visible = false;
  }
  function bigMouth(P, k) { // boca muy abierta (risa / grito)
    P.mouth.visible = false; P.mouthIn.visible = true; P.mouthIn.scale.set(1 + 0.6 * k, 0.6 + 2.2 * k, 1); P.mouthIn.position.y = 0.03 - 0.04 * k;
    P.teeth.visible = true; P.teeth.position.y = 0.03 + 0.02 * k;
  }
  function look2(P, dx, dy) { P.pup.forEach((p, i) => p.position.set((i ? 1 : -1) * 0.09 + dx * 0.025, 0.2 + dy * 0.03, 0.226)); }
  function closeEyes(P, k) { if (P.lids) P.lids.forEach((l) => { l.visible = !l.userData.hideL; l.rotation.x = mix(0.55, 1.75, k); }); P.eyes.forEach((e) => e.scale.set(1, mix(1.15, 0.12, k), 0.6)); P.pup.forEach((p) => (p.visible = k < 0.5 && !p.userData.hideL)); }
  function rest(P) {
    P.g.visible = true; P.g.rotation.set(0, 0, 0); if (P.lids) P.lids.forEach((l) => { l.rotation.x = 0.55; l.visible = !l.userData.hideL; });
    P.hips.position.set(0, 0.92, 0); P.hips.rotation.set(0, 0, 0); P.torso.rotation.set(0, 0, 0); P.head.rotation.set(0, 0, 0);
    P.arm.forEach((a, i) => a.rotation.set(0, 0, (i ? 1 : -1) * 0.12)); P.fore.forEach((f) => f.rotation.set(0, 0, 0));
    P.leg.forEach((l) => l.rotation.set(0, 0, 0)); P.knee.forEach((k) => k.rotation.set(0, 0, 0));
    face(P, 0, 0, 0);
  }
  function run(P, ph, a) {
    const s = Math.sin(ph);
    P.leg[0].rotation.x = s * 0.8 * a; P.leg[1].rotation.x = -s * 0.8 * a;
    P.knee[0].rotation.x = (Math.max(0, -Math.cos(ph)) * 1.1 + 0.15) * a; P.knee[1].rotation.x = (Math.max(0, Math.cos(ph)) * 1.1 + 0.15) * a;
    P.arm[0].rotation.x = -s * 0.9 * a; P.arm[1].rotation.x = s * 0.9 * a;
    P.fore.forEach((f) => (f.rotation.x = -1.0 * a));
    P.torso.rotation.x = 0.22 * a; P.hips.position.y = 0.92 + Math.abs(Math.cos(ph)) * 0.06 * a;
  }
  function sitFloor(P) { // sentado en el piso / colchón
    P.hips.position.y = 0.2; P.leg.forEach((l) => (l.rotation.x = -1.45)); P.knee.forEach((k) => (k.rotation.x = 0.5));
    P.arm.forEach((a, i) => a.rotation.set(-0.5, 0, (i ? 1 : -1) * 0.25)); P.fore.forEach((f) => (f.rotation.x = -0.6));
  }
  const HERO = { ropa: 0xf2a516, piel: 0xc98b5e, pelo: 0x2a1a12, pant: 0x2b2f45, hood: true };
  const MAXI = { ropa: 0xfaf6ee, piel: 0xe8b48c, pelo: 0x1a1410, robe: true, lentes: true, cadena: true, copete: true, zap: 0xf2e7d2 };

  // ---------- texturas ----------
  const wallT = ctex(512, 512, (x) => {
    x.fillStyle = "#7d8a6a"; x.fillRect(0, 0, 512, 512);
    let s = 3; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < 14; i++) { const g = x.createRadialGradient(r() * 512, r() * 512, 0, r() * 512, r() * 512, 40 + r() * 90); g.addColorStop(0, "rgba(70,60,30,0.45)"); g.addColorStop(1, "rgba(70,60,30,0)"); x.fillStyle = g; x.fillRect(0, 0, 512, 512); }
    x.strokeStyle = "rgba(40,40,30,0.5)"; x.lineWidth = 2; for (let i = 0; i < 6; i++) { x.beginPath(); let px = r() * 512, py = r() * 512; x.moveTo(px, py); for (let k = 0; k < 5; k++) { px += (r() - 0.5) * 60; py += r() * 40; x.lineTo(px, py); } x.stroke(); }
  }); wallT.up(1);
  const tileT = ctex(256, 256, (x) => { x.fillStyle = "#c7d3d0"; x.fillRect(0, 0, 256, 256); x.strokeStyle = "#8a9894"; x.lineWidth = 4; for (let i = 0; i <= 4; i++) { x.beginPath(); x.moveTo(i * 64, 0); x.lineTo(i * 64, 256); x.moveTo(0, i * 64); x.lineTo(256, i * 64); x.stroke(); }
    x.fillStyle = "rgba(80,90,40,0.35)"; x.fillRect(0, 190, 256, 66); }); tileT.up(1);
  const towerT = ctex(256, 512, (x) => { // 4 columnas x 8 pisos
    x.fillStyle = "#d9dde6"; x.fillRect(0, 0, 256, 512);
    for (let j = 0; j < 8; j++) { x.fillStyle = "#b8bfcc"; x.fillRect(0, j * 64 + 58, 256, 6);
      for (let i = 0; i < 4; i++) { const g = x.createLinearGradient(0, j * 64 + 8, 0, j * 64 + 54); g.addColorStop(0, "#7fb0e0"); g.addColorStop(1, "#3c6a9e"); x.fillStyle = g; x.fillRect(i * 64 + 8, j * 64 + 8, 48, 46); x.fillStyle = "rgba(255,255,255,0.35)"; x.fillRect(i * 64 + 10, j * 64 + 10, 10, 42); } }
  }); towerT.up(1);
  const brokenT = ctex(256, 160, (x) => { x.fillStyle = "#3a3028"; x.fillRect(0, 0, 256, 160); x.fillStyle = "#e2b56a"; x.fillRect(12, 12, 232, 136);
    x.strokeStyle = "#222"; x.lineWidth = 5; x.beginPath(); x.moveTo(40, 12); x.lineTo(110, 80); x.lineTo(70, 148); x.moveTo(110, 80); x.lineTo(240, 60); x.moveTo(110, 80); x.lineTo(180, 148); x.stroke();
    x.fillStyle = "#6a4a2a"; x.fillRect(150, 20, 70, 40); x.fillStyle = "#fff"; x.font = "900 26px " + FONT; x.fillText("1", 178, 50); }); brokenT.up(1);
  // pantalla del celular: n = 0 vacío, 1 seguidores de la rata, 2 seguidores de Nico, 3 mensaje
  const phoneT = ctex(360, 720, (x, n) => {
    x.fillStyle = "#101318"; x.fillRect(0, 0, 360, 720);
    x.fillStyle = "rgba(255,255,255,0.8)"; x.font = "600 24px " + FONT; x.textAlign = "left"; x.fillText("7:42", 24, 40);
    if (n === 1 || n === 2) {
      x.fillStyle = n === 1 ? "#9aa0aa" : "#f2a516"; x.beginPath(); x.arc(180, 190, 80, 0, PI * 2); x.fill();
      if (n === 1) { x.fillStyle = "#6f7480"; x.beginPath(); x.arc(125, 125, 34, 0, PI * 2); x.arc(235, 125, 34, 0, PI * 2); x.fill(); x.fillStyle = "#222"; x.beginPath(); x.arc(150, 180, 9, 0, PI * 2); x.arc(210, 180, 9, 0, PI * 2); x.fill(); x.fillStyle = "#ff8fa0"; x.beginPath(); x.arc(180, 215, 12, 0, PI * 2); x.fill(); }
      else { x.fillStyle = "#2a1a12"; x.beginPath(); x.arc(180, 160, 70, PI, 0); x.fill(); x.fillStyle = "#c98b5e"; x.beginPath(); x.arc(180, 200, 52, 0, PI * 2); x.fill(); x.fillStyle = "#222"; x.beginPath(); x.arc(160, 195, 7, 0, PI * 2); x.arc(200, 195, 7, 0, PI * 2); x.fill(); }
      x.fillStyle = "#fff"; x.textAlign = "center"; x.font = "800 34px " + FONT; x.fillText(n === 1 ? "@la_rata" : "@nico", 180, 320);
      x.font = "900 110px " + FONT; x.fillStyle = n === 1 ? "#4ade80" : "#ff4d4d"; x.fillText(n === 1 ? "2,300" : "0", 180, 460);
      x.font = "700 36px " + FONT; x.fillStyle = "#cfd4dc"; x.fillText("seguidores", 180, 515);
    }
    if (n === 3) {
      x.fillStyle = "#1c2230"; x.fillRect(0, 60, 360, 90); x.fillStyle = "#ffd23f"; x.beginPath(); x.arc(56, 105, 30, 0, PI * 2); x.fill();
      x.fillStyle = "#111"; x.beginPath(); x.moveTo(36, 112); x.lineTo(40, 92); x.lineTo(48, 104); x.lineTo(56, 88); x.lineTo(64, 104); x.lineTo(72, 92); x.lineTo(76, 112); x.closePath(); x.fill();
      x.fillStyle = "#fff"; x.textAlign = "left"; x.font = "800 30px " + FONT; x.fillText("Máximo", 100, 100); x.font = "500 20px " + FONT; x.fillStyle = "#aeb6c4"; x.fillText("piso 10,000", 100, 128);
      x.fillStyle = "#2b3445"; rr(x, 22, 200, 300, 190, 26); x.fill();
      x.fillStyle = "#fff"; x.font = "700 34px " + FONT; x.fillText("Saludos desde", 44, 260); x.fillText("las nubes,", 44, 304); x.fillStyle = "#ffd23f"; x.fillText("ratita", 44, 348);
      x.fillStyle = "#8a93a3"; x.font = "500 20px " + FONT; x.fillText("7:42", 270, 378);
    }
  });
  // indicador del elevador
  const indT = ctex(256, 128, (x, s) => { x.fillStyle = "#0b0b0d"; x.fillRect(0, 0, 256, 128); x.fillStyle = "#ff9a2a"; x.font = "900 96px " + FONT; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(s, 128, 70); });
  const frostT = ctex(512, 512, (x) => {
    let s = 9; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
    const g = x.createRadialGradient(256, 256, 120, 256, 256, 380); g.addColorStop(0, "rgba(230,245,255,0.05)"); g.addColorStop(1, "rgba(230,245,255,0.85)"); x.fillStyle = g; x.fillRect(0, 0, 512, 512);
    x.strokeStyle = "rgba(255,255,255,0.9)"; x.lineWidth = 2;
    for (let i = 0; i < 90; i++) { const ed = r() * 4 | 0; let px = ed === 0 ? r() * 512 : ed === 1 ? 512 : ed === 2 ? r() * 512 : 0, py = ed === 0 ? 0 : ed === 1 ? r() * 512 : ed === 2 ? 512 : r() * 512;
      const a = Math.atan2(256 - py, 256 - px) + (r() - 0.5); const L = 40 + r() * 130;
      x.beginPath(); x.moveTo(px, py); const ex = px + Math.cos(a) * L, ey = py + Math.sin(a) * L; x.lineTo(ex, ey); x.stroke();
      for (let k = 1; k < 4; k++) { const bx = px + Math.cos(a) * L * k / 4, by = py + Math.sin(a) * L * k / 4; x.beginPath(); x.moveTo(bx, by); x.lineTo(bx + Math.cos(a + 0.7) * 16, by + Math.sin(a + 0.7) * 16); x.moveTo(bx, by); x.lineTo(bx + Math.cos(a - 0.7) * 16, by + Math.sin(a - 0.7) * 16); x.stroke(); } }
  }); frostT.up(1);
  const dialT = ctex(512, 512, (x) => {
    x.fillStyle = "#f4f1ea"; x.beginPath(); x.arc(256, 256, 250, 0, PI * 2); x.fill(); x.lineWidth = 16; x.strokeStyle = "#2a2a30"; x.stroke();
    for (let i = 0; i <= 10; i++) { const a = PI * 0.75 + i / 10 * PI * 1.5; x.lineWidth = i % 5 ? 5 : 10; x.strokeStyle = "#2a2a30"; x.beginPath(); x.moveTo(256 + Math.cos(a) * 200, 256 + Math.sin(a) * 200); x.lineTo(256 + Math.cos(a) * 232, 256 + Math.sin(a) * 232); x.stroke(); }
    x.lineWidth = 26; x.strokeStyle = "#e5484d"; x.beginPath(); x.arc(256, 256, 170, PI * 0.75, PI * 1.05); x.stroke(); x.strokeStyle = "#4ade80"; x.beginPath(); x.arc(256, 256, 170, PI * 1.95, PI * 2.25); x.stroke();
    x.fillStyle = "#2a2a30"; x.font = "900 44px " + FONT; x.textAlign = "center"; x.fillText("PRESIÓN", 256, 380);
    x.font = "800 30px " + FONT; x.fillStyle = "#e5484d"; x.fillText("BAJA", 120, 470); x.fillStyle = "#16a34a"; x.fillText("NORMAL", 392, 470);
  }); dialT.up(1);
  const cloudT = ctex(256, 256, (x) => { let s = 4; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < 22; i++) { const cx = 50 + r() * 156, cy = 90 + r() * 90, rr2 = 30 + r() * 46; const g = x.createRadialGradient(cx, cy, 0, cx, cy, rr2); g.addColorStop(0, "rgba(255,255,255,0.95)"); g.addColorStop(0.6, "rgba(255,255,255,0.75)"); g.addColorStop(1, "rgba(255,255,255,0)"); x.fillStyle = g; x.fillRect(0, 0, 256, 256); } }); cloudT.up(1);
  const skyGrad = (top, mid, bot) => new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: { a: { value: new THREE.Color(top) }, b: { value: new THREE.Color(mid) }, c: { value: new THREE.Color(bot) }, k: { value: 0 } },
    vertexShader: "varying vec3 vp; void main(){ vp = normalize(position); vec4 p = projectionMatrix*modelViewMatrix*vec4(position,1.0); gl_Position = p; gl_Position.z = gl_Position.w*0.999999; }",
    fragmentShader: "uniform vec3 a; uniform vec3 b; uniform vec3 c; uniform float k; varying vec3 vp; void main(){ float h = vp.y; vec3 col = h > 0.0 ? mix(b, a, pow(clamp(h,0.0,1.0),0.6)) : mix(b, c, clamp(-h*4.0,0.0,1.0)); gl_FragColor = vec4(col,1.0); }" });

  // ================= ESCENA EXT: la torre (1 unidad = 1 m) =================
  const ext = new THREE.Scene();
  const extSky = skyGrad(0x2f7fd6, 0xbfe3ff, 0x9fc1a0); const extDome = new THREE.Mesh(new THREE.SphereGeometry(150000, 32, 16), extSky); ext.add(extDome);
  ext.add(new THREE.HemisphereLight(0xcfe6ff, 0x6a7a5a, 1.1));
  const sun = new THREE.DirectionalLight(0xfff2dc, 2.2); sun.position.set(400, 900, 600); ext.add(sun);
  const TW = 60, TH = 30000;
  const ground = new THREE.Mesh(new THREE.CircleGeometry(120000, 64), M(0x8fa874)); ground.rotation.x = -PI / 2; ext.add(ground);
  box(200, 0.2, 200, M(0x9a9aa2), ext, 0, 0.05, 0);
  const tt = towerT.t.clone(); tt.needsUpdate = true; tt.wrapS = tt.wrapT = THREE.RepeatWrapping; tt.repeat.set(TW / 15, TH / 24);
  const towerM = TM({ map: tt, roughness: 0.5, metalness: 0.2 });
  const tower = new THREE.Mesh(new THREE.BoxGeometry(TW, TH, TW), towerM); tower.position.set(0, TH / 2, 0); ext.add(tower);
  // corona del piso 10,000
  const crown = grp(ext, 0, TH, 0);
  cyl(48, 34, 14, M(0xf1efe8), crown, 0, 7, 0, 32);
  const domeX = new THREE.Mesh(new THREE.SphereGeometry(44, 32, 16, 0, PI * 2, 0, PI / 2), TM({ color: 0xbfe6ff, transparent: true, opacity: 0.45, roughness: 0.05, metalness: 0.3 })); domeX.position.y = 14; crown.add(domeX);
  glow(0xffe9a0, 160, crown, 0, 30, 0);
  // planta baja: ventana rota del piso 1 y puerta
  const bwin = plane(3.2, 2.0, new THREE.MeshBasicMaterial({ map: brokenT.t }), ext, -8, 1.7, TW / 2 + 0.05);
  box(2.4, 2.6, 0.3, M(0x5a3a26), ext, 6, 1.3, TW / 2 + 0.1);
  const ledge = []; for (let k = 1; k <= 3; k++) ledge.push(box(TW + 0.6, 0.25, TW + 0.6, M(0xb8bfcc), ext, 0, k * 3, 0));
  // medida de 3 m
  const meas = grp(ext, -9.2, 0, TW / 2 + 1.2);
  box(0.12, 3, 0.12, B(0xffd23f), meas, 0, 1.5, 0); box(0.7, 0.12, 0.12, B(0xffd23f), meas, 0, 0.06, 0); box(0.7, 0.12, 0.12, B(0xffd23f), meas, 0, 2.94, 0);
  const measTag = tag(meas, "3 m", { sc: 0.7 }); measTag.position.set(0, 3.7, 0);
  const nicoX = persona(HERO); ext.add(nicoX.g);
  // edificios bajos alrededor
  seed = 12; for (let i = 0; i < 70; i++) { const a = rnd() * PI * 2, d = 140 + rnd() * 900, h = 8 + rnd() * 40, ww = 20 + rnd() * 30;
    box(ww, h, ww, M([0xd8c9b0, 0xc9b8a0, 0xb0b8c8, 0xe0d0c0][i % 4]), ext, Math.cos(a) * d, h / 2, Math.sin(a) * d); }
  // Torre Eiffel (330 m) junto a la torre
  const eif = grp(ext, -260, 0, 60); const eM = M(0x7a5a3a, { roughness: 0.6 });
  for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { const lg = cyl(4, 7, 122, eM, eif, sx * 28, 58, sz * 28, 4); lg.rotation.z = sx * 0.22; lg.rotation.x = -sz * 0.22; }
  box(66, 6, 66, eM, eif, 0, 57, 0); box(34, 5, 34, eM, eif, 0, 116, 0); cyl(6, 17, 110, eM, eif, 0, 170, 0, 4); cyl(1.2, 6, 100, eM, eif, 0, 272, 0, 4); cyl(0.5, 1.4, 24, eM, eif, 0, 330, 0, 6);
  const eifTag = tag(ext, "TORRE EIFFEL", { sc: 18, bg: "#ffffff" }); eifTag.position.set(-260, 380, 60);
  const p110 = tag(ext, "PISO 110", { sc: 30 }); p110.position.set(-75, 352, 60);
  const line110 = box(400, 1.2, 1.2, B(0xffd23f), ext, -130, 330, 40);
  // Everest (8,849 m)
  const ev = grp(ext, -9000, 0, -14000);
  const rockM = M(0x6d6a70, { flatShading: true }), snowM = M(0xf4f8ff, { flatShading: true });
  cyl(0, 6200, 8849, rockM, ev, 0, 8849 / 2, 0, 7); cyl(0, 1900, 2700, snowM, ev, 40, 8849 - 1330, 0, 7);
  cyl(0, 5200, 6300, rockM, ev, 4800, 3150, 2500, 6); cyl(0, 1400, 1700, snowM, ev, 4800, 6300 - 840, 2500, 6);
  cyl(0, 5600, 7000, rockM, ev, -5200, 3500, 1800, 6); cyl(0, 1500, 1900, snowM, ev, -5200, 7000 - 940, 1800, 6);
  const evTag = tag(ext, "EVEREST 8,849 m", { sc: 900, bg: "#ffffff" }); evTag.position.set(-9000, 10400, -14000);
  const p3000 = tag(ext, "PISO 3,000", { sc: 700 }); p3000.position.set(1800, 9000, 0);
  const line3000 = box(5200, 40, 40, B(0xffd23f), ext, -2600, 9000, 0);
  const p6300 = tag(ext, "PISO 6,300", { sc: 9, warn: true, bg: "#ffb020" }); p6300.position.set(0, 18900, TW / 2 + 8);
  const p10000 = tag(ext, "PISO 10,000", { sc: 40 }); p10000.position.set(0, TH + 110, 0);
  const big10k = tag(ext, "10,000 PISOS", { sc: 2600 }); big10k.position.set(0, TH + 1700, 0);
  // reglas de altura (vista de lado)
  const ruler = grp(ext, 0, 0, 0);
  const kmTags = [["30 km", TH, "#ffd23f"], ["Aviones: 10 km", 10500, "#ffffff"]].map(([s, y, c]) => { const t = tag(ruler, s, { sc: 1500, bg: c }); t.position.set(5200, y, 0); return t; });
  box(4000, 60, 60, B(0xffd23f), ruler, 2600, TH, 0);
  const plane1 = grp(ruler, 2600, 10500, 1000); { const pm = M(0xffffff); capm(120, 900, pm, plane1, 0, 0, 0).rotation.z = PI / 2; box(260, 30, 1300, pm, plane1, 60, 0, 0); box(200, 260, 30, pm, plane1, -500, 160, 0); }
  // nubes: capa baja (2 km) y alta (10 km)
  const cloudM = new THREE.SpriteMaterial({ map: cloudT.t, transparent: true, depthWrite: false, opacity: 0.95 });
  seed = 31; const clouds = [];
  for (let i = 0; i < 90; i++) { const sp = new THREE.Sprite(cloudM); const a = rnd() * PI * 2, d = 300 + rnd() * 9000, hi = i < 60; const s = hi ? 1200 + rnd() * 1600 : 2200 + rnd() * 2600;
    sp.scale.set(s, s * 0.6, 1); sp.position.set(Math.cos(a) * d, hi ? 2000 + rnd() * 900 : 9800 + rnd() * 1400, Math.sin(a) * d); ext.add(sp); clouds.push(sp); }
  // capa de nubes cercana a la torre (para atravesarla)
  for (let i = 0; i < 26; i++) { const sp = new THREE.Sprite(cloudM); const a = i / 26 * PI * 2; sp.scale.set(260, 160, 1); sp.position.set(Math.cos(a) * (80 + (i % 3) * 40), 2300 + (i % 5) * 30, Math.sin(a) * (80 + (i % 3) * 40)); ext.add(sp); }
  // la ventana de Nico vista desde arriba (binoculares)
  function extState(t, alt, fat) {
    const f = fat || 1; tower.scale.set(f, 1, f); crown.scale.set(f, f, f);
    // el cielo se oscurece con la altura
    const k = clamp(alt / TH, 0, 1);
    extSky.uniforms.a.value.setRGB(mix(0.18, 0.01, Math.pow(k, 0.6)), mix(0.5, 0.02, Math.pow(k, 0.6)), mix(0.84, 0.1, Math.pow(k, 0.7)));
    extSky.uniforms.b.value.setRGB(mix(0.75, 0.25, k), mix(0.89, 0.45, k), mix(1.0, 0.85, k));
    ext.fog = null;
  }

  // ================= ESCENA ROOM: el cuarto del piso 1 =================
  const room = new THREE.Scene(); room.background = new THREE.Color(0x1a1612);
  room.add(new THREE.HemisphereLight(0xc8c4a8, 0x504030, 0.95));
  const bulbL = new THREE.PointLight(0xffd59a, 9, 0, 1.6); bulbL.position.set(0.3, 2.25, -0.2); bulbL.castShadow = false; bulbL.shadow.mapSize.set(1024, 1024); bulbL.shadow.bias = -0.003; room.add(bulbL);
  const winL = new THREE.SpotLight(0xfff0c8, 0, 0, 0.5, 0.6, 1.2); winL.position.set(-0.3, 2.4, -2.4); winL.target.position.set(0.4, 0.6, 0.4); room.add(winL, winL.target);
  const showerL = new THREE.PointLight(0x7ab8ff, 0, 0, 1.6); showerL.position.set(-1.6, 1.8, -0.6); room.add(showerL);
  const wt = wallT.t.clone(); wt.needsUpdate = true; wt.wrapS = wt.wrapT = THREE.RepeatWrapping; wt.repeat.set(2, 1);
  const rWallM = TM({ map: wt, roughness: 0.95 });
  box(5.2, 0.1, 4.4, M(0x5c5650), room, 0, -0.05, 0);
  box(5.2, 0.1, 4.4, M(0x4a443c), room, 0, 2.75, 0).castShadow = false;
  box(5.2, 2.8, 0.1, rWallM, room, 0, 1.4, -2.2);
  box(0.1, 2.8, 4.4, rWallM, room, -2.6, 1.4, 0);
  box(0.1, 2.8, 4.4, rWallM, room, 2.6, 1.4, 0);
  // ventanita alta
  const rwin = plane(0.7, 0.36, B(0xfff3c4), room, -0.3, 2.35, -2.14); glow(0xfff0c0, 1.4, room, -0.3, 2.35, -2.05);
  for (let i = -1; i <= 1; i++) box(0.03, 0.36, 0.03, M(0x2a2a2a), room, -0.3 + i * 0.17, 2.35, -2.12);
  // regadera (esquina)
  const tl = tileT.t.clone(); tl.needsUpdate = true; tl.wrapS = tl.wrapT = THREE.RepeatWrapping; tl.repeat.set(2, 3);
  box(1.4, 2.6, 0.04, TM({ map: tl, roughness: 0.4 }), room, -1.85, 1.3, -2.12);
  box(0.04, 2.6, 1.4, TM({ map: tl, roughness: 0.4 }), room, -2.53, 1.3, -1.45);
  box(1.4, 0.06, 1.4, M(0xb9c4c2), room, -1.85, 0.03, -1.45);
  cyl(0.02, 0.02, 0.5, M(0x9aa0a6, { metalness: 0.7, roughness: 0.3 }), room, -2.45, 2.05, -1.45).rotation.z = PI / 2;
  const shHead = cyl(0.12, 0.06, 0.08, M(0x9aa0a6, { metalness: 0.7, roughness: 0.3 }), room, -2.2, 2.0, -1.45);
  const drops = []; for (let i = 0; i < 40; i++) { const d = box(0.012, 0.09, 0.012, B(0xbfe3ff, { transparent: true, opacity: 0.8 }), room, 0, 0, 0); d.castShadow = false; drops.push(d); }
  // foco colgando
  cyl(0.006, 0.006, 0.45, M(0x111111), room, 0.3, 2.52, -0.2);
  const bulb = sph(0.07, B(0xfff0c0), room, 0.3, 2.25, -0.2); bulb.castShadow = false; const bulbG = glow(0xffd080, 0.9, room, 0.3, 2.25, -0.2);
  // colchón, almohada, cubeta, goteo, caja, puerta
  box(1.05, 0.16, 2.0, M(0x8a8f9a), room, 1.25, 0.08, -1.0); box(1.05, 0.04, 2.0, M(0x5a7aa0), room, 1.25, 0.18, -0.7);
  box(0.6, 0.1, 0.35, M(0xe8e2d4), room, 1.25, 0.21, -1.78);
  const bucket = cyl(0.17, 0.13, 0.28, M(0x2f6bd9), room, -0.6, 0.14, -0.3);
  const drip = sph(0.025, B(0xbfe3ff), room, -0.6, 2.6, -0.3); drip.castShadow = false;
  const stain = new THREE.Mesh(new THREE.CircleGeometry(0.35, 24), M(0x3a3226)); stain.rotation.x = PI / 2; stain.position.set(-0.6, 2.69, -0.3); room.add(stain);
  box(0.5, 0.35, 0.4, M(0x9a7a4a), room, 2.05, 0.175, -1.85);
  const rdoor = box(0.06, 2.05, 0.9, M(0x5a3a26), room, 2.56, 1.03, 0.8);
  const dsign = plane(0.5, 0.25, new THREE.MeshBasicMaterial({ map: brokenT.t }), room, 2.52, 2.2, 0.8); dsign.rotation.y = -PI / 2;
  const nicoR = persona(HERO); room.add(nicoR.g);
  // rata
  function rata() {
    const Rt = {}; const g = Rt.g = new THREE.Group(); const gris = M(0x8a8f98), rosa = M(0xff9fb0);
    Rt.body = grp(g, 0, 0.09, 0); sph(0.09, gris, Rt.body, 0, 0, 0).scale.set(1, 0.85, 1.4);
    Rt.head = grp(Rt.body, 0, 0.04, 0.12); const hc = sph(0.06, gris, Rt.head, 0, 0, 0.02); hc.scale.set(1, 0.9, 1.35);
    sph(0.014, rosa, Rt.head, 0, 0, 0.1); for (const s of [-1, 1]) { const e = sph(0.04, rosa, Rt.head, s * 0.05, 0.06, -0.01); e.scale.set(1, 1, 0.3); sph(0.012, M(0x111111), Rt.head, s * 0.03, 0.025, 0.06); }
    const tail = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(0, 0, -0.12), new THREE.Vector3(0.05, -0.04, -0.25), new THREE.Vector3(-0.04, -0.06, -0.36)]), 16, 0.008, 6), rosa); Rt.body.add(tail);
    Rt.phone = grp(Rt.body, 0, 0.05, 0.2); box(0.05, 0.1, 0.006, M(0x111111), Rt.phone, 0, 0, 0); plane(0.045, 0.09, new THREE.MeshBasicMaterial({ map: phoneT.t }), Rt.phone, 0, 0, 0.004);
    Rt.phone.rotation.x = -0.3;
    return Rt;
  }
  const rat = rata(); room.add(rat.g); rat.g.position.set(1.55, 0.21, -1.68); rat.g.rotation.y = -0.9;
  // celular grande de Nico (insertos)
  const phoneN = grp(room, 0.9, 1.2, 0.5);
  box(0.2, 0.4, 0.022, M(0x0c0c0e, { roughness: 0.4 }), phoneN, 0, 0, 0);
  const phoneScr = plane(0.18, 0.36, new THREE.MeshBasicMaterial({ map: phoneT.t }), phoneN, 0, 0, 0.012);
  const pHand = grp(phoneN, 0, -0.18, -0.02); sph(0.09, M(HERO.piel), pHand, 0.02, -0.03, -0.02).scale.set(1.2, 1.1, 0.8); capm(0.025, 0.07, M(HERO.piel), pHand, -0.09, 0.05, 0.02).rotation.z = -0.5; capm(0.09, 0.2, M(HERO.ropa), pHand, 0.02, -0.2, -0.05);
  const zz = []; // nada
  function roomState(t) {
    // foco que parpadea toda la noche
    const fl = (t > w("foco1", 8.5) - 0.1 && t < S[2]) ? (Math.sin(t * 37) + Math.sin(t * 23.7) > 0.6 ? 0.08 : 1) : 1;
    bulbL.intensity = 9 * fl; bulb.material.color.setScalar(fl > 0.5 ? 1 : 0.25); bulbG.material.opacity = fl;
    // goteo
    const dp = ((t * 0.9) % 1); drip.position.y = 2.6 - 2.3 * dp * dp; drip.visible = dp < 0.98;
    // regadera
    const sh = t >= S[1] - 0.1 && t < w("foco1", 8.5);
    showerL.intensity = sh ? 4 : 0; drops.forEach((d, i) => { d.visible = sh; const ph = ((t * 1.6 + i * 0.137) % 1); d.position.set(-2.2 + Math.sin(i * 7.1) * 0.13, 1.95 - 1.9 * ph, -1.45 + Math.cos(i * 3.3) * 0.13); });
    phoneN.visible = false; winL.intensity = 0; rat.g.visible = true; rat.phone.position.set(0, 0.05, 0.2); rat.phone.rotation.set(-0.3, 0, 0);
  }

  // ================= ESCENA LOBBY: elevador de vidrio + escaleras =================
  const lob = new THREE.Scene(); lob.background = new THREE.Color(0x2a2430);
  lob.add(new THREE.HemisphereLight(0xfff0dc, 0x3a3040, 0.9));
  const lobK = new THREE.DirectionalLight(0xfff2e0, 1.6); lobK.position.set(4, 10, 8); lobK.castShadow = true; lobK.shadow.mapSize.set(2048, 2048); Object.assign(lobK.shadow.camera, { left: -14, right: 22, top: 14, bottom: -6, near: 1, far: 40 }); lob.add(lobK);
  box(40, 0.1, 14, M(0x8c8478, { roughness: 0.5 }), lob, 5, -0.05, 0);
  box(40, 30, 0.2, M(0x9a8f86), lob, 5, 15, -3.2);
  // cubo del elevador
  const shaftM = TM({ color: 0xbfe6ff, transparent: true, opacity: 0.18, roughness: 0.05, metalness: 0.2, side: THREE.DoubleSide, depthWrite: false });
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(1.25, 1.25, 60, 32, 1, true), shaftM); shaft.position.set(0, 30, 0); lob.add(shaft);
  for (let k = 0; k < 4; k++) { const a = k / 4 * PI * 2 + PI / 4; cyl(0.05, 0.05, 60, M(0xd4b04a, { metalness: 0.35, roughness: 0.3, emissive: 0x3a2800 }), lob, Math.cos(a) * 1.25, 30, Math.sin(a) * 1.25); }
  const cab = grp(lob, 0, 0, 0);
  cyl(1.1, 1.1, 0.12, M(0xd4b04a, { metalness: 0.35, roughness: 0.3, emissive: 0x3a2800 }), cab, 0, 0.06, 0, 32); cyl(1.1, 1.1, 0.1, M(0xd4b04a, { metalness: 0.35, roughness: 0.3, emissive: 0x3a2800 }), cab, 0, 2.45, 0, 32);
  const cabGlass = new THREE.Mesh(new THREE.CylinderGeometry(1.08, 1.08, 2.35, 32, 1, true), TM({ color: 0xcfefff, transparent: true, opacity: 0.22, roughness: 0.05, side: THREE.DoubleSide, depthWrite: false })); cabGlass.position.y = 1.25; cab.add(cabGlass);
  const ricos = [persona({ ropa: 0x1d1d24, piel: 0xe0b08a, pelo: 0x5a3a1a, pant: 0x1d1d24, lentes: true, zap: 0x111111 }), persona({ ropa: 0xc0306a, piel: 0x8d5a3a, pelo: 0x111111, pant: 0xf2f2f2, lentes: true, cadena: true }), persona({ ropa: 0x2a8a6a, piel: 0xf0c9a0, pelo: 0xd9b24a, pant: 0x2a2a2a, lentes: true })];
  ricos.forEach((p, i) => { cab.add(p.g); p.g.position.set(-0.5 + i * 0.5, 0.12, -0.2 + (i % 2) * 0.35); p.g.rotation.y = [0.3, 0, -0.3][i]; });
  // puertas del elevador (planta baja)
  const ldoor = []; for (const s of [-1, 1]) ldoor.push(box(0.62, 2.3, 0.05, M(0xd4b04a, { metalness: 0.35, roughness: 0.3, emissive: 0x3a2800 }), lob, s * 0.31, 1.15, 1.3));
  box(1.6, 0.4, 0.1, M(0x222222), lob, 0, 2.75, 1.32);
  const indP = plane(0.7, 0.32, new THREE.MeshBasicMaterial({ map: indT.t }), lob, 0, 2.75, 1.38);
  const indG = glow(0xff9a2a, 1.4, lob, 0, 2.75, 1.45);
  // techo con hueco
  box(16, 0.4, 14, M(0x6a5f58), lob, -9.6, 4.2, 0); box(30, 0.4, 14, M(0x6a5f58), lob, 16.4, 4.2, 0).castShadow = false;
  box(3.2, 0.4, 5.3, M(0x6a5f58), lob, 0, 4.2, -4.35); box(3.2, 0.4, 5.3, M(0x6a5f58), lob, 0, 4.2, 4.35);
  // escaleras (subiendo en +x a partir de x = 3)
  const stairY = (x) => { const u = x - 3; if (u <= 0) return 0; const f = Math.floor(u / 6), r = u - f * 6; return 3 * f + 3 * clamp(r / 4.8, 0, 1); };
  const stG = grp(lob, 0, 0, 0); const stM = M(0x9a9296);
  for (let f = 0; f < 3; f++) { for (let i = 0; i < 16; i++) { const x0 = 3 + f * 6 + i * 0.3; box(0.3, 3 * f + (i + 1) * 0.1875, 2.2, stM, stG, x0 + 0.15, (3 * f + (i + 1) * 0.1875) / 2, -1.5); }
    box(1.2, 3 * (f + 1), 2.2, stM, stG, 3 + f * 6 + 5.4, 3 * (f + 1) / 2, -1.5); }
  const rail = []; for (let f = 0; f < 3; f++) { const r = cyl(0.03, 0.03, 5.6, M(0x2c2c30, { metalness: 0.5 }), stG, 3 + f * 6 + 2.4, 3 * f + 2.4, -0.45); r.rotation.z = PI / 2 - Math.atan2(3, 4.8); }
  const s2 = tag(lob, "PISO 2", { sc: 0.55, bg: "#ffffff" }); s2.position.set(3 + 5.4, 3 + 1.9, -2.7);
  const s3 = tag(lob, "PISO 3", { sc: 0.55, bg: "#ffffff" }); s3.position.set(3 + 11.4, 6 + 1.9, -2.7);
  const sNo = tag(lob, "SOLO CON SEGUIDORES", { sc: 0.35, bg: "#e5484d", fg: "#fff" }); sNo.position.set(3 + 11.4, 6 + 1.45, -2.7);
  const nicoL = persona(HERO); lob.add(nicoL.g);
  const guard = persona({ ropa: 0x1b2a4a, piel: 0x9a6a4a, pelo: 0x111111, pant: 0x1b2a4a, hat: "cap", uniforme: true, bigote: true, lentes: true, zap: 0x111111, sc: 1.05 }); lob.add(guard.g);
  const mug = grp(null); cyl(0.06, 0.05, 0.12, M(0xffffff), mug, 0, 0, 0); const steam = glow(0xffffff, 0.15, mug, 0, 0.12, 0);

  // ================= ESCENA PENT: el piso 10,000 =================
  const pent = new THREE.Scene();
  const pSky = skyGrad(0x02030d, 0x2a5a9a, 0xffffff); pent.add(new THREE.Mesh(new THREE.SphereGeometry(3000, 32, 16), pSky));
  pent.add(new THREE.HemisphereLight(0xd8e8ff, 0x8a8070, 1.0));
  const pSun = new THREE.DirectionalLight(0xfff4e0, 2.4); pSun.position.set(10, 14, 6); pSun.castShadow = true; pSun.shadow.mapSize.set(2048, 2048); Object.assign(pSun.shadow.camera, { left: -16, right: 16, top: 16, bottom: -16, near: 1, far: 50 }); pent.add(pSun);
  const sea = new THREE.Mesh(new THREE.PlaneGeometry(8000, 8000), new THREE.MeshBasicMaterial({ color: 0xeef4ff, fog: false })); sea.rotation.x = -PI / 2; sea.position.y = -400; pent.add(sea);
  seed = 41; for (let i = 0; i < 60; i++) { const sp = new THREE.Sprite(cloudM); const a = rnd() * PI * 2, d = 200 + rnd() * 1500; const s = 300 + rnd() * 400; sp.scale.set(s, s * 0.5, 1); sp.position.set(Math.cos(a) * d, -380 + rnd() * 30, Math.sin(a) * d); pent.add(sp); }
  cyl(15, 15, 0.4, M(0xf4f1ea, { roughness: 0.3 }), pent, 0, -0.2, 0, 48);
  const pGlass = new THREE.Mesh(new THREE.CylinderGeometry(14.8, 14.8, 7, 48, 1, true), TM({ color: 0xcfefff, transparent: true, opacity: 0.12, roughness: 0.02, side: THREE.DoubleSide, depthWrite: false })); pGlass.position.y = 3.5; pent.add(pGlass);
  for (let k = 0; k < 16; k++) { const a = k / 16 * PI * 2; cyl(0.06, 0.06, 7, M(0xd4b04a, { metalness: 0.35, roughness: 0.3, emissive: 0x3a2800 }), pent, Math.cos(a) * 14.8, 3.5, Math.sin(a) * 14.8); }
  // alberca
  box(5.2, 0.3, 7.2, M(0xffffff), pent, 6, 0.1, -1);
  const pool = plane(4.6, 6.6, TM({ color: 0x2bb5e8, roughness: 0.05, metalness: 0.1, emissive: 0x0a4a6a }), pent, 6, 0.27, -1); pool.rotation.x = -PI / 2;
  const floatie = add(new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.2, 12, 24), M(0xffc83a, { metalness: 0.2, roughness: 0.3, emissive: 0x5a3c00 })), pent, 6.5, 0.35, -2); floatie.rotation.x = PI / 2;
  // helipuerto
  const pad = new THREE.Mesh(new THREE.CircleGeometry(3.2, 40), M(0x2a2a30)); pad.rotation.x = -PI / 2; pad.position.set(-7, 0.02, -4); pent.add(pad);
  const hT = ctex(256, 256, (x) => { x.strokeStyle = "#ffd23f"; x.lineWidth = 14; x.beginPath(); x.arc(128, 128, 112, 0, PI * 2); x.stroke(); x.fillStyle = "#fff"; x.font = "900 170px " + FONT; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("H", 128, 138); }); hT.up(1);
  const padH = plane(6, 6, new THREE.MeshBasicMaterial({ map: hT.t, transparent: true }), pent, -7, 0.03, -4); padH.rotation.x = -PI / 2;
  const heli = grp(pent, -7, 0, -4); const hM = M(0x111318, { roughness: 0.3, metalness: 0.4 });
  sph(1.1, hM, heli, 0, 1.3, 0).scale.set(1.5, 1, 1); const hw = sph(0.75, M(0x8fd0ff, { roughness: 0.05 }), heli, 0.75, 1.45, 0); hw.scale.set(1, 0.8, 1.1);
  const tailB = capm(0.18, 2.6, hM, heli, -2.4, 1.5, 0); tailB.rotation.z = PI / 2; box(0.1, 0.8, 0.5, hM, heli, -3.7, 1.8, 0);
  for (const s of [-1, 1]) box(2.6, 0.08, 0.08, hM, heli, 0, 0.3, s * 0.7);
  const rotor = grp(heli, 0, 2.45, 0); box(5.6, 0.04, 0.22, hM, rotor, 0, 0, 0); box(0.22, 0.04, 5.6, hM, rotor, 0, 0, 0);
  // mesa con plato de oro
  const table = grp(pent, 0, 0, 4); cyl(0.9, 0.9, 0.06, M(0xffffff), table, 0, 0.9, 0, 32); cyl(0.08, 0.3, 0.9, M(0xd4b04a, { metalness: 0.35, roughness: 0.3, emissive: 0x3a2800 }), table, 0, 0.45, 0);
  const plateG = grp(table, 0, 0.94, 0.2); cyl(0.32, 0.22, 0.04, M(0xffc83a, { metalness: 0.3, roughness: 0.25, emissive: 0x7a5200 }), plateG, 0, 0, 0, 32);
  const food = grp(plateG, 0, 0.04, 0); cyl(0.14, 0.14, 0.05, M(0xd99a4a), food, 0, 0.02, 0); cyl(0.13, 0.13, 0.05, M(0xd99a4a), food, 0, 0.07, 0); box(0.08, 0.04, 0.08, M(0xfff2a0), food, 0, 0.11, 0);
  const cloche = grp(plateG, 0, 0.02, 0); add(new THREE.Mesh(new THREE.SphereGeometry(0.28, 24, 12, 0, PI * 2, 0, PI / 2), M(0xd8dde6, { metalness: 0.9, roughness: 0.2 })), cloche); sph(0.04, M(0xd8dde6, { metalness: 0.9, roughness: 0.2 }), cloche, 0, 0.3, 0);
  const plateGlint = glow(0xfff2b0, 0.01, plateG, 0.1, 0.15, 0.1);
  const chair = grp(pent, 0, 0, 5.2); box(0.7, 0.08, 0.7, M(0xffffff), chair, 0, 0.5, 0); box(0.7, 0.9, 0.08, M(0xffffff), chair, 0, 0.95, 0.35);
  const maxi = persona(MAXI); pent.add(maxi.g);
  const chef = persona({ ropa: 0xffffff, piel: 0xd6a07a, pelo: 0x3a2a1a, pant: 0x222222, hat: "chef", bigote: true, delantal: true }); pent.add(chef.g);
  const binoc = grp(null); for (const s of [-1, 1]) cyl(0.05, 0.06, 0.18, M(0x1a1a1a, { metalness: 0.4, roughness: 0.4 }), binoc, s * 0.07, 0, 0).rotation.x = PI / 2; box(0.08, 0.04, 0.06, M(0x1a1a1a), binoc, 0, 0, 0);
  // la ventana que se abre (en la pared de vidrio, z = -14.8)
  const pwin = grp(pent, 0, 0, -14.6);
  box(2.6, 0.12, 0.15, M(0xd4b04a, { metalness: 0.35, roughness: 0.3, emissive: 0x3a2800 }), pwin, 0, 0.6, 0); box(2.6, 0.12, 0.15, M(0xd4b04a, { metalness: 0.35, roughness: 0.3, emissive: 0x3a2800 }), pwin, 0, 3.2, 0);
  box(0.12, 2.7, 0.15, M(0xd4b04a, { metalness: 0.35, roughness: 0.3, emissive: 0x3a2800 }), pwin, -1.3, 1.9, 0); box(0.12, 2.7, 0.15, M(0xd4b04a, { metalness: 0.35, roughness: 0.3, emissive: 0x3a2800 }), pwin, 1.3, 1.9, 0);
  const hinge = grp(pwin, -1.24, 1.9, 0);
  const sash = plane(2.48, 2.48, TM({ color: 0xcfefff, transparent: true, opacity: 0.2, roughness: 0.02, side: THREE.DoubleSide, depthWrite: false }), hinge, 1.24, 0, 0);
  const frost = plane(2.48, 2.48, new THREE.MeshBasicMaterial({ map: frostT.t, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide }), hinge, 1.24, 0, -0.03);
  const handle = box(0.06, 0.3, 0.08, M(0xd4b04a, { metalness: 0.35, roughness: 0.3, emissive: 0x3a2800 }), hinge, 2.3, 0, 0.08);
  const thermo = tag(pent, "-50 °C", { sc: 0.55, bg: "#3aa0ff", fg: "#fff" }); thermo.position.set(1.9, 2.9, -15.2);
  const winds = []; for (let i = 0; i < 30; i++) { const s = box(0.8, 0.02, 0.02, B(0xffffff, { transparent: true, opacity: 0.7 }), pent, 0, 0, 0); s.castShadow = false; winds.push(s); }
  const swirl = []; for (let i = 0; i < 3; i++) { const s = add(new THREE.Mesh(new THREE.TorusGeometry(0.09 + i * 0.05, 0.012, 6, 24, PI * 1.5), B(0xffd23f)), pent); s.castShadow = false; swirl.push(s); }
  const pentTag = tag(pent, "PISO 10,000", { sc: 1.1 }); pentTag.position.set(0, 7.6, -14.9);

  // ================= ESCENA LAB: ciencia =================
  const lab = new THREE.Scene(); lab.background = new THREE.Color(0x14182a);
  lab.add(new THREE.HemisphereLight(0xcfd8ff, 0x20243a, 1.1));
  const labK = new THREE.DirectionalLight(0xffffff, 1.6); labK.position.set(3, 6, 8); lab.add(labK);
  const cubes = [], mols = [];
  for (const [i, x, n, lbl, c] of [[0, -1.3, 70, "ABAJO", "#4ade80"], [1, 1.3, 7, "PISO 10,000", "#ffd23f"]]) {
    const g = grp(lab, x, 0, 0); cubes.push(g);
    const cb = new THREE.Mesh(new THREE.BoxGeometry(2, 2, 2), TM({ color: 0xcfefff, transparent: true, opacity: 0.16, roughness: 0.05, depthWrite: false })); g.add(cb);
    g.add(new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(2, 2, 2)), new THREE.LineBasicMaterial({ color: 0xbfe6ff })));
    const lt = tag(g, lbl, { sc: 0.32, bg: c }); lt.position.set(0, -1.35, 0);
    seed = 50 + i * 9; const arr = []; for (let k = 0; k < n; k++) { const m = sph(0.07, M(0x7ab8ff, { roughness: 0.3, emissive: 0x1a3a6a }), g, 0, 0, 0); arr.push({ m, x: rnd() * 1.7 - 0.85, y: rnd() * 1.7 - 0.85, z: rnd() * 1.7 - 0.85, f: 0.5 + rnd(), p: rnd() * 6 }); } mols.push(arr);
  }
  const airTag = tag(lab, "AIRE", { sc: 0.4, bg: "#ffffff" }); airTag.position.set(0, 1.45, 0);
  const gauge = grp(lab, 0, 0, 0); const dial = cyl(1.2, 1.2, 0.15, M(0x2a2a30, { metalness: 0.6, roughness: 0.3 }), gauge, 0, 0, 0, 48); dial.rotation.x = PI / 2;
  const dialF = plane(2.2, 2.2, new THREE.MeshBasicMaterial({ map: dialT.t, transparent: true }), gauge, 0, 0, 0.08);
  const needle = grp(gauge, 0, 0, 0.1); box(0.06, 0.95, 0.03, M(0xe5484d), needle, 0, 0.45, 0); sph(0.09, M(0x222222), needle, 0, 0, 0.02);
  const fhead = persona({ ropa: 0x3a7bd5, piel: 0xd6a07a, pelo: 0x2a1a12, pant: 0x2b2f45, hood: false }); lab.add(fhead.g);
  const tongue = sph(0.03, M(0xff7a8a), fhead.head, 0, 0.01, 0.215); tongue.scale.set(1.6, 0.6, 1);
  const bubs = []; for (let i = 0; i < 16; i++) { const b = add(new THREE.Mesh(new THREE.SphereGeometry(0.018, 12, 8), TM({ color: 0xe8f6ff, transparent: true, opacity: 0.75, roughness: 0.05 })), lab); b.castShadow = false; bubs.push(b); }
  const t37 = tag(lab, "37 °C", { sc: 0.16, bg: "#4ade80" }); const t37b = tag(lab, "¡NO ESTÁ CALIENTE!", { sc: 0.09, bg: "#ffffff" });

  // ================= cámara =================
  const tmp = new THREE.Vector3(), V = new THREE.Vector3();
  function look(p, q, fov, sh, t, roll) {
    const a = (sh || 0) + 0.004;
    cam.position.set(p[0] + nz(t, 0.9, 1) * a, p[1] + nz(t, 1.1, 2) * a, p[2] + nz(t, 0.7, 3) * a);
    tmp.set(q[0] + nz(t, 0.6, 7) * a * 0.6, q[1] + nz(t, 0.8, 8) * a * 0.6, q[2]);
    cam.fov = fov || 45; cam.updateProjectionMatrix(); cam.up.set(0, 1, 0); cam.lookAt(tmp); if (roll) cam.rotateZ(roll);
  }
  const L3 = (a, b, u) => [mix(a[0], b[0], u), mix(a[1], b[1], u), mix(a[2], b[2], u)];
  const wp = (o, x, y, z) => { o.updateMatrixWorld(true); V.set(x || 0, y || 0, z || 0); o.localToWorld(V); return [V.x, V.y, V.z]; };

  // ---------- tiempos clave ----------
  const TU0 = w("tu0", 1.14), NICO0 = w("nico0", 3.62), UNO0 = w("uno0", 5.85), PISO1 = UNO0 - 0.45;
  const FOCO = w("foco1", 8.56), RATA = w("rata1", 11.54), SEG1 = w("seguidores1", 12.48);
  const ARRIBA2 = w("arriba2", 16.15), VOLTEA = w("voltea2", 17.72);
  const ESC = w("escaleras3", 20.09), TRES3 = w("tres3", 21.32), GUARD = w("guardia3", 21.88), OREJA = w("oreja3", 23.02);
  const DIEZ4 = w("diez4", 24.71), CADA4 = w("cada4", 25.68), CIENTO = w("ciento4", 27.78), EIFFEL = w("eiffel4", 29.96), DEJASTE = w("dejaste4", 31.55), EVEREST = w("everest4", 32.47);
  const MAXIMO = w("maximo5", 35.57), ALBERCA = w("alberca5", 36.36), HELI = w("helipuerto5", 36.85), CHEF = w("chef5", 37.84), ORO = w("oro5", 40.54);
  const BINOC = w("binoculares6", 42.88), BUSCA = w("busca6", 43.6), RIE = w("rie6", 45.21);
  const MENS = w("mensaje7", 46.8), SALUD = w("saludos7", 47.28), RATITA = w("ratita7", 48.68);
  const TREINTA = w("treinta8", 51.63), VENTANA = w("ventana8", 53.98), CINC = w("cincuenta8", 54.69), AIRE = w("aire8", 56.5), ABRE = w("abre8", 58.23), DESM = w("desmaya8", 58.72);
  const SEIS = w("seis9", 61.53), PRES = w("presion9", 63.01), SALIVA = w("saliva9", 64.36), HERV = w("hervir9", 65.84), CAL = w("caliente9", 66.69);
  const NICO10 = w("nico10", 67.57), ENTRAS = w("entras11", 71.12), TU11 = w("tu11", 71.52), REGLA = w("regla11", 73.35), SIGUE = w("sigue11", 74.73), SUBE = w("sube11", 77.62);
  const PROX = w("proximo12", 79.35), LLEGO12 = w("llego12", 81.05);

  // ---------- helpers de escenas ----------
  function nicoRoomSit(t) { rest(nicoR); sitFloor(nicoR); nicoR.g.position.set(1.0, 0.16, -0.75); nicoR.g.rotation.y = 0.35; face(nicoR, 0, 0, 0.6); nicoR.head.rotation.x = 0.15; }
  function nicoLie(t, eyesOpen) { rest(nicoR); nicoR.g.rotation.x = -PI / 2; nicoR.g.position.set(1.25, 0.36, -0.12); face(nicoR, eyesOpen, 0, 0.5); }
  function lobState(t) {
    ricos.forEach((p, i) => { rest(p); face(p, 0, 0.6, 0); p.head.rotation.y = 0; });
    rest(nicoL); rest(guard); guard.g.visible = false; ldoor.forEach((d, i) => (d.position.x = (i ? 1 : -1) * 0.31)); indT.up("1", "1"); mug.visible = false;
    cab.position.y = 0;
  }

  // ================= LISTA DE TOMAS =================
  [ext, room, lob, pent, lab].forEach(outline);
  const SH = [
    // --- 0: "En este edificio" — la torre infinita desde la calle
    [0, (t) => { extState(t, 0); rest(nicoX); nicoX.g.visible = false;
      const u = eio(0, TU0, t); look([30, 1.6, 120], [0, mix(60, 1400, u), 0], 62, 0.02, t); return ext; }],
    // --- "tu piso depende de cuánta gente te sigue": subiendo por la fachada
    [TU0, (t, s) => { const u = eo(TU0, NICO0, t); const y = mix(40, 2600, Math.pow(u, 1.6)); extState(t, y);
      look([46, y, 70], [0, y + 18, 0], 50, 0.02, t); return ext; }],
    // --- "y Nico vive en el peor": caída hasta la planta baja
    [NICO0, (t) => { const u = eio(NICO0, PISO1 - 0.05, t); extState(t, 0);
      rest(nicoX); nicoX.g.visible = false;
      look(L3([60, 900, 260], [-6, 2.4, TW / 2 + 9], u), L3([0, 300, 0], [-8, 1.6, TW / 2], u), mix(50, 44, u), 0.0, t); return ext; }],
    // --- "el piso uno": adentro, Nico sentado, triste
    [PISO1, (t) => { roomState(t); nicoRoomSit(t); rat.g.visible = false; const u = sm(PISO1, S[1], t);
      look([mix(-0.2, 0.0, u), 1.25, 2.3], [1.0, 0.7, -0.7], 44, 0.004, t); return room; }],
    // --- "la regadera solo echa agua fría"
    [S[1] - 0.05, (t) => { roomState(t); rest(nicoR); nicoR.g.position.set(-2.0, 0.06, -1.25); nicoR.g.rotation.y = 0.5;
      const sh = Math.sin(t * 55) * 0.05; nicoR.torso.rotation.z = sh; nicoR.head.rotation.z = -sh * 1.5; face(nicoR, 0.9, 0, 1);
      nicoR.arm.forEach((a, i) => a.rotation.set(-0.6, 0, (i ? -1 : 1) * 0.9)); nicoR.fore.forEach((f) => (f.rotation.x = -1.9));
      nicoR.g.position.x += Math.sin(t * 60) * 0.01; rat.g.visible = false;
      look([-0.6, 1.5, 0.9], [-2.0, 1.3, -1.3], 42, 0.006, t); return room; }],
    // --- "el foco parpadea toda la noche"
    [FOCO - 0.05, (t) => { roomState(t); nicoLie(t, 0.6); rat.g.visible = false;
      look([1.2, 1.75, 0.9], [0.3, 2.2, -0.2], 40, 0.003, t); return room; }],
    [FOCO + 0.9, (t) => { roomState(t); nicoLie(t, 1); look2(nicoR, 0, 1); rat.g.visible = false;
      look([1.25, 1.7, -0.5], [1.25, 0.3, -1.3], 46, 0.003, t); return room; }],
    // --- "y su compañero de cuarto es una rata"
    [S[1] + 3.6, (t) => { roomState(t); nicoLie(t, 0.7); look2(nicoR, 1, 0); phoneT.up(1, 1);
      rat.g.position.set(1.55, 0.21, -1.68); rat.g.rotation.y = -0.9; rat.head.rotation.x = Math.sin(t * 8) * 0.08;
      const u = sm(S[1] + 3.6, RATA + 0.3, t); look(L3([2.2, 1.0, 0.2], [1.9, 0.6, -0.9], u), [1.4, 0.3, -1.6], 42, 0.003, t); return room; }],
    // --- "que tiene más seguidores que él": celular de la rata
    [RATA + 0.15, (t) => { roomState(t); nicoLie(t, 0.7); phoneT.up(1, 1);
      rat.g.position.set(1.55, 0.21, -1.68); rat.g.rotation.y = -0.9; rat.phone.rotation.x = -0.3;
      nicoR.g.visible = false; rat.phone.position.set(0, 0.2, 0.2); rat.phone.rotation.set(0, 0, 0); const p = wp(rat.phone), c = wp(rat.phone, 0, -0.02, 0.42); look(c, [p[0], p[1] - 0.03, p[2]], 34, 0.002, t); return room; }],
    [SEG1 + 0.45, (t) => { roomState(t); rat.g.visible = false; nicoLie(t, 0.7); phoneT.up(2, 2);
      phoneN.visible = true; phoneN.position.set(1.0, 0.9, 0.1); phoneN.rotation.set(-0.2, 0.2, Math.sin(t * 3) * 0.02);
      look([1.0, 0.95, 0.62], [1.0, 0.86, 0.1], 40, 0.002, t); return room; }],
    // --- "Cada mañana, Nico ve pasar el elevador de vidrio hacia arriba"
    [S[2] - 0.05, (t) => { lobState(t); nicoL.g.position.set(1.7, 0, 2.6); nicoL.g.rotation.y = -0.9; face(nicoL, 0, 0, 0.3);
      mug.visible = true; nicoL.hand[1].add(mug); mug.position.set(0, -0.05, 0.05); nicoL.arm[1].rotation.set(-0.9, 0, 0.2); nicoL.fore[1].rotation.x = -1.2;
      cab.position.y = mix(0, 9, sm(S[2] + 0.6, ARRIBA2 + 0.4, t)); look2(nicoL, -0.6, mix(0, 1, sm(S[2] + 0.6, ARRIBA2, t))); nicoL.head.rotation.x = -0.4 * sm(S[2] + 0.6, ARRIBA2, t);
      look([4.2, 1.3, 6.2], [0.6, mix(1.4, 3.5, sm(S[2], ARRIBA2, t)), 0.6], 46, 0.004, t); return lob; }],
    // --- "lleno de gente que ni lo voltea a ver"
    [ARRIBA2, (t) => { lobState(t); const y = mix(4.5, 14, sm(ARRIBA2, S[3], t)); cab.position.y = y;
      nicoL.g.position.set(1.7, 0, 2.6); nicoL.g.rotation.y = -0.9; face(nicoL, 0.3, 0.5, 0); nicoL.head.rotation.x = -0.5;
      const wv = t > VOLTEA - 0.4 ? Math.sin(t * 14) : 0; nicoL.arm[0].rotation.set(-0.3, 0, -2.6 + wv * 0.3); nicoL.fore[0].rotation.x = -0.3;
      ricos.forEach((p, i) => { p.head.rotation.x = -0.1; face(p, 0, 0.7, 0); });
      look([2.6, y + 1.6, 3.2], [0, y + 1.1, 0], 44, 0.006, t); return lob; }],
    // --- "Una vez intentó subir por las escaleras"
    [S[3] - 0.05, (t) => { lobState(t); cab.position.y = 20;
      const x = mix(2.2, 14.4, sm(S[3] + 0.2, GUARD - 0.1, t)); const ph = t * 15;
      nicoL.g.position.set(x, stairY(x), -1.3); nicoL.g.rotation.y = PI / 2; run(nicoL, ph, t < GUARD - 0.15 ? 1 : 0.2); face(nicoL, 0.4, 0.6, 0);
      guard.g.visible = true; guard.g.position.set(16.0, 6, -1.6); guard.g.rotation.y = -PI / 2; face(guard, 0, 0, 0.7);
      look([x - 1.5, stairY(x) + 1.6, 5.2], [x + 0.6, stairY(x) + 1.0, -1.3], 46, 0.008, t); return lob; }],
    // --- "y el guardia lo bajó de la oreja"
    [GUARD - 0.05, (t) => { lobState(t); cab.position.y = 20;
      guard.g.visible = true; const d = sm(w("bajo3", OREJA - 0.6) - 0.1, S[4] - 0.1, t);
      const gx = mix(15.0, 11.2, d); guard.g.position.set(gx, stairY(gx), -1.6); guard.g.rotation.y = -PI / 2 + 0.3 * (1 - d); face(guard, 0, 0, 0.9);
      if (d > 0) run(guard, t * 9, 0.6);
      guard.arm[1].rotation.set(-1.6, 0, 0.1); guard.fore[1].rotation.x = -0.3;
      const nx = gx - 0.75, lift = 0.35 * sm(GUARD + 0.3, GUARD + 0.6, t);
      nicoL.g.position.set(nx, stairY(nx) + lift, -1.25); nicoL.g.rotation.y = PI / 2 + 0.4; nicoL.g.rotation.z = 0.15 * Math.sin(t * 6) * (lift > 0 ? 1 : 0);
      face(nicoL, 1, 0, 1); bigMouth(nicoL, 0.6); nicoL.leg[0].rotation.x = Math.sin(t * 16) * 0.5; nicoL.leg[1].rotation.x = -Math.sin(t * 16) * 0.5;
      nicoL.head.rotation.z = 0.35; nicoL.ears[1].scale.setScalar(1 + 0.6 * sm(GUARD + 0.2, GUARD + 0.5, t));
      look([gx - 2.2, stairY(gx) + 1.9, 3.6], [gx - 0.6, stairY(gx) + 1.4, -1.4], 44, 0.008, t); return lob; }],
    // --- "Porque la torre tiene diez mil pisos": toda la torre
    [S[4] - 0.05, (t) => { const u = eo(S[4], CADA4, t); extState(t, 12000, mix(1, 9, u)); big10k.visible = t > DIEZ4 - 0.1; big10k.material.opacity = sm(DIEZ4 - 0.1, DIEZ4 + 0.2, t);
      look(L3([400, 1800, 3000], [9000, 15000, 42000], u), L3([0, 3000, 0], [0, 16800, 0], u), 45, 0, t); return ext; }],
    // --- "y cada piso mide tres metros"
    [CADA4, (t) => { extState(t, 0); rest(nicoX); nicoX.g.position.set(-10.5, 0, TW / 2 + 1.2); nicoX.g.rotation.y = 0.3; face(nicoX, 0, 0.6, 0); nicoX.g.scale.setScalar(0.95);
      meas.scale.y = eo(CADA4 + 0.4, w("tres4", CADA4 + 0.8), t) + 0.001; measTag.visible = t > w("tres4", CADA4 + 0.8);
      look([-9.5, 2.2, TW / 2 + 9], [-10.8, 1.6, TW / 2], 44, 0.006, t); return ext; }],
    // --- "En el piso ciento diez... la Torre Eiffel"
    [S[4] + 3.6, (t) => { const u = eio(S[4] + 3.6, EIFFEL + 0.3, t); const y = mix(60, 335, u); extState(t, y);
      p110.visible = t > CIENTO - 0.1; line110.visible = t > EIFFEL - 0.3; line110.scale.x = sm(EIFFEL - 0.3, EIFFEL + 0.2, t) + 0.001; eifTag.visible = t > EIFFEL - 0.2;
      look([-80, y + 20, 820], [-120, y, 0], 45, 0.01, t); return ext; }],
    // --- "En el tres mil, dejaste abajo al Everest"
    [DEJASTE - 0.65, (t) => { const u = eio(DEJASTE - 0.65, EVEREST + 0.4, t); const y = mix(4000, 9600, u); extState(t, y, 4);
      p3000.visible = true; line3000.visible = t > DEJASTE - 0.2; evTag.visible = t > EVEREST - 0.3;
      look([6500, y + 300, 15000], [-3200, y - 1400, -6000], 45, 0, t); return ext; }],
    // --- "Y hasta arriba, en el piso diez mil": atravesando el cielo
    [S[5] - 0.05, (t) => { const u = eio(S[5], MAXIMO - 0.2, t); const y = mix(9000, TH + 60, Math.pow(u, 0.8)); extState(t, y); p10000.visible = t > w("diez5", 34.7) - 0.2;
      look([0, y - mix(200, 40, u), mix(1400, 220, u)], [0, y + mix(400, 10, u), 0], 50, 0.004, t); return ext; }],
    // --- "vive Máximo"
    [MAXIMO - 0.1, (t) => { rest(maxi); maxi.g.position.set(0, 0, 0); const r = sm(MAXIMO, MAXIMO + 0.5, t); maxi.g.rotation.y = mix(PI, 0, r);
      face(maxi, 0, 1, 0); maxi.arm[0].rotation.set(-0.3, 0, -0.5); maxi.fore[0].rotation.x = -1.4; maxi.brows.forEach((b, i) => (b.rotation.z = (i ? 1 : -1) * 0.25));
      chef.g.visible = false; rotor.rotation.y = t * 30;
      look([0.6, 1.55, 3.0], [0, 1.4, 0], 40, 0.004, t); return pent; }],
    // --- "Tiene alberca"
    [ALBERCA - 0.1, (t) => { rest(maxi); maxi.g.visible = false; chef.g.visible = false; floatie.position.y = 0.33 + Math.sin(t * 2) * 0.03;
      look([3, 2.6, 5], [6, 0.3, -1.4], 46, 0.004, t); return pent; }],
    // --- "helipuerto"
    [HELI - 0.1, (t) => { maxi.g.visible = false; chef.g.visible = false; rotor.rotation.y = t * 22;
      look([-3, 2.4, 2.5], [-7, 1.2, -4], 46, 0.004, t); return pent; }],
    // --- "y un chef que le sirve el desayuno en un plato de oro"
    [CHEF - 0.3, (t) => { rest(maxi); maxi.g.position.set(0, 0, 5.2); maxi.g.rotation.y = PI; maxi.hips.position.y = 0.62; maxi.leg.forEach((l) => (l.rotation.x = -1.5)); maxi.knee.forEach((k) => (k.rotation.x = 1.5)); face(maxi, 0, 1, 0);
      rest(chef); const c = sm(CHEF, CHEF + 1.0, t); chef.g.position.set(mix(1.8, 0.7, c), 0, 3.6); chef.g.rotation.y = -1.2; face(chef, 0, 1, 0);
      chef.arm[1].rotation.set(-1.3, 0, 0.2); chef.fore[1].rotation.x = -0.5;
      const op = sm(ORO - 0.9, ORO - 0.3, t); cloche.position.y = 0.02 + 0.5 * op; cloche.position.x = 0.25 * op; cloche.visible = op < 0.98;
      plateGlint.scale.setScalar(0.01 + 0.9 * Math.max(0, Math.sin(clamp((t - ORO) / 0.5, 0, 1) * PI)));
      const u = sm(CHEF, ORO, t); look(L3([1.9, 1.9, 1.4], [0.5, 1.45, 2.85], u), L3([0.6, 1.2, 3.9], [0, 0.98, 4.2], u), 44, 0.003, t); return pent; }],
    // --- "Máximo saca sus binoculares"
    [S[6] - 0.05, (t) => { rest(maxi); maxi.g.position.set(0, 0, -13.6); maxi.g.rotation.y = PI + 0.25; chef.g.visible = false;
      const b = sm(S[6] + 0.6, BINOC + 0.3, t);
      maxi.arm.forEach((a, i) => a.rotation.set(mix(0, -2.2, b), 0, (i ? 1 : -1) * mix(0.12, 0.35, b))); maxi.fore.forEach((f) => (f.rotation.x = mix(0, -1.2, b)));
      maxi.head.rotation.x = 0.35 * b; face(maxi, 0, 1, 0);
      binoc.visible = b > 0.05; if (binoc.parent !== maxi.head) maxi.head.add(binoc); binoc.position.set(0, mix(-0.6, 0.21, b), mix(0.2, 0.32, b));
      look([1.0, 1.75, -14.55], [0, 1.65, -13.5], 46, 0.004, t); return pent; }],
    // --- "busca a Nico allá abajo" (vista por los binoculares)
    [BUSCA - 0.05, (t) => { extState(t, 0); rest(nicoX); nicoX.g.scale.setScalar(0.95); nicoX.g.position.set(-8, 0, TW / 2 + 1.4); nicoX.g.rotation.y = 0; face(nicoX, 0, 0, 0.5);
      const sw = 1 - sm(BUSCA, BUSCA + 0.6, t); const p = [-8 + sw * 6 * Math.sin(t * 3), 1.2, TW / 2 + 1.4];
      look([p[0] + 2, 34, TW / 2 + 22], p, 10, 0.02, t); return ext; }],
    // --- "y se ríe"
    [RIE - 0.15, (t) => { rest(maxi); maxi.g.position.set(0, 0, -13.6); maxi.g.rotation.y = 0.3; chef.g.visible = false; binoc.visible = false;
      const l = Math.abs(Math.sin(t * 14)); maxi.head.rotation.x = -0.35 - 0.12 * l; maxi.torso.rotation.x = -0.15 * l; closeEyes(maxi, 0.8); bigMouth(maxi, 0.7 + 0.3 * l);
      maxi.arm[0].rotation.set(-0.6, 0, -0.3); maxi.fore[0].rotation.x = -1.6;
      look([0.5, 1.85, -11.9], [0, 1.7, -13.6], 38, 0.01, t); return pent; }],
    // --- "Hoy le mandó un mensaje"
    [S[7] - 0.05, (t) => { roomState(t); nicoRoomSit(t); rat.g.visible = false; phoneT.up(t > MENS + 0.3 ? 3 : 0, t > MENS + 0.3 ? 3 : 0);
      phoneN.visible = true; phoneN.position.set(0.95, 0.95, -0.25); const vib = t < MENS + 0.5 ? Math.sin(t * 90) * 0.02 : 0; phoneN.rotation.set(-0.15, 0.25, vib);
      const u = sm(S[7], SALUD, t); look(L3([1.4, 1.15, 0.9], [1.05, 1.0, 0.25], u), [0.95, 0.95, -0.25], 40, 0.002, t); return room; }],
    [RATITA - 0.05, (t) => { roomState(t); nicoRoomSit(t); face(nicoR, 0, 0, 1); nicoR.brows.forEach((b, i) => (b.rotation.z = (i ? -1 : 1) * 0.4));
      rat.g.visible = true; rat.g.position.set(1.55, 0.21, -1.68); rat.g.rotation.set(0, -0.6, Math.sin(t * 20) * 0.3); rat.body.position.y = 0.09 + Math.abs(Math.sin(t * 20)) * 0.04;
      nicoR.g.visible = false; look([1.95, 0.55, -1.05], [1.55, 0.3, -1.68], 44, 0.006, t); return room; }],
    // --- "Pero aquí viene lo curioso": afuera de la ventana de Máximo
    [S[8] - 0.05, (t) => { rest(maxi); maxi.g.position.set(0.4, 0, -13.4); maxi.g.rotation.y = PI + 0.1; face(maxi, 0, 0.8, 0); chef.g.visible = false; hinge.rotation.y = 0; frost.material.opacity = 0;
      const u = sm(S[8], TREINTA, t); look([mix(2.2, 0.8, u), 2.4, mix(-24, -18.2, u)], [0.2, 1.9, -14.6], 44, 0.004, t); return pent; }],
    // --- "a treinta kilómetros de altura": vista de lado con regla
    [TREINTA - 0.1, (t) => { extState(t, 15000, 9); ruler.visible = true; p3000.visible = false; line3000.visible = false; evTag.visible = true; big10k.visible = false;
      const u = eo(TREINTA - 0.1, w("altura8", 52.83), t); look([mix(2000, -1000, u), 15500, mix(26000, 44000, u)], [-1000, 15000, 0], 45, 0, t); return ext; }],
    // --- "afuera de su ventana hace cincuenta grados bajo cero"
    [w("afuera8", 53.24) - 0.05, (t) => { rest(maxi); maxi.g.position.set(0.4, 0, -13.4); maxi.g.rotation.y = PI; face(maxi, 0.3, 0.4, 0); chef.g.visible = false; hinge.rotation.y = 0;
      frost.material.opacity = 0.95 * sm(VENTANA - 0.2, CINC + 0.8, t); thermo.visible = t > CINC - 0.15; thermo.scale.setScalar(1);
      look([1.4, 2.7, -16.6], [0.6, 2.4, -14.7], 40, 0.003, t); return pent; }],
    // --- "y el aire es tan delgado"
    [AIRE - 0.25, (t) => { mols.forEach((arr, j) => arr.forEach((o) => { const a = t * o.f * 3 + o.p; o.m.position.set(o.x + Math.sin(a) * 0.06, o.y + Math.cos(a * 1.3) * 0.06, o.z + Math.sin(a * 0.7) * 0.06); }));
      cubes.forEach((c) => (c.visible = true)); gauge.visible = false; fhead.g.visible = false; bubs.forEach((b) => (b.visible = false)); t37.visible = t37b.visible = false; airTag.visible = true;
      look([0, 0.6, 5.6], [0, -0.1, 0], 45, 0.004, t); return lab; }],
    // --- "que, si la abre, se desmaya en segundos"
    [ABRE - 0.35, (t) => { rest(maxi); chef.g.visible = false; frost.material.opacity = 0.4;
      const o = eo(ABRE - 0.1, ABRE + 0.35, t); hinge.rotation.y = -1.3 * o; thermo.visible = true;
      const f = eio(DESM + 0.1, DESM + 0.9, t);
      maxi.g.position.set(0.5, 0, -13.5 + 0.9 * f); maxi.g.rotation.set(-1.45 * f, PI, 0); maxi.g.position.y = 0.25 * f;
      maxi.arm[1].rotation.set(-1.4 * (1 - f), 0, 0.3); face(maxi, 1 - f, 0, 0.5); if (t > DESM) closeEyes(maxi, 1);
      winds.forEach((s, i) => { s.visible = o > 0.2; const ph = ((t * 1.4 + i * 0.173) % 1); s.position.set(-1 + (i % 7) * 0.35, 0.8 + (i % 5) * 0.55, -15.5 + ph * 5); s.rotation.y = PI / 2; s.material.opacity = Math.sin(ph * PI) * 0.8; });
      swirl.forEach((s, i) => { s.visible = t > DESM; const h = wp(maxi.head, 0, 0.55, 0); s.position.set(h[0], h[1] + 0.05 * i, h[2]); s.rotation.set(-PI / 2, 0, t * 8 + i); });
      look([2.6, 2.2, -10.8], [0.3, 1.2, -13.6], 44, 0.006, t); return pent; }],
    // --- "Y hay un piso, más o menos el seis mil trescientos"
    [S[9] - 0.05, (t) => { const y = 18900; extState(t, y); ruler.visible = false; p6300.visible = true;
      const u = sm(S[9], SEIS + 0.5, t); look([mix(90, 30, u), y + mix(40, 4, u), TW / 2 + mix(200, 40, u)], [0, y, TW / 2], 44, 0.004, t); return ext; }],
    // --- "donde la presión es tan baja"
    [PRES - 0.2, (t) => { cubes.forEach((c) => (c.visible = false)); airTag.visible = false; gauge.visible = true; fhead.g.visible = false; bubs.forEach((b) => (b.visible = false)); t37.visible = t37b.visible = false;
      needle.rotation.z = mix(-1.9, 2.0, 0) + mix(0, 3.7, 0) ; needle.rotation.z = mix(-1.2, 1.95, sm(PRES - 0.1, SALIVA - 0.2, t)) + Math.sin(t * 30) * 0.03;
      look([0, 0, 3.6], [0, 0, 0], 45, 0.004, t); return lab; }],
    // --- "que la saliva de tu boca empezaría a hervir... sin estar caliente"
    [SALIVA - 0.1, (t) => { cubes.forEach((c) => (c.visible = false)); airTag.visible = false; gauge.visible = false;
      rest(fhead); fhead.g.position.set(0, -1.2, 0); face(fhead, 0.6, 0, 0.6); bigMouth(fhead, 0.9);
      const hb = sm(HERV - 0.3, HERV + 0.2, t); const m = wp(fhead.head, 0, 0.02, 0.23);
      bubs.forEach((b, i) => { const ph = ((t * 1.2 + i / 16) % 1); b.visible = hb > 0.05; b.position.set(m[0] + Math.sin(i * 2.3) * 0.03 + Math.sin(t * 6 + i) * 0.01, m[1] - 0.02 + ph * 0.28, m[2] + 0.02 + Math.cos(i) * 0.015); b.scale.setScalar((0.6 + 0.8 * ph) * hb); });
      t37.visible = t > CAL - 0.35; t37b.visible = t > CAL - 0.1; const h = wp(fhead.head, 0, 0.18, 0); t37.position.set(h[0] + 0.26, h[1] + 0.2, h[2] + 0.1); t37b.position.set(h[0], h[1] - 0.32, h[2] + 0.35);
      look([h[0] + 0.05, h[1] - 0.05, h[2] + 0.95], [h[0], h[1] - 0.1, h[2]], 40, 0.003, t); return lab; }],
    // --- "Pero Nico no sabe nada de eso"
    [S[10] - 0.05, (t) => { roomState(t); rest(nicoR); rat.g.visible = false; winL.intensity = 30; nicoR.g.position.set(-0.2, 0, -1.1); nicoR.g.rotation.y = PI + 0.25;
      nicoR.head.rotation.x = -0.5; face(nicoR, 0.2, 0.7, 0);
      const u = sm(S[10], S[11], t); look([mix(0.6, 0.3, u), mix(0.6, 0.8, u), mix(0.9, 0.5, u)], [-0.3, 2.0, -2.0], 50, 0.003, t); return room; }],
    // --- "Y aquí entras tú": Nico voltea a la cámara y te señala
    [S[11] - 0.05, (t) => { roomState(t); rest(nicoR); rat.g.visible = false; winL.intensity = 30; nicoR.g.position.set(0, 0, -0.6);
      const r = sm(S[11], ENTRAS, t); nicoR.g.rotation.y = mix(PI + 0.25, 0, r); face(nicoR, 0.4, 1, 0); look2(nicoR, 0, 0);
      const p = sm(TU11 - 0.3, TU11 + 0.1, t); nicoR.arm[1].rotation.set(-1.5 * p, 0, 0.12 - 0.3 * p); nicoR.fore[1].rotation.x = -0.1 * p;
      const u = eo(TU11 - 0.2, TU11 + 0.3, t); look([0, 1.45, mix(2.1, 1.5, u)], [0, 1.3, -0.6], 44, 0.004, t); return room; }],
    // --- "cada persona que sigue esta cuenta..." (botón de seguir en ov)
    [REGLA - 0.1, (t) => { roomState(t); rest(nicoR); rat.g.visible = false; winL.intensity = 30; nicoR.g.position.set(0, 0, -0.6); face(nicoR, 0.2, 1, 0);
      nicoR.arm.forEach((a, i) => a.rotation.set(0, 0, (i ? 1 : -1) * (0.12 + 0.1 * Math.sin(t * 3)))); nicoR.head.rotation.z = 0.08 * Math.sin(t * 2.5);
      look([0, 1.5, 2.4], [0, 1.3, -0.6], 44, 0.003, t); return room; }],
    // --- "sube a Nico un piso": el indicador del elevador
    [SUBE - 0.15, (t) => { lobState(t); indT.up(t > SUBE + 0.45 ? "2" : "1", t > SUBE + 0.45 ? "2" : "1"); indG.scale.setScalar(1.4 + 1.4 * spring(SUBE + 0.45, t, 20, 0.15) * (t > SUBE + 0.45 ? 1 : 0));
      nicoL.g.position.set(0.6, 0, 2.3); nicoL.g.rotation.y = PI + 0.4; const j = t > SUBE + 0.45 ? Math.max(0, Math.sin((t - SUBE - 0.45) * 7)) : 0; nicoL.g.position.y = 0.4 * j;
      nicoL.arm.forEach((a, i) => a.rotation.set(0, 0, (i ? 1 : -1) * (0.12 + 2.4 * (j > 0 ? 1 : 0)))); face(nicoL, 0.5, 1, 0);
      look([0.2, 1.9, 4.6], [0, 2.4, 1.3], 44, 0.004, t); return lob; }],
    // --- "En el próximo video te enseño a qué piso llegó..."
    [S[12] - 0.05, (t) => { lobState(t); const c = sm(LLEGO12 - 0.4, LLEGO12 + 0.5, t);
      ldoor.forEach((d, i) => (d.position.x = (i ? 1 : -1) * mix(0.95, 0.31, c)));
      nicoL.g.position.set(0, 0.12, 0.2); nicoL.g.rotation.y = 0; face(nicoL, 0.2, 1, 0); const wv = Math.sin(t * 9);
      nicoL.arm[1].rotation.set(0, 0, 2.5 + wv * 0.3); nicoL.fore[1].rotation.z = 0.3;
      const spin = t > LLEGO12 + 0.6; { const v = spin ? String(2 + Math.floor((t * 12) % 9)) : "2"; indT.up(v, v); };
      const u = sm(S[12], END, t); look([0, 1.6, mix(4.6, 3.6, u)], [0, mix(1.4, 2.2, u), 0.8], 44, 0.003, t); return lob; }],
  ];
  SH.sort((a, b) => a[0] - b[0]);

  function renderAt(t) {
    let k = 0; for (let i = 0; i < SH.length; i++) if (t >= SH[i][0]) k = i;
    // visibilidades por defecto que cada toma puede cambiar
    ruler.visible = false; p3000.visible = false; line3000.visible = false; evTag.visible = false; p110.visible = false; line110.visible = false; eifTag.visible = false;
    p6300.visible = false; p10000.visible = false; big10k.visible = false; measTag.visible = false; nicoX.g.visible = false; meas.scale.y = 0.001;
    binoc.visible = false; swirl.forEach((s) => (s.visible = false)); winds.forEach((s) => (s.visible = false)); thermo.visible = false; frost.material.opacity = 0; hinge.rotation.y = 0;
    maxi.g.visible = true; chef.g.visible = true; nicoL.ears[1].scale.setScalar(1); nicoL.g.rotation.z = 0;
    const sc = SH[k][1](t, t - SH[k][0]);
    R.render(sc, cam);
  }
  window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { phoneT.last = null; indT.last = null; renderAt(window.__lastT || 0); });
  renderAt(0);
})();
