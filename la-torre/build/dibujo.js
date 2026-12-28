(function () {
  // ===== "La Torre" parte 2 — dibujo 2D (caricatura plana con contorno). Todo es función de t =====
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
  const UNO0 = w("uno0", 2.2), HOY0 = w("hoy0", 2.53), NICO0 = w("nico0", 3.28);
  const DEP1 = w("depende1", 4.75), PEOR1 = w("peor1", 7.45), AGUA1 = w("agua1", 8.47), RATA1 = w("rata1", 9.6), MAX1 = w("maximo1", 11.18);
  const DIA2 = w("dia2", 14.93), UST2 = w("ustedes2", 15.16), NUEVE2 = w("nueve2", 17.82);
  const DICE3 = w("dice3", 19.64), MANA3 = w("manager3", 20.46);
  const CAL4 = w("caliente4", 22.13), FOCO4 = w("foco4", 22.84), VENT4 = w("ventana4", 24.46), NICO4 = w("nico4", 25.67), CIUD4 = w("ciudad4", 27.24);
  const PUER5 = w("puerta5", 28.91), RARO5 = w("raro5", 30.8), NADIE5 = w("nadie5", 31.33), SOLO5 = w("solo5", 33.05), MAU5 = w("maullidos5", 34.24), MUCH5 = w("muchos5", 35.13), VEC5 = w("vecinos5", 36.79), CUAR5 = w("cuarenta5", 37.92);
  const MENS6 = w("mensaje6", 39.88), FEL6 = w("felicidades6", 40.86), DESDE6 = w("desde6", 43.06);
  const CONT7 = w("contesto7", 44.72), PORQ7 = w("porque7", 45.33), PLANO7 = w("plano7", 48.08), PUER7 = w("puerta7", 48.69), NEGRA7 = w("negra7", 49.06), PROH7 = w("prohibido7", 50.33), PISO7 = w("piso7", 51.55);
  const REGLA8 = w("regla8", 52.2), CUENTA8 = w("cuenta8", 54.47), SUBE8 = w("sube8", 56.32);
  const PROX9 = w("proximo9", 57.79), ABRE9 = w("abre9", 58.58);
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
    if (o.tie) { PL([0.28 * R, -0.42 * R, 0.42 * R, -0.42 * R, 0.38 * R, -0.3 * R, 0.46 * R, 0.15 * R, 0.35 * R, 0.28 * R, 0.24 * R, 0.15 * R, 0.32 * R, -0.3 * R], "#c0304a", lw * 0.6); }
    if (o.clip) { c.save(); c.translate(-0.25 * R, 0.15 * R); c.rotate(-0.2); RR(-0.38 * R, -0.5 * R, 0.76 * R, 0.95 * R, 0.06 * R, "#b98a52", lw * 0.7); RR(-0.3 * R, -0.38 * R, 0.6 * R, 0.76 * R, 0.03 * R, "#fff", 0); RR(-0.15 * R, -0.58 * R, 0.3 * R, 0.14 * R, 0.04 * R, "#9aa0aa", lw * 0.5); for (let k = 0; k < 4; k++) LN(-0.22 * R, -0.2 * R + k * 0.16 * R, 0.22 * R, -0.2 * R + k * 0.16 * R, lw * 0.4, "#9aa6c0"); c.restore(); }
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
    RT(-900, 1180, 2900, 30, GOLD, 5); if (o.bands) o.bands();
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

  // ================== PARTE 2: escenarios nuevos ==================
  // pasillo del piso 279 (de lado): puertas en fila
  const HALL_Y = 1450;
  function doorAt(x, num, o) {
    o = o || {}; const y0 = HALL_Y - 760, dw = 380, dh = 760;
    RT(x - dw / 2 - 26, y0 - 26, dw + 52, dh + 26, "#5a3a26", 7);
    if (o.open) { RT(x - dw / 2, y0, dw, dh, "#1a1214", 0); c.save(); c.beginPath(); c.rect(x - dw / 2, y0, dw, dh); c.clip(); o.open(x, y0, dw, dh); c.restore(); RT(x - dw / 2, y0, dw * 0.18, dh, o.col || "#8a5a36", 6); }
    else {
      RT(x - dw / 2, y0, dw, dh, o.col || LG(x - dw / 2, 0, x + dw / 2, 0, ["#9a6a40", "#7e532f"]), 7);
      for (const [a, b] of [[0.12, 0.08], [0.12, 0.55]]) RR(x - dw / 2 + dw * a, y0 + dh * b, dw * 0.76, dh * 0.36, 8, null, 5);
      C(x + dw * 0.36, y0 + dh * 0.55, 20, GOLD, 5);
    }
    RR(x - 70, y0 - 110, 140, 64, 10, o.plate || "#f3ecd6", 6); TX(String(num), x, y0 - 77, 44, INK);
  }
  function hall(t, o) {
    o = o || {};
    c.fillStyle = LG(0, -600, 0, HALL_Y, ["#5b4a6e", "#8a7397"]); c.fillRect(-3000, -1500, 8000, 3200);
    for (let x = -3000; x < 5000; x += 120) RT(x, -1500, 50, 2950, "rgba(255,255,255,0.05)", 0);
    RT(-3000, HALL_Y - 330, 8000, 330, "#4a3a58", 0); LN(-3000, HALL_Y - 330, 5000, HALL_Y - 330, 7); RT(-3000, HALL_Y - 345, 8000, 18, "#c9a75a", 5);
    RT(-3000, HALL_Y, 8000, 900, "#7a1e2a", 6); for (let x = -3000; x < 5000; x += 140) { PL([x, HALL_Y + 60, x + 70, HALL_Y + 110, x + 140, HALL_Y + 60, x + 70, HALL_Y + 10], "#962a38", 0); }
    for (const x of [-600, 700, 2000, 3300]) { const on = o.flick ? flick(t + x) : true; RR(x - 60, -560, 120, 40, 12, "#e9e2d4", 5); if (on) { c.save(); c.globalAlpha = 0.25; PL([x - 50, -520, x + 50, -520, x + 380, HALL_Y, x - 380, HALL_Y], "#fff3c0", 0); c.restore(); } }
    doorAt(-500, 278); doorAt(300, 279, o.d279); weirdDoor(t, 1100, o); doorAt(1900, 281, o.d281);
  }
  function weirdDoor(t, x, o) {
    const y0 = HALL_Y - 760, dw = 380, dh = 760;
    RT(x - dw / 2 - 26, y0 - 26, dw + 52, dh + 26, "#3a2a22", 7);
    RT(x - dw / 2, y0, dw, dh, LG(x - dw / 2, 0, x + dw / 2, 0, ["#3c4a3a", "#2a3428"]), 7);
    for (let i = 0; i < 4; i++) { const sx = x - 120 + i * 26; LN(sx, y0 + 420, sx + 40, y0 + 520, 4, "rgba(220,220,200,0.55)"); }
    C(x + dw * 0.36, y0 + dh * 0.55, 20, "#8a7a5a", 5);
    c.save(); c.translate(x + 60, y0 + 230); c.rotate(0.08); LN(-30, -40, 0, -110, 4, "#d8c9a0"); LN(30, -40, 0, -110, 4, "#d8c9a0"); RT(-90, -40, 180, 110, "#e8d9a8", 5); TX("NO", 0, -8, 34, "#c0283a"); TX("MOLESTAR", 0, 34, 26, INK); c.restore();
    c.save(); c.globalAlpha = 0.7; for (let k = 0; k < 6; k++) { c.beginPath(); c.arc(x - dw / 2, y0, 40 + k * 26, 0, PI / 2); stroke(2, "#e6e6e6"); } for (let k = 0; k < 5; k++) LN(x - dw / 2, y0, x - dw / 2 + Math.cos(k * 0.38) * 180, y0 + Math.sin(k * 0.38) * 180, 2, "#e6e6e6"); c.restore();
    for (let k = 0; k < 5; k++) RR(x + 150 - k * 6, HALL_Y - 30 - k * 24, 170, 26, 4, k % 2 ? "#e9e4d6" : "#d8d2c0", 4);
    RR(x - 170, HALL_Y - 14, 230, 26, 8, "#5b5242", 4);
    RR(x - 70, y0 - 110, 140, 64, 10, "#a8a08a", 6); TX("280", x, y0 - 77, 44, INK);
    const gy = HALL_Y - 8; RT(x - dw / 2, gy - 14, dw, 14, "#000", 0);
    if (o.eyes) { const n = o.eyes; for (let i = 0; i < n; i++) { const ex = x - 160 + ((i * 97) % 320), sz = 7 + (i % 3) * 2, bl = ((t * 0.9 + i * 0.37) % 2.3) < 0.08; if (!bl) for (const d of [-1, 1]) { E(ex + d * sz * 1.4, gy - 7, sz, sz * 0.7, "#f6e24a", 0); E(ex + d * sz * 1.4, gy - 7, sz * 0.22, sz * 0.62, INK, 0); } } }
  }
  // cuarto nuevo del piso 279
  function city(x0, y0, wd, h, night) {
    c.fillStyle = LG(0, y0, 0, y0 + h, night > 0.5 ? ["#0d1438", "#2a2a6a", "#6a4a8a"] : ["#ff9a5a", "#ffc48a", "#ffe1b0"]); c.fillRect(x0, y0, wd, h);
    if (night <= 0.5) { C(x0 + wd * 0.7, y0 + h * 0.55, 70, "#fff1b8", 0); }
    else for (let i = 0; i < 30; i++) C(x0 + ((i * 137) % wd), y0 + ((i * 71) % (h * 0.5)), 3, "#fff", 0);
    for (let i = 0; i < 12; i++) { const bw = 50 + (i * 37) % 60, bh = h * (0.25 + ((i * 53) % 40) / 100), bx = x0 + i * (wd / 11) - 20, by = y0 + h - bh;
      RT(bx, by, bw, bh, night > 0.5 ? "#1a1e3a" : "#7a6aa0", 0);
      for (let r = 0; r < bh / 34 - 1; r++) for (let q = 0; q < bw / 22 - 1; q++) if ((i * 7 + r * 3 + q) % 3) RT(bx + 8 + q * 22, by + 10 + r * 34, 10, 16, night > 0.5 ? "#ffd86a" : "rgba(255,240,200,0.5)", 0); }
  }
  function room2(t, o) {
    o = o || {};
    c.fillStyle = LG(0, 0, 0, 1500, ["#f6e6c4", "#e9cf9e"]); c.fillRect(-800, -600, 2700, 2200);
    for (let x = -800; x < 1900; x += 90) RT(x, -600, 40, 2100, "rgba(200,140,80,0.10)", 0);
    RT(-800, 1460, 2700, 1600, LG(0, 1460, 0, 2000, ["#b0784a", "#7a4a2c"]), 0); for (let k = 0; k < 7; k++) LN(-800, 1460 + k * 75, 1900, 1460 + k * 75, 3, "rgba(0,0,0,0.2)"); RT(-800, 1428, 2700, 34, "#8a5a36", 6);
    // ventanal
    const n = o.night || 0; c.save(); c.beginPath(); c.rect(200, 300, 680, 760); c.clip(); city(200, 300, 680, 760, n); c.restore();
    RR(190, 290, 700, 780, 10, null, 14); stroke(8, "#fff"); LN(540, 290, 540, 1070, 12, "#fff"); LN(190, 680, 890, 680, 12, "#fff"); RT(170, 1066, 740, 30, "#fff", 6);
    // cortinas
    for (const sd of [-1, 1]) { const x = 540 + sd * 430; PL([x - 70, 260, x + 70, 260, x + 90 * sd + 40, 1180, x + 90 * sd - 40, 1180], "#c0405a", 6); }
    // letrero PISO 279
    c.save(); c.translate(-40, 780); c.rotate(0.04); RR(-120, -80, 240, 160, 16, "#fff", 6); TX("PISO", 0, -30, 40, INK); TX("279", 0, 30, 62, "#2a9a5a"); c.restore();
    // foco que no parpadea
    LN(1130, -200, 1130, 380, 5); RR(1108, 372, 44, 44, 8, "#3b3b3b", 5); c.fillStyle = RG(1130, 460, 20, 460, ["rgba(255,240,170,0.5)", "rgba(255,240,170,0)"]); c.fillRect(670, 0, 920, 920); C(1130, 460, 48, "#fff4a8", 6);
    // planta y cama
    RR(-300, 1250, 150, 190, 20, "#c0603a", 6); for (let i = 0; i < 5; i++) E(-225 + (i - 2) * 30, 1180 - (i % 2) * 40, 40, 90, "#3aa35a", 5, (i - 2) * 0.3);
    if (o.bed !== false) { RR(980, 1250, 520, 210, 30, "#f6f1e4", 7); RR(980, 1300, 520, 160, 30, "#6e8fc9", 7); RR(1000, 1200, 160, 90, 30, "#fff", 6); }
    if (o.night) { c.save(); screen(); c.fillStyle = "rgba(10,14,40," + (0.5 * n) + ")"; c.fillRect(0, 0, WD, HT); c.restore(); }
  }
  function steam(t, x, y, k) { c.save(); for (let i = 0; i < 9; i++) { const u = (t * 0.5 + i / 9) % 1; c.globalAlpha = k * 0.55 * Math.sin(u * PI); cloud(x + Math.sin(i * 2.1 + t) * 160, y - u * 700, 70 + u * 110, ["#ffffff", "#f4f6fa", "#e4e8ef"], 0); } c.restore(); }
  // pasillo en perspectiva hacia la puerta negra
  function corridor(t, k, o) {
    o = o || {}; const vx = 540, vy = 900;
    c.fillStyle = "#120c14"; c.fillRect(-2000, -2000, 5000, 6000);
    const P = (d) => 1 / (1 + d); // profundidad -> escala
    const rect = (d) => { const s = P(d); return [vx - 900 * s, vy - 1000 * s, vx + 900 * s, vy + 900 * s]; };
    const fr = rect(0), bk = rect(6);
    PL([fr[0], fr[1], bk[0], bk[1], bk[0], bk[3], fr[0], fr[3]], "#4a3a58", 6); PL([fr[2], fr[1], bk[2], bk[1], bk[2], bk[3], fr[2], fr[3]], "#3e3050", 6);
    PL([fr[0], fr[1], fr[2], fr[1], bk[2], bk[1], bk[0], bk[1]], "#2a2034", 6); PL([fr[0], fr[3], fr[2], fr[3], bk[2], bk[3], bk[0], bk[3]], "#6a1a26", 6);
    for (let d = 0.6; d < 6; d += 0.9) { const r = rect(d), r2 = rect(d + 0.45), on = o.flick ? flick(t * 1.3 + d) : true;
      PL([r[0], r[1] + (r[3] - r[1]) * 0.25, r2[0], r2[1] + (r2[3] - r2[1]) * 0.25, r2[0], r2[3], r[0], r[3]], "#7e532f", 4); PL([r[2], r[1] + (r[3] - r[1]) * 0.25, r2[2], r2[1] + (r2[3] - r2[1]) * 0.25, r2[2], r2[3], r[2], r[3]], "#6e4626", 4);
      if (on) { const cx = (r[0] + r[2]) / 2; c.save(); c.globalAlpha = 0.5; E(cx, r[1] + 10, 50 * P(d) * 2, 14 * P(d) * 2, "#fff3c0", 0); c.restore(); } }
    // la puerta negra al fondo
    const s = P(6); const dw = 360 * s * 2.2, dh = 820 * s * 2.2;
    const pulse = 0.5 + 0.5 * Math.sin(t * 5);
    c.save(); c.globalAlpha = 0.35 + 0.35 * pulse * (o.red || 0); c.fillStyle = RG(vx, bk[3] - dh / 2, 10, dw * 2.2, ["rgba(255,40,40,0.9)", "rgba(255,40,40,0)"]); c.fillRect(vx - dw * 3, bk[1] - 200, dw * 6, dh + 600); c.restore();
    RT(vx - dw / 2, bk[3] - dh, dw, dh, "#050505", 4); RT(vx - dw * 0.42, bk[3] - dh * 0.92, dw * 0.84, dh * 0.14, "#c0182a", 3);
  }
  function blueprint(t, k) {
    c.fillStyle = "#1d4f9a"; c.fillRect(-2000, -2000, 5000, 6000);
    for (let x = -1000; x < 2200; x += 60) LN(x, -2000, x, 4000, 1.5, "rgba(255,255,255,0.12)"); for (let y = -2000; y < 4000; y += 60) LN(-1000, y, 2200, y, 1.5, "rgba(255,255,255,0.12)");
    const L = (a, b, c2, d) => LN(a, b, c2, d, 7, "#e8f2ff");
    RT(140, 380, 800, 1100, null, 0); c.save(); c.strokeStyle = "#e8f2ff"; c.lineWidth = 8; c.strokeRect(140, 380, 800, 1100); c.restore();
    L(140, 700, 940, 700); L(140, 1050, 940, 1050); L(540, 380, 540, 700); L(540, 1050, 540, 1480); L(330, 700, 330, 1050);
    TX("278", 340, 540, 50, "#e8f2ff"); TX("279", 740, 540, 50, "#e8f2ff"); TX("280", 340, 1260, 50, "#e8f2ff"); TX("281", 740, 1260, 50, "#e8f2ff"); TX("ELEV.", 235, 875, 34, "#e8f2ff"); TX("PASILLO", 640, 875, 40, "#e8f2ff");
    TX("PLANO · PISO 279", 540, 300, 46, "#e8f2ff", { w: 800 });
    // al final del pasillo: nada
    const r = pop(PLANO7 - 0.1, TT); if (r > 0) { c.save(); c.translate(905, 875); c.scale(r, r); c.beginPath(); c.arc(0, 0, 110, 0, TAU); stroke(12, "#ff4a5a"); TX("?", 0, 6, 120, "#ff4a5a"); c.restore(); }
  }
  function phoneMsg2(cx, cy, sc, t) {
    const pw = 640 * sc, ph = 1180 * sc;
    c.save(); c.translate(cx, cy); c.rotate(-0.03);
    RR(-pw / 2, -ph / 2, pw, ph, 80 * sc, "#1d1d26", 12 * sc); RR(-pw / 2 + 26 * sc, -ph / 2 + 26 * sc, pw - 52 * sc, ph - 52 * sc, 58 * sc, "#0f1422", 0);
    RR(-70 * sc, -ph / 2 + 40 * sc, 140 * sc, 34 * sc, 17 * sc, "#1d1d26", 0); TX("23:58", -pw / 2 + 120 * sc, -ph / 2 + 60 * sc, 34 * sc, "#fff", { w: 700 });
    RT(-pw / 2 + 26 * sc, -ph / 2 + 110 * sc, pw - 52 * sc, 150 * sc, "#1b2236", 0); C(-pw / 2 + 120 * sc, -ph / 2 + 185 * sc, 52 * sc, GOLD, 6 * sc);
    TX("Máximo", -pw / 2 + 200 * sc, -ph / 2 + 165 * sc, 46 * sc, "#fff", { al: "left" }); TX("piso 10,000", -pw / 2 + 200 * sc, -ph / 2 + 212 * sc, 32 * sc, "#9aa6c0", { al: "left", w: 600 });
    const b1 = eo(FEL6 - 0.15, FEL6 + 0.15, t), b2 = eo(DESDE6 - 0.15, DESDE6 + 0.15, t);
    if (b1 > 0) { c.save(); c.globalAlpha = b1; c.translate(0, (1 - b1) * 40 * sc); RR(-pw / 2 + 60 * sc, -260 * sc, pw - 150 * sc, 290 * sc, 40 * sc, "#2a3350", 0);
      TX("Felicidades por", -pw / 2 + 100 * sc, -190 * sc, 50 * sc, "#fff", { al: "left", w: 800 }); TX("tu cajita,", -pw / 2 + 100 * sc, -120 * sc, 50 * sc, "#fff", { al: "left", w: 800 }); TX("ratita 🐀", -pw / 2 + 100 * sc, -50 * sc, 54 * sc, "#ffd23f", { al: "left" }); c.restore(); }
    if (b2 > 0) { c.save(); c.globalAlpha = b2; c.translate(0, (1 - b2) * 40 * sc); RR(-pw / 2 + 60 * sc, 70 * sc, pw - 150 * sc, 200 * sc, 40 * sc, "#2a3350", 0);
      TX("Desde aquí", -pw / 2 + 100 * sc, 135 * sc, 50 * sc, "#fff", { al: "left", w: 800 }); TX("ni se ve 😂", -pw / 2 + 100 * sc, 205 * sc, 50 * sc, "#fff", { al: "left", w: 800 }); c.restore(); }
    if (t > CONT7 - 0.6) TX("Visto ✓✓", pw / 2 - 90 * sc, 320 * sc, 32 * sc, "#7a8aa8", { al: "right", w: 700 });
    c.restore();
  }
  function manager(o) { rata(Object.assign({ shades: true, tie: true, clip: true }, o)); }
  function maxiLaugh(t, u) {
    const sh = Math.sin(t * 22); cam(540, 1000, mix(1.6, 1.75, u / 1.5), 6); pentBG(t);
    maxi({ x: 540, y: 1860, s: 1.55, eyes: "squint", mouth: "laugh", mo: 0.85 + 0.15 * Math.abs(sh), tears: true, rot: sh * 0.03, hy: -0.05 * Math.abs(sh), arms: [[0.6, 1.7], [0.6, 1.7]], shades: false, still: true });
    screen(); TX("JA", 210, 560 + sh * 10, 110, "#fff", { st: 16 }); TX("JA", 860, 470 - sh * 10, 120, "#fff", { st: 16 });
  }
  const bands = (cy, n0) => () => { for (let k = -3; k < 12; k++) { const y = Math.round(cy / 700) * 700 - k * 700 + 300; RT(-900, y, 2900, 70, "#3a0e18", 5); RT(-900, y + 70, 2900, 12, GOLD2, 0); } };

  // ================== TOMAS ==================
  const Lk = (t0, t1, t) => eio(t0, t1, t);
  const LAND = UNO0 - 0.1;
  const SH = [
    // 0. gancho: el elevador cae a toda velocidad hasta el piso 1 y se abre para Nico
    [0, (t, u) => {
      const fall = lin(0, LAND, t), cy = t < LAND ? mix(-2600, 1500, fall * fall) : 1500 - 40 * Math.exp(-(t - LAND) * 7) * Math.abs(Math.sin((t - LAND) * 18));
      const op = eio(HOY0, HOY0 + 0.45, t), walk = eio(NICO0 - 0.1, NICO0 + 0.5, t);
      cam(600, mix(1000, 1120, eo(0, LAND, t)), mix(1.35, 1.0, eo(0, LAND + 0.3, t)), t > LAND && t < LAND + 0.35 ? 14 : 0);
      lobby(t, cy, { rope: false, inside: (y) => { if (t > HOY0) { /* cabina vacía */ } },
        panel: () => { RR(470, 560, 260, 120, 18, "#1c1418", 7); const fl = t < LAND ? Math.max(1, Math.round(10000 * Math.pow(1 - fall, 1.6))) : 1; TX(fl.toLocaleString("en-US"), 600, 625, fl > 999 ? 60 : 90, "#ffd23f"); } });
      const dy = cy - 1500; RT(372, 680 + dy, 228 * (1 - op), 840, LG(372, 0, 600, 0, ["#f6d36b", "#b98820"]), 7); RT(828 - 228 * (1 - op), 680 + dy, 228 * (1 - op), 840, LG(600, 0, 828, 0, ["#b98820", "#f6d36b"]), 7);
      if (t < LAND) { screen(); c.fillStyle = "rgba(255,255,255,0.35)"; for (let i = 0; i < 14; i++) c.fillRect((i * 83) % 1080, ((t * 4000 + i * 377) % 2400) - 400, 8, 300); }
      else { const x = mix(190, 600, walk), y = mix(1760, 1500, walk); nico({ x: x, y: y, s: 0.95, eyes: op > 0.3 ? "wide" : "big", mouth: walk > 0.2 ? "grin" : op > 0.3 ? "o" : "line", look: [1, -0.4], arms: walk > 0 ? [[2.5, 0.2], [2.5, 0.2]] : [[0.3, 0.2], [0.6, 1.7]], legs: walk > 0 && walk < 1 ? [Math.sin(t * 16) * 0.4, -Math.sin(t * 16) * 0.4] : [-0.07, 0.07] }); }
      screen(); if (t > HOY0) tagBox("¡SE ABRIÓ!", 540, 330, 82, GOLD, INK, { k: pop(HOY0, t), rot: -0.04 }); }],
    // 1. en esta torre tu piso depende de cuánta gente te sigue
    [S[1] - 0.05, (t, u) => { const k = Lk(S[1], PEOR1 - 0.4, t); cam(540, mix(-300, -2400, k), mix(0.45, 1.6, k * k)); TT_CAM.y = 0; towerLow(t);
      screen(); if (t > DEP1 - 0.2) tagBox("1 SEGUIDOR = 1 PISO", 540, 420, 66, "#fff", INK, { k: pop(DEP1 - 0.2, t), rot: -0.03 }); }],
    // recap: el peor piso
    [PEOR1 - 0.3, (t, u) => { cam(560, mix(1180, 1240, u), mix(1.35, 1.5, u)); room(t, { on: true });
      nico({ x: 560, y: 1430, s: 1.2, legL: 0.45, legs: [-0.9, 0.9], eyes: "lid", lid: 0.0, mouth: "frown", brow: -0.5, arms: [[0.35, -0.1], [0.35, -0.1]], look: [0, 0.5] });
      screen(); tagBox("PISO 1 · EL PEOR", 540, 360, 64, "#e8383d", "#fff", { k: pop(PEOR1 - 0.2, t), rot: 0.03 }); }],
    [AGUA1 - 0.1, (t, u) => { cam(560, 1000, mix(1.05, 1.15, u)); shower(t); const sh = Math.sin(t * 70) * 6;
      nico({ x: 560 + sh, y: 1700, s: 1.45, eyes: "wide", mouth: "teeth", brow: -0.7, tint: "rgba(120,190,255,0.35)", arms: [[0.5, -2.2], [0.5, -2.2]], still: true, noBlink: true, body: "#f2a516" });
      screen(); tagBox("AGUA FRÍA", 540, 360, 60, "#7cc8ff", INK, { k: pop(AGUA1, t), rot: -0.05 }); }],
    [RATA1 - 0.15, (t, u) => { cam(650, 1150, 1.45, 2); room(t, { on: true });
      nico({ x: 460, y: 1430, s: 1.2, legL: 0.45, legs: [-0.9, 0.9], eyes: "angry", brow: 0.8, mouth: "frown", arms: [[0.3, 0.1], [0.3, 0.1]] });
      rata({ x: 820, y: 1330, s: 1.15, laugh: true, rot: Math.sin(t * 18) * 0.12 }); screen(); TX("JIJIJI", 820, 820, 70, "#fff", { st: 12 }); }],
    [MAX1 - 0.1, (t, u) => { maxiLaugh(t, u); screen(); tagBox("PISO 10,000", 540, 330, 70, GOLD, INK, { k: pop(MAX1, t), rot: -0.03 }); }],
    // 2. pero en un solo día ustedes lo subieron hasta el piso 279
    [S[2] - 0.05, (t, u) => { const k = eio(UST2, NUEVE2 + 0.1, t); const cy = 1500 - k * 5600; const done = t > NUEVE2 + 0.1;
      cam(600, cy - 330, mix(1.25, 1.45, u / 4), done && t < NUEVE2 + 0.4 ? 10 : 0);
      lobby(t, cy, { rope: false, bands: bands(cy), inside: (y) => { nico({ x: 540, y: y, s: 0.95, eyes: done ? "happy" : "wide", mouth: done ? "grin" : "open", mo: 0.6, arms: [[2.6, 0.2], [2.6, 0.2]], legs: [-0.15, 0.15] }); manager({ x: 720, y: y - 45, s: 0.8, flip: true }); } });
      if (k > 0 && k < 1) { screen(); c.fillStyle = "rgba(255,255,255,0.3)"; for (let i = 0; i < 14; i++) c.fillRect((i * 83) % 1080, 1920 - ((t * 3000 + i * 377) % 2400), 8, 260); }
      screen(); if (t > DIA2 - 0.2) tagBox("EN 1 DÍA", 540, 520, 50, "#fff", INK, { k: pop(DIA2 - 0.2, t), rot: 0.04 });
      const fl = Math.round(1 + 278 * k); tagBox("PISO " + fl, 540, 360, done ? 104 : 92, done ? "#3ddc84" : GOLD, INK, { rot: -0.03, k: done ? 1 + 0.2 * (1 - lin(NUEVE2 + 0.1, NUEVE2 + 0.5, t)) : 1 });
      for (let i = 0; i < 10; i++) { const p = (t * 0.9 + i * 0.1) % 1; if (k > 0 && k < 1) { c.save(); c.globalAlpha = Math.sin(p * PI); TX("+1", 120 + ((i * 211) % 840), 1700 - p * 900, 54, "#3ddc84", { st: 10 }); c.restore(); } } }],
    // 3. la rata se vino con él: dice que ahora es su mánager
    [S[3] - 0.05, (t, u) => { cam(640, 1390, mix(1.75, 1.9, u / 2.4)); lobby(t, 1500, { rope: false, inside: (y) => {
        nico({ x: 500, y: y, s: 0.95, eyes: t > DICE3 ? "lid" : "big", lid: 0.05, mouth: "line", look: [1, 0], brow: t > DICE3 ? -0.3 : 0 });
        manager({ x: 720, y: y - 55, s: 1.1, flip: true, bob: Math.sin(t * 6) * 0.03 }); } });
      screen(); if (t > MANA3 - 0.15) tagBox("MÁNAGER", 760, 470, 80, GOLD, INK, { k: pop(MANA3 - 0.15, t), rot: 0.05 }); }],
    // 4. su nuevo piso: agua caliente, foco que no parpadea, ventana de verdad
    [S[4] - 0.05, (t, u) => { cam(mix(380, 540, u / 1.2), 980, mix(0.75, 0.7, u)); room2(t, {}); nico({ x: 640, y: 1460, s: 1.0, eyes: "big", mouth: "grin", look: [-0.6, -0.5], arms: [[2.4, 0.2], [2.4, 0.2]] });
      manager({ x: 820, y: 1410, s: 0.8, flip: true }); screen(); tagBox("PISO 279", 540, 330, 80, "#3ddc84", INK, { k: pop(S[4], t), rot: -0.03 }); }],
    [CAL4 - 0.25, (t, u) => { cam(560, 1000, mix(1.05, 1.12, u)); shower(t); c.save(); c.globalCompositeOperation = "multiply"; c.fillStyle = "rgba(255,200,160,0.35)"; c.fillRect(-600, -600, 2400, 2400); c.restore();
      nico({ x: 560, y: 1700, s: 1.45, eyes: "happy", mouth: "smile", blush: true, arms: [[0.5, -2.0], [0.5, -2.0]], noBlink: true, body: "#f2a516" }); steam(t, 560, 1100, 1);
      screen(); tagBox("AGUA CALIENTE ✓", 540, 360, 60, "#3ddc84", INK, { k: pop(CAL4 - 0.1, t), rot: -0.04 }); }],
    [FOCO4 - 0.1, (t, u) => { cam(1130, 520, mix(2.2, 2.4, u)); room2(t, {}); screen(); tagBox("NO PARPADEA ✓", 540, 360, 60, "#3ddc84", INK, { k: pop(FOCO4, t), rot: 0.04 }); }],
    [VENT4 - 0.25, (t, u) => { const k = eo(VENT4 - 0.25, NICO4 - 0.2, t); cam(540, mix(820, 900, k), mix(1.4, 0.95, k)); room2(t, { bed: false });
      screen(); tagBox("VENTANA DE VERDAD", 540, 360, 60, "#fff", INK, { k: pop(VENT4, t), rot: -0.03 }); }],
    [NICO4 - 0.1, (t, u) => { const n = sm(NICO4 + 0.3, CIUD4 + 0.1, t); cam(540, 900, mix(0.95, 1.02, u / 2)); room2(t, { bed: false, night: n });
      nico({ x: 540, y: 1460, s: 1.15, eyes: "happy", mouth: "smile", look: [0, -1], arms: [[0.2, 0.1], [0.2, 0.1]], legL: 0.45, legs: [-0.9, 0.9] });
      screen(); tagBox("⏰ 30 MIN", 540, 330, 68, "#fff", INK, { k: pop(NICO4 + 0.4, t), rot: 0.04 }); }],
    // 5. en la puerta de al lado vive alguien raro
    [S[5] - 0.05, (t, u) => { const k = eio(PUER5 - 0.3, RARO5 - 0.2, t); cam(mix(300, 1100, k), 1000, 0.9); hall(t, {});
      if (k < 0.5) nico({ x: 420, y: HALL_Y, s: 0.85, eyes: "big", mouth: "smile", look: [1, 0], arms: [[0.3, 0.1], [0.3, 0.1]] });
      screen(); if (t > RARO5 - 0.2) tagBox("¿ALGUIEN RARO?", 540, 330, 66, "#b98af0", INK, { k: pop(RARO5 - 0.2, t), rot: -0.04 }); }],
    [NADIE5 - 0.1, (t, u) => { cam(1100, mix(1060, 1000, u / 1.7), mix(1.2, 1.35, u / 1.7)); hall(t, { flick: true }); c.save(); c.globalAlpha = 0.4; for (const [a, b, r, p] of DUST) C(800 + a * 600, 600 + ((b * 900 + t * 40 * p) % 900), r * 1.6, "#e8e0c8", 0); c.restore();
      screen(); tagBox("AÑOS SIN SALIR", 540, 330, 66, "#fff", INK, { k: pop(NADIE5 + 0.2, t), rot: 0.03 }); }],
    [SOLO5 - 0.1, (t, u) => { const many = sm(MUCH5 - 0.1, MUCH5 + 0.4, t); cam(1100, HALL_Y - 40, mix(2.6, 3.0, u / 4), t > MAU5 ? 2 : 0); hall(t, { eyes: t > MAU5 - 0.1 ? Math.round(2 + many * 8) : 0 });
      screen(); c.fillStyle = "rgba(10,6,20,0.35)"; c.fillRect(0, 0, WD, HT);
      const M = [[MAU5, 260, 480, 90, -0.12], [MAU5 + 0.25, 790, 380, 76, 0.1], [MUCH5, 180, 760, 70, 0.08], [MUCH5 + 0.15, 860, 680, 96, -0.06], [MUCH5 + 0.3, 520, 300, 64, 0.04], [MUCH5 + 0.45, 330, 1000, 60, -0.1], [MUCH5 + 0.6, 800, 1000, 70, 0.12]];
      for (const [t0, x, y, s, r] of M) { const p = pop(t0, t); if (p > 0) { c.save(); c.translate(x, y + Math.sin(t * 8 + x) * 6); c.rotate(r); c.scale(p, p); TX("MIAU", 0, 0, s, "#fff", { st: s * 0.16 }); c.restore(); } } }],
    [VEC5 - 0.1, (t, u) => { cam(1100, 950, 0.62); const pk = eo(VEC5, VEC5 + 0.35, t);
      hall(t, { eyes: 10, d279: { open: (x, y0, dw, dh) => { nico({ x: x + 40 + (1 - pk) * 200, y: y0 + dh, s: 0.85, eyes: "wide", mouth: "o", look: [1, 0], rot: 0.12 }); } },
        d281: { open: (x, y0, dw, dh) => { guy({ x: x - 30 - (1 - pk) * 200, y: y0 + dh, s: 0.85, body: "#7ab0d8", hair: "bun", hc: "#c0c0c8", eyes: "big", mouth: "o", look: [-1, 0], rot: -0.12, ph: 2 }); } } });
      screen(); if (t > VEC5 + 0.3) { TX("psst...", 250, 560, 60, "#fff", { st: 10 }); }
      if (t > CUAR5 - 0.15) { const n = Math.min(40, Math.round(40 * eo(CUAR5 - 0.15, CUAR5 + 0.5, t))); tagBox(n + " GATOS 🐈", 540, 360, 80, GOLD, INK, { k: pop(CUAR5 - 0.15, t), rot: -0.04 }); } }],
    // 6. esa noche: otro mensaje de Máximo
    [S[6] - 0.05, (t, u) => { cam(1000, 1150, 1.15); room2(t, { night: 1 }); nico({ x: 1150, y: 1330, s: 1.0, legL: 0.45, legs: [-0.9, 0.9], eyes: "lid", lid: 0.03, mouth: "line", arms: [[0.7, 1.3], [0.7, 1.3]], hold: (H, R) => { RR(-0.2 * R, -2.65 * R, 0.4 * R, 0.66 * R, 0.06 * R, "#1d1d26", 5); } });
      if (t > MENS6 - 0.6) { c.save(); c.globalAlpha = 0.5 + 0.5 * Math.sin(t * 20); C(1150, 1070, 60, "rgba(120,200,255,0.6)", 0); c.restore(); } }],
    [MENS6 - 0.25, (t, u) => { c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = LG(0, 0, 0, 1920, ["#1a1e3a", "#0a0c1a"]); c.fillRect(0, 0, WD, HT);
      cam(540, 960, mix(1.0, 1.06, u / 4)); const ar = eo(MENS6 - 0.25, MENS6 + 0.1, t); phoneMsg2(540, 780 + (1 - ar) * 300, 0.95, t); phoneHands(540, 780 + (1 - ar) * 300, 0.95);
      if (t < FEL6) { screen(); tagBox("1 mensaje nuevo", 540, 260, 50, "#e8383d", "#fff", { k: pop(MENS6 - 0.1, t) }); } }],
    // 7. Nico no le contestó…
    [S[7] - 0.05, (t, u) => { cam(560, 1180, mix(1.5, 1.7, u)); room2(t, { night: 1 });
      nico({ x: 560, y: 1500, s: 1.25, eyes: "lid", lid: 0.08, mouth: "line", brow: -0.4, look: [0.3, 0], arms: [[0.3, 0.1], [0.3, 0.1]] });
      screen(); tagBox("Visto ✓✓", 540, 400, 60, "#fff", INK, { k: pop(w("contesto7", 44.72) - 0.1, t), rot: 0.04 }); }],
    // …porque al final del pasillo encontró algo
    [PORQ7 - 0.1, (t, u) => { const k = eio(PORQ7 - 0.1, PLANO7 - 0.45, t); c.setTransform(1, 0, 0, 1, 0, 0); c.translate(540, 900); const z = mix(1.0, 2.2, k); c.scale(z, z); c.translate(-540, -900 + Math.sin(t * 9) * 4 / z); corridor(t, k, { flick: true, red: 0.3 }); }],
    [PLANO7 - 0.4, (t, u) => { cam(540, 900, mix(1.0, 1.08, u)); blueprint(t); screen(); if (t > PLANO7 - 0.1) tagBox("NO ESTÁ EN EL PLANO", 540, 1580, 56, "#ff4a5a", "#fff", { k: pop(PLANO7, t), rot: -0.03 }); }],
    [PUER7 - 0.25, (t, u) => { const k = eio(PUER7 - 0.25, PROH7 - 0.2, t); c.setTransform(1, 0, 0, 1, 0, 0); c.translate(540, 900); const z = mix(2.2, 4.2, k); c.scale(z, z); c.translate(-540, -835); corridor(t, 1, { red: 1 });
      screen(); if (t > NEGRA7 - 0.1) tagBox("PUERTA NEGRA", 540, 330, 66, INK, "#fff", { k: pop(NEGRA7 - 0.1, t), rot: 0.03 }); }],
    [PROH7 - 0.2, (t, u) => { const g = t > PISO7 - 0.05 ? 1 : 0; c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = "#050505"; c.fillRect(0, 0, WD, HT);
      const pulse = 0.5 + 0.5 * Math.sin(t * 6); c.fillStyle = RG(540, 760, 20, 900, ["rgba(255,40,40," + (0.35 + 0.25 * pulse) + ")", "rgba(255,40,40,0)"]); c.fillRect(0, 0, WD, HT);
      cam(540, 860, mix(1.0, 1.08, u / 2), g ? 10 : 2); RR(150, 520, 780, 560, 30, "#c0182a", 10); RR(175, 545, 730, 510, 22, null, 6); stroke(6, "#fff");
      TX("PROHIBIDO", 540, 660, 104, "#fff"); TX("PASAR", 540, 780, 104, "#fff");
      if (t > PISO7 - 0.1) { const gx = g ? Math.sin(t * 90) * 12 : 0; TX("PISO ???", 540 + gx, 950, 96, "#ffd23f"); if (Math.sin(t * 37) > 0.6) { c.save(); c.globalAlpha = 0.6; TX("PISO ???", 540 - gx * 2, 950, 96, "#46e0ff"); c.restore(); } }
      C(820, 1500, 40, "#8a7a5a", 6); }],
    // 8. la regla sigue igual (tarjeta de seguir en el overlay)
    [REGLA8 - 0.15, (t, u) => { cam(600, 1050, 1.0); const up = t > SUBE8 + 0.4;
      lobby(t, 1500, { rope: false, inside: (cy) => { nico({ x: 540, y: cy, s: 0.95, eyes: up ? "happy" : "big", mouth: up ? "grin" : "smile", arms: up ? [[2.6, 0.3], [2.6, 0.3]] : [[0.3, 0.1], [0.3, 0.1]], legs: [-0.12, 0.12] }); manager({ x: 720, y: cy - 45, s: 0.8, flip: true }); },
        panel: () => { RR(470, 560, 260, 120, 18, "#1c1418", 7); TX(up ? "280" : "279", 600, 625, 86, "#ffd23f"); if (up) { c.save(); c.globalAlpha = 1 - lin(SUBE8 + 0.4, SUBE8 + 1.2, t); C(600, 620, 120 * (1 + lin(SUBE8 + 0.4, SUBE8 + 1.2, t)), "rgba(255,220,80,0.4)", 0); c.restore(); } } });
      screen(); if (up) tagBox("+1 PISO", 540, 300, 80, "#3ddc84", INK, { k: pop(SUBE8 + 0.4, t), rot: -0.05 }); }],
    // 9. en el próximo video, Nico abre esa puerta
    [S[9] - 0.05, (t, u) => { const op = eio(ABRE9 + 0.1, ABRE9 + 1.1, t), reach = eo(S[9], ABRE9, t);
      c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = "#050505"; c.fillRect(0, 0, WD, HT); cam(560, 980, mix(1.0, 1.12, u / 3));
      RT(120, 120, 840, 1700, "#0b0b0d", 8); RR(220, 260, 640, 240, 20, "#c0182a", 7); TX("PROHIBIDO PASAR", 540, 340, 60, "#fff"); TX("PISO ???", 540, 430, 60, "#ffd23f");
      if (op > 0) { const gw = 90 * op; c.fillStyle = LG(130, 0, 130 + gw, 0, ["#d8fff0", "#46e0a0"]); c.fillRect(130, 130, gw, 1680); c.save(); c.globalAlpha = 0.5 * op; c.fillStyle = RG(130, 900, 10, 700, ["rgba(120,255,200,0.7)", "rgba(120,255,200,0)"]); c.fillRect(-600, 0, 1400, 1920); c.restore();
        if (t > ABRE9 + 0.7) for (const d of [-1, 1]) { E(130 + gw * 0.5 + d * 16, 880, 12, 8, "#ffe24a", 0); E(130 + gw * 0.5 + d * 16, 880, 3, 7, INK, 0); } }
      C(840, 1000, 46, GOLD, 7); C(840, 1000, 18, GOLD2, 0);
      const hx = mix(1250, 870, reach), hy = mix(1400, 1010, reach); LN(1300, 1700, hx, hy, 26); LN(1300, 1700, hx, hy, 14, "#e8842c"); C(hx, hy, 44, SKIN, 7);
      screen(); if (t > END - 1.6) tagBox("¿QUÉ HAY DETRÁS?", 540, 1580, 66, GOLD, INK, { k: pop(END - 1.6, t), rot: -0.03 }); }],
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
