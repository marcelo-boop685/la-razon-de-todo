(function () {
  // ===== "La Torre" parte 1 — dibujo 2D (caricatura plana con contorno). Todo es función de t =====
  const WD = 1080, HT = 1920;
  const cv = document.getElementById("cv"); const c = cv.getContext("2d");
  const PI = Math.PI, TAU = PI * 2;
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const lin = (a, b, x) => clamp((x - a) / (b - a), 0, 1);
  const sm = (a, b, x) => { const u = lin(a, b, x); return u * u * (3 - 2 * u); };
  const eo = (a, b, x) => 1 - Math.pow(1 - lin(a, b, x), 3);
  const eio = (a, b, x) => { const u = lin(a, b, x); return u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2; };
  const mix = (a, b, u) => a + (b - a) * u;
  const nz = (t, f, s) => Math.sin(t * f * 6.283 + (s || 0)) * 0.5 + Math.sin(t * f * 2.71 * 6.283 + 1.3 + (s || 0)) * 0.3 + Math.sin(t * f * 5.13 * 6.283 + 2.1 + (s || 0)) * 0.2;
  const spring = (t0, t, f, d) => { if (t < t0) return 0; const x = t - t0; return 1 - Math.exp(-x / (d || 0.18)) * Math.cos(x * (f || 18)); };
  const pop = (t0, t) => clamp(spring(t0, t, 16, 0.12), 0, 1.3);
  let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  const T = __TIMES__; const S = T.f.map((f) => f[0]); const W = T.w; const END = T.total;
  const w = (k, d) => (W[k] != null ? W[k] : d);
  const TU0 = w("tu0", 1.14), NICO0 = w("nico0", 3.62), UNO0 = w("uno0", 5.85), PISO1 = UNO0 - 0.45;
  const FOCO = w("foco1", 8.56), RATA = w("rata1", 11.54), SEG1 = w("seguidores1", 12.48);
  const ARRIBA2 = w("arriba2", 16.15), VOLTEA = w("voltea2", 17.72);
  const ESC = w("escaleras3", 20.09), TRES3 = w("tres3", 21.32), GUARD = w("guardia3", 21.88), BAJO = w("bajo3", 22.43), OREJA = w("oreja3", 23.02);
  const DIEZ4 = w("diez4", 24.71), CADA4 = w("cada4", 25.68), TRESM = w("tres4", 26.49), CIENTO = w("ciento4", 27.78), EIFFEL = w("eiffel4", 29.96), DEJASTE = w("dejaste4", 31.55), EVEREST = w("everest4", 32.47);
  const DIEZ5 = w("diez5", 34.7), MAXIMO = w("maximo5", 35.57), ALBERCA = w("alberca5", 36.36), HELI = w("helipuerto5", 36.85), CHEF = w("chef5", 37.84), ORO = w("oro5", 40.54);
  const BINOC = w("binoculares6", 42.88), BUSCA = w("busca6", 43.6), RIE = w("rie6", 45.21);
  const MENS = w("mensaje7", 46.8), SALUD = w("saludos7", 47.28), RATITA = w("ratita7", 48.68);
  const NICO10 = S[8] - 0.4, ENTRAS = w("entras11", 71.12), TU11 = w("tu11", 71.52), REGLA = w("regla11", 73.35), SIGUE = w("sigue11", 74.73), SUBE = w("sube11", 77.62);
  const PROX = w("proximo12", 79.35), LLEGO12 = w("llego12", 81.05);

  const FONT = '"Nunito", "Inter", sans-serif';
  const INK = "#1e1517", SKIN = "#fdfdfd", GOLD = "#f2c230", GOLD2 = "#c9921c";
  let TT = 0;

  // ---------- trazos ----------
  function stroke(lw, col) { c.lineWidth = lw; c.strokeStyle = col || INK; c.lineJoin = "round"; c.lineCap = "round"; c.stroke(); }
  function fs(fill, lw) { if (fill) { c.fillStyle = fill; c.fill(); } if (lw !== 0) stroke(lw == null ? 6 : lw); }
  function E(x, y, rx, ry, fill, lw, rot) { c.beginPath(); c.ellipse(x, y, Math.abs(rx) + 0.01, Math.abs(ry) + 0.01, rot || 0, 0, TAU); fs(fill, lw); }
  function C(x, y, r, fill, lw) { E(x, y, r, r, fill, lw); }
  function RR(x, y, wd, h, r, fill, lw) { c.beginPath(); c.roundRect(x, y, wd, h, r); fs(fill, lw); }
  function RT(x, y, wd, h, fill, lw) { c.beginPath(); c.rect(x, y, wd, h); fs(fill, lw); }
  function PL(p, fill, lw, open) { c.beginPath(); c.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]); if (!open) c.closePath(); fs(fill, lw); }
  function LN(x1, y1, x2, y2, lw, col) { c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); stroke(lw, col); }
  function LG(x0, y0, x1, y1, cols) { const g = c.createLinearGradient(x0, y0, x1, y1); cols.forEach((k, i) => g.addColorStop(i / (cols.length - 1), k)); return g; }
  function RG(x, y, r0, r1, cols) { const g = c.createRadialGradient(x, y, r0, x, y, r1); cols.forEach((k, i) => g.addColorStop(i / (cols.length - 1), k)); return g; }
  function TX(s, x, y, size, col, o) {
    o = o || {}; c.font = (o.w || 900) + " " + size + "px " + FONT; c.textAlign = o.al || "center"; c.textBaseline = "middle";
    if (o.st) { c.lineWidth = o.st; c.strokeStyle = o.sc || INK; c.lineJoin = "round"; c.strokeText(s, x, y); } c.fillStyle = col; c.fillText(s, x, y);
  }
  function tagBox(s, x, y, size, bg, fg, o) { // etiqueta redonda con contorno (como carteles de la referencia)
    o = o || {}; c.font = "900 " + size + "px " + FONT; const tw = c.measureText(s).width; const pw = size * 0.55, h = size * 1.45;
    c.save(); c.translate(x, y); if (o.rot) c.rotate(o.rot); if (o.k != null) c.scale(o.k, o.k);
    const navy = bg === GOLD || bg === "#fff" || bg === "#ffd23f" || bg === "#f2c230";
    if (navy) { RR(-tw / 2 - pw - size * 0.06, -h / 2 - size * 0.06, tw + pw * 2 + size * 0.12, h + size * 0.12, h * 0.32, "#f4e6c8", size * 0.07); c.save(); c.shadowColor = "rgba(0,0,0,0.35)"; c.shadowBlur = size * 0.4; c.shadowOffsetY = size * 0.12; RR(-tw / 2 - pw, -h / 2, tw + pw * 2, h, h * 0.28, LG(0, -h / 2, 0, h / 2, ["#2b3a66", "#18213f"]), 0); c.restore(); TX(s, 0, size * 0.04, size, "#fff"); }
    else { RR(-tw / 2 - pw, -h / 2, tw + pw * 2, h, h * 0.3, bg, o.lw || size * 0.09); TX(s, 0, size * 0.04, size, fg || INK); }
    c.restore();
  }
  function cloud(x, y, s, cols, lw) {
    const bl = [[-1.15, 0.12, 0.52], [-0.55, -0.28, 0.7], [0.2, -0.42, 0.82], [0.95, -0.05, 0.62], [0.45, 0.2, 0.62], [-0.35, 0.25, 0.58], [1.45, 0.2, 0.42], [-1.6, 0.28, 0.36]];
    c.beginPath(); bl.forEach((b) => { c.moveTo(x + b[0] * s + b[2] * s, y + b[1] * s); c.arc(x + b[0] * s, y + b[1] * s, b[2] * s, 0, TAU); });
    if (lw !== 0) stroke((lw == null ? 6 : lw) * 2); c.fillStyle = LG(0, y - s, 0, y + s * 0.8, cols || ["#ffffff", "#ffffff", "#dbe8f6"]); c.fill();
  }
  function star(x, y, r, fill, lw, rot, n) {
    n = n || 5; c.beginPath(); for (let i = 0; i < n * 2; i++) { const a = (rot || 0) - PI / 2 + (i * PI) / n, rr = i % 2 ? r * 0.45 : r; c.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } c.closePath(); fs(fill, lw);
  }
  function sparkle(x, y, r, a) { c.save(); c.globalAlpha = a == null ? 1 : a; PL([x, y - r, x + r * 0.22, y - r * 0.22, x + r, y, x + r * 0.22, y + r * 0.22, x, y + r, x - r * 0.22, y + r * 0.22, x - r, y, x - r * 0.22, y - r * 0.22], "#fff", 0); c.restore(); }
  function dashed(x1, y1, x2, y2, lw, col, dash) { c.save(); c.setLineDash(dash || [28, 18]); LN(x1, y1, x2, y2, lw, col); c.restore(); }
  function sky(cols, y0, y1) { c.fillStyle = LG(0, y0, 0, y1, cols); c.fillRect(-20000, -200000, 40000, 400000); }
  function speedLines(cx, cy, k, col) { c.save(); c.globalAlpha = k; for (let i = 0; i < 26; i++) { const a = i * 0.2417 * TAU, r0 = 520 + (i % 4) * 60; LN(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0, cx + Math.cos(a) * 1600, cy + Math.sin(a) * 1600, 10, col || "rgba(255,255,255,0.8)"); } c.restore(); }

  // ---------- cámara ----------
  function cam(x, y, z, sh, rot) {
    z = z || 1; let sx = 0, sy = 0; if (sh) { sx = nz(TT, 7, 1) * sh; sy = nz(TT, 6, 2) * sh; }
    const dx = nz(TT, 0.13, 5) * 5, dy = nz(TT, 0.11, 9) * 5; // respiración de cámara
    c.setTransform(1, 0, 0, 1, 0, 0); c.translate(WD / 2 + sx, HT / 2 + sy); if (rot) c.rotate(rot); c.scale(z, z); c.translate(-x - dx / z, -y - dy / z);
  }
  function screen() { c.setTransform(1, 0, 0, 1, 0, 0); }

  // ---------- personajes (cabeza blanca redonda, cuerpo de frijol, brazos y piernas de palito) ----------
  const blinkAt = (t, ph) => ((t + ph) % 3.4) < 0.11;
  function guy(o) {
    const R = 95 * (o.s || 1), lw = Math.max(3, R * 0.075);
    c.save(); c.translate(o.x, o.y); if (o.rot) c.rotate(o.rot); if (o.flip) c.scale(-1, 1);
    const br = o.still ? 0 : Math.sin(TT * 2.6 + (o.ph || 0)) * 0.012;
    const L = (o.legL == null ? 1.25 : o.legL) * R, bh = 1.7 * R * (1 + br) * (o.sq || 1), bw = (o.bw || 1.3) * R;
    const bBot = -L, bTop = bBot - bh;
    const hx = (o.hx || 0) * R, hy = bTop - 0.5 * R + (o.hy || 0) * R;
    const legs = o.legs || [-0.07, 0.07];
    if (o.behind) o.behind(R, lw, hx, hy, bTop);
    // piernas
    if (L > 0) for (let i = 0; i < 2; i++) {
      const sx = (i ? 1 : -1) * 0.27 * R, a = legs[i]; const fx = sx + Math.sin(a) * L, fy = bBot + Math.cos(a) * L;
      LN(sx, bBot - 0.1 * R, fx, fy - 0.05 * R, lw * 1.25);
      E(fx + (i ? 0.07 : -0.07) * R, fy - 0.03 * R, 0.19 * R, 0.1 * R, o.shoe || INK, lw * 0.8);
    }
    // capucha detrás de la cabeza
    if (o.hood) E(hx * 0.5, bTop + 0.08 * R, 0.66 * R, 0.34 * R, o.body, lw);
    // cuerpo
    const bodyPath = () => { c.beginPath(); c.roundRect(-bw / 2, bTop, bw, bh + 0.1 * R, [bw * 0.48, bw * 0.48, bw * 0.4, bw * 0.4]); };
    bodyPath(); fs(o.body || "#f2a516", 0);
    c.save(); bodyPath(); c.clip();
    if (o.pants) { RT(-bw, bBot - 0.42 * R, bw * 2, R, o.pants, 0); LN(-bw, bBot - 0.42 * R, bw, bBot - 0.42 * R, lw * 0.8); }
    if (o.stripes) for (let k = 0; k < 7; k++) RT(-bw, bTop + 0.15 * R + k * 0.3 * R, bw * 2, 0.15 * R, o.stripes, 0);
    if (o.vstripes) for (let k = -6; k <= 6; k++) RT(k * 0.24 * R - 0.05 * R, bTop, 0.1 * R, bh + R, o.vstripes, 0);
    if (o.shade !== false) { c.fillStyle = LG(-bw / 2, 0, bw / 2, 0, ["rgba(255,255,255,0.16)", "rgba(255,255,255,0)", "rgba(0,0,0,0.05)", "rgba(40,10,0,0.28)"]); c.fillRect(-bw, bTop - R, bw * 2, bh + 2 * R); }
    if (o.robe) { PL([-0.08 * R, bTop, 0, bTop + 0.95 * R, 0.08 * R, bTop], null, lw * 0.7, true); PL([-0.42 * R, bTop + 0.05 * R, 0, bTop + 1.0 * R, 0.42 * R, bTop + 0.05 * R], null, 0.12 * R, true); c.strokeStyle = GOLD; c.lineWidth = 0.09 * R; c.stroke();
      RT(-bw, bTop + 1.05 * R, bw * 2, 0.16 * R, GOLD, lw * 0.6); }
    if (o.uniform) { for (let k = 0; k < 4; k++) C(0, bTop + 0.45 * R + k * 0.32 * R, 0.06 * R, GOLD, lw * 0.5); RT(-bw, bBot - 0.55 * R, bw * 2, 0.16 * R, "#15151c", 0); RR(-0.12 * R, bBot - 0.57 * R, 0.24 * R, 0.2 * R, 0.03 * R, GOLD, lw * 0.5); star(-0.3 * R, bTop + 0.5 * R, 0.12 * R, GOLD, lw * 0.4); }
    if (o.apron) { RR(-0.42 * R, bTop + 0.45 * R, 0.84 * R, bh, 0.1 * R, "#ffffff", lw * 0.7); }
    if (o.hoodie) { LN(-0.13 * R, bTop + 0.12 * R, -0.15 * R, bTop + 0.55 * R, lw * 0.6, "#fff"); LN(0.13 * R, bTop + 0.12 * R, 0.15 * R, bTop + 0.55 * R, lw * 0.6, "#fff");
      c.beginPath(); c.roundRect(-0.42 * R, bTop + 0.95 * R, 0.84 * R, 0.42 * R, 0.12 * R); stroke(lw * 0.6, "rgba(0,0,0,0.35)"); }
    if (o.suit) { PL([-0.3 * R, bTop, 0, bTop + 0.8 * R, 0.3 * R, bTop], "#fff", lw * 0.5); PL([-0.07 * R, bTop + 0.15 * R, 0.07 * R, bTop + 0.15 * R, 0.05 * R, bTop + 0.7 * R, 0, bTop + 0.8 * R, -0.05 * R, bTop + 0.7 * R], o.tie || "#c0304a", lw * 0.4); }
    c.restore(); bodyPath(); fs(null, lw);
    if (o.chain) { c.beginPath(); c.ellipse(0, bTop + 0.12 * R, 0.4 * R, 0.4 * R, 0, 0.15 * PI, 0.85 * PI); stroke(0.1 * R + lw, INK); stroke(0.1 * R, GOLD); C(0, bTop + 0.58 * R, 0.13 * R, GOLD, lw * 0.6); TX("$", 0, bTop + 0.59 * R, 0.17 * R, INK); }
    // brazos
    const arms = o.arms || [[0.22, 0.12], [0.22, 0.12]];
    const hands = [];
    for (let i = 0; i < 2; i++) {
      const sd = i ? 1 : -1, a = arms[i]; const shx = sd * (bw / 2 - 0.12 * R), shy = bTop + 0.42 * R; const l1 = 0.62 * R, l2 = 0.6 * R;
      const ex = shx + sd * Math.sin(a[0]) * l1, ey = shy + Math.cos(a[0]) * l1; const hx2 = ex + sd * Math.sin(a[0] + a[1]) * l2, hy2 = ey + Math.cos(a[0] + a[1]) * l2;
      if (o.sleeve) { c.beginPath(); c.moveTo(shx, shy); c.lineTo(shx + (ex - shx) * 0.45, shy + (ey - shy) * 0.45); stroke(0.26 * R + lw * 2); stroke(0.26 * R, o.body); }
      c.beginPath(); c.moveTo(shx, shy); c.lineTo(ex, ey); c.lineTo(hx2, hy2); stroke(lw * 1.25);
      C(hx2, hy2, 0.08 * R, INK, 0); hands.push([hx2, hy2]);
    }
    // oreja (solo cuando la jalan)
    if (o.ear) { const k = o.ear; E(hx + 1.02 * R + 0.25 * R * k, hy - 0.05 * R - 0.12 * R * k, (0.17 + 0.18 * k) * R, (0.22 + 0.06 * k) * R, SKIN, lw, -0.3 * k); }
    // cabeza
    C(hx, hy, R, SKIN, lw);
    c.save(); c.beginPath(); c.arc(hx, hy, R, 0, TAU); c.clip(); c.fillStyle = "rgba(255,255,255,0.0)"; c.fillRect(0, 0, 0, 0); c.fillStyle = "rgba(105,105,130,0.20)"; c.beginPath(); c.arc(hx, hy, R * 1.05, 0, TAU); c.arc(hx - 0.22 * R, hy - 0.2 * R, R * 0.98, 0, TAU, true); c.fill();
    if (o.tint) { c.fillStyle = o.tint; c.fillRect(hx - R, hy - R, 2 * R, 2 * R); } c.restore(); C(hx, hy, R, null, lw);
    face(o, hx, hy, R, lw);
    hairs(o.hair, hx, hy, R, lw, o);
    if (o.brow == null && !o.shades && !o.binoc && o.noBrow !== true && !['closed', 'happy', 'squint', 'spiral'].includes(o.eyes)) for (const sd of [-1, 1]) { const x = hx + sd * 0.34 * R, y = hy - 0.05 * R - 0.36 * R - (o.eyes === 'wide' ? 0.06 * R : 0); c.beginPath(); c.moveTo(x - 0.15 * R, y + 0.03 * R); c.quadraticCurveTo(x, y - 0.06 * R, x + 0.15 * R, y + 0.03 * R); stroke(lw * 1.15); }
    if (o.shades) { for (const sd of [-1, 1]) { RR(hx + sd * 0.34 * R - 0.26 * R, hy - 0.22 * R, 0.52 * R, 0.3 * R, 0.12 * R, INK, lw * 0.6); LN(hx + sd * 0.34 * R - 0.14 * R, hy - 0.15 * R, hx + sd * 0.34 * R - 0.02 * R, hy - 0.15 * R, lw * 0.6, "rgba(255,255,255,0.7)"); } LN(hx - 0.1 * R, hy - 0.12 * R, hx + 0.1 * R, hy - 0.12 * R, lw * 0.8); }
    if (o.binoc) { for (const sd of [-1, 1]) { RR(hx + sd * 0.3 * R - 0.2 * R, hy - 0.3 * R, 0.4 * R, 0.5 * R, 0.1 * R, "#2b2b35", lw * 0.8); C(hx + sd * 0.3 * R, hy + 0.2 * R, 0.17 * R, "#6fa8dc", lw * 0.7); } RT(hx - 0.12 * R, hy - 0.15 * R, 0.24 * R, 0.16 * R, "#2b2b35", lw * 0.6); }
    if (o.stars) { for (let k = 0; k < 4; k++) { const a = TT * 5 + k * TAU / 4; star(hx + Math.cos(a) * 1.15 * R, hy - 0.95 * R + Math.sin(a) * 0.25 * R, 0.17 * R, "#ffd84a", lw * 0.5, a); } }
    if (o.sweat) { c.save(); c.translate(hx + 0.85 * R, hy - 0.45 * R + (o.sweat * 0.3 * R)); PL([0, -0.2 * R, 0.12 * R, 0.05 * R, 0, 0.14 * R, -0.12 * R, 0.05 * R], "#7cc8ff", lw * 0.6); c.restore(); }
    if (o.hold) o.hold(hands, R, lw, hx, hy);
    c.restore();
    return { R: R, hx: o.x + hx, hy: o.y + hy };
  }
  function face(o, hx, hy, R, lw) {
    const ey = hy - 0.05 * R, lk = o.look || [0, 0];
    let kind = o.eyes || "dot"; if (!o.noBlink && (kind === "dot" || kind === "big") && blinkAt(TT, o.ph || 0)) kind = "closed";
    for (const sd of [-1, 1]) {
      const x = hx + sd * 0.34 * R + lk[0] * 0.05 * R, y = ey + lk[1] * 0.04 * R;
      if (kind === "dot") E(x + lk[0] * 0.04 * R, y + lk[1] * 0.04 * R, 0.075 * R, 0.095 * R, INK, 0);
      else if (kind === "big" || kind === "lid" || kind === "wide") {
        const rx = 0.21 * R * (kind === "wide" ? 1.12 : 1), ry = 0.25 * R * (kind === "wide" ? 1.15 : 1);
        E(x, y, rx, ry, "#fff", lw * 0.8);
        const lid = kind === "lid" ? (o.lid == null ? 0.0 : o.lid) : -1;
        const pr = kind === "wide" ? 0.045 * R : 0.075 * R;
        C(x + lk[0] * 0.09 * R, y + lk[1] * 0.1 * R + (kind === "lid" ? 0.1 * R : 0), pr, INK, 0);
        if (kind === "lid") { c.save(); c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, TAU); c.clip(); RT(x - rx, y - ry - 1, 2 * rx, ry + lid * R + 1, "#b3b6c1", 0); LN(x - rx, y + lid * R, x + rx, y + lid * R, lw * 0.8); c.restore(); E(x, y, rx, ry, null, lw * 0.8); }
        if (o.bags) { c.beginPath(); c.arc(x, y + 0.05 * R, 0.24 * R, 0.25 * PI, 0.75 * PI); stroke(lw * 0.6, "#8d7aa8"); }
      } else if (kind === "closed") { c.beginPath(); c.arc(x, y - 0.08 * R, 0.15 * R, 0.2 * PI, 0.8 * PI); stroke(lw); }
      else if (kind === "happy") { c.beginPath(); c.arc(x, y + 0.08 * R, 0.15 * R, 1.2 * PI, 1.8 * PI); stroke(lw); }
      else if (kind === "squint") { PL([x - sd * 0.15 * R, y - 0.12 * R, x + sd * 0.12 * R, y, x - sd * 0.15 * R, y + 0.12 * R], null, lw, true); }
      else if (kind === "spiral") { c.beginPath(); for (let a = 0; a < 5 * PI; a += 0.25) { const r = 0.02 * R + a * 0.012 * R; c.lineTo(x + Math.cos(a + TT * 8 * sd) * r, y + Math.sin(a + TT * 8 * sd) * r); } stroke(lw * 0.7); }
      else if (kind === "angry") { E(x, y + 0.03 * R, 0.075 * R, 0.08 * R, INK, 0); }
      if (o.tears) { const k = (TT * 2.2 + (sd > 0 ? 0.5 : 0)) % 1; c.save(); c.globalAlpha = 1 - k; E(x + sd * 0.2 * R, y + 0.2 * R + k * 0.6 * R, 0.06 * R, 0.1 * R, "#7cc8ff", lw * 0.4); c.restore(); }
    }
    const brow = o.brow; if (brow != null) for (const sd of [-1, 1]) { const x = hx + sd * 0.34 * R, y = ey - 0.36 * R - (kind === "wide" ? 0.08 * R : 0); LN(x - sd * 0.16 * R, y + brow * 0.12 * R, x + sd * 0.16 * R, y - brow * 0.12 * R, lw * 1.1); }
    if (o.blush) { E(hx - 0.55 * R, hy + 0.25 * R, 0.14 * R, 0.08 * R, "rgba(255,120,140,0.5)", 0); E(hx + 0.55 * R, hy + 0.25 * R, 0.14 * R, 0.08 * R, "rgba(255,120,140,0.5)", 0); }
    const mx = hx + (o.mx || 0) * R + lk[0] * 0.04 * R, my = hy + 0.44 * R; const m = o.mouth || "line", k = o.mo == null ? 1 : o.mo;
    if (o.mustache) { PL([mx - 0.3 * R, my - 0.05 * R, mx - 0.05 * R, my - 0.2 * R, mx, my - 0.14 * R, mx + 0.05 * R, my - 0.2 * R, mx + 0.3 * R, my - 0.05 * R, mx + 0.1 * R, my - 0.1 * R, mx, my - 0.06 * R, mx - 0.1 * R, my - 0.1 * R], o.mustache, lw * 0.5); }
    if (m === "line") LN(mx - 0.12 * R, my, mx + 0.12 * R, my, lw);
    else if (m === "smile") { c.beginPath(); c.arc(mx, my - 0.14 * R, 0.18 * R, 0.2 * PI, 0.8 * PI); stroke(lw); }
    else if (m === "smirk") { c.beginPath(); c.moveTo(mx - 0.16 * R, my + 0.02 * R); c.quadraticCurveTo(mx + 0.04 * R, my + 0.07 * R, mx + 0.2 * R, my - 0.09 * R); stroke(lw); }
    else if (m === "frown") { c.beginPath(); c.arc(mx, my + 0.16 * R, 0.16 * R, 1.2 * PI, 1.8 * PI); stroke(lw); }
    else if (m === "o") E(mx, my, 0.08 * R * k, 0.1 * R * k, "#5a1a22", lw * 0.8);
    else if (m === "open" || m === "laugh") {
      const a = 0.22 * R * (0.7 + 0.3 * k), b = 0.36 * R * k;
      const path = () => { c.beginPath(); c.moveTo(mx - a, my - 0.05 * R); c.lineTo(mx + a, my - 0.05 * R); c.quadraticCurveTo(mx + a, my + b, mx, my + b); c.quadraticCurveTo(mx - a, my + b, mx - a, my - 0.05 * R); c.closePath(); };
      path(); fs("#5a1a22", 0); c.save(); path(); c.clip(); E(mx, my + b * 0.9, a * 0.65, b * 0.4, "#f27b8c", 0); if (m === "laugh") RT(mx - a, my - 0.05 * R, a * 2, 0.08 * R, "#fff", 0); c.restore(); path(); fs(null, lw * 0.8);
    } else if (m === "teeth") { RR(mx - 0.18 * R, my - 0.08 * R, 0.36 * R, 0.16 * R, 0.04 * R, "#fff", lw * 0.7); LN(mx - 0.18 * R, my, mx + 0.18 * R, my, lw * 0.5); for (const dx of [-0.09, 0, 0.09]) LN(mx + dx * R, my - 0.08 * R, mx + dx * R, my + 0.08 * R, lw * 0.4); }
    else if (m === "wavy") { c.beginPath(); for (let i = 0; i <= 6; i++) c.lineTo(mx - 0.18 * R + i * 0.06 * R, my + (i % 2 ? -0.04 : 0.04) * R); stroke(lw * 0.9); }
    else if (m === "grin") { c.beginPath(); c.moveTo(mx - 0.26 * R, my - 0.06 * R); c.quadraticCurveTo(mx, my + 0.38 * R, mx + 0.26 * R, my - 0.06 * R); c.closePath(); fs("#fff", lw * 0.8); LN(mx - 0.2 * R, my + 0.04 * R, mx + 0.2 * R, my + 0.04 * R, lw * 0.4); }
    if (o.tongue) { E(mx + 0.02 * R, my + 0.2 * R, 0.14 * R, 0.12 * R, "#f27b8c", lw * 0.7); }
  }
  function hairs(kind, hx, hy, R, lw, o) {
    if (!kind) return;
    if (kind === "nico") {
      c.beginPath(); c.arc(hx, hy, R * 1.01, PI * 1.03, PI * 1.97);
      const n = 7; for (let i = 0; i <= n; i++) { const x = hx + R * 0.97 - (i / n) * R * 1.94; c.lineTo(x, hy - (i % 2 ? 0.28 : 0.5) * R - Math.abs(i - n / 2) * 0.03 * R); }
      c.closePath(); fs(o.hc || "#7b4a2a", lw);
      PL([hx - 0.2 * R, hy - 0.95 * R, hx - 0.05 * R, hy - 1.25 * R, hx + 0.05 * R, hy - 0.97 * R, hx + 0.25 * R, hy - 1.2 * R, hx + 0.3 * R, hy - 0.92 * R], o.hc || "#7b4a2a", lw * 0.9, true);
      for (const [a0, a1] of [[-0.55, -0.15], [-0.05, 0.35], [0.4, 0.7]]) { c.beginPath(); c.moveTo(hx + a0 * R, hy - 0.85 * R); c.quadraticCurveTo(hx + (a0 + a1) * 0.5 * R, hy - 0.62 * R, hx + a1 * R, hy - 0.55 * R); stroke(lw * 0.55, "rgba(60,30,15,0.55)"); }
      c.beginPath(); c.ellipse(hx - 0.3 * R, hy - 0.8 * R, 0.3 * R, 0.08 * R, -0.3, 0, TAU); c.fillStyle = "rgba(255,220,180,0.35)"; c.fill();
    } else if (kind === "maxi") {
      E(hx - 0.1 * R, hy - 0.98 * R, 0.78 * R, 0.36 * R, "#17141f", lw, -0.12);
      c.beginPath(); c.arc(hx, hy, R * 1.01, PI * 1.05, PI * 1.95); c.quadraticCurveTo(hx + 0.5 * R, hy - 0.45 * R, hx, hy - 0.62 * R); c.quadraticCurveTo(hx - 0.5 * R, hy - 0.45 * R, hx - R * 0.97, hy - 0.26 * R); c.closePath(); fs("#17141f", lw);
      c.beginPath(); c.ellipse(hx - 0.2 * R, hy - 1.05 * R, 0.45 * R, 0.16 * R, -0.15, PI * 1.1, PI * 1.7); stroke(lw * 0.8, "rgba(255,255,255,0.55)");
    } else if (kind === "side") {
      c.beginPath(); c.arc(hx, hy, R * 1.01, PI * 1.02, PI * 1.98); c.quadraticCurveTo(hx + 0.2 * R, hy - 0.2 * R, hx - 0.4 * R, hy - 0.5 * R); c.quadraticCurveTo(hx - 0.8 * R, hy - 0.45 * R, hx - R, hy - 0.15 * R); c.closePath(); fs(o.hc || "#e8c25a", lw);
    } else if (kind === "bun") {
      C(hx, hy - 1.08 * R, 0.32 * R, o.hc || "#3a2418", lw); c.beginPath(); c.arc(hx, hy, R * 1.01, PI * 1.03, PI * 1.97); c.quadraticCurveTo(hx, hy - 0.5 * R, hx - R * 0.99, hy - 0.2 * R); c.closePath(); fs(o.hc || "#3a2418", lw);
    } else if (kind === "cap") {
      c.beginPath(); c.arc(hx, hy - 0.05 * R, R * 1.03, PI * 1.08, PI * 1.92); c.closePath(); fs("#1e2d55", lw);
      RR(hx - 0.98 * R, hy - 0.5 * R, 1.96 * R, 0.2 * R, 0.08 * R, "#141c38", lw * 0.8); E(hx, hy - 0.36 * R, 0.8 * R, 0.1 * R, "#0f142a", lw * 0.7); star(hx, hy - 0.78 * R, 0.17 * R, GOLD, lw * 0.5);
    } else if (kind === "chef") {
      RT(hx - 0.62 * R, hy - 1.35 * R, 1.24 * R, 0.62 * R, "#fff", lw); cloud(hx, hy - 1.55 * R, 0.42 * R, ["#fff", "#fff", "#e6eaf0"], lw);
      RT(hx - 0.62 * R, hy - 0.95 * R, 1.24 * R, 0.22 * R, "#fff", lw);
    } else if (kind === "curly") {
      for (let i = 0; i < 9; i++) { const a = PI * (1.05 + i * 0.1); C(hx + Math.cos(a) * R * 0.92, hy + Math.sin(a) * R * 0.92, 0.24 * R, o.hc || "#2a1a14", lw * 0.8); }
    }
  }
  // rata (compañera de cuarto)
  function rata(o) {
    const R = 60 * (o.s || 1), lw = Math.max(3, R * 0.09);
    c.save(); c.translate(o.x, o.y); if (o.rot) c.rotate(o.rot); if (o.flip) c.scale(-1, 1);
    const G = "#8f929e";
    c.beginPath(); c.moveTo(-0.8 * R, 0.35 * R); c.bezierCurveTo(-1.9 * R, 0.6 * R, -1.7 * R, -0.9 * R, -2.25 * R, -0.55 * R + Math.sin(TT * 4) * 0.1 * R); stroke(lw * 2.6); stroke(lw * 1.2, "#f0a3b0");
    E(0, 0, 0.98 * R, 0.78 * R, G, lw); E(0.18 * R, 0.2 * R, 0.55 * R, 0.45 * R, "#c2c5cf", 0);
    E(-0.45 * R, 0.72 * R, 0.22 * R, 0.1 * R, "#f0a3b0", lw * 0.6); E(0.5 * R, 0.72 * R, 0.22 * R, 0.1 * R, "#f0a3b0", lw * 0.6);
    const hx = 0.8 * R, hy = -0.78 * R + (o.bob || 0) * R;
    for (const [ex, ey] of [[0.32, -1.38], [1.2, -1.42]]) { C(ex * R, ey * R + (o.bob || 0) * R, 0.38 * R, G, lw); C(ex * R, ey * R + (o.bob || 0) * R, 0.24 * R, "#f4a8b6", 0); }
    E(hx, hy, 0.66 * R, 0.55 * R, G, lw); E(hx + 0.6 * R, hy + 0.1 * R, 0.36 * R, 0.26 * R, G, lw); E(hx + 0.32 * R, hy + 0.1 * R, 0.3 * R, 0.22 * R, G, 0);
    C(hx + 0.95 * R, hy + 0.06 * R, 0.1 * R, "#f07a8a", lw * 0.6);
    for (const k of [-1, 1]) LN(hx + 0.75 * R, hy + 0.15 * R, hx + 1.3 * R, hy + 0.15 * R + k * 0.15 * R, lw * 0.4);
    if (o.laugh) { for (const ex of [0.0, 0.32]) { c.beginPath(); c.arc(hx + ex * R, hy - 0.14 * R, 0.12 * R, 1.2 * PI, 1.8 * PI); stroke(lw * 0.8); }
      c.beginPath(); c.moveTo(hx + 0.35 * R, hy + 0.25 * R); c.quadraticCurveTo(hx + 0.6 * R, hy + 0.6 * R, hx + 0.85 * R, hy + 0.25 * R); c.closePath(); fs("#5a1a22", lw * 0.6); }
    else { if (o.shades) { RR(hx - 0.2 * R, hy - 0.3 * R, 0.68 * R, 0.24 * R, 0.08 * R, INK, 0); } else { C(hx, hy - 0.15 * R, 0.07 * R, INK, 0); C(hx + 0.32 * R, hy - 0.17 * R, 0.07 * R, INK, 0); }
      c.beginPath(); c.moveTo(hx + 0.42 * R, hy + 0.32 * R); c.quadraticCurveTo(hx + 0.6 * R, hy + 0.4 * R, hx + 0.78 * R, hy + 0.26 * R); stroke(lw * 0.7); }
    c.beginPath(); c.ellipse(0.55 * R, -0.25 * R, 0.4 * R, 0.25 * R, 0.3, 0.1 * PI, 0.9 * PI); stroke(0.1 * R + lw, INK); stroke(0.1 * R, GOLD);
    if (o.phone) { c.save(); c.translate(0.2 * R, 0.0); c.rotate(-0.25); RR(-0.25 * R, -0.42 * R, 0.5 * R, 0.84 * R, 0.08 * R, "#22222b", lw * 0.7); RR(-0.19 * R, -0.35 * R, 0.38 * R, 0.68 * R, 0.05 * R, "#68c4ff", 0); c.restore(); C(0.0, 0.1 * R, 0.13 * R, G, lw * 0.6); C(0.42 * R, 0.0, 0.13 * R, G, lw * 0.6); }
    c.restore();
  }

  // ---------- teléfono ----------
  function phoneUI(kind, cx, cy, sc, u) {
    const pw = 640 * sc, ph = 1180 * sc;
    c.save(); c.translate(cx, cy); c.rotate(-0.03);
    RR(-pw / 2, -ph / 2, pw, ph, 80 * sc, "#1d1d26", 12 * sc); RR(-pw / 2 + 26 * sc, -ph / 2 + 26 * sc, pw - 52 * sc, ph - 52 * sc, 58 * sc, kind === "msg" ? "#0f1422" : "#fafafa", 0);
    RR(-70 * sc, -ph / 2 + 40 * sc, 140 * sc, 34 * sc, 17 * sc, "#1d1d26", 0);
    TX("7:42", -pw / 2 + 110 * sc, -ph / 2 + 60 * sc, 34 * sc, kind === "msg" ? "#fff" : INK, { w: 700 });
    if (kind === "rata" || kind === "nico") {
      C(0, -250 * sc, 140 * sc, kind === "rata" ? "#cfd7ea" : "#ffd9a0", 9 * sc);
      if (kind === "rata") rata({ x: -40 * sc, y: -190 * sc, s: 1.25 * sc, shades: true }); else guy({ x: 0, y: -60 * sc, s: 0.95 * sc, body: "#f2a516", hair: "nico", hood: true, eyes: "dot", mouth: "frown", legL: 0, noBlink: true });
      c.save(); c.beginPath(); c.arc(0, -250 * sc, 140 * sc, 0, TAU); c.restore();
      TX(kind === "rata" ? "@la_rata" : "@nico", 0, -50 * sc, 58 * sc, INK);
      const n = kind === "rata" ? Math.round(2300 * eo(0, 0.6, u)) : 0;
      TX(n.toLocaleString("en-US"), 0, 120 * sc, 190 * sc, kind === "rata" ? "#22b35e" : "#e8383d", { st: 14 * sc });
      TX("seguidores", 0, 260 * sc, 62 * sc, "#555", { w: 800 });
      RR(-200 * sc, 340 * sc, 400 * sc, 90 * sc, 45 * sc, kind === "rata" ? "#e8383d" : "#cfcfd6", 0); TX(kind === "rata" ? "Siguiendo ✓" : "Seguir", 0, 386 * sc, 40 * sc, "#fff");
    } else {
      RT(-pw / 2 + 26 * sc, -ph / 2 + 110 * sc, pw - 52 * sc, 150 * sc, "#1b2236", 0);
      C(-pw / 2 + 120 * sc, -ph / 2 + 185 * sc, 52 * sc, GOLD, 6 * sc); PL([-pw / 2 + 92 * sc, -ph / 2 + 200 * sc, -pw / 2 + 98 * sc, -ph / 2 + 168 * sc, -pw / 2 + 110 * sc, -ph / 2 + 185 * sc, -pw / 2 + 120 * sc, -ph / 2 + 162 * sc, -pw / 2 + 130 * sc, -ph / 2 + 185 * sc, -pw / 2 + 142 * sc, -ph / 2 + 168 * sc, -pw / 2 + 148 * sc, -ph / 2 + 200 * sc], INK, 0);
      TX("Máximo", -pw / 2 + 200 * sc, -ph / 2 + 165 * sc, 46 * sc, "#fff", { al: "left" }); TX("piso 10,000", -pw / 2 + 200 * sc, -ph / 2 + 212 * sc, 32 * sc, "#9aa6c0", { al: "left", w: 600 });
      const ap = eo(0, 0.25, u); c.save(); c.globalAlpha = ap; c.translate(0, (1 - ap) * 40 * sc);
      RR(-pw / 2 + 60 * sc, -200 * sc, pw - 150 * sc, 300 * sc, 40 * sc, "#2a3350", 0);
      const words = ["Saludos", "desde", "las", "nubes,", "ratita"]; const shown = Math.floor(clamp((u - 0.15) / 0.22, 0, 5));
      let line1 = words.slice(0, Math.min(shown, 2)).join(" "), line2 = words.slice(2, Math.min(shown, 4)).join(" ");
      TX(line1, -pw / 2 + 100 * sc, -120 * sc, 54 * sc, "#fff", { al: "left", w: 800 }); TX(line2, -pw / 2 + 100 * sc, -50 * sc, 54 * sc, "#fff", { al: "left", w: 800 });
      if (shown >= 5) TX("ratita 🐀", -pw / 2 + 100 * sc, 22 * sc, 58 * sc, "#ffd23f", { al: "left", w: 900 });
      c.restore();
    }
    c.restore();
  }
  // manos de palito sujetando el teléfono
  function phoneHands(cx, cy, sc) { for (const sd of [-1, 1]) { C(cx + sd * 330 * sc, cy + 330 * sc, 52 * sc, INK, 0); } }

  // ---------- precomputados ----------
  const STARS = []; for (let i = 0; i < 90; i++) STARS.push([rnd() * 1400 - 160, rnd() * 1100 - 300, 1.5 + rnd() * 3.5, rnd() * 6]);
  const DROPS = []; for (let i = 0; i < 46; i++) DROPS.push([rnd(), rnd(), 0.6 + rnd() * 0.8]);
  const MOL_A = []; for (let i = 0; i < 70; i++) MOL_A.push([rnd(), rnd(), rnd() * 6, 0.6 + rnd()]);
  const MOL_B = MOL_A.slice(0, 7);
  const DUST = []; for (let i = 0; i < 34; i++) DUST.push([rnd(), rnd(), 1.6 + rnd() * 2.8, rnd()]);
  const BUBS = []; for (let i = 0; i < 22; i++) BUBS.push([rnd() * 2 - 1, rnd(), 0.4 + rnd() * 0.8, rnd()]);
  const grain = document.createElement("canvas"); grain.width = 540; grain.height = 960;
  { const g = grain.getContext("2d"); const im = g.createImageData(540, 960); for (let i = 0; i < im.data.length; i += 4) { const v = 128 + (rnd() - 0.5) * 80; im.data[i] = im.data[i + 1] = im.data[i + 2] = v; im.data[i + 3] = 255; } g.putImageData(im, 0, 0); }

  // ================== ESCENARIOS ==================
  // torre vista desde abajo (contrapicado)
  const TB = 1920, TTop = -2700, TBW = 1000, TTW = 110, TCX = 540, TH_ = TB - TTop, Q = 0.955;
  const tX = (y, s) => TCX + s * mix(TBW / 2, TTW / 2, (TB - y) / TH_);
  const rowY = (k) => TB - TH_ * (1 - Math.pow(Q, k));
  function towerLow(t, o) {
    o = o || {};
    sky(["#2a63c4", "#6aa6e6", "#bcd9ef", "#f7d6ae"], -2800, 1900); c.fillStyle = RG(980, -1100, 40, 900, ["rgba(255,246,210,0.95)", "rgba(255,226,170,0.35)", "rgba(255,220,160,0)"]); c.fillRect(-1000, -2600, 3200, 3600); C(980, -1100, 110, "#fff6d6", 0);
    for (let i = 0; i < 6; i++) { const bx = -120 + i * 70 + ((t * 40) % 300), by = -500 - (i % 3) * 40; c.beginPath(); c.moveTo(bx - 18, by); c.quadraticCurveTo(bx - 9, by - 10, bx, by); c.quadraticCurveTo(bx + 9, by - 10, bx + 18, by); stroke(4, "#3a3040"); }
    for (const [x, y, s, sp] of [[-180, -1500, 260, 14], [880, -1900, 220, 10], [120, -2300, 190, 16], [1150, -900, 300, 12], [-300, -300, 280, 9], [960, 200, 240, 11]]) cloud(x + ((t * sp) % 400) - 200, y, s, null, 5);
    RT(-3000, TB - 4, 7000, 900, '#8a8f99', 7); RT(-3000, TB + 60, 7000, 900, '#5b606b', 0); for (let i = 0; i < 30; i++) RT(-3000 + i * 260, TB + 150, 140, 16, '#f2f2f2', 0);
    const dp = (y) => mix(170, 18, (TB - y) / TH_);
    PL([tX(TB, 1), TB, tX(TB, 1) + dp(TB), TB - 60, tX(TTop, 1) + dp(TTop), TTop - 8, tX(TTop, 1), TTop], "#3c6596", 7);
    PL([tX(TB, -1), TB, tX(TB, 1), TB, tX(TTop, 1), TTop, tX(TTop, -1), TTop], LG(TCX - 500, 0, TCX + 500, 0, ["#e8f1fa", "#c9dcef"]), 7);
    const cols = 9;
    for (let k = 0; k < 78; k++) {
      const y0 = rowY(k + 0.18), y1 = rowY(k + 0.86); if (y1 > 2200 || y0 < -3000) continue;
      for (let j = 0; j < cols; j++) {
        const u0 = (j + 0.14) / cols, u1 = (j + 0.86) / cols;
        const xa = (y, u) => mix(tX(y, -1), tX(y, 1), u);
        const broken = o.broken && k === 0 && j === 2;
        PL([xa(y0, u0), y0, xa(y0, u1), y0, xa(y1, u1), y1, xa(y1, u0), y1], broken ? "#2a2018" : (j + k) % 5 === 0 ? "#4f86c4" : "#3a6fae", Math.max(1.5, 4 * Math.pow(Q, k)));
        if (!broken && k < 30) { c.save(); c.globalAlpha = 0.35; PL([xa(y0, u0 + 0.1), y0, xa(y0, u0 + 0.25), y0, xa(y1, u0 + 0.12), y1, xa(y1, u0 - 0.03), y1], "#cfe6ff", 0); c.restore(); }
      }
      for (let j = 0; j < 3; j++) { const ua = (j + 0.2) / 3, ub = (j + 0.8) / 3; const sa = (y, u) => tX(y, 1) + dp(y) * u; PL([sa(y0, ua), y0 - 60 * Math.pow(Q, k) * ua * 0, sa(y0, ub), y0, sa(y1, ub), y1, sa(y1, ua), y1], "#24466f", Math.max(1.2, 3 * Math.pow(Q, k))); }
    }
    // corona dorada arriba
    const yt = TTop; RT(tX(yt, -1) - 14, yt - 40, TTW + 28, 40, GOLD, 4); c.beginPath(); c.arc(TCX, yt - 40, TTW * 0.5, PI, TAU); fs("rgba(190,230,255,0.85)", 4); LN(TCX, yt - 95, TCX, yt - 170, 4);
    sparkle(TCX + 30, yt - 70, 40 + 25 * Math.sin(t * 5), 0.9);
    if (o.broken) { // ventana del piso 1 rota con Nico asomado
      const y0 = rowY(0.18), y1 = rowY(0.86), xa = (y, u) => mix(tX(y, -1), tX(y, 1), u); const x0 = xa(y1, 2.14 / 9), x1 = xa(y1, 2.86 / 9);
      c.save(); c.beginPath(); c.rect(x0, y0 + 0, x1 - x0, y1 - y0); c.clip();
      RT(x0, y1, x1 - x0, y0 - y1, "#3b3024", 0);
      guy({ x: (x0 + x1) / 2 + 6, y: y0 + 125, s: 0.6, body: "#f2a516", hair: "nico", hood: true, eyes: "lid", lid: 0.02, mouth: "frown", look: [0, -1], brow: -0.6, ph: 1 });
      c.restore(); PL([x0 + 70, y1, x0 + 90, y1 + 40, x0 + 75, y1 + 70, x0 + 110, y1 + 95], null, 3, true); RT(x0, y1, x1 - x0, y0 - y1, null, 4);
      c.save(); c.translate((x0 + x1) / 2, y0 + 26); c.rotate(-0.05); RT(-34, -14, 68, 28, "#c29a62", 3); TX("PISO 1", 0, 1, 14, INK); c.restore();
    }
  }
  // cuarto del piso 1
  const flick = (t) => !((t * 2.7) % 1 < 0.1 || (t * 4.3 + 0.3) % 1 < 0.06 || (t * 1.3 + 0.7) % 1 < 0.05);
  function room(t, o) {
    o = o || {};
    c.fillStyle = LG(0, 0, 0, 1500, ["#c99558", "#a5703f"]); c.fillRect(-800, -600, 2700, 2200);
    for (let x = -800; x < 1900; x += 72) RT(x, -600, 30, 2100, "rgba(90,45,15,0.12)", 0);
    E(830, 320, 170, 95, "rgba(95,75,30,0.2)", 0); E(140, 1080, 120, 210, "rgba(95,75,30,0.17)", 0); E(990, 1180, 90, 60, "rgba(80,50,20,0.22)", 0);
    PL([900, 120, 870, 230, 915, 310, 880, 400, 925, 500, 905, 560], null, 4, true); PL([60, 600, 120, 660, 100, 740, 160, 800], null, 4, true);
    RT(-800, -600, 2700, 720, "#8a5a32", 0); for (let x = -800; x < 1900; x += 180) RT(x, -600, 8, 720, "rgba(0,0,0,0.12)", 0); LN(-800, 120, 1900, 120, 7);
    RT(-800, 1460, 2700, 700, LG(0, 1460, 0, 2000, ["#7a4a2c", "#4e2e1c"]), 0); for (let k = 0; k < 7; k++) LN(-800, 1460 + k * 75, 1900, 1460 + k * 75, 3, "rgba(0,0,0,0.25)");
    for (let k = 0; k < 7; k++) for (let j = 0; j < 9; j++) LN(-700 + j * 320 + (k % 2) * 160, 1460 + k * 75, -700 + j * 320 + (k % 2) * 160, 1535 + k * 75, 3, "rgba(0,0,0,0.25)");
    RT(-800, 1428, 2700, 34, "#6e4426", 6);
    // ventanita con barrotes
    RR(140, 300, 260, 180, 8, LG(0, 300, 0, 480, ["#8fcaf8", "#d8f0ff"]), 7); for (const x of [205, 270, 335]) LN(x, 300, x, 480, 8, "#5a5a5a"); RT(128, 478, 284, 22, "#6a5a40", 5);
    if (o.sun) { c.save(); c.globalAlpha = 0.18 * o.sun; PL([140, 480, 400, 480, 760, 1460, 180, 1460], "#fff6c0", 0); c.restore(); }
    // letrero PISO 1
    c.save(); c.translate(720, 760); c.rotate(-0.07); RT(-120, -72, 240, 144, "#f3ecd6", 6); TX("PISO", 0, -26, 40, INK); TX("1", 0, 30, 66, "#d23a3a"); RT(-140, -90, 70, 26, "rgba(255,238,160,0.85)", 0); RT(80, -90, 70, 26, "rgba(255,238,160,0.85)", 0); c.restore();
    // foco
    const on = o.on == null ? flick(t) : o.on;
    LN(560, 120, 560, 560, 5); RR(538, 552, 44, 44, 8, "#3b3b3b", 5);
    if (on) { c.fillStyle = RG(560, 640, 20, 420, ["rgba(255,240,170,0.55)", "rgba(255,240,170,0)"]); c.fillRect(140, 220, 840, 840); }
    C(560, 640, 48, on ? "#fff4a8" : "#cfccb8", 6); LN(548, 622, 556, 655, 3, "#8a7a3a"); LN(572, 622, 564, 655, 3, "#8a7a3a");
    // colchón
    if (o.bed !== false) { RR(220, 1330, 660, 140, 34, "#e8dcc0", 7); for (let k = 0; k < 6; k++) LN(270 + k * 110, 1340, 270 + k * 110, 1462, 4, "rgba(150,110,70,0.3)"); E(720, 1400, 70, 30, "rgba(140,100,50,0.3)", 0); RR(240, 1288, 190, 74, 30, "#f6f1e4", 6); }
    // cubeta y gotera
    PL([930, 1390, 1050, 1390, 1032, 1500, 948, 1500], "#4f81c8", 6); E(990, 1390, 60, 15, "#2e5288", 6);
    const dk = (t * 1.25) % 1; E(990, mix(130, 1380, dk * dk), 9, 14, "#8fd0ff", 3);
    return on;
  }
  function darken(on, k) { screen(); if (!on) { c.fillStyle = "rgba(14,18,38," + (k || 0.58) + ")"; c.fillRect(0, 0, WD, HT); } }
  function shower(t) {
    c.fillStyle = "#d4e6ec"; c.fillRect(-600, -600, 2400, 2400); for (let x = -600; x < 1800; x += 96) LN(x, -600, x, 1800, 4, "#9db8c2"); for (let y = -600; y < 1800; y += 96) LN(-600, y, 1800, y, 4, "#9db8c2");
    RT(-600, 1000, 2400, 1000, "rgba(90,130,140,0.25)", 0); for (let i = 0; i < 14; i++) C(80 + i * 73 % 900, 1100 + (i * 131) % 600, 8 + (i % 3) * 5, "rgba(40,70,50,0.35)", 0);
    RT(-600, 1600, 2400, 600, "#b7ccd3", 6); E(540, 1690, 60, 16, "#6b7f87", 5);
    LN(900, -100, 900, 330, 18); LN(900, 330, 640, 380, 18); LN(900, -100, 900, 330, 10, "#c5ced6"); LN(900, 330, 640, 380, 10, "#c5ced6");
    PL([560, 360, 700, 360, 680, 410, 580, 410], "#c5ced6", 7); for (let i = 0; i < 4; i++) PL([590 + i * 28, 410, 604 + i * 28, 410, 597 + i * 28, 455 + (i % 2) * 25], "#e8f8ff", 3);
    c.save(); c.beginPath(); c.rect(-600, 410, 2400, 1300); c.clip();
    for (const [a, b, sp] of DROPS) { const y = 410 + ((t * 1.6 * sp + b) % 1) * 1300, x = 560 + a * 160 + (y - 410) * (a - 0.5) * 0.35; LN(x, y, x + (a - 0.5) * 8, y + 46, 7, "#5bb3ee"); }
    c.restore();
  }
  // vestíbulo con el elevador de vidrio
  function lobby(t, cabY, o) {
    o = o || {};
    c.fillStyle = LG(0, -400, 0, 1500, ["#6a1826", "#8f2a3a"]); c.fillRect(-900, -8000, 2900, 9500);
    for (let x = -700; x < 1900; x += 330) { RT(x, -8000, 46, 9500, LG(x, 0, x + 46, 0, ["#f6d36b", "#b98820"]), 5); }
    RT(-900, 1180, 2900, 30, GOLD, 5);
    for (let k = 0; k < 8; k++) for (let j = 0; j < 20; j++) RT(-900 + j * 150, 1500 + k * 120, 150, 120, (j + k) % 2 ? "#f3efe6" : "#3a3440", 0); LN(-900, 1500, 2000, 1500, 7);
    // tubo de vidrio
    RT(360, -9000, 480, 10500, "rgba(170,220,255,0.18)", 0);
    // cabina
    const cy = cabY; E(600, cy - 600, 225, 34, "#e8bf4a", 7);
    if (o.inside) o.inside(cy);
    E(600, cy, 225, 36, "#e8bf4a", 7); RT(375, cy, 450, 18, GOLD2, 0);
    c.save(); c.globalAlpha = 0.22; RT(380, cy - 600, 440, 600, "#bfe6ff", 0); c.restore();
    c.save(); c.globalAlpha = 0.5; PL([420, cy - 560, 470, cy - 560, 430, cy - 40, 380, cy - 40], "#fff", 0); c.restore();
    for (const x of [372, 828]) LN(x, -9000, x, 1500, 14, GOLD2); for (const x of [372, 828]) LN(x, -9000, x, 1500, 6, "#ffd96a");
    if (o.panel) o.panel();
    // cuerda VIP
    if (o.rope !== false) { for (const x of [150, 330]) { RT(x - 12, 1330, 24, 190, GOLD, 5); C(x, 1325, 18, GOLD, 5); } c.beginPath(); c.moveTo(150, 1360); c.quadraticCurveTo(240, 1430, 330, 1360); stroke(26); stroke(16, "#c0283a");
      tagBox("VIP · +1,000 seguidores", 250, 1250, 28, "#fff", INK, { rot: -0.04 }); }
  }
  function rich(i, x, y, s, look, extra) {
    const P = [{ body: "#1f1f28", suit: true, tie: "#c0304a", hair: "side", hc: "#e3c15a" }, { body: "#d13a7a", chain: true, hair: "bun", hc: "#2a1a14" }, { body: "#2d9a72", suit: true, tie: "#f2c230", hair: "curly" }][i];
    return guy(Object.assign({ x: x, y: y, s: s, shades: true, mouth: "smirk", eyes: "dot", look: look || [0, 0], ph: i * 0.7, arms: [[0.15, 0.1], [0.15, 0.1]] }, P, extra || {}));
  }
  // escaleras
  const stairY = (x) => 1800 - Math.floor(clamp((x + 100) / 90, 0, 60)) * 62;
  function stairs(t) {
    c.fillStyle = LG(0, -2000, 0, 1900, ["#b98a5c", "#d9b689"]); c.fillRect(-1200, -4000, 6000, 7000);
    for (let y = -3000; y < 2000; y += 260) LN(-1200, y, 5000, y, 3, "rgba(0,0,0,0.08)");
    const pts = [-1200, 1900]; for (let i = 0; i < 60; i++) { const x = -100 + i * 90, y = 1800 - i * 62; pts.push(x, y + 62, x, y); pts.push(x + 90, y); }
    pts.push(5400, 1900); PL(pts.concat([5400, 4000, -1200, 4000]), "#9a6f48", 7);
    for (let i = 0; i < 60; i++) { const x = -100 + i * 90, y = 1800 - i * 62; RT(x, y, 90, 12, "#c09466", 0); }
    c.save(); c.globalAlpha = 0.16; PL([-400, -2000, 300, -2000, 1600, 1900, 400, 1900], "#fff3c8", 0); c.restore();
    c.beginPath(); for (let i = 0; i < 61; i++) c.lineTo(-100 + i * 90, 1800 - i * 62 - 330); stroke(14); for (let i = 0; i < 60; i += 3) LN(-55 + i * 90, 1800 - i * 62, -55 + i * 90, 1800 - i * 62 - 300, 7);
    tagBox("PISO 2", 900, 1000, 56, "#fff", INK, { rot: -0.03 }); tagBox("PISO 3", 1900, 330, 56, "#fff", INK, { rot: 0.03 });
    tagBox("⛔ SOLO CON SEGUIDORES", 2000, -180, 40, "#e8383d", "#fff");
  }
  // torre de lado (infografías)
  function sideTower(x, wd, yBot, yTop, z) {
    RT(x - wd / 2, yTop, wd, yBot - yTop, LG(x - wd / 2, 0, x + wd / 2, 0, ["#d6e6f5", "#b5cde6"]), 6 / z);
    const fh = wd * 0.16; const vy0 = Math.max(yTop, -1e9), n = Math.floor((yBot - yTop) / fh);
    if (fh * z > 5) { const top = (TT_CAM.y - 1100 / z), bot = TT_CAM.y + 1100 / z; for (let k = Math.max(0, Math.floor((yBot - bot) / fh)); k < Math.min(n, Math.ceil((yBot - top) / fh)); k++) { const y = yBot - (k + 1) * fh; for (let j = 0; j < 4; j++) RT(x - wd / 2 + wd * (0.06 + j * 0.235), y + fh * 0.2, wd * 0.17, fh * 0.6, "#3c70ad", 2 / z); } }
    else { c.save(); c.globalAlpha = 0.5; for (let j = 0; j < 4; j++) RT(x - wd / 2 + wd * (0.06 + j * 0.235), yTop, wd * 0.17, yBot - yTop, "#5d8cc2", 0); c.restore(); }
  }
  const TT_CAM = { y: 0 };
  function ground(y, z) { RT(-30000, y, 60000, 40000, "#7cc36a", 6 / z); RT(-30000, y + 25 / z, 60000, 40000, "#62a958", 0); }
  function houses(y, z, n, x0) { for (let i = 0; i < n; i++) { const x = x0 + i * 140, h = 70 + (i * 37) % 60; RT(x, y - h, 100, h, ["#f2d29b", "#e9a68c", "#bcd6f0", "#f4e7c9"][i % 4], 5 / z); PL([x - 10, y - h, x + 50, y - h - 45, x + 110, y - h], ["#c94f3a", "#7a5a9a", "#3a7ac9", "#c9843a"][i % 4], 5 / z); } }
  function eiffel(x, y, h, z) {
    const lw = 6 / z, col = "#9a6a42";
    PL([x - h * 0.28, y, x - h * 0.05, y - h * 0.62, x + h * 0.05, y - h * 0.62, x + h * 0.28, y, x + h * 0.17, y, x + h * 0.03, y - h * 0.3, x - h * 0.03, y - h * 0.3, x - h * 0.17, y], col, lw);
    c.beginPath(); c.arc(x, y, h * 0.1, PI, TAU); fs("#bfe3ff", lw);
    RT(x - h * 0.16, y - h * 0.3, h * 0.32, h * 0.035, col, lw); RT(x - h * 0.09, y - h * 0.62, h * 0.18, h * 0.03, col, lw);
    PL([x - h * 0.05, y - h * 0.62, x, y - h, x + h * 0.05, y - h * 0.62], col, lw);
    c.save(); c.globalAlpha = 0.5; for (let k = 1; k < 9; k++) LN(x - h * 0.26 + k * 0.004 * h, y - k * h * 0.07, x + h * 0.26 - k * 0.004 * h, y - k * h * 0.07, 2 / z, "#5a3a22"); c.restore();
  }
  function mountains(y, z, peakX, peakH) {
    const m = (x, h, wdt, col) => { PL([x - wdt, y, x, y - h, x + wdt, y], col, 6 / z); PL([x - wdt * 0.28, y - h * 0.72, x, y - h, x + wdt * 0.28, y - h * 0.72, x + wdt * 0.1, y - h * 0.66, x, y - h * 0.75, x - wdt * 0.12, y - h * 0.66], "#fff", 5 / z); };
    m(peakX - peakH * 0.9, peakH * 0.65, peakH * 0.8, "#8c8796"); m(peakX + peakH * 0.95, peakH * 0.72, peakH * 0.85, "#7b7686"); m(peakX, peakH, peakH * 0.95, "#9a95a5");
  }
  // penthouse (piso 10,000)
  function pentBG(t, o) {
    o = o || {};
    sky(["#0f1640", "#26357a", "#5b56a0", "#e98fb0"], -300, 1250);
    for (const [x, y, r, p] of STARS) if (y < 900) { c.save(); c.globalAlpha = 0.5 + 0.5 * Math.sin(t * 2 + p); C(x, y, r, "#fff", 0); c.restore(); }
    for (let i = 0; i < 9; i++) cloud(-200 + i * 190 + ((t * 8) % 190), 1180 + (i % 2) * 40, 150, ["#ffd9e8", "#f6b6cc", "#c890b8"], 0);
    RT(-800, -800, 2700, 130, "#e9e2d4", 6);
    for (const x of [-180, 180, 540, 900, 1260]) { RT(x - 14, -700, 28, 2100, LG(x - 14, 0, x + 14, 0, ["#ffe08a", "#b88a1e"]), 5); }
    RT(-800, 1330, 2700, 800, LG(0, 1330, 0, 1920, ["#f6f2ea", "#d8d0c2"]), 0); LN(-800, 1330, 1900, 1330, 8);
    c.save(); c.globalAlpha = 0.25; for (let k = 0; k < 6; k++) { c.beginPath(); c.moveTo(-200 + k * 260, 1340); c.quadraticCurveTo(-120 + k * 260, 1600, 40 + k * 260, 1920); stroke(3, "#9a9080"); } c.restore();
  }
  function maxi(o) { return guy(Object.assign({ body: "#fbf7ee", hair: "maxi", robe: true, shades: true, mouth: "smirk", eyes: "dot", pants: null, shoe: "#e7d5ae", ph: 2.1, legs: [-0.09, 0.09] }, o)); }
  function nico(o) { return guy(Object.assign({ body: "#e8842c", vstripes: "rgba(150,60,10,0.30)", hair: "nico", hood: true, hoodie: true, pants: "#3a3550", ph: 0.4 }, o)); }
  function board(t) { c.fillStyle = LG(0, 0, 0, 1920, ["#1b2448", "#141a35"]); c.fillRect(-2000, -2000, 5000, 6000); for (let x = -1000; x < 2200; x += 90) LN(x, -2000, x, 4000, 2, "rgba(255,255,255,0.05)"); for (let y = -2000; y < 4000; y += 90) LN(-1000, y, 2200, y, 2, "rgba(255,255,255,0.05)"); }

  // ================== TOMAS ==================
  const Lk = (t0, t1, t) => eio(t0, t1, t);
  const SH = [
    // 0. gancho: la torre que se pierde en las nubes
    [0, (t, u) => { cam(540, mix(-300, -650, Lk(0, TU0, t)), mix(0.43, 0.47, u / 1.2)); TT_CAM.y = 0; towerLow(t); }],
    // tu piso depende… sube hasta la corona
    [TU0, (t, u) => { const k = Lk(TU0, NICO0 - 0.2, t); cam(540, mix(-650, -2640, k), mix(0.47, 2.2, k * k)); towerLow(t);
      if (k > 0.85) { screen(); tagBox("PISO 10,000", 540, 520, 70, GOLD, INK, { k: pop(NICO0 - 0.6, t) }); } }],
    // …y Nico vive en el peor: bajada rápida a la ventana rota
    [NICO0, (t, u) => { const k = eio(NICO0, NICO0 + 0.55, t); const y = mix(-2640, rowY(0.5) - 95, k); const z = mix(2.2, 3.1, eo(NICO0 + 0.4, PISO1, t));
      cam(mix(540, mix(tX(rowY(0.5), -1), tX(rowY(0.5), 1), 2.5 / 9), k), y, k < 1 ? mix(0.6, 2.2, Math.abs(k - 0.5) * 2) * (k > 0.5 ? 1 : 0.8) : z); towerLow(t, { broken: true });
      if (k < 0.95 && k > 0.05) { screen(); c.fillStyle = "rgba(255,255,255,0.35)"; for (let i = 0; i < 12; i++) c.fillRect((i * 97) % 1080, 0, 10, 1920); } }],
    // el piso uno: Nico sentado en el colchón
    [PISO1, (t, u) => { cam(560, mix(1180, 1250, u / 1.2), mix(1.4, 1.55, u / 1.4)); const on = room(t, { on: true });
      nico({ x: 560, y: 1430, s: 1.2, legL: 0.45, legs: [-0.9, 0.9], eyes: "lid", lid: 0.0, mouth: "frown", brow: -0.5, arms: [[0.35, -0.1], [0.35, -0.1]], look: [0, 0.5] }); }],
    // regadera solo echa agua fría
    [S[1] - 0.05, (t, u) => { cam(560, 1000, mix(1.05, 1.15, u / 2)); shower(t); const sh = Math.sin(t * 70) * 6;
      nico({ x: 560 + sh, y: 1700, s: 1.45, eyes: "wide", mouth: "teeth", brow: -0.7, tint: "rgba(120,190,255,0.35)", arms: [[0.5, -2.2], [0.5, -2.2]], sweat: (u * 2) % 1, still: true, noBlink: true, body: "#f2a516" });
      screen(); tagBox("AGUA FRÍA", 540, 360, 60, "#7cc8ff", INK, { k: pop(S[1] + 0.3, t), rot: -0.05 }); }],
    // el foco parpadea toda la noche
    [FOCO - 0.05, (t, u) => { cam(560, 600, 2.4, 2); const on = room(t); screen(); if (on) { TX("bzzz", 760, 600, 70, "#fff", { st: 12, w: 900 }); } darken(on, 0.5); }],
    [FOCO + 0.9, (t, u) => { cam(560, 1050, 1.25); const on = room(t);
      nico({ x: 560, y: 1430, s: 1.15, legL: 0.45, legs: [-0.9, 0.9], eyes: "lid", lid: 0.03, bags: true, mouth: "line", arms: [[0.2, 0], [0.2, 0]], look: [0.4, -1], noBlink: true });
      RR(300, 1330, 520, 150, 40, "#6e8fc9", 7); darken(on, 0.55); }],
    // …y su compañero de cuarto es una rata
    [S[1] + 3.6, (t, u) => { cam(mix(600, 690, Lk(S[1] + 3.6, RATA, t)), 1180, mix(1.25, 1.55, u / 1.6)); const on = room(t, { on: true });
      nico({ x: 470, y: 1430, s: 1.1, legL: 0.45, legs: [-0.9, 0.9], eyes: "big", mouth: "line", look: [1, 0], arms: [[0.2, 0], [0.2, 0]], noBlink: true });
      RR(300, 1330, 520, 150, 40, "#6e8fc9", 7);
      const pk = pop(RATA - 0.25, t); if (pk > 0) rata({ x: 760, y: 1310 + (1 - pk) * 120, s: 1.2, phone: true, shades: true }); }],
    // la rata con su celular
    [RATA + 0.15, (t, u) => { cam(760, 1230, mix(2.3, 2.5, u)); room(t, { on: true }); RR(240, 1288, 190, 74, 30, "#f6f1e4", 6); rata({ x: 760, y: 1310, s: 1.2, phone: true, shades: true, bob: Math.sin(t * 6) * 0.03 });
      screen(); tagBox("2,300 seguidores", 540, 470, 58, "#3ddc84", INK, { k: pop(SEG1 - 0.35, t), rot: 0.04 }); }],
    // tiene más seguidores que él
    [SEG1 + 0.45, (t, u) => { const half = (S[2] - (SEG1 + 0.45)) * 0.48; const k = eio(half - 0.15, half + 0.15, u);
      c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = LG(0, 0, 0, 1920, ["#2b2f45", "#151827"]); c.fillRect(0, 0, WD, HT);
      cam(540 + k * 1100, 960, 1); phoneUI("rata", 540, 760, 0.95, u); phoneHands(540, 760, 0.95); phoneUI("nico", 1640, 760, 0.95, u - half); phoneHands(1640, 760, 0.95); }],
    // cada mañana ve pasar el elevador de vidrio
    [S[2] - 0.05, (t, u) => { cam(560, 1180, mix(1.0, 1.08, u / 2.5)); lobby(t, 1500, { inside: (cy) => { rich(0, 470, cy, 0.95); rich(1, 600, cy, 0.95); rich(2, 730, cy, 0.95); } });
      nico({ x: 190, y: 1760, s: 0.95, eyes: "big", mouth: "line", look: [1, -0.6], arms: [[0.3, 0.2], [0.6, 1.7]], hold: (H, R) => { const [x, y] = H[1]; RR(x - 0.15 * R, y - 0.35 * R, 0.3 * R, 0.34 * R, 0.05 * R, "#f4f4f4", 5); TX("☕", x, y - 0.18 * R, 0.2 * R, INK); } }); }],
    // hacia arriba, lleno de gente que ni lo voltea a ver
    [ARRIBA2, (t, u) => { const up = eio(ARRIBA2, S[3] - 0.1, t); const cy = 1500 - up * 1400; cam(600, cy - 330, 1.45); lobby(t, cy, { rope: false, inside: (y) => { const turn = sm(VOLTEA - 0.2, VOLTEA + 0.1, t);
        rich(0, 470, y, 0.95, [-turn, -0.5], { brow: turn * 0.4, rot: -0.04 * turn }); rich(1, 600, y, 0.95, [-turn, -0.6], { mouth: turn > 0.5 ? "frown" : "smirk" }); rich(2, 730, y, 0.95, [-turn, -0.5], { brow: turn * 0.4 }); } });
      screen(); if (t > VOLTEA - 0.1) TX("¡hmph!", 760, 560, 70, "#fff", { st: 12 }); }],
    // intentó subir por las escaleras
    [S[3] - 0.05, (t, u) => { const k = lin(S[3] - 0.05, GUARD - 0.1, t); const x = mix(150, 1700, eio(0, 1, k)); const y = stairY(x) + 0;
      cam(x + 150, y - 420, 0.95); stairs(t); const ph = t * 16;
      nico({ x: x, y: y, s: 0.95, legs: [Math.sin(ph) * 0.55, -Math.sin(ph) * 0.55], arms: [[0.5 + Math.sin(ph) * 0.6, -0.8], [0.5 - Math.sin(ph) * 0.6, -0.8]], eyes: "big", mouth: x > 1300 ? "open" : "smile", mo: 0.5, sweat: (t * 2) % 1, rot: 0.06 });
      if (t > TRES3 - 0.1) { screen(); tagBox("¡PISO 3!", 540, 520, 76, GOLD, INK, { k: pop(TRES3 - 0.1, t), rot: -0.05 }); } }],
    // …y el guardia lo bajó de la oreja
    [GUARD - 0.05, (t, u) => { const pull = sm(GUARD + 0.1, GUARD + 0.4, t); const dn = eio(BAJO, S[4] - 0.1, t); const x = mix(1780, 300, dn); const y = stairY(x);
      cam(mix(1880, 500, dn), y - 520 - pull * 30, mix(1.15, 0.95, dn), dn > 0 && dn < 1 ? 3 : 0); stairs(t);
      guy({ x: x + 210, y: y - (stairY(x + 210) - y) * -1 + 0, s: 1.2, body: "#1e2d55", hair: "cap", uniform: true, pants: "#1e2d55", mustache: "#2a1a12", eyes: "angry", brow: 0.7, mouth: "frown", arms: [[0.3, 0.1], [2.1 - pull * 0.2, 0.7]], legs: dn > 0 && dn < 1 ? [Math.sin(t * 14) * 0.4, -Math.sin(t * 14) * 0.4] : [-0.08, 0.08] });
      nico({ x: x, y: y - pull * 40 * (1 - dn) - (dn > 0 && dn < 1 ? 60 : 0), s: 0.95, ear: pull, eyes: pull > 0.3 ? "squint" : "wide", mouth: pull > 0.3 ? "open" : "o", mo: 0.6, arms: [[0.9, 0.5], [1.4, 1.0]], legs: dn > 0 && dn < 1 ? [0.6, 0.3] : [-0.08, 0.08], rot: -0.12 * pull, still: true });
      if (t > OREJA - 0.2) { screen(); TX("¡AY!", 300, 520, 110, "#fff", { st: 16 }); } }],
    // la torre tiene diez mil pisos
    [S[4] - 0.05, (t, u) => { const k = eio(S[4] + 0.2, CADA4 - 0.05, t); const H = 30000; const yc = mix(-600, -H, Math.pow(k, 2.2)); const z = mix(0.6, 0.6, k);
      TT_CAM.y = yc; sky(["#05081c", "#1a2a6a", "#3f7fd8", "#8cc6ff"], -H, 0); cam(540, yc, z);
      for (let i = 0; i < 30; i++) cloud(((i * 377) % 1600) - 300, -i * 1000 - 800, 260, null, 5); ground(0, z); houses(0, z, 12, -400); sideTower(540, 260, 0, -H, z);
      screen(); const fl = Math.max(1, Math.round(10000 * Math.pow(k, 2.2))); tagBox("PISO " + fl.toLocaleString("en-US"), 540, 430, 92, GOLD, INK, { rot: -0.03 }); }],
    // cada piso mide tres metros
    [CADA4, (t, u) => { cam(540, 1060, mix(1.0, 1.06, u / 2)); sky(["#5fa6ef", "#a9d4fb"], 0, 1920);
      RT(-200, 380, 1480, 1400, LG(0, 0, 1080, 0, ["#e2eef9", "#c6d9ec"]), 7); for (const y of [380, 1080, 1780]) RT(-200, y - 22, 1480, 44, "#9fb6cc", 6);
      for (const [x0, y0] of [[60, 450], [560, 450], [60, 1150], [560, 1150]]) RR(x0, y0, 420, 520, 10, "#3a6fae", 6);
      nico({ x: 270, y: 1758, s: 0.95, eyes: "dot", mouth: "smile", arms: [[0.2, 0.1], [0.2, 0.1]] });
      const a = eo(TRESM - 0.3, TRESM + 0.2, t); if (a > 0) { const y1 = mix(1780, 1080, a); LN(820, 1780, 820, y1, 10); PL([790, y1 + 40, 820, y1, 850, y1 + 40], INK, 0); PL([790, 1740, 820, 1780, 850, 1740], INK, 0); }
      screen(); tagBox("3 m", 840, 980, 86, GOLD, INK, { k: pop(TRESM - 0.1, t) }); }],
    // en el piso 110 ya estás a la altura de la Torre Eiffel
    [S[4] + 3.6, (t, u) => { const k = eio(S[4] + 3.6, EIFFEL + 0.1, t); const yc = mix(-500, -820, k), z = mix(1.25, 1.0, k); TT_CAM.y = yc;
      sky(["#4f97ea", "#a9d4fb"], -1500, 0); cam(560, yc, z); cloud(100, -1200, 160, null, 5); cloud(950, -950, 130, null, 5);
      ground(0, z); houses(0, z, 6, -300); houses(0, z, 3, 950); eiffel(330, 0, 330 * 3.0, z); sideTower(760, 220, 0, -3000, z);
      const ly = -330 * 3.0; if (t > CIENTO - 0.2) dashed(100, ly, 900, ly, 7, "#e8383d");
      if (t > CIENTO - 0.2) tagBox("PISO 110", 760, ly - 70, 54, GOLD, INK, { k: pop(CIENTO - 0.2, t) });
      if (t > EIFFEL - 0.3) tagBox("TORRE EIFFEL · 330 m", 330, ly + 200, 38, "#fff", INK, { k: pop(EIFFEL - 0.3, t) }); }],
    // en el piso 3,000 dejaste abajo al Everest
    [DEJASTE - 0.65, (t, u) => { const k = eio(DEJASTE - 0.65, EVEREST + 0.5, t); const z = 0.11, yc = mix(-4500, -8700, k); TT_CAM.y = yc;
      sky(["#16348a", "#3f7fd8", "#a9d4fb"], -14000, 0); cam(540, yc, z);
      for (let i = 0; i < 12; i++) cloud(-3000 + i * 900, -5200 + (i % 3) * 300, 500, null, 30); ground(0, z); mountains(0, z, -1200, 8849); sideTower(2200, 900, 0, -40000, z);
      for (let i = 0; i < 8; i++) cloud(-3500 + i * 1300, -2600 + (i % 2) * 200, 700, null, 40);
      dashed(-4000, -8849, 4000, -8849, 50, "#e8383d", [220, 140]); dashed(1600, -9000, 2800, -9000, 60, GOLD, [200, 120]);
      tagBox("EVEREST · 8,849 m", -1200, -9500, 320, "#fff", INK, { k: pop(EVEREST - 0.3, t) }); tagBox("PISO 3,000 · 9 km", 2200, -9700, 300, GOLD, INK, { k: pop(DEJASTE - 0.2, t) }); }],
    // hasta arriba, en el piso 10,000
    [S[5] - 0.05, (t, u) => { cam(540, mix(1000, 900, u / 2.5), mix(1.0, 1.15, u / 2.5)); sky(["#0f1640", "#26357a", "#7a62b0", "#f2a0b8"], 0, 1500);
      for (const [x, y, r, p] of STARS) { c.save(); c.globalAlpha = 0.4 + 0.5 * Math.sin(t * 2 + p); C(x, y, r, "#fff", 0); c.restore(); }
      RT(380, 760, 320, 1400, LG(380, 0, 700, 0, ["#e3eef9", "#b9cfe6"]), 7); for (let k = 0; k < 8; k++) for (let j = 0; j < 3; j++) RT(410 + j * 100, 820 + k * 120, 60, 70, "#ffd27a", 4);
      RT(360, 700, 360, 70, GOLD, 7); c.beginPath(); c.arc(540, 700, 170, PI, TAU); fs("rgba(190,230,255,0.75)", 7); LN(540, 530, 540, 430, 7); star(540, 420, 34, GOLD, 5, t);
      sparkle(620, 600, 60 + 20 * Math.sin(t * 6)); for (let i = 0; i < 8; i++) cloud(-150 + i * 190 + ((t * 10) % 190), 1500 + (i % 2) * 60, 190, ["#ffe1ec", "#f6b6cc", "#c890b8"], 0);
      screen(); tagBox("PISO 10,000", 540, 330, 80, GOLD, INK, { k: pop(DIEZ5 - 0.3, t), rot: -0.03 }); }],
    // vive Máximo
    [MAXIMO - 0.1, (t, u) => { cam(540, mix(1060, 1000, u / 1.2), mix(1.1, 1.25, u / 1.2)); pentBG(t);
      maxi({ x: 540, y: 1720, s: 1.45, arms: [[0.75, -1.9], [0.75, -1.9]], mouth: "smirk", sq: 1 + 0.05 * (1 - pop(MAXIMO - 0.1, t)) });
      screen(); for (let i = 0; i < 4; i++) sparkle(260 + i * 190, 620 + (i % 2) * 120, 40 * (0.5 + 0.5 * Math.sin(t * 5 + i)));
      tagBox("MÁXIMO", 540, 440, 76, "#fff", INK, { k: pop(MAXIMO, t), rot: 0.03 }); }],
    // alberca
    [ALBERCA - 0.1, (t, u) => { cam(540, 1250, 1.0); pentBG(t);
      RR(80, 1420, 920, 380, 50, "#e9e2d4", 8); RR(120, 1450, 840, 320, 40, LG(0, 1450, 0, 1770, ["#5fd8f2", "#1f9fd0"]), 7);
      for (let i = 0; i < 6; i++) { c.beginPath(); for (let x = 150; x < 940; x += 20) c.lineTo(x, 1500 + i * 45 + Math.sin(x * 0.03 + t * 3 + i) * 6); stroke(4, "rgba(255,255,255,0.5)"); }
      const fy = 1590 + Math.sin(t * 2.5) * 10; E(560, fy, 170, 70, GOLD, 8); E(560, fy - 6, 80, 28, "#3fbde4", 7); sparkle(650, fy - 40, 40 * (0.6 + 0.4 * Math.sin(t * 7)));
      PL([900, 1420, 940, 1250, 980, 1420], "#2d8a4a", 6); PL([880, 1420, 860, 1290, 930, 1420], "#3aa35a", 6); }],
    // helipuerto
    [HELI - 0.1, (t, u) => { cam(560, 1150, mix(1.0, 1.08, u)); sky(["#0f1640", "#26357a", "#7a62b0", "#f2a0b8"], 0, 1500);
      for (let i = 0; i < 9; i++) cloud(-200 + i * 190, 1350 + (i % 2) * 50, 160, ["#ffe1ec", "#f6b6cc", "#c890b8"], 0);
      E(540, 1560, 520, 150, "#3b3f4e", 8); E(540, 1560, 380, 105, null, 14, 0); c.save(); c.strokeStyle = GOLD; c.lineWidth = 12; c.beginPath(); c.ellipse(540, 1560, 380, 105, 0, 0, TAU); c.stroke(); c.restore(); TX("H", 540, 1565, 130, GOLD, { st: 0 });
      const hy = 1300 + Math.sin(t * 2) * 8; PL([700, hy, 1000, hy - 30, 1010, hy - 70, 980, hy - 60, 720, hy - 40], "#e8383d", 7); E(560, hy - 40, 220, 130, "#e8383d", 8); E(500, hy - 60, 120, 80, "#9fd8ff", 7); RT(420, hy + 80, 300, 18, INK, 0); LN(480, hy + 60, 470, hy + 90, 8); LN(640, hy + 60, 650, hy + 90, 8);
      LN(560, hy - 170, 560, hy - 200, 10); const ra = t * 30; c.save(); c.globalAlpha = 0.7; E(560, hy - 200, 330 * Math.abs(Math.cos(ra)) + 40, 16, "#2a2a33", 0); c.restore(); }],
    // un chef que le sirve el desayuno en un plato de oro
    [CHEF - 0.3, (t, u) => { cam(560, mix(1080, 1180, Lk(ORO - 0.6, ORO + 0.2, t)), mix(1.0, 1.35, Lk(ORO - 0.6, ORO + 0.2, t))); pentBG(t);
      maxi({ x: 760, y: 1420, legL: 0.3, s: 1.05, eyes: "dot", arms: [[0.6, 0.6], [0.6, 0.6]], mouth: t > ORO - 0.1 ? "grin" : "smirk" });
      RR(300, 1300, 640, 40, 14, "#fff", 7); PL([360, 1340, 400, 1700, 840, 1700, 880, 1340], "#fff", 7); RT(560, 1700, 120, 20, GOLD2, 0);
      const lift = eo(ORO - 0.45, ORO - 0.05, t);
      E(620, 1300, 140, 26, GOLD, 7); sparkle(560, 1270, 50 * lift); sparkle(700, 1260, 40 * lift);
      if (lift > 0) { RR(560, 1240, 120, 30, 12, "#e2a24a", 5); RR(570, 1215, 100, 28, 12, "#e2a24a", 5); RT(605, 1200, 30, 16, "#ffe680", 4); }
      c.save(); c.translate(620 - lift * 60, 1295 - lift * 240); c.rotate(-lift * 0.5); c.beginPath(); c.arc(0, 0, 120, PI, TAU); fs(LG(-120, 0, 120, 0, ["#f4f6f9", "#aab3c0"]), 7); C(0, -125, 16, "#c8ced8", 5); c.restore();
      guy({ x: 330, y: 1720, s: 1.05, body: "#ffffff", hair: "chef", apron: true, pants: "#2a2a2a", mustache: "#3a2414", eyes: "happy", mouth: "smile", arms: [[0.4, 0.3], [1.35 + lift * 0.9, 0.6 - lift * 0.4]], shade: true, ph: 3 }); }],
    // saca sus binoculares
    [S[6] - 0.05, (t, u) => { const k = eo(BINOC - 0.3, BINOC + 0.2, t); cam(540, 1050, mix(1.25, 1.45, u / 1.6)); pentBG(t);
      maxi({ x: 540, y: 1780, s: 1.4, binoc: k > 0.7, mouth: "smirk", arms: [[mix(0.3, 2.6, k), mix(0.2, 0.9, k)], [mix(0.3, 2.6, k), mix(0.2, 0.9, k)]], hy: 0 }); }],
    // POV: busca a Nico allá abajo (máscara de binoculares en el overlay)
    [BUSCA - 0.05, (t, u) => { const k = eio(BUSCA - 0.05, RIE - 0.3, t); c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = "#cfe2f3"; c.fillRect(0, 0, WD, HT);
      cam(540, 960, mix(1.0, 3.4, k * k)); const vx = 540, vy = 960;
      for (let i = 0; i < 4; i++) { const a = PI * (0.25 + i * 0.5); PL([vx, vy, vx + Math.cos(a - 0.4) * 2000, vy + Math.sin(a - 0.4) * 2000, vx + Math.cos(a + 0.4) * 2000, vy + Math.sin(a + 0.4) * 2000], i % 2 ? "#b9d0e8" : "#d9e7f5", 4); }
      for (let r = 40; r < 1500; r *= 1.18) { c.beginPath(); c.rect(vx - r, vy - r * 0.95, 2 * r, 1.9 * r); stroke(Math.max(1.5, r * 0.012), "#6f8fb5"); }
      for (let i = 0; i < 6; i++) { c.save(); c.globalAlpha = 0.85; cloud(vx + Math.cos(i * 1.1 + t * 0.3) * (500 - k * 300), vy + Math.sin(i * 1.7) * 600, 180 - k * 80, null, 0); c.restore(); }
      RT(vx - 26, vy - 22, 52, 44, "#3b3024", 3); guy({ x: vx, y: vy + 20, s: 0.13, body: "#f2a516", hair: "nico", hood: true, eyes: "dot", mouth: "line", arms: [[0.2, 0], [2.6 + Math.sin(t * 12) * 0.3, 0.3]] }); }],
    // …y se ríe
    [RIE - 0.15, (t, u) => { const sh = Math.sin(t * 22); cam(540, 1000, mix(1.6, 1.75, u / 1.5), 6); pentBG(t);
      maxi({ x: 540, y: 1860, s: 1.55, binoc: false, eyes: "squint", mouth: "laugh", mo: 0.85 + 0.15 * Math.abs(sh), tears: true, rot: sh * 0.03, hy: -0.05 * Math.abs(sh), arms: [[0.6, 1.7], [0.6, 1.7]], shades: false, still: true });
      screen(); c.save(); c.globalAlpha = eo(RIE, RIE + 0.2, t); TX("JA", 210, 520 + sh * 10, 110, "#fff", { st: 16 }); TX("JA", 840, 430 - sh * 10, 120, "#fff", { st: 16 }); TX("JA", 860, 720, 90, "#fff", { st: 14 }); c.restore(); }],
    // hoy le mandó un mensaje
    [S[7] - 0.05, (t, u) => { c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = LG(0, 0, 0, 1920, ["#8a5a34", "#3a2216"]); c.fillRect(0, 0, WD, HT);
      cam(540, 960, mix(1.0, 1.08, u / 2)); const ar = eo(MENS - 0.4, MENS - 0.1, t); phoneUI("msg", 540, 780 + (1 - ar) * 300, 0.95, t - SALUD + 0.15); phoneHands(540, 780 + (1 - ar) * 300, 0.95);
      if (t > MENS - 0.2 && t < SALUD) { screen(); tagBox("1 mensaje nuevo", 540, 260, 50, "#e8383d", "#fff", { k: pop(MENS - 0.2, t) }); } }],
    // ratita: Nico enojado, la rata se muere de risa
    [RATITA - 0.05, (t, u) => { cam(600, 1120, 1.45, 3); room(t, { on: true });
      nico({ x: 460, y: 1430, s: 1.2, legL: 0.45, legs: [-0.9, 0.9], eyes: "angry", brow: 0.8, mouth: "frown", tint: "rgba(255,80,60," + (0.25 * sm(RATITA, RATITA + 0.5, t)) + ")", arms: [[0.7, 1.3], [0.7, 1.3]], still: true,
        hold: (H, R) => { RR(-0.2 * R, -2.65 * R, 0.4 * R, 0.66 * R, 0.06 * R, "#1d1d26", 5); } });
      rata({ x: 820, y: 1330, s: 1.15, laugh: true, rot: Math.sin(t * 18) * 0.12, phone: false }); screen(); TX("JIJIJI", 820, 820, 70, "#fff", { st: 12 }); }],
    // él solo quiere salir del piso uno
    [S[8] - 0.05, (t, u) => { cam(380, mix(900, 820, u / 3), mix(1.2, 1.3, u / 3)); room(t, { on: true, sun: 1 });
      nico({ x: 330, y: 1460, s: 1.15, eyes: "big", look: [-0.2, -1], mouth: "line", arms: [[0.2, 0.1], [0.2, 0.1]], noBlink: true });
      const bk = pop(NICO10 + 1.2, t); if (bk > 0) { c.save(); c.translate(500, 400); c.scale(bk * 0.85, bk * 0.85); C(-160, 200, 22, "#fff", 5); C(-110, 140, 32, "#fff", 5); cloud(60, 0, 130, ["#fff", "#fff", "#eef2f8"], 6); TX("PISO 2", 60, 0, 50, INK); c.restore(); } }],
    // y aquí entras tú
    [S[9] - 0.05, (t, u) => { const k = eo(TU11 - 0.1, TU11 + 0.25, t); cam(mix(540, 600, k), mix(1300, 1220, k), mix(1.2, 1.55, k)); room(t, { on: true });
      nico({ x: 540, y: 1720, s: 1.35, eyes: "big", look: [k, 0.2], mouth: k > 0.5 ? "grin" : "smile", brow: 0.25, arms: [[0.25, 0.1], [mix(0.3, 1.75, k), mix(0.1, -0.2, k)]],
        hold: (H, R, lw) => { if (k > 0.3) { const [x, y] = H[1]; LN(x, y, x + 0.45 * R, y - 0.06 * R, lw * 1.3); C(x, y, 0.14 * R, INK, 0); } } });
      if (t > TU11) speedLines(800, 1000, 0.6 * (1 - lin(TU11, TU11 + 0.8, t)));
      screen(); if (t > TU11) tagBox("¡TÚ!", 780, 520, 120, GOLD, INK, { k: pop(TU11, t), rot: 0.06 }); }],
    // la regla: cada persona que sigue esta cuenta sube a Nico un piso (tarjeta de seguir en el overlay)
    [REGLA - 0.1, (t, u) => { cam(540, 1050, 1.0); lobby(t, 1500, { rope: false, inside: (cy) => {}, panel: () => { RR(470, 560, 260, 120, 18, "#1c1418", 7); TX("1", 600, 625, 90, "#ffd23f"); } });
      const jump = Math.max(0, Math.sin(lin(SIGUE + 0.1, SIGUE + 0.6, t) * PI)) * 60;
      nico({ x: 600, y: 1880 - jump, s: 1.05, eyes: "big", look: [0, -1], mouth: t > SIGUE + 0.1 ? "grin" : "smile", arms: t > SIGUE + 0.1 ? [[2.6, 0.2], [2.6, 0.2]] : [[0.3, 0.1], [0.3, 0.1]] }); }],
    // sube: el elevador marca 2
    [SUBE - 0.15, (t, u) => { cam(600, 900, 1.2); lobby(t, 1500, { rope: false, inside: (cy) => { nico({ x: 600, y: cy, s: 0.95, eyes: "happy", mouth: "grin", arms: [[2.6, 0.3], [2.6, 0.3]], legs: [-0.15, 0.15] }); },
        panel: () => { RR(470, 560, 260, 120, 18, "#1c1418", 7); TX(t > SUBE + 0.45 ? "2" : "1", 600, 625, 90, "#ffd23f"); if (t > SUBE + 0.45) { c.save(); c.globalAlpha = 1 - lin(SUBE + 0.45, SUBE + 1.2, t); C(600, 620, 120 * (1 + lin(SUBE + 0.45, SUBE + 1.2, t)), "rgba(255,220,80,0.4)", 0); c.restore(); } } });
      screen(); tagBox("+1 PISO", 540, 300, 80, "#3ddc84", INK, { k: pop(SUBE + 0.45, t), rot: -0.05 }); }],
    // en el próximo video te enseño a qué piso llegó…
    [S[10] - 0.05, (t, u) => { const cl = eio(PROX, LLEGO12 + 0.3, t); cam(600, 1000, mix(1.1, 1.3, u / 4)); lobby(t, 1500, { rope: false, inside: (cy) => { nico({ x: 600, y: cy, s: 0.95, eyes: "big", mouth: "smile", arms: [[0.3, 0.1], [2.5 + Math.sin(t * 10) * 0.3, 0.3]] }); },
        panel: () => { RR(470, 560, 260, 120, 18, "#1c1418", 7); const spin = t > LLEGO12 - 0.3; TX(spin ? (t > END - 1.4 ? "?" : String(2 + Math.floor((t * 14) % 97))) : "2", 600, 625, 90, "#ffd23f"); } });
      RT(372, 680, 228 * cl, 840, LG(372, 0, 600, 0, ["#f6d36b", "#b98820"]), 7); RT(828 - 228 * cl, 680, 228 * cl, 840, LG(600, 0, 828, 0, ["#b98820", "#f6d36b"]), 7);
      screen(); if (t > END - 1.4) tagBox("¿A QUÉ PISO LLEGARÁ?", 540, 1580, 62, GOLD, INK, { k: pop(END - 1.4, t) }); }],
  ];
  SH.sort((a, b) => a[0] - b[0]);

  function renderAt(t) {
    TT = t; window.__lastT = t;
    let k = 0; for (let i = 0; i < SH.length; i++) if (t >= SH[i][0]) k = i;
    c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = "source-over"; c.filter = "none"; c.fillStyle = "#000"; c.fillRect(0, 0, WD, HT);
    seed = 99; c.save(); SH[k][1](t, t - SH[k][0]); c.restore();
    // textura de papel + viñeta suave (como la referencia)
    c.setTransform(1, 0, 0, 1, 0, 0); c.save(); c.globalCompositeOperation = "overlay"; c.globalAlpha = 0.08; c.drawImage(grain, 0, 0, WD, HT); c.restore();
    c.save(); c.globalCompositeOperation = "soft-light"; c.fillStyle = LG(0, 0, 0, HT, ["rgba(255,200,120,0.45)", "rgba(255,170,90,0.25)", "rgba(120,60,140,0.25)"]); c.fillRect(0, 0, WD, HT); c.restore();
    c.save(); c.globalCompositeOperation = "screen"; c.fillStyle = RG(300, 120, 30, 1100, ["rgba(255,225,170,0.22)", "rgba(255,225,170,0)"]); c.fillRect(0, 0, WD, HT); c.restore();
    for (const [a, b, r, p] of DUST) { const x = ((a * WD + t * 18 * (0.5 + p)) % (WD + 40)) - 20, y = ((b * HT - t * 26 * (0.4 + p)) % HT + HT) % HT; c.globalAlpha = 0.18 + 0.22 * Math.abs(Math.sin(t * 1.3 + p * 9)); C(x, y, r, "#fff4dc", 0); }
    c.globalAlpha = 1; c.fillStyle = RG(540, 900, 560, 1300, ["rgba(30,12,4,0)", "rgba(30,12,4,0.42)"]); c.fillRect(0, 0, WD, HT);
  }
  window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => renderAt(window.__lastT || 0));
  renderAt(0);
})();
