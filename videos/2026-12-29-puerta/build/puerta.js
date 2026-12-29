  // ===================== "¿Por qué olvidas a qué ibas al cruzar una puerta?" — siluetas + motion graphics =====================
  const Y_ = (k, d) => w(k, d);
  const OLV = Y_("olvidaste", 1.7), NO1 = Y_("no", 3.3), CABEZA = Y_("cabeza", 4.26), TU = Y_("tu", 5.06), CERRAR = Y_("cerrar", 6.3), PEST = Y_("pestana", 6.7);
  const CADA = Y_("cada", 7.66), PUERTA1 = Y_("puerta", 8.7), CORTE = Y_("corte", 9.94), ESCENA = Y_("escena", 10.34), CAPI = Y_("capitulo", 11.7);
  const YMANDA = Y_("ymanda", 12.5), ARCH = Y_("archivo", 13.46), ENFO = Y_("enfocarse", 14.06), NUEVO = Y_("nuevo", 15.14);
  const POREZO = Y_("por", 15.82), PARADO = Y_("parado", 16.62), NADA = Y_("nada", 17.62), YNO = Y_("yno", 18.41), REGRESAR = Y_("regresar", 19.22), ARREGLA = Y_("arregla", 20.34);
  const EN = Y_("en", 21.14), EXPER = Y_("experimento", 21.62), VOLVER = Y_("volver", 22.18), DEVOLVIO = Y_("devolvio", 23.3), RECUERDO = Y_("recuerdo", 23.7);
  const LO = Y_("lo", 24.54), RECORDAR = Y_("recordar", 25.62), HACIENDO = Y_("haciendo", 26.7), JUSTO = Y_("justo", 27.38), CRUZAR = Y_("cruzar", 28.02);
  const ASI = Y_("asi", 28.9), PROXIMA = Y_("proxima", 29.54), CRUCES = Y_("cruces", 30.21);
  const SIL = "#0b0d16", WALL = "#2a3150", WALL2 = "#232944", FLOOR_C = "#1a1f35", FAR = "rgba(150,165,210,0.13)", RED = "#ff4d4d", GREEN = "#5be37a";
  const FLOOR = 1120;
  let seed = 11; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  const DUST = []; for (let i = 0; i < 46; i++) DUST.push([rnd() * 2400, rnd() * 1920, 2 + rnd() * 6, rnd()]);

  // ---------- 3 planos ----------
  function farLayer(tx, t, o) { // LEJOS: pasillo/retícula de bajo contraste, se mueve lento
    o = o || {}; c.fillStyle = LG(0, 0, 0, HT, [o.top || "#151a2d", o.mid || WALL2, "#121628"]); c.fillRect(-600, -600, WD + 1200, HT + 1200);
    const ox = -((tx * 0.22) % 220 + 220) % 220;
    for (let x = ox - 660; x < WD + 660; x += 220) { RT(x, 180, 70, FLOOR - 180, "rgba(255,255,255,0.025)", 0); LN(x, 180, x, FLOOR, 3, FAR); }
    for (let y = 300; y < FLOOR; y += 160) LN(0, y, WD, y, 2, "rgba(150,165,210,0.06)");
    c.fillStyle = FLOOR_C; c.fillRect(-600, FLOOR, WD + 1200, HT - FLOOR + 600);
    for (let k = -8; k <= 8; k++) { const fx = 540 + k * 260 - ((tx * 0.6) % 260); LN(fx, FLOOR, 540 + (fx - 540) * 3.2, HT, 3, "rgba(150,165,210,0.07)"); }
    LN(-600, FLOOR, WD + 600, FLOOR, 4, "rgba(150,165,210,0.18)");
  }
  function nearLayer(tx, t, o) { // CERCA: jambas y partículas con paralaje fuerte (borrosas)
    o = o || {}; const sp = o.sp || 1.9, gap = o.gap || 1500;
    c.save(); c.filter = "blur(" + (o.blur || 10) + "px)";
    const off = -(((tx * sp) % gap) + gap) % gap;
    for (let x = off - gap + (o.shift || 0); x < WD + gap; x += gap) { RT(x, -100, 120, HT + 200, "#05060c", 0); RT(x + 120, -100, 14, HT + 200, "rgba(255,212,59,0.25)", 0); }
    c.restore();
    DUST.forEach((d) => { const x = ((d[0] - tx * (1.4 + d[3])) % 2400 + 2400) % 2400 - 600, y = (d[1] + Math.sin(t * 0.7 + d[3] * 9) * 20); C(x, y, d[2] * (o.dust || 1), "rgba(255,240,200," + (0.06 + 0.1 * d[3]) + ")", 0); });
  }
  function doorFrame(x, y, wdt, h, o) { // MEDIO: marco de puerta
    o = o || {}; const j = o.j || 34;
    E(x, y + 6, wdt * 0.62, 18, "rgba(0,0,0,0.35)", 0);
    RT(x - wdt / 2, y - h, wdt, h, o.inside || "rgba(255,240,200,0.07)", 0);
    RT(x - wdt / 2 - j, y - h - j, j, h + j, o.col || "#3a4268", 5); RT(x + wdt / 2, y - h - j, j, h + j, o.col || "#3a4268", 5); RT(x - wdt / 2 - j, y - h - j, wdt + j * 2, j, o.col || "#3a4268", 5);
    if (o.glow) LN(x - wdt / 2, y, x + wdt / 2, y, 8, "rgba(255,212,59," + o.glow + ")");
  }
  // ---------- cara (ojos con parpadeo, cejas, boca) ----------
  const EYE = "#f4f1ea", PUP = "#0b0d16";
  function face(hx, hy, r, exp, side, t) {
    exp = exp || "ok"; t = t == null ? (TT || 0) : t;
    const ph = ((t + hx * 0.0007) % 3.3), blink = ph < 0.12 ? Math.max(0.08, Math.abs(ph - 0.06) / 0.06) : 1;
    const wide = exp === "sorpresa" ? 1.3 : exp === "vacio" ? 0.95 : 1;
    let eh = (exp === "cerrado" ? 0 : 1) * blink * wide, pr = exp === "vacio" ? 0.07 : exp === "sorpresa" ? 0.09 : 0.12;
    let lx = 0, ly = 0; if (exp === "duda") { lx = 0.06; ly = -0.08; } if (exp === "run") lx = 0.1; if (exp === "pensar") { lx = -0.05; ly = -0.12; }
    const eyes = side ? [[0.42, -0.08]] : [[-0.36, -0.06], [0.36, -0.06]];
    eyes.forEach(([ex, ey], i) => {
      const X = hx + ex * r, Y = hy + ey * r, w = (side ? 0.2 : 0.23) * r * (exp === "sorpresa" ? 1.15 : 1), h = 0.27 * r * eh;
      if (eh > 0.05) { E(X, Y, w, h, EYE, 0); c.save(); c.beginPath(); c.ellipse(X, Y, w, h, 0, 0, TAU); c.clip(); C(X + lx * r + (side ? 0.05 * r : 0), Y + ly * r, pr * r, PUP, 0); C(X + lx * r - 0.04 * r, Y + ly * r - 0.05 * r, 0.035 * r, "#fff", 0); c.restore(); }
      else { c.beginPath(); c.arc(X, Y - 0.02 * r, w * 0.9, 0.25, PI - 0.25); stroke(0.07 * r, EYE); }
      // cejas
      const bx = X, by = Y - 0.42 * r - (exp === "sorpresa" ? 0.1 * r : 0); let a = 0, up = 0;
      if (exp === "run") a = i === 0 && !side ? 0.32 : -0.32;
      if (exp === "duda") { up = (i === (side ? 0 : 1)) ? 0.12 * r : 0; a = (i === (side ? 0 : 1)) ? -0.15 : 0.1; }
      if (exp === "molesto") a = i === 0 && !side ? 0.4 : -0.4;
      if (exp === "triste") a = i === 0 && !side ? -0.3 : 0.3;
      c.save(); c.translate(bx, by - up); c.rotate(a); LN(-w * 1.05, 0, w * 1.05, 0, 0.09 * r, EYE); c.restore();
    });
    const mx = hx + (side ? 0.45 * r : 0), my = hy + 0.46 * r, mw = (side ? 0.2 : 0.3) * r;
    c.save(); c.lineCap = "round";
    if (exp === "sorpresa") E(mx, my + 0.04 * r, 0.12 * r, 0.16 * r, "#2a0d12", 0), c.beginPath(), c.ellipse(mx, my + 0.04 * r, 0.12 * r, 0.16 * r, 0, 0, TAU), stroke(0.05 * r, EYE);
    else if (exp === "feliz" || exp === "ok") { c.beginPath(); c.arc(mx, my - 0.18 * r, mw, 0.5, PI - 0.5); stroke(0.08 * r, EYE); }
    else if (exp === "duda") { c.beginPath(); c.moveTo(mx - mw, my); c.quadraticCurveTo(mx - mw * 0.3, my - 0.08 * r, mx, my); c.quadraticCurveTo(mx + mw * 0.4, my + 0.08 * r, mx + mw * 0.9, my - 0.04 * r); stroke(0.07 * r, EYE); }
    else if (exp === "molesto" || exp === "triste") { c.beginPath(); c.arc(mx, my + 0.2 * r, mw * 0.8, PI + 0.6, -0.6); stroke(0.08 * r, EYE); }
    else if (exp === "run") { RR(mx - mw * 0.6, my - 0.05 * r, mw * 1.2, 0.13 * r, 0.06 * r, EYE, 0); }
    else LN(mx - mw * 0.55, my, mx + mw * 0.55, my, 0.07 * r, EYE); // vacio / pensar / cerrado
    c.restore();
  }
  // ---------- silueta ----------
  function fig(x, y, s, o) {
    o = o || {}; const run = o.run || 0, ph = o.ph || 0, f = o.face == null ? 1 : o.face, sq = o.sq || 0;
    c.save(); c.translate(x, y); E(0, 4, 120 * s * (1 - 0.2 * run), 16 * s, "rgba(0,0,0,0.45)", 0); // sombra de contacto
    c.scale(s * (1 + sq * 0.5), s * (1 - sq)); c.scale(f === 0 ? 1 : 1, 1);
    const fx = f === 0 ? 0 : f; c.rotate((o.lean || 0) * (fx || 1));
    const limb = (x0, y0, a1, l1, a2, l2, wdt) => { const x1 = x0 + Math.sin(a1) * l1, y1 = y0 + Math.cos(a1) * l1, x2 = x1 + Math.sin(a1 + a2) * l2, y2 = y1 + Math.cos(a1 + a2) * l2;
      c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.lineTo(x2, y2); c.lineCap = "round"; c.lineJoin = "round"; c.lineWidth = wdt; c.strokeStyle = SIL; c.stroke(); };
    const sw = Math.sin(ph), bob = Math.abs(Math.cos(ph)) * 18 * run;
    c.translate(0, -bob);
    if (f === 0) { // de frente
      const brea = Math.sin((TT || 0) * 2.2) * 3;
      limb(-30, -250, 0.05, 125, 0, 125, 40); limb(30, -250, -0.05, 125, 0, 125, 40);
      RR(-62, -430 + brea, 124, 200, 52, SIL, 0);
      limb(-70, -410 + brea, 0.18 + (o.armL || 0), 110, -0.1, 105, 32); limb(70, -410 + brea, -0.18 - (o.armR || 0), 110, 0.1, 105, 32);
      if (!o.noHead) { C(0, -492 + brea, 62, SIL, 0); face(0, -492 + brea, 62, o.exp); }
      c.save(); c.globalAlpha = 0.9; if (!o.noHead) { c.beginPath(); c.arc(0, -492 + brea, 64, -2.6, -0.5); stroke(5, GOLD); } c.restore();
    } else {
      c.scale(fx, 1);
      const a = sw * 0.75 * run, k = 0.35 + 0.9 * run * Math.max(0, -Math.cos(ph));
      const k2 = 0.35 + 0.9 * run * Math.max(0, Math.cos(ph));
      limb(0, -250, -a, 125, k * 0.9, 125, 40); limb(0, -250, a, 125, k2 * 0.9, 125, 40);
      c.save(); c.rotate(0.18 * run); RR(-55, -440, 110, 210, 50, SIL, 0);
      limb(0, -410, a * 1.1 + 0.15 * run, 110, -0.9 * run - 0.1, 100, 32); limb(0, -410, -a * 1.1 + 0.15 * run, 110, -0.9 * run - 0.1, 100, 32);
      C(12, -500, 62, SIL, 0); face(12, -500, 62, o.exp || "run", 1); c.beginPath(); c.arc(12, -500, 64, -1.7, 0.4); stroke(5, GOLD); c.restore();
    }
    c.restore();
  }
  // pestaña de navegador
  function tab(x, y, s, label, o) {
    o = o || {}; if (s <= 0.001) return; c.save(); c.translate(x, y); c.scale(s * (o.sx || 1), s * (o.sy || 1));
    c.save(); c.shadowColor = "rgba(0,0,0,0.5)"; c.shadowBlur = 24; c.shadowOffsetY = 10;
    c.beginPath(); c.moveTo(-190, 50); c.quadraticCurveTo(-170, 50, -165, 30); c.lineTo(-150, -34); c.quadraticCurveTo(-144, -50, -124, -50); c.lineTo(124, -50); c.quadraticCurveTo(144, -50, 150, -34); c.lineTo(165, 30); c.quadraticCurveTo(170, 50, 190, 50); c.closePath();
    c.fillStyle = o.bg || GOLD; c.fill(); c.restore();
    TX(label, -14, 2, 40, o.ink || INK, { w: 280 });
    const xh = o.xh || 0; C(124, 2, 22 + 6 * xh, xh > 0 ? RED : "rgba(0,0,0,0.15)", 0); LN(114, -8, 134, 12, 5, xh > 0 ? "#fff" : INK); LN(134, -8, 114, 12, 5, xh > 0 ? "#fff" : INK);
    c.restore();
  }
  function keyIcon(x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); C(-30, 0, 26, null, 12); LN(-4, 0, 50, 0, 12, INK); LN(34, 0, 34, 18, 10, INK); LN(48, 0, 48, 14, 10, INK); c.restore(); }
  function ramBar(x, y, pct, shk) {
    c.save(); c.translate(x + shk, y); RR(-170, -34, 340, 68, 18, "rgba(5,6,12,0.85)", 4); TX("RAM", -118, 2, 34, "#fff");
    RR(-70, -18, 220, 36, 10, "rgba(255,255,255,0.12)", 0); if (pct > 0.005) RR(-70, -18, 220 * pct, 36, 10, pct > 0.35 ? GOLD : RED, 0);
    TX(Math.round(pct * 100) + "%", 40, 2, 30, "#fff", { st: 6 }); c.restore();
  }
  const bump = (t0, t, d) => t < t0 ? 0 : Math.exp(-(t - t0) / (d || 0.12)) * Math.sin((t - t0) * 26); // rebote amortiguado

  // ---------- escena 0 (y cola del bucle): cruza la puerta ----------
  const V = 900;
  function silX(tt) {
    if (tt < -0.8) return -270;
    if (tt < -0.4) { const u = (tt + 0.8) / 0.4; return -270 + V * 0.4 / 2 * u * u; }
    if (tt < 0.3) return 540 + V * (tt - 0.3);
    return 540 + V * 0.35 * (1 - Math.exp(-(tt - 0.3) / 0.35));
  }
  const runAmt = (tt) => tt < -0.8 ? 0 : tt < -0.6 ? lin(-0.8, -0.6, tt) : tt < 0.35 ? 1 : 1 - lin(0.35, 1.0, tt);
  function phase(tt) { let d = 0; const N = 40, a = -0.8; if (tt <= a) return 0; for (let i = 0; i < N; i++) { const u0 = a + (tt - a) * i / N, u1 = a + (tt - a) * (i + 1) / N; d += Math.abs(silX(u1) - silX(u0)); } return d / 62; }
  function scene0(tt) {
    const sx = silX(tt), camX = Math.max(140, sx + 330);
    const cx = (wx) => wx - camX + 540;
    farLayer(camX, tt);
    // segundo cuarto más cálido detrás de la puerta (se nota el "cambio de capítulo")
    c.save(); c.beginPath(); c.rect(cx(540) + 17, 0, WD * 3, FLOOR); c.clip(); c.fillStyle = "rgba(255,212,59,0.05)"; c.fillRect(0, 0, WD * 4, FLOOR); c.restore();
    doorFrame(cx(540), FLOOR, 300, 640, { glow: tt > 0.25 && tt < 0.7 ? 1 - lin(0.3, 0.7, tt) : 0 });
    // giro antes de correr (cola del bucle)
    let face = 1, sq = 0;
    if (tt < -0.8) { const u = lin(-1.75, -0.95, tt); face = u < 0.5 ? 0 : 1; sq = 0.12 * Math.sin(u * PI) - 0.08 * bump(-0.95, tt, 0.1); }
    const run = runAmt(tt);
    fig(cx(sx), FLOOR, 1, { face, run, ph: phase(tt), sq, lean: 0.12 * run, exp: tt >= 0.42 ? "duda" : tt >= 0.3 ? "sorpresa" : face === 0 ? "ok" : "run" });
    // pestaña sobre la cabeza
    const hx = cx(sx) + 10, hy = FLOOR - 640 - Math.abs(Math.cos(phase(tt))) * 18 * run;
    if (tt < 0.42) { const pin = tt < -1.0 ? popk(-1.75, tt) : 1, xh = tt > 0.26 ? 1 : 0; const cl = lin(0.3, 0.42, tt);
      const sxk = cl > 0 ? Math.max(0, 1 - cl * 1.1) * (1 + 0.25 * Math.sin(cl * PI)) : 1, syk = cl > 0 ? 1 + 0.35 * Math.sin(cl * PI) : 1;
      tab(hx, hy, pin, "LAS LLAVES", { xh, sx: sxk, sy: syk }); if (cl === 0) keyIcon(hx - 150 * pin, hy, 0.45 * pin); }
    if (tt >= 0.42) { const k = popk(0.42, tt) + 0.15 * bump(0.42, tt, 0.15); c.save(); c.translate(hx, hy - 10); c.scale(k, k); TX("?", 0, 0, 170, GOLD, { st: 16 }); c.restore(); }
    if (tt >= 0.35) { const p = 1 - eio(0.36, 0.62, tt), shk = tt < 0.75 ? Math.sin(tt * 90) * 12 * (1 - lin(0.36, 0.75, tt)) : 0; ramBar(cx(sx) + 20, FLOOR - 860, Math.max(0, p), shk); }
    nearLayer(camX, tt, { shift: 700 });
    screen(); if (tt >= 0.3 && tt < 0.3167) { c.fillStyle = "rgba(255,255,255,0.85)"; c.fillRect(0, 0, WD, HT); }
  }

  const SH = [
    [0, (t) => { screen(); scene0(t); }],
    // 1 — "y ya olvidaste a qué ibas": parado, ? grande, burbuja vacía
    [1.62, (t) => {
      const u = sm(1.62, 3.25, t); screen(); cam(540, 900, 1.0 + 0.12 * u);
      farLayer(200 + 60 * u, t, { mid: "#2c2a44" });
      fig(540, FLOOR, 1, { face: 0, sq: 0.06 * bump(1.62, t, 0.12), armL: 0.1, armR: 0.1, exp: "duda" });
      const k = 1 + 0.05 * Math.sin(t * 6); c.save(); c.translate(540, 330); c.scale(k, k); TX("?", 0, 0, 220, GOLD, { st: 18 }); c.restore();
      const bk = popk(OLV - 0.1, t); if (bk > 0) { c.save(); c.translate(745, 430); c.scale(bk, bk); c.setLineDash([18, 14]); E(0, 0, 150, 100, "rgba(255,255,255,0.06)", 0); c.beginPath(); c.ellipse(0, 0, 150, 100, 0, 0, TAU); stroke(8, "rgba(255,255,255,0.7)"); c.setLineDash([]); C(-120, 120, 18, null, 6); C(-150, 160, 10, null, 5); c.restore(); }
      screen(); nearLayer(-260 * u, t, { blur: 14, shift: -900 });
    }],
    // 2 — "no estás perdiendo la cabeza": la cabeza se separa con resorte y regresa; ES NORMAL
    [NO1 - 0.12, (t) => {
      screen(); cam(540, 820, 1.55 + 0.05 * sm(NO1, TU, t));
      farLayer(400 + 40 * (t - NO1), t, { mid: "#2c2a44" });
      fig(540, FLOOR, 1, { face: 0, noHead: t >= CABEZA - 0.3 && t < CABEZA + 0.5, exp: t < CABEZA + 0.1 ? "sorpresa" : "feliz" });
      const lift = t < CABEZA - 0.3 ? 0 : t < CABEZA ? eo(CABEZA - 0.3, CABEZA, t) * 70 : 70 * (1 - eo(CABEZA, CABEZA + 0.18, t)) - 18 * bump(CABEZA + 0.18, t, 0.1);
      if (t >= CABEZA - 0.3 && t < CABEZA + 0.5) { C(540, FLOOR - 492 - lift, 62, SIL, 0); face(540, FLOOR - 492 - lift, 62, "sorpresa"); c.beginPath(); c.arc(540, FLOOR - 492 - lift, 64, -2.6, -0.5); stroke(5, GOLD); }
      screen(); nearLayer(500 + 120 * (t - NO1), t, { blur: 16, shift: -200 });
      if (t > CABEZA + 0.1) { const k = popk(CABEZA + 0.1, t); c.save(); c.translate(540, 470); c.scale(k, k); c.rotate(-0.06); RR(-290, -64, 580, 128, 30, "rgba(11,13,22,0.75)", 0); c.lineWidth = 12; c.strokeStyle = GREEN; c.stroke(); TX("ES NORMAL ✓", 0, 4, 62, GREEN, { w: 520 }); c.restore(); }
    }],
    // 3 — "tu cerebro te acaba de cerrar la pestaña": navegador dentro de la cabeza
    [TU - 0.12, (t) => {
      screen(); cam(540, 900, 1.0 + 0.04 * sm(TU, CADA, t));
      farLayer(0, t, { mid: "#26213d" });
      c.save(); c.globalAlpha = 0.95; C(540, 760, 400, SIL, 0); RR(380, 1060, 320, 220, 60, SIL, 0); c.beginPath(); c.arc(540, 760, 404, -2.6, -0.4); stroke(8, GOLD); c.restore();
      RR(250, 560, 580, 360, 26, "#1c2036", 5);
      const cl = lin(PEST, PEST + 0.22, t), gone = t >= PEST + 0.22;
      tab(380 + (gone ? 0 : 0), 610, 0.62, "CEL", { bg: "#3a4268", ink: "#fff" });
      if (!gone) { const s = cl > 0 ? Math.max(0, 1 - cl) : 1, sy = 1 + 0.4 * Math.sin(cl * PI); tab(610, 610, 0.62 * (1 + 0.06 * bump(CERRAR, t, 0.08)), "¿A QUÉ IBA?", { xh: t > CERRAR - 0.05 ? 1 : 0, sx: s, sy }); }
      else { const k = popk(PEST + 0.22, t); c.save(); c.translate(580, 760); c.scale(k, k); TX("PESTAÑA CERRADA", 0, 0, 40, "rgba(255,255,255,0.75)"); c.restore(); }
      for (let i = 0; i < 4; i++) RT(290, 690 + i * 44, 500 - i * 70, 16, "rgba(255,255,255,0.08)", 0);
      screen(); nearLayer(80 * (t - TU), t, { blur: 12, shift: 200 });
    }],
    // 4 — "cada vez que cruzas una puerta, tu mente": de frente, viene hacia cámara y cruza
    [CADA - 0.12, (t) => {
      screen(); const u = lin(CADA - 0.12, CORTE - 0.1, t), z = Math.exp(mix(Math.log(1.0), Math.log(1.25), u));
      cam(540, 900, z);
      c.fillStyle = "#141932"; c.fillRect(-200, -200, WD + 400, HT + 400);
      for (let k = -6; k <= 6; k++) LN(540, 760, 540 + k * 400, HT + 200, 3, "rgba(150,165,210,0.08)");
      for (let r = 1; r < 6; r++) { const s = Math.pow(0.62, r); c.save(); c.globalAlpha = 0.35; RT(540 - 600 * s, 760 - 700 * s, 1200 * s, 1400 * s * 0.75, null, 0); c.lineWidth = 3; c.strokeStyle = FAR; c.strokeRect(540 - 600 * s, 760 - 700 * s, 1200 * s, 1050 * s); c.restore(); }
      const pass = PUERTA1, p = lin(CADA - 0.12, pass + 0.4, t), s = mix(0.45, 1.6, p * p);
      const dz = t < pass ? 1 : 1 + 2.2 * eo(pass, pass + 0.5, t);
      c.save(); c.translate(540, 1150); c.scale(dz, dz); c.translate(-540, -1150); doorFrame(540, 1150, 420, 760, { col: "#454f7d", j: 44 }); c.restore();
      fig(540, mix(1000, 1500, p * p), s, { face: 0, sq: 0.05 * Math.sin(t * 9), exp: t < pass ? "ok" : "vacio" });
      screen(); if (t >= pass && t < pass + 0.0167) { c.fillStyle = "rgba(255,255,255,0.85)"; c.fillRect(0, 0, WD, HT); }
      nearLayer(300 * (t - CADA), t, { blur: 16, dust: 1.4, shift: -500 });
    }],
    // 5 — "hace un corte de escena, como si cambiaras de capítulo": el marco gira y se vuelve claqueta
    [CORTE - 0.1, (t) => {
      screen(); cam(540, 880, 1);
      farLayer(-120 * (t - CORTE), t, { mid: "#1f2440" });
      const m = eio(CORTE - 0.1, CORTE + 0.32, t);
      c.save(); c.translate(540, 820); c.rotate(mix(0, -0.12, m)); const wdt = mix(420, 620, m), h = mix(760, 380, m);
      if (m < 1) { c.save(); c.globalAlpha = 1 - m; doorFrame(0, h / 2, wdt, h, { col: "#454f7d", j: 44 }); c.restore(); }
      if (m > 0) { c.save(); c.globalAlpha = m;
        RR(-310, -150, 620, 360, 18, "#10121c", 6);
        for (let r = 0; r < 3; r++) LN(-280, -40 + r * 90, 280, -40 + r * 90, 3, "rgba(255,255,255,0.35)");
        TX("ESCENA", -150, -80, 46, "#fff"); TX("2", 170, -80, 90, GOLD); TX("TOMA 1", -150, 12, 40, "rgba(255,255,255,0.8)"); TX("CUARTO NUEVO", 0, 110, 40, GOLD);
        const ang = t < ESCENA - 0.02 ? -0.55 * eo(CORTE + 0.2, ESCENA - 0.25, t) : -0.55 * (1 - eo(ESCENA - 0.02, ESCENA + 0.03, t)) + 0.05 * bump(ESCENA + 0.03, t, 0.08);
        c.save(); c.translate(-310, -150); c.rotate(ang); RR(0, -64, 620, 64, 8, "#fff", 6);
        for (let i = 0; i < 6; i++) PL([30 + i * 100, -64, 80 + i * 100, -64, 50 + i * 100, 0, 0 + i * 100, 0], "#10121c", 0); c.restore();
        RR(-310, -220, 620, 70, 8, "#fff", 6); for (let i = 0; i < 6; i++) PL([20 + i * 100 - 310, -220, 70 + i * 100 - 310, -220, 40 + i * 100 - 310, -150, -10 + i * 100 - 310, -150], "#10121c", 0);
        c.restore(); }
      c.restore();
      const pf = eio(CAPI - 0.1, CAPI + 0.3, t);
      if (t > CAPI - 0.35) { const k = popk(CAPI - 0.35, t); c.save(); c.translate(540, 1460); c.scale(k, k);
        RR(-280, -70, 560, 140, 22, "#f3efe6", 6); TX("CAPÍTULO 2", 40, 3, 56, INK);
        c.save(); c.translate(-280, 0); c.scale(Math.cos(pf * PI), 1); if (pf < 0.5) { RR(0, -70, 280, 140, 18, "#e2dccb", 6); TX("CAP. 1", 140, 3, 46, INK); } c.restore();
        c.restore(); }
      screen(); nearLayer(-400 * (t - CORTE), t, { blur: 14, shift: 600 });
    }],
    // 6 — "y manda lo anterior al archivo… para enfocarse en el cuarto nuevo"
    [YMANDA - 0.08, (t) => {
      screen(); const wp = eio(ENFO - 0.15, ENFO + 0.25, t); cam(540 + 1080 * wp, 900, 1);
      c.save(); screen(); farLayer(1080 * wp * 1.0, t, { mid: "#22263f" }); c.restore(); cam(540 + 1080 * wp, 900, 1);
      // carpeta ARCHIVO
      const fx = 540, fy = 880, lid = t < ARCH + 0.05 ? -0.9 * (1 - eo(YMANDA, YMANDA + 0.3, t) * 0) : -0.9 * (1 - eo(ARCH + 0.05, ARCH + 0.2, t)) + 0.04 * bump(ARCH + 0.2, t, 0.08);
      RR(fx - 300, fy - 170, 240, 60, 14, "#c99a2e", 6); RR(fx - 300, fy - 130, 600, 380, 22, "#e5b13a", 6);
      const fl = lin(YMANDA, ARCH + 0.02, t);
      if (fl < 1) tab(mix(fx - 40, fx, fl), mix(fy - 520, fy - 20, eio(0, 1, fl)), mix(0.8, 0.35, fl), "¿A QUÉ IBA?", { sy: 1 + 0.25 * Math.sin(fl * PI) });
      c.save(); c.translate(fx - 300, fy + 250); c.rotate(lid); RR(0, -380, 600, 380, 22, GOLD, 6); TX("ARCHIVO", 300, -190, 72, INK); c.restore();
      E(fx, fy + 262, 320, 20, "rgba(0,0,0,0.35)", 0);
      // cuarto nuevo con foco
      const nx = 540 + 1080; c.save(); c.globalAlpha = 0.5 + 0.5 * wp; PL([nx - 90, 300, nx + 90, 300, nx + 360, FLOOR + 40, nx - 360, FLOOR + 40], "rgba(255,240,190,0.18)", 0); c.restore();
      RR(nx - 60, 250, 120, 60, 12, "#333a5e", 4);
      fig(nx, FLOOR, 1, { face: 0, exp: "vacio" });
      if (t > NUEVO - 0.2) { const k = popk(NUEVO - 0.2, t); c.save(); c.translate(nx, 470); c.scale(k, k); TX("CUARTO NUEVO", 0, 0, 66, GOLD, { st: 12 }); c.restore(); }
      screen(); nearLayer(1080 * wp * 1.0 + 60 * (t - YMANDA), t, { blur: 18, shift: 0 });
      if (wp > 0.05 && wp < 0.95) { c.save(); c.globalAlpha = 0.25 * Math.sin(wp * PI); for (let i = 0; i < 20; i++) RT(0, i * 96, WD, 30, "#fff", 0); c.restore(); }
    }],
    // 7 — "por eso te quedas parado, viendo la nada"
    [POREZO - 0.1, (t) => {
      const u = sm(POREZO, YNO, t); screen(); cam(540, 780, 1.15 + 0.35 * u);
      farLayer(80 * u, t, { mid: "#25233c" });
      fig(540, FLOOR, 1, { face: 0, sq: -0.04 * bump(PARADO, t, 0.1), exp: t < NADA ? "pensar" : "vacio" });
      const bk = popk(PARADO + 0.1, t); if (bk > 0) { c.save(); c.translate(760, 430); c.scale(bk, bk); c.setLineDash([16, 12]); c.beginPath(); c.ellipse(0, 0, 130, 86, 0, 0, TAU); stroke(7, "rgba(255,255,255,0.65)"); c.setLineDash([]);
        const dots = t < NADA ? Math.floor((t - PARADO) * 4) % 4 : 3; for (let i = 0; i < dots; i++) C(-40 + i * 40, 0, 10, "#fff", 0); c.restore(); }
      if (t > NADA) { const d = 1 - eo(NADA + 0.2, NADA + 0.6, t); c.save(); c.globalAlpha = d; TX("…", 540, 300, 140, GOLD); c.restore(); }
      screen(); nearLayer(-150 * u, t, { blur: 14, dust: 1.6, shift: -700 });
    }],
    // 8 — "y no: regresar no lo arregla" — rebobina: regresa por la puerta, la ? sigue
    [YNO - 0.1, (t) => {
      screen(); const u = lin(YNO - 0.1, EN - 0.1, t);
      const sx = mix(900, 200, eio(0, 0.75, u)), camX = 540 - 380 * eio(0, 0.75, u);
      const cx = (wx) => wx - camX + 540;
      farLayer(camX, t, { mid: "#1f2640" });
      doorFrame(cx(540), FLOOR, 300, 640, {});
      fig(cx(sx), FLOOR, 1, { face: u < 0.78 ? -1 : 0, run: u < 0.75 ? 1 - lin(0.6, 0.75, u) : 0, ph: -sx / 62, exp: u < 0.78 ? "duda" : "molesto" });
      const k = 1 + 0.05 * Math.sin(t * 7); c.save(); c.translate(cx(sx), FLOOR - 660); c.scale(k, k); TX("?", 0, 0, 170, GOLD, { st: 16 }); c.restore();
      screen(); nearLayer(camX, t, { blur: 12, shift: 300 });
      if (u < 0.75) { c.save(); c.globalAlpha = 0.8; PL([200, 300, 140, 340, 200, 380], "#fff", 0); PL([270, 300, 210, 340, 270, 380], "#fff", 0); c.restore(); grainy(t); }
      if (t > ARREGLA - 0.05) { cam(540, 960, 1); const k2 = popk(ARREGLA - 0.05, t); c.save(); c.translate(540, 520); c.scale(k2, k2); c.rotate(-0.06); RR(-300, -66, 600, 132, 30, null, 0); c.lineWidth = 12; c.strokeStyle = RED; c.stroke(); TX("REGRESAR ✕", 0, 4, 70, RED); c.restore(); }
    }],
    // 9 — "en el experimento, volver al cuarto no les devolvió el recuerdo": diagrama A → B → A
    [EN - 0.1, (t) => {
      screen(); cam(540, 900, 1 + 0.03 * sm(EN, LO, t));
      c.fillStyle = LG(0, 0, 0, HT, ["#121730", "#1b2142"]); c.fillRect(0, 0, WD, HT);
      for (let x = ((-(t * 20)) % 60) - 60; x < WD + 60; x += 60) LN(x, 0, x, HT, 2, "rgba(150,165,210,0.06)"); for (let y = 0; y < HT; y += 60) LN(0, y, WD, y, 2, "rgba(150,165,210,0.06)");
      const R = [[220, "CUARTO A"], [540, "CUARTO B"], [860, "CUARTO A"]];
      R.forEach(([x, lb], i) => { const k = popk(EN + i * 0.12, t); if (k <= 0) return; c.save(); c.translate(x, 820); c.scale(k, k); RR(-140, -150, 280, 300, 24, i === 1 ? "#2b3157" : "#303a66", 6); TX(lb, 0, -105, 34, i === 2 ? GOLD : "#fff"); c.restore(); });
      [380, 700].forEach((x, i) => { const k = popk(EN + 0.3 + i * 0.1, t); if (k > 0) { c.save(); c.translate(x, 820); c.scale(k, k); RT(-14, -90, 28, 180, GOLD, 4); c.restore(); } });
      const p = eio(VOLVER - 0.3, DEVOLVIO + 0.1, t), dx = mix(220, 860, p);
      if (t > VOLVER - 0.3) { fig(dx, 900, 0.22, { face: 1, run: p > 0 && p < 1 ? 1 : 0, ph: dx / 20 }); }
      const mem = dx < 380 ? 1 : dx < 400 ? mix(1, 0.35, (dx - 380) / 20) : 0.35;
      RR(240, 1440, 600, 50, 25, "rgba(255,255,255,0.12)", 0); RR(240, 1440, 600 * mem, 50, 25, mem > 0.5 ? GREEN : RED, 0); TX("RECUERDO", 540, 1400, 40, "#fff");
      if (t > DEVOLVIO) { const k = popk(DEVOLVIO, t); c.save(); c.translate(860, 600); c.scale(k, k); TX("✕", 0, 0, 120, RED, { st: 12 }); c.restore(); }
      sign([["ESTUDIO ", "#fff"], ["2011", GOLD]], EXPER - 0.1, t, { y: 400, size: 64 });
      screen(); c.save(); c.filter = "blur(14px)"; RT(-60 + ((t * 400) % 1400) - 300, -100, 110, HT + 200, "#05060c", 0); c.restore();
      DUST.slice(0, 20).forEach((d) => C(((d[0] - t * 500) % 1400 + 1400) % 1400 - 160, d[1], d[2], "rgba(255,240,200,0.12)", 0));
    }],
    // 10 — "lo que sí ayuda es recordar qué estabas haciendo justo antes de cruzar"
    [LO - 0.1, (t) => {
      screen(); cam(540, 900, 1);
      farLayer(-40 * (t - LO), t, { mid: "#232842" });
      // tira de película que rebobina
      const roll = 1320 * (0.82 * lin(LO - 0.1, JUSTO, t) + 0.18 * eo(JUSTO, CRUZAR, t)); // rebobina: de CUARTO NUEVO a LLAVES
      const FR = ["CUARTO NUEVO", "PUERTA", "PASILLO", "COCINA", "LLAVES"];
      c.save(); c.translate(540, 780); RT(-700, -170, 1400, 340, "#0c0e18", 0);
      for (let i = -12; i < 12; i++) { RT(-760 + i * 60 + ((roll) % 60), -160, 30, 22, "rgba(255,255,255,0.25)", 0); RT(-760 + i * 60 + ((roll) % 60), 138, 30, 22, "rgba(255,255,255,0.25)", 0); }
      FR.forEach((lb, i) => { const X = (4 - i) * 330 - 1320 + roll; const lit = i === 4 && t > CRUZAR; RR(X - 140, -110, 280, 220, 14, lit ? GOLD : "#2c3357", 4); TX(lb, X, 0, 30, lit ? INK : "#fff", { w: 250 }); if (i === 4) keyIcon(X, 60, 0.6); });
      c.restore();
      if (t < JUSTO) { c.save(); c.globalAlpha = 0.85; PL([200, 470, 140, 510, 200, 550], "#fff", 0); PL([270, 470, 210, 510, 270, 550], "#fff", 0); c.restore(); }
      // cabeza de perfil con ojos cerrados
      c.save(); c.translate(540, 1560); C(0, -60, 120, SIL, 0); RR(-90, 40, 180, 200, 60, SIL, 0); c.beginPath(); c.arc(0, -60, 124, -2.6, -0.3); stroke(6, GOLD); face(0, -60, 120, t > CRUZAR ? "feliz" : "cerrado"); c.restore();
      if (t > CRUZAR) { const k = popk(CRUZAR, t) + 0.1 * bump(CRUZAR, t, 0.15); glow(540, 1360, 260 * k, "rgba(255,212,59,0.45)", 1); c.save(); c.translate(540, 1340); c.scale(k, k); C(0, -20, 60, GOLD, 6); RR(-26, 36, 52, 34, 8, "#888", 4); c.restore(); }
      sign([["RECUERDA QUÉ HACÍAS ", "#fff"], ["ANTES", GOLD]], RECORDAR - 0.1, t, { y: 400, size: 56 });
      screen(); nearLayer(-500 * (t - LO), t, { blur: 14, shift: 100 });
    }],
    // 11 — "así que la próxima vez que cruces una puerta…" → gira y corre: es el cuadro 0
    [ASI - 0.1, (t) => { screen(); scene0(Math.max(-2.6, t - END)); }],
  ];
  function grainy(t) { c.save(); c.globalAlpha = 0.07; for (let i = 0; i < 14; i++) RT(0, ((t * 900 + i * 157) % HT), WD, 3, "#fff", 0); c.restore(); }

  function draw(t) {
    TT = t; c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, WD, HT);
    let i = 0; while (i + 1 < SH.length && t >= SH[i + 1][0]) i++;
    c.save(); SH[i][1](t, t - SH[i][0]); c.restore();
    screen(); const ct = t - SH[i][0]; if (i > 0 && i < SH.length - 1 && ct < 0.0167) { c.fillStyle = "rgba(255,255,255,0.4)"; c.fillRect(0, 0, WD, HT); }
  }
  let last = -1; const render = (t) => { if (Math.abs(t - last) < 1e-6) return; last = t; draw(t); };
  window.__drawAt = render; render(0);
  window.addEventListener("hf-seek", (e) => render((e.detail && e.detail.time) || 0));
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { last = -1; render(window.__lastT || 0); });
})();
