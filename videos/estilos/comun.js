  // ================== "El doctor al que corrieron por pedir que se lavaran las manos" — escenas ==================
  const blur = (px) => { c.filter = px ? "blur(" + px + "px)" : "none"; };
  const RED = "#e8383d", GREEN_G = "#7fd14a", SKY_N = ["#0b1430", "#1d2a55", "#3a3f6e"];
  // ---------- personajes ----------
  const doc = (o) => guy(Object.assign({ body: "#26242e", suit: true, tie: "#e9e2cf", hair: "side", hc: "#2a1c14", pants: "#1a1a22", shoe: "#111" }, o));
  const sem = (o) => guy(Object.assign({ body: "#4a3d66", suit: true, tie: "#f1e7cf", hair: "side", hc: "#5a3a22", mustache: "#5a3a22", pants: "#25222e" }, o));
  const midw = (o) => guy(Object.assign({ body: "#6fae7e", apron: true, hair: "bun", hc: "#6b3d22" }, o));
  const mom = (o) => { const b = o.body || "#e98fb0", L = (o.legL == null ? 1.25 : o.legL);
    return guy(Object.assign({ body: b, hair: "side", hc: "#8a4a2a", hold: (h, R, lw) => E(0.3 * R, -L * R - 0.72 * R, 0.6 * R, 0.58 * R, b, lw) }, o)); };
  const scrub = (o) => guy(Object.assign({ body: "#3aa8b8", hair: "bun", hc: "#3a2418", pants: "#2f8a98" }, o));
  function head(x, y, R, o) { const lw = Math.max(3, R * 0.075); C(x, y, R, SKIN, lw); face(o, x, y, R, lw); hairs(o.hair, x, y, R, lw, o); }
  // ---------- fondos ----------
  function nightSky(t) {
    sky(SKY_N, 0, 1500); C(830, 300, 70, "#f5efd2", 0); C(860, 280, 62, "#1d2a55", 0);
    for (let i = 0; i < 40; i++) { const x = rnd() * 1080, y = rnd() * 700; sparkle(x, y, 4 + rnd() * 6, 0.4 + 0.4 * Math.sin(t * 3 + i)); }
  }
  function snow(t, a) { c.save(); c.globalAlpha = a == null ? 0.8 : a; for (const d of DUST) { const x = (d[0] * 1200 + Math.sin(t + d[3] * 9) * 30) - 60, y = ((d[1] + t * 0.04 * d[2]) % 1) * 2000 - 40; C(x, y, d[2] * 2.2, "#fff", 0); } c.restore(); }
  function hospital(t, o) {
    o = o || {}; nightSky(t); RT(-800, 1500, 2700, 1000, "#2a2833", 0);
    for (let i = 0; i < 14; i++) E(-60 + i * 90, 1560 + (i % 2) * 30, 40, 14, "#34313f", 0);
    RT(60, 640, 960, 880, "#cdbd9c", 8); PL([20, 650, 540, 410, 1060, 650], "#7a4a3a", 8); PL([190, 640, 540, 495, 890, 640], "#dccdab", 6);
    TX("HOSPITAL GENERAL", 540, 612, 38, INK);
    for (let r = 0; r < 3; r++) for (let i = 0; i < 6; i++) { const x = 110 + i * 150, y = 720 + r * 180, lit = ((i * 3 + r * 5) % 4) !== 0;
      RR(x, y, 90, 130, [45, 45, 6, 6], lit ? LG(0, y, 0, y + 130, ["#ffe39a", "#f0a94a"]) : "#3b3550", 6); LN(x + 45, y + 10, x + 45, y + 130, 4); LN(x, y + 70, x + 90, y + 70, 4); }
    for (const x of [90, 330, 750, 990]) RT(x - 14, 650, 28, 870, "#b9a986", 5);
    RR(460, 1290, 160, 230, [80, 80, 0, 0], "#4a2e22", 7); C(595, 1410, 9, GOLD, 3);
    RT(400, 1505, 280, 30, "#a99a7c", 6);
    if (o.glow) { c.save(); c.globalAlpha = 0.3 + 0.1 * Math.sin(t * 4); C(540, 1400, 400, RG(540, 1400, 0, 400, ["rgba(255,200,120,0.6)", "rgba(255,200,120,0)"]), 0); c.restore(); }
    snow(t);
  }
  function ward(t, o) {
    o = o || {}; const d = o.dark;
    RT(-900, -400, 2900, 1600, d ? LG(0, 0, 0, 1200, ["#2b2638", "#3a3248"]) : LG(0, 0, 0, 1200, ["#fbedd0", "#f1dcb4"]), 0);
    RT(-900, 1150, 2900, 360, d ? "#221e2c" : "#d9b98c", 0); LN(-900, 1150, 2000, 1150, 6);
    RT(-900, 1500, 2900, 1000, d ? "#17141d" : "#b98a5e", 0); LN(-900, 1500, 2000, 1500, 6);
    for (let i = 0; i < 3; i++) { const x = 100 + i * 330; RR(x, 360, 210, 400, [105, 105, 8, 8], d ? "#141c3a" : LG(0, 360, 0, 760, ["#9fd3ff", "#d8f0ff"]), 8); LN(x + 105, 370, x + 105, 760, 6); LN(x, 560, x + 210, 560, 6);
      if (!d) { c.save(); c.globalAlpha = 0.18; PL([x, 760, x + 210, 760, x + 420, 1600, x + 60, 1600], "#fff6c8", 0); c.restore(); } else { sparkle(x + 60, 450, 8, 0.6); } }
    if (o.label) { screen(); }
  }
  function bed(x, y, s, o) {
    o = o || {}; c.save(); c.translate(x, y); c.scale(s, s);
    LN(-190, 0, -190, 130, 12); LN(190, 0, 190, 130, 12);
    RR(-235, -230, 34, 360, 12, "#8a6a4a", 6); RR(-205, -40, 410, 44, 10, "#8a6a4a", 6);
    RR(-200, -90, 400, 56, 22, "#ffffff", 6); RR(-195, -130, 100, 50, 22, "#fff", 5);
    if (o.who !== false) head(-140, -150, 52, Object.assign({ eyes: "dot", mouth: "smile", hair: "bun", hc: "#6b3d22", ph: o.ph || 0, noBrow: true }, o.who || {}));
    RR(-95, -125, 300, 64, 30, o.blanket || "#b8c8e8", 6);
    if (o.x) { LN(-60, -320, 60, -200, 16, RED); LN(60, -320, -60, -200, 16, RED); }
    c.restore();
  }
  function germ(x, y, r, t, ph, col) {
    col = col || GREEN_G; c.save(); c.translate(x, y); c.rotate(Math.sin(t * 3 + ph) * 0.25);
    for (let i = 0; i < 6; i++) { const a = i / 6 * TAU + ph; LN(Math.cos(a) * r * 1.0, Math.sin(a) * r * 1.0, Math.cos(a) * r * 1.38, Math.sin(a) * r * 1.38, r * 0.12); C(Math.cos(a) * r * 1.42, Math.sin(a) * r * 1.42, r * 0.12, col, r * 0.08); }
    c.beginPath(); for (let i = 0; i <= 28; i++) { const a = i / 28 * TAU, rr = r * (1 + 0.1 * Math.sin(a * 5 + t * 6 + ph)); c.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } c.closePath(); fs(col, r * 0.12);
    for (const sd of [-1, 1]) { E(sd * 0.32 * r, -0.15 * r, 0.2 * r, 0.25 * r, "#fff", r * 0.07); C(sd * 0.32 * r + 0.05 * r, -0.1 * r, 0.09 * r, INK, 0); LN(sd * 0.12 * r, -0.5 * r, sd * 0.5 * r, -0.42 * r, r * 0.09); }
    c.beginPath(); c.arc(0, 0.18 * r, 0.25 * r, 0.15 * PI, 0.85 * PI); stroke(r * 0.1);
    c.restore();
  }
  function hand(x, y, s, rot, o) {
    o = o || {}; const col = o.col || "#ffffff"; c.save(); c.translate(x, y); c.rotate(rot || 0); c.scale(s, s);
    RR(-95, 120, 190, 320, 30, o.sleeve || "#26242e", 8); RR(-100, 110, 200, 40, 14, "#f1e7cf", 6);
    for (const [fx, fy, a, l] of [[-82, -10, -0.22, 150], [-30, -50, -0.07, 190], [25, -55, 0.06, 196], [78, -35, 0.2, 168]]) { c.save(); c.translate(fx, fy); c.rotate(a); RR(-26, -l, 52, l + 40, 26, col, 8); c.restore(); }
    c.save(); c.translate(108, 50); c.rotate(0.95); RR(-26, -125, 52, 150, 26, col, 8); c.restore();
    RR(-112, -40, 224, 190, 70, col, 8);
    if (o.dirt) { c.save(); c.globalAlpha = o.dirt * 0.6; for (let i = 0; i < 9; i++) E(-70 + (i * 37) % 150, -20 + (i * 53) % 140, 18, 12, "#7a8a3a", 0); c.restore(); }
    c.restore();
  }
  function basin(x, y, s, t, o) {
    o = o || {}; c.save(); c.translate(x, y); c.scale(s, s);
    LN(-120, 40, -150, 360, 12); LN(120, 40, 150, 360, 12); LN(-140, 250, 140, 250, 10);
    c.beginPath(); c.ellipse(0, 0, 230, 70, 0, 0, PI); c.lineTo(-230, 0); fs("#e9eef5", 8); E(0, 0, 230, 52, "#cfe6f5", 8);
    E(0, 4, 200, 38, LG(0, -30, 0, 40, ["#a8dcf7", "#6fb8e8"]), 0);
    if (o.bubbles) for (let i = 0; i < 14; i++) { const k = (t * 0.7 + i * 0.13) % 1; c.save(); c.globalAlpha = 1 - k; C(-150 + (i * 47) % 300, -10 - k * 160, 10 + (i % 3) * 6, "rgba(255,255,255,0.85)", 3); c.restore(); }
    if (o.bottle !== false) { RR(250, -160, 110, 170, 20, "#f4f4ec", 7); RR(275, -210, 60, 55, 10, "#3a8fd0", 6); RR(255, -110, 100, 60, 8, "#3a8fd0", 0); TX("CLORO", 305, -80, 26, "#fff"); }
    c.restore();
  }
  function chart(t, k) { // muertes: de 1 de cada 10 a 1 de cada 100
    RR(110, 520, 860, 700, 30, "#fbf6ea", 8); LN(200, 600, 200, 1110, 8); LN(200, 1110, 900, 1110, 8);
    TX("MUERTES", 330, 570, 36, INK); TX("ANTES", 300, 1160, 32, INK); TX("DESPUÉS", 790, 1160, 32, INK);
    const p = [[250, 680], [420, 700], [520, 690], [600, 980], [700, 1060], [860, 1070]]; const n = Math.max(1, Math.floor(k * (p.length - 1) * 10) / 10);
    c.beginPath(); c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < p.length; i++) { const u = clamp(k * (p.length - 1) - (i - 1), 0, 1); if (u <= 0) break; c.lineTo(mix(p[i - 1][0], p[i][0], u), mix(p[i - 1][1], p[i][1], u)); } stroke(16, RED);
    if (k > 0.45) { c.save(); c.globalAlpha = sm(0.45, 0.6, k); RR(500, 760, 120, 70, 30, "#cfe6f5", 6); for (let i = 0; i < 3; i++) C(530 + i * 30, 740 - i * 12, 14, "#fff", 4); TX("CLORO", 560, 870, 30, "#3a8fd0"); c.restore(); } void n;
  }
  function cadaverTable(x, y, s) { c.save(); c.translate(x, y); c.scale(s, s);
    LN(-260, 0, -260, 220, 14); LN(260, 0, 260, 220, 14); RR(-320, -30, 640, 50, 12, "#8f949e", 7);
    c.beginPath(); c.moveTo(-300, -30); c.bezierCurveTo(-280, -150, -120, -110, -40, -120); c.bezierCurveTo(60, -130, 160, -100, 300, -30); c.closePath(); fs("#e9edf2", 7);
    E(310, -60, 26, 40, SKIN, 6); E(340, -55, 26, 40, SKIN, 6); RR(330, -10, 70, 40, 8, "#f2d36b", 4); c.restore(); }
  function scalpel(x, y, s, rot) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); RR(-160, -14, 200, 28, 10, "#9aa3b2", 6); PL([40, -14, 150, -4, 150, 4, 40, 14], "#e9eef5", 6); c.restore(); }
  function microscope(x, y, s) { c.save(); c.translate(x, y); c.scale(s, s);
    RR(-190, 230, 380, 60, 24, "#3a3a4a", 7); c.beginPath(); c.moveTo(90, 240); c.quadraticCurveTo(200, 20, 60, -200); stroke(56, INK); stroke(40, "#5a5a6e");
    RR(-150, 40, 300, 34, 10, "#8a8a9a", 6); RR(-60, -330, 110, 320, 30, "#e9eef5", 7); RR(-75, -400, 140, 80, 20, "#3a3a4a", 7); RR(-40, -10, 70, 60, 10, "#3a3a4a", 6);
    C(140, -60, 34, "#8a8a9a", 6); c.restore(); }
  function lens(cx, cy, r, t, n, ph) { // círculo de microscopio con gérmenes
    C(cx, cy, r + 26, "#2b2b35", 8); c.save(); c.beginPath(); c.arc(cx, cy, r, 0, TAU); c.clip();
    c.fillStyle = RG(cx, cy, 0, r, ["#f4ffe8", "#cfe8b8"]); c.fillRect(cx - r, cy - r, 2 * r, 2 * r);
    for (let i = 0; i < n; i++) { const a = i * 2.4 + (ph || 0), rr = (0.2 + (i % 4) * 0.2) * r; germ(cx + Math.cos(a + t * 0.4) * rr, cy + Math.sin(a + t * 0.5) * rr, r * 0.13, t, i, ["#7fd14a", "#5bbf8a", "#a0d84a", "#e8b84a"][i % 4]); }
    c.restore(); C(cx, cy, r, null, 8);
  }
  function bars(x, y, w, h) { RR(x, y, w, h, 12, "#0e1530", 8); C(x + w * 0.7, y + h * 0.3, 40, "#f5efd2", 0); for (let i = 1; i < 5; i++) LN(x + i * w / 5, y, x + i * w / 5, y + h, 12, "#6a6a78"); LN(x, y + h / 2, x + w, y + h / 2, 10, "#6a6a78"); }
  function spot(k, cx, cy) { screen(); c.fillStyle = RG(cx || 540, cy || 820, 240, 900, ["rgba(0,0,0,0)", "rgba(5,5,15," + (0.88 * k) + ")"]); c.fillRect(0, 0, WD, HT); }
  function flash(t0, t, d, col) { const k = 1 - lin(t0, t0 + (d || 0.25), t); if (t >= t0 && k > 0) { screen(); c.fillStyle = (col || "rgba(255,255,255,") + (0.8 * k) + ")"; c.fillRect(0, 0, WD, HT); } }
  function qmarks(x, y, t, n) { for (let i = 0; i < (n || 3); i++) { const k = (t * 0.8 + i / 3) % 1; c.save(); c.globalAlpha = Math.sin(k * PI); TX("?", x + (i - 1) * 90, y - k * 120, 90, "#fff", { st: 12 }); c.restore(); } }
  function modern(t) { RT(-900, -400, 2900, 1900, LG(0, 0, 0, 1500, ["#e9f7fb", "#cdeef5"]), 0); RT(-900, 1500, 2900, 1000, "#9fd6e0", 0); LN(-900, 1500, 2000, 1500, 6);
    for (let i = 0; i < 6; i++) RT(-100 + i * 260, 200, 160, 40, "#ffffff", 4); RR(760, 420, 220, 220, 24, "#fff", 6); RT(850, 450, 40, 160, RED, 0); RT(790, 510, 160, 40, RED, 0); }

  // ---------- capa aparte (para siluetas, papel, sepia): dibuja fn en otro lienzo y lo pega con un filtro ----------
  const OFF = document.createElement("canvas"); OFF.width = WD; OFF.height = HT;
  function layer(fn, filter, alpha) {
    const main = c; const g = OFF.getContext("2d"); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, WD, HT); g.filter = "none"; g.globalAlpha = 1; g.setTransform(main.getTransform());
    c = g; try { fn(); } finally { c = main; }
    main.save(); main.setTransform(1, 0, 0, 1, 0, 0); main.filter = filter || "none"; main.globalAlpha = alpha == null ? 1 : alpha; main.drawImage(OFF, 0, 0); main.restore();
  }
  function sTX(s, x, y, size, col, o) { o = o || {}; c.font = (o.it ? "italic " : "") + (o.w || 700) + " " + size + 'px Georgia, "DejaVu Serif", serif'; c.textAlign = o.al || "center"; c.textBaseline = "middle"; if (o.ls) c.letterSpacing = o.ls + "px"; c.fillStyle = col; c.fillText(s, x, y); c.letterSpacing = "0px"; }
  const hash = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  // ---------- tiempos comunes (primeros 15 s) ----------
  const ESTE = at("este"), HOSP = at("hospital"), NADIE = at("nadie"), QUERIA = at("queria"), BEBE = at("bebe"), VIENA = at("en", 5.6), DOS = at("dos"), PARTOS = at("partos"), ENLA = at("en", 8.1), PARTE = at("parteras"),
    CASI = at("casi"), SALIAN = at("salian"), BIEN = at("bien"), PERO = at("pero"), DOCT = at("doctores"), MORIA = at("moria"), UNA = at("una", 13), DIEZ = at("diez");
  const CUTS = [0, ESTE, NADIE, VIENA, ENLA, CASI, PERO, MORIA];
  // ---------- motor: SH = [[inicio, fn(t,u)], ...]; grade(t) = acabado de color de cada estilo ----------
  function run(SH, grade) {
    SH.sort((a, b) => a[0] - b[0]);
    function renderAt(t) {
      TT = t; window.__lastT = t; let k = 0; for (let i = 0; i < SH.length; i++) if (t >= SH[i][0]) k = i;
      c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = "source-over"; c.filter = "none"; c.fillStyle = "#000"; c.fillRect(0, 0, WD, HT);
      seed = 99; c.save(); SH[k][1](t, t - SH[k][0], k); c.restore(); c.filter = "none"; c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = "source-over";
      if (grade) { c.save(); grade(t); c.restore(); }
    }
    window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => renderAt(window.__lastT || 0));
    renderAt(0);
  }
  const PHR = [[0, ESTE], [ESTE, VIENA], [VIENA, ENLA], [ENLA, PERO], [PERO, 99]]; // frases
  const wordsIn = (a, b) => WS.map((w, i) => [i, w[1]]).filter((x) => x[1] >= a - 0.01 && x[1] < b - 0.01);
  const RAW = __RAW__;
  // trazo que se va dibujando (fracción k), con temblor opcional y brillo
  function drawPath(pts, k, lw, col, o) { o = o || {}; if (k <= 0) return; let L = 0; const seg = []; for (let i = 2; i < pts.length; i += 2) { const d = Math.hypot(pts[i] - pts[i - 2], pts[i + 1] - pts[i - 1]); seg.push(d); L += d; }
    let rem = L * clamp(k, 0, 1); const j = o.jit || 0, js = o.js || 0; c.beginPath(); c.moveTo(pts[0] + (hash(js) - 0.5) * j, pts[1] + (hash(js + 1) - 0.5) * j);
    for (let i = 2, q = 0; i < pts.length; i += 2, q++) { const f = Math.min(1, rem / (seg[q] || 1)); c.lineTo(mix(pts[i - 2], pts[i], f) + (hash(i + js) - 0.5) * j, mix(pts[i - 1], pts[i + 1], f) + (hash(i + 7 + js) - 0.5) * j); rem -= seg[q]; if (rem <= 0) break; }
    c.save(); if (o.glow) { c.shadowColor = o.glow; c.shadowBlur = o.gb || 30; stroke(lw, col); c.shadowBlur = (o.gb || 30) / 2; } stroke(lw, col); if (o.core) stroke(lw * 0.4, o.core); c.restore(); }
  const rectPts = (x, y, w, h) => [x, y, x + w, y, x + w, y + h, x, y + h, x, y];
  const circPts = (x, y, r, a0, a1, n) => { const p = []; a0 = a0 || 0; a1 = a1 == null ? TAU : a1; n = n || 36; for (let i = 0; i <= n; i++) { const a = mix(a0, a1, i / n); p.push(x + Math.cos(a) * r, y + Math.sin(a) * r); } return p; };
  // muñequito de palitos dibujado con drawPath (k = cuánto lleva dibujado)
  function stickP(x, y, s, k, lw, col, o) { o = o || {}; const P = (pts) => pts.map((v, i) => (i % 2 ? y + v * s : x + v * s));
    const a = o.arms || [-60, -60, 60, -60], lg = o.walk ? Math.sin(TT * 9) * 18 : 0;
    drawPath(circPts(x, y - 150 * s, 42 * s), k * 2, lw, col, o); drawPath(P([0, -108, 0, 10]), k * 2 - 0.4, lw, col, o);
    drawPath(P([a[0], a[1], 0, -80, a[2], a[3]]), k * 2 - 0.7, lw, col, o); drawPath(P([-45 + lg, 110, 0, 10, 45 - lg, 110]), k * 2 - 1, lw, col, o);
    if (o.belly) drawPath(circPts(x + 22 * s, y - 30 * s, 36 * s, -1.6, 1.6), k * 2 - 1, lw, col, o);
    if (o.hat) drawPath(P([-40, -190, 40, -190, 30, -240, -30, -240, -40, -190]), k * 2 - 1, lw, col, o);
    if (o.bun) drawPath(circPts(x, y - 200 * s, 18 * s), k * 2 - 1, lw, col, o);
    if (k > 0.8) { if (o.sad) drawPath(circPts(x, y - 122 * s, 14 * s, 1.15 * PI, 1.85 * PI, 10), 1, lw * 0.7, col, o); else drawPath(circPts(x, y - 150 * s, 18 * s, 0.2 * PI, 0.8 * PI, 10), 1, lw * 0.7, col, o);
      C(x - 14 * s, y - 160 * s, 4 * s + 1, col, 0); C(x + 14 * s, y - 160 * s, 4 * s + 1, col, 0); } }
