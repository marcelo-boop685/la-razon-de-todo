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

  const T = __TIMES__; const END = T.total; const WS = T.w;
  const at = (p, after) => { after = after || 0; for (const [k, s] of WS) if (s >= after - 0.01 && k.startsWith(p)) return s; return after; };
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
    if (o.glasses) { for (const sd of [-1, 1]) C(hx + sd * 0.34 * R, hy - 0.05 * R, 0.26 * R, "rgba(200,230,255,0.25)", lw * 0.8); LN(hx - 0.08 * R, hy - 0.08 * R, hx + 0.08 * R, hy - 0.08 * R, lw * 0.8); }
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
    } else if (kind === "helmet") {
      c.beginPath(); c.arc(hx, hy - 0.12 * R, R * 1.04, PI * 1.02, PI * 1.98); c.closePath(); fs(o.hc || "#f5c518", lw); RR(hx - 1.12 * R, hy - 0.26 * R, 2.24 * R, 0.18 * R, 0.08 * R, o.hc || "#f5c518", lw * 0.8); LN(hx, hy - 1.12 * R, hx, hy - 0.3 * R, lw * 0.7, "rgba(0,0,0,0.25)");
    } else if (kind === "curly") {
      for (let i = 0; i < 9; i++) { const a = PI * (1.05 + i * 0.1); C(hx + Math.cos(a) * R * 0.92, hy + Math.sin(a) * R * 0.92, 0.24 * R, o.hc || "#2a1a14", lw * 0.8); }
    }
  }
  const DUST = []; for (let i = 0; i < 34; i++) DUST.push([rnd(), rnd(), 1.6 + rnd() * 2.8, rnd()]);
  const BUBS = []; for (let i = 0; i < 22; i++) BUBS.push([rnd() * 2 - 1, rnd(), 0.4 + rnd() * 0.8, rnd()]);
  const grain = document.createElement("canvas"); grain.width = 540; grain.height = 960;
  { const g = grain.getContext("2d"); const im = g.createImageData(540, 960); for (let i = 0; i < im.data.length; i += 4) { const v = 128 + (rnd() - 0.5) * 80; im.data[i] = im.data[i + 1] = im.data[i + 2] = v; im.data[i + 3] = 255; } g.putImageData(im, 0, 0); }
