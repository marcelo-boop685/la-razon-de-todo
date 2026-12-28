  // ================== "Por qué las ventanas de los aviones son redondas" — escenas ==================
  const blur = (px) => { c.filter = px ? "blur(" + px + "px)" : "none"; };
  const SILVER = ["#ffffff", "#e9edf3", "#c3cad6"], BLUE = "#1f4fa8", SEA = ["#1b3a6b", "#0d2347"];
  // ---------- el avión (de lado, mira a la derecha). Escala 1 = 1050 px de largo ----------
  function planeBody(o, part) {
    // part: 0 completo, -1 sólo la cola (x<cut), 1 sólo la nariz (x>cut)
    const cut = o.cut == null ? 0 : o.cut;
    c.save();
    if (part) { c.beginPath(); if (part < 0) { c.moveTo(-900, -400); c.lineTo(cut + 12, -400); for (let k = 0; k <= 8; k++) c.lineTo(cut + (k % 2 ? -22 : 18), -70 + k * 22); c.lineTo(cut + 12, 400); c.lineTo(-900, 400); } else { c.moveTo(900, -400); c.lineTo(cut + 12, -400); for (let k = 0; k <= 8; k++) c.lineTo(cut + (k % 2 ? -22 : 18), -70 + k * 22); c.lineTo(cut + 12, 400); c.lineTo(900, 400); } c.closePath(); c.clip(); }
    // ala lejana
    PL([-40, -10, 120, -10, -60, -120, -130, -120], "#9aa3b2", 5);
    // cola
    PL([-470, -40, -400, -40, -470, -230, -530, -230], LG(0, -230, 0, -40, ["#dfe4ec", "#b9c1cf"]), 6);
    if (o.label) TX(o.label, -470, -150, 26, BLUE, { w: 900 });
    PL([-500, 20, -420, 20, -540, 70, -580, 70], "#b9c1cf", 5);
    // fuselaje
    c.beginPath(); c.moveTo(-560, -20); c.lineTo(-500, -58); c.lineTo(360, -58); c.bezierCurveTo(470, -58, 525, -22, 530, 8); c.bezierCurveTo(525, 40, 470, 60, 360, 60); c.lineTo(-440, 60); c.bezierCurveTo(-500, 60, -560, 20, -560, -20); c.closePath();
    c.fillStyle = LG(0, -58, 0, 60, o.dark ? ["#8a93a8", "#6a7388", "#4a5266"] : SILVER); c.fill();
    c.save(); c.clip(); RT(-600, 8, 1200, 14, BLUE, 0); RT(-600, 26, 1200, 5, BLUE, 0); c.fillStyle = "rgba(255,255,255,0.55)"; c.fillRect(-600, -50, 1200, 10); c.restore();
    stroke(6);
    // cabina
    PL([425, -38, 470, -36, 495, -18, 440, -18], "#26324a", 4);
    // ventanas
    for (let x = -390; x <= 330; x += 60) {
      if (o.round) { E(x, -24, 13, 16, o.lit ? "#ffe9a8" : "#2c3b5c", 4); E(x - 3, -29, 4, 5, "rgba(255,255,255,0.7)", 0); }
      else { RR(x - 19, -42, 38, 34, 4, o.lit ? "#ffe9a8" : "#2c3b5c", 4); RT(x - 13, -37, 8, 10, "rgba(255,255,255,0.6)", 0); }
    }
    // ala cercana con motores en la raíz (como el Comet)
    PL([-60, 34, 170, 34, -110, 210, -200, 210], LG(0, 34, 0, 210, ["#cfd6e2", "#9aa3b2"]), 6);
    for (const dx of [0, 70]) { E(140 - dx, 36, 26, 15, "#2b2f3a", 4); E(140 - dx, 36, 14, 8, "#0d0f14", 0); }
    if (o.fire) { for (let i = 0; i < 3; i++) { const fl = 0.6 + 0.4 * Math.sin(TT * 30 + i * 2); E(-620 - i * 70, 36 - 0 + i * 3, 70 * fl, 12, i ? "rgba(255,200,120,0.25)" : "rgba(255,170,80,0.5)", 0); } }
    c.restore();
  }
  function plane(o) {
    c.save(); c.translate(o.x, o.y); c.rotate(o.rot || 0); c.scale((o.flip ? -1 : 1) * (o.s || 1), o.s || 1);
    if (o.contrail) { c.save(); c.globalAlpha = 0.55; for (let i = 0; i < 8; i++) E(-640 - i * 160, 36, 110 + i * 30, 16 + i * 6, "#ffffff", 0); c.restore(); }
    if (o.split) {
      const k = o.split;
      c.save(); c.translate(-k * 120, k * 200); c.rotate(-k * 0.35); planeBody(o, -1); c.restore();
      c.save(); c.translate(k * 140, k * 320); c.rotate(k * 0.7); planeBody(o, 1); c.restore();
    } else planeBody(o, 0);
    c.restore();
  }
  // avión de hélice (los "demás")
  function propPlane(x, y, s) {
    c.save(); c.translate(x, y); c.scale(s, s);
    PL([-300, -20, -250, -20, -300, -130, -340, -130], "#d9b36a", 5);
    RR(-330, -40, 620, 80, 40, LG(0, -40, 0, 40, ["#f2d79a", "#c99a4a"]), 6);
    for (let i = 0; i < 7; i++) C(-200 + i * 60, -10, 11, "#3a3a4a", 3);
    PL([-30, 20, 90, 20, -20, 140, -90, 140], "#c99a4a", 5);
    E(300, 0, 10, 60 * Math.abs(Math.sin(TT * 40)) + 8, "rgba(60,60,60,0.5)", 0); C(296, 0, 12, "#444", 4);
    c.restore();
  }
  // ---------- fondos ----------
  function skyDay(t, o) {
    o = o || {};
    c.fillStyle = LG(0, -1500, 0, 2500, o.dusk ? ["#2b2a6e", "#c0508a", "#ffb36b"] : ["#3f86e0", "#8cc4f5", "#e7f4ff"]); c.fillRect(-4000, -4000, 9000, 9000);
    if (o.sun) { c.fillStyle = RG(o.sun[0], o.sun[1], 10, 520, o.dusk ? ["rgba(255,220,160,0.95)", "rgba(255,170,110,0)"] : ["rgba(255,255,230,0.9)", "rgba(255,255,230,0)"]); c.fillRect(-4000, -4000, 9000, 9000); C(o.sun[0], o.sun[1], 110, o.dusk ? "#ffe2b0" : "#fffbe6", 0); }
    const sp = o.speed == null ? 260 : o.speed;
    blur(6); for (let i = 0; i < 7; i++) { const x = ((i * 520 - t * sp * 0.4) % 3600 + 3600) % 3600 - 1300; cloud(x, -300 + (i * 337) % 1500, 110 + (i % 3) * 40, o.dusk ? ["#ffd9c6", "#f0a6b4", "#9a6a9a"] : null, 0); } blur(0);
    for (let i = 0; i < 5; i++) { const x = ((i * 700 - t * sp) % 3800 + 3800) % 3800 - 1300; cloud(x, 200 + (i * 491) % 1700, 160 + (i % 2) * 70, o.dusk ? ["#ffe6d6", "#f6b8c0", "#b07aa6"] : null, 5); }
  }
  function airport(t, o) {
    o = o || {};
    c.fillStyle = LG(0, -800, 0, 1200, ["#5fa3ea", "#bfe0fb"]); c.fillRect(-3000, -3000, 7000, 7000);
    blur(5); for (let i = 0; i < 5; i++) cloud(-400 + i * 520, 250 + (i % 2) * 120, 120, null, 0);
    // terminal (lejos)
    RT(-1400, 760, 3800, 420, "#e8dcc2", 0); for (let i = 0; i < 26; i++) RT(-1380 + i * 150, 820, 100, 140, "#7aa7c9", 0);
    RT(500, 520, 160, 300, "#d8ccb2", 0); RR(440, 470, 280, 80, 20, "#9ac0dc", 0); blur(0);
    // pista y pasto
    RT(-3000, 1180, 7000, 2000, "#6fb05a", 0); RT(-3000, 1240, 7000, 360, "#4b4f57", 6); for (let i = -20; i < 40; i++) RT(i * 200, 1410, 110, 18, "#f2f2f2", 0);
    RT(-3000, 1180, 7000, 14, "#5a9a48", 0);
  }
  function sea(t, o) {
    o = o || {};
    skyDay(t, { dusk: true, sun: [760, 900], speed: o.speed == null ? 120 : o.speed });
    c.fillStyle = LG(0, 1150, 0, 2400, ["#5a4f8a", "#24305e", "#0e1838"]); c.fillRect(-4000, 1150, 9000, 4000);
    c.save(); c.globalAlpha = 0.6; for (let i = 0; i < 40; i++) { const y = 1180 + (i * 37) % 900, x = ((i * 211 + t * 40) % 2600) - 800; LN(x, y, x + 60 + (i % 3) * 30, y, 4, i % 4 ? "rgba(255,190,170,0.6)" : "rgba(255,255,255,0.7)"); } c.restore();
    c.save(); c.globalAlpha = 0.45; c.fillStyle = LG(0, 1150, 0, 1700, ["#ffd2a0", "rgba(255,210,160,0)"]); c.fillRect(640, 1150, 240, 700); c.restore();
  }
  function hangar(t, o) {
    o = o || {};
    c.fillStyle = LG(0, -600, 0, 1600, ["#3a4256", "#59627a"]); c.fillRect(-3000, -3000, 7000, 7000);
    blur(3); for (let i = -6; i < 12; i++) { LN(i * 220, -800, i * 220 + 300, 900, 18, "#2a3042"); } for (let k = 0; k < 4; k++) LN(-2000, -400 + k * 260, 3000, -400 + k * 260, 14, "#2a3042");
    for (const x of [-200, 540, 1280]) { c.save(); c.globalAlpha = 0.35; PL([x - 40, -300, x + 40, -300, x + 420, 1500, x - 420, 1500], "#fff6d0", 0); c.restore(); RR(x - 70, -330, 140, 40, 12, "#eae6d8", 4); }
    blur(0);
    RT(-3000, 1380, 7000, 2000, LG(0, 1380, 0, 2200, ["#8d8f96", "#5c5e66"]), 6); for (let i = -10; i < 20; i++) LN(i * 260, 1380, i * 420 - 1500, 2400, 3, "rgba(0,0,0,0.15)");
    if (o.plane !== false) { blur(2); plane({ x: 700, y: 1040, s: 0.95, label: "COMET" }); blur(0); }
  }
  function cabin(t, o) {
    o = o || {}; // interior con ventana grande en el centro
    c.fillStyle = LG(0, 0, 0, 1920, ["#efe6d6", "#d9ccb4"]); c.fillRect(-2000, -2000, 5000, 6000);
    for (let i = -3; i < 6; i++) RT(i * 360 + 80, -2000, 6, 6000, "rgba(120,90,60,0.12)", 0);
    const r = o.round, wx = o.wx || 540, wy = o.wy || 820, ww = o.ww || 460, wh = o.wh || 520;
    c.save(); c.beginPath(); if (r) c.ellipse(wx, wy, ww * 0.42, wh * 0.5, 0, 0, TAU); else c.roundRect(wx - ww / 2, wy - wh / 2, ww, wh, 26); c.clip();
    c.translate(wx - 540, wy - 900); c.translate(540, 900); c.scale(0.55, 0.55); c.translate(-540, -900); skyDay(t, { speed: 520, sun: [900, 300] }); c.restore();
    c.beginPath(); if (r) c.ellipse(wx, wy, ww * 0.42 + 26, wh * 0.5 + 26, 0, 0, TAU); else c.roundRect(wx - ww / 2 - 26, wy - wh / 2 - 26, ww + 52, wh + 52, 40); c.lineWidth = 34; c.strokeStyle = "#c9bca4"; c.stroke(); stroke(6);
    c.beginPath(); if (r) c.ellipse(wx, wy, ww * 0.42, wh * 0.5, 0, 0, TAU); else c.roundRect(wx - ww / 2, wy - wh / 2, ww, wh, 26); stroke(7);
    if (o.before) o.before();
    // asientos
    for (const sx of [wx - 380, wx + 380]) { RR(sx - 150, 1180, 300, 520, 50, "#2f5aa8", 7); RR(sx - 120, 1130, 240, 120, 40, "#fff", 6); }
  }
  function tank(t, o) {
    o = o || {};
    c.fillStyle = LG(0, -800, 0, 1400, ["#7f93ad", "#c7d3e0"]); c.fillRect(-3000, -3000, 7000, 7000);
    blur(4); for (let i = 0; i < 8; i++) RT(-1200 + i * 420, 200, 300, 900, "#97a6b8", 0); for (let i = 0; i < 10; i++) LN(-1500 + i * 400, -600, -1300 + i * 400, 1200, 16, "#6b7c92"); blur(0);
    RT(-3000, 1500, 7000, 2000, "#6c6f76", 6);
    // tanque
    const wl = o.water == null ? 1 : o.water;
    RT(-380, 700, 1840, 800, "rgba(180,220,255,0.25)", 0);
    if (o.inside) o.inside();
    c.save(); c.globalAlpha = 0.75; RT(-380, 1500 - 760 * wl, 1840, 760 * wl, LG(0, 740, 0, 1500, ["rgba(90,180,240,0.65)", "rgba(30,90,170,0.9)"]), 0); c.restore();
    for (let i = 0; i < 14; i++) { const u = (t * 0.5 + i / 14) % 1; c.save(); c.globalAlpha = 0.6 * (1 - u) * wl; C(-300 + (i * 131) % 1700, 1480 - u * 700 * wl, 6 + (i % 3) * 4, "rgba(255,255,255,0.8)", 2); c.restore(); }
    c.beginPath(); c.rect(-380, 700, 1840, 800); stroke(10); for (let i = 0; i <= 6; i++) LN(-380 + i * 306, 700, -380 + i * 306, 1500, 6, "#3a4a5e");
    RT(-420, 680, 1920, 30, "#3a4a5e", 6);
  }
  function board(t) {
    c.fillStyle = LG(0, 0, 0, 1920, ["#143a63", "#0d2442"]); c.fillRect(-3000, -3000, 7000, 7000);
    for (let x = -1000; x < 2200; x += 80) LN(x, -2000, x, 4000, 2, "rgba(255,255,255,0.06)"); for (let y = -2000; y < 4000; y += 80) LN(-1000, y, 2200, y, 2, "rgba(255,255,255,0.06)");
  }
  // líneas de fuerza alrededor de un hueco (cuadrado o redondo) — como el agua alrededor de una piedra
  function flow(t, cx, cy, sz, round, o) {
    o = o || {}; const n = 15, H = 1300, hw = sz / 2;
    const off = (x, y0) => { // desvío vertical de una línea que pasa por la altura y0
      const ax = Math.abs(x - cx), dy = y0 - cy, sgn = dy >= 0 ? 1 : -1, ady = Math.abs(dy);
      const R = hw * 1.05; if (ady > R * 3.2) return y0;
      const fall = Math.exp(-Math.pow(ax / (round ? R * 1.15 : R * 1.0), round ? 2 : 6));
      const push = Math.max(0, R + 18 - ady) * fall + (R * 0.35) * fall * Math.exp(-ady / R);
      return y0 + sgn * push;
    };
    c.save();
    for (let i = 0; i < n; i++) {
      const y0 = cy - H / 2 + (i + 0.5) * H / n; c.beginPath();
      for (let x = cx - 520; x <= cx + 520; x += 8) { const y = off(x, y0); if (x === cx - 520) c.moveTo(x, y); else c.lineTo(x, y); }
      stroke(7, o.col || "rgba(120,200,255,0.85)");
      // gotitas que corren por la línea
      for (let k = 0; k < 3; k++) { const x = cx - 520 + ((t * 260 + k * 347 + i * 71) % 1040); const y = off(x, y0); C(x, y, 7, "#e8f7ff", 0); }
    }
    c.restore();
    // el hueco
    c.beginPath(); if (round) c.ellipse(cx, cy, hw, hw * 1.18, 0, 0, TAU); else c.roundRect(cx - hw, cy - hw * 1.1, hw * 2, hw * 2.2, 8); c.fillStyle = "#0d2442"; c.fill(); stroke(10, "#fff");
    if (o.hot) { const p = 0.6 + 0.4 * Math.sin(t * 9); for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { const x = cx + sx * hw, y = cy + sy * hw * 1.1; c.fillStyle = RG(x, y, 4, 120 * o.hot, ["rgba(255,60,40," + (0.9 * p) + ")", "rgba(255,60,40,0)"]); c.fillRect(x - 160, y - 160, 320, 320); } }
  }
  function crack(x0, y0, k, sc, col) { // grieta que crece desde (x0,y0)
    if (k <= 0) return; sc = sc || 1; const P = [[0, 0], [40, 30], [60, 90], [110, 120], [130, 190], [190, 230], [210, 300]], Q = [[60, 90], [20, 140], [30, 200]], R2 = [[110, 120], [170, 110], [230, 140]];
    const draw = (pts, kk, lw) => { c.beginPath(); const m = Math.max(1, Math.floor((pts.length - 1) * kk)); for (let i = 0; i <= m; i++) { const [a, b] = pts[i]; i ? c.lineTo(x0 + a * sc, y0 + b * sc) : c.moveTo(x0 + a * sc, y0 + b * sc); } stroke(lw, col || INK); };
    draw(P, k, 9 * sc); if (k > 0.5) { draw(Q, (k - 0.5) * 2, 6 * sc); draw(R2, (k - 0.5) * 2, 6 * sc); }
  }
  function calendar(t, k) {
    RR(290, 560, 500, 560, 30, "#fff", 8); RT(290, 560, 500, 140, "#e8383d", 8); for (const x of [380, 700]) { RR(x - 16, 520, 32, 80, 12, "#555", 5); }
    const n = Math.floor(k * 5); TX(["ENE", "FEB", "MAR", "ABR", "ABR"][Math.min(4, n)], 540, 630, 70, "#fff"); TX(String([10, 7, 23, 8, 8][Math.min(4, n)]), 540, 880, 230, INK);
    const f = (k * 5) % 1; if (k < 0.99) { c.save(); c.translate(540, 700); c.scale(1, Math.max(0.01, 1 - f)); RR(-250, 0, 500, 420, 20, "#f6f6f6", 6); c.restore(); }
  }
  function newspaper(t, k) {
    c.save(); c.translate(540, 860); c.rotate((1 - k) * 6); c.scale(0.2 + 0.8 * k, 0.2 + 0.8 * k);
    RT(-420, -560, 840, 1120, "#f3ecdc", 8); TX("EL DIARIO", 0, -470, 64, INK, { w: 900 }); LN(-380, -420, 380, -420, 6);
    TX("¡OTRO COMET", 0, -320, 78, "#c0182a"); TX("SE CAE!", 0, -230, 78, "#c0182a"); LN(-380, -170, 380, -170, 4);
    RT(-380, -140, 420, 300, "#c8bfae", 5); c.save(); c.beginPath(); c.rect(-380, -140, 420, 300); c.clip(); plane({ x: -170, y: 10, s: 0.28, rot: 0.5, split: 0.6 }); c.restore();
    for (let i = 0; i < 9; i++) RT(70, -130 + i * 34, 310, 14, "#a59d8e", 0); for (let i = 0; i < 9; i++) RT(-380, 200 + i * 34, 760 - (i % 3) * 60, 14, "#a59d8e", 0);
    c.restore();
  }
  function gauge(x, y, v, lab) { C(x, y, 120, "#fff", 8); for (let i = 0; i <= 8; i++) { const a = PI * 0.8 + i * PI * 1.4 / 8; LN(x + Math.cos(a) * 92, y + Math.sin(a) * 92, x + Math.cos(a) * 108, y + Math.sin(a) * 108, 5); } const a = PI * 0.8 + v * PI * 1.4; LN(x, y, x + Math.cos(a) * 85, y + Math.sin(a) * 85, 9, "#e8383d"); C(x, y, 14, INK, 0); if (lab) TX(lab, x, y + 60, 30, INK); }
  function balloon(x, y, k) { const r = 70 + 60 * k; E(x, y, r, r * 1.15, "#ff5a6a", 7); E(x - r * 0.35, y - r * 0.45, r * 0.18, r * 0.28, "rgba(255,255,255,0.6)", 0, -0.4); PL([x - 12, y + r * 1.15, x + 12, y + r * 1.15, x, y + r * 1.15 + 20], "#ff5a6a", 5); c.beginPath(); c.moveTo(x, y + r * 1.15 + 20); c.quadraticCurveTo(x + 30, y + r * 1.15 + 120, x - 10, y + r * 1.15 + 220); stroke(4); }
  function fuseRing(x, y, k, t) { // corte de la cabina (anillo) que se infla
    const r = 250 + 30 * k; C(x, y, r + 26, "#c3cad6", 8); C(x, y, r, "#f3efe6", 7); RT(x - r * 0.8, y + r * 0.35, r * 1.6, 16, "#8a7a64", 0);
    for (let i = 0; i < 4; i++) { guy({ x: x - 150 + i * 100, y: y + r * 0.35, s: 0.32, body: ["#e86a5a", "#5aa0e8", "#e8c25a", "#7ac08a"][i], hair: ["side", "bun", "curly", "nico"][i], eyes: "dot", mouth: "smile", legL: 0.6, ph: i }); }
    if (k > 0) { c.save(); c.globalAlpha = Math.min(1, k * 1.5); for (let i = 0; i < 12; i++) { const a = i * TAU / 12, r0 = r + 50, r1 = r + 50 + 70 * (0.6 + 0.4 * Math.sin(t * 6)); LN(x + Math.cos(a) * r0, y + Math.sin(a) * r0, x + Math.cos(a) * r1, y + Math.sin(a) * r1, 12, "#ff5a5a"); PL([x + Math.cos(a) * (r1 + 26), y + Math.sin(a) * (r1 + 26), x + Math.cos(a + 0.08) * r1, y + Math.sin(a + 0.08) * r1, x + Math.cos(a - 0.08) * r1, y + Math.sin(a - 0.08) * r1], "#ff5a5a", 0); } c.restore(); }
  }
  function spot(k) { screen(); c.fillStyle = RG(540, 820, 260, 900, ["rgba(0,0,0,0)", "rgba(5,5,15," + (0.85 * k) + ")"]); c.fillRect(0, 0, WD, HT); }
  function flash(t0, t, d) { const k = 1 - lin(t0, t0 + (d || 0.25), t); if (t >= t0 && k > 0) { screen(); c.fillStyle = "rgba(255,255,255," + (0.8 * k) + ")"; c.fillRect(0, 0, WD, HT); } }
  const eng = (o) => guy(Object.assign({ body: "#f4f4f0", hair: "helmet", glasses: true, pants: "#3a4050", shoe: "#2a2a30" }, o));
  const pas = (o) => guy(Object.assign({ body: "#e86a5a", hair: "side", pants: "#2e3550" }, o));

  // ---------- tiempos (palabras clave) ----------
  const ESTE = at("este"), MAS = at("mas"), VENT0 = at("ventanas"), PART = at("partir"), SELL = at("se", 7.5), COMET1 = at("comet"), VOLABA = at("volaba"), DOBLE = at("doble"), TENIA = at("tenia"), CUAD = at("cuadradas"), COMO1 = at("como", 13), CASA = at("casa"), TODOS = at("todos"),
    HASTA1 = at("hasta"), MAR = at("mar"), UNC = at("un", 18.3), ROMP = at("rompio"), PEDA = at("pedazos"), NADIE = at("nadie"), LEH = at("le"), ARRE = at("arreglos"), YLO = at("y", 23.3), VOLAR = at("volar"), SEM = at("semanas"), OTRO = at("otro"), CAYO = at("cayo"),
    ENTON = at("entonces"), ALBER = at("alberca"), INFL = at("inflaban"), UNAY = at("una", 32.2), COMOSI = at("como", 33.4), MILES = at("miles"), HASTA2 = at("hasta", 35.3), CRAC = at("crac"), GRIETA = at("grieta"), JUSTO = at("justo"), ESQ1 = at("esquina"),
    MIRA = at("mira"), SUBE = at("sube"), INFLA = at("infla", 41), GLOBO = at("globo"), ESA = at("esa"), RODEA = at("rodea"), AGUA2 = at("agua", 45), PIEDRA = at("piedra"), ENUNA = at("en", 46.6), CURVA = at("curva"), RESB = at("resbala"), PERO = at("pero"), ESQ2 = at("esquina", 48.9), AMON = at("amontona"), PUNTO = at("punto"),
    VUELO = at("vuelo"), METAL = at("metal"), CANSA = at("cansa"), HASTA3 = at("hasta", 54.2), ROMPE = at("rompe"), POR = at("por", 55.5), CADA = at("cada"), VIDA = at("vida"), ES = at("es", 58.5), REDONDA = at("redonda");

  // ================== TOMAS (cortes cada 1–2 s, como la referencia) ==================
  const SH = [
    // gancho: el Comet cruza el cielo a toda velocidad
    [0, (t, u) => { cam(540, 960, mix(1.15, 1.0, eo(0, 1.8, t))); skyDay(t, { sun: [850, 380], speed: 900 });
      plane({ x: mix(-800, 520, eo(0, 1.8, t)), y: 1000 + Math.sin(t * 2) * 10, s: 1.3, rot: -0.06, contrail: true, label: "COMET" }); speedLines(540, 1000, 0.3);
      screen(); tagBox("1952", 540, 360, 110, GOLD, INK, { k: pop(0.25, t), rot: -0.04 }); }],
    // la gente lo admira en la pista
    [ESTE - 0.05, (t, u) => { cam(560, 1050, mix(1.0, 1.06, u)); airport(t); plane({ x: 600, y: 1100, s: 1.0, label: "COMET" });
      for (let i = 0; i < 5; i++) pas({ x: 80 + i * 210, y: 1720 + (i % 2) * 40, s: 0.62, body: ["#e86a5a", "#5aa0e8", "#e8c25a", "#7ac08a", "#b98af0"][i], hair: ["side", "bun", "curly", "nico", "side"][i], eyes: "big", mouth: "grin", look: [0.3, -1], arms: [[2.6, 0.3], [2.6, 0.3]], ph: i, hy: Math.abs(Math.sin(t * 9 + i)) * -0.15 }); }],
    // despega: el más moderno del mundo
    [MAS - 0.1, (t, u) => { const k = eio(MAS - 0.1, MAS + 1.3, t); cam(560, mix(1050, 760, k), mix(1.0, 0.9, k), 4); airport(t);
      plane({ x: mix(300, 900, k), y: mix(1100, 560, k * k), s: 1.0, rot: -0.28 * k, label: "COMET", fire: true }); speedLines(540, 900, 0.25 * k);
      screen(); tagBox("EL MÁS MODERNO DEL MUNDO", 540, 330, 56, "#fff", INK, { k: pop(MAS, t), rot: 0.03 }); }],
    // ...y sus ventanas (primer plano)
    [VENT0 - 0.1, (t, u) => { const k = eio(VENT0 - 0.1, PART, t); cam(mix(200, 250, k), mix(980, 965, k), mix(2.6, 3.4, k)); skyDay(t, { speed: 400 }); plane({ x: 540, y: 1000, s: 1, label: "COMET" });
      if (t > PART - 0.05) { const kk = eo(PART, PART + 0.6, t); crack(227, 961, kk, 0.32, "#c0182a"); } }],
    // ...lo iban a partir en el aire
    [PART + 0.25, (t, u) => { cam(540, 1000, mix(1.0, 0.92, u), 6); skyDay(t, { speed: 300 }); c.fillStyle = "rgba(60,0,10," + 0.3 * sm(0, 0.6, u) + ")"; c.fillRect(-2000, -2000, 5000, 6000);
      plane({ x: 560, y: 1000, s: 1.1, label: "COMET", split: 0.12 * eo(PART + 0.3, PART + 1.0, t), cut: -10 }); flash(PART + 0.3, t);
      screen(); tagBox("¿EN EL AIRE?", 540, 360, 74, "#e8383d", "#fff", { k: pop(PART + 0.35, t), rot: -0.04 }); }],
    // se llamaba Comet (hangar)
    [SELL - 0.1, (t, u) => { cam(mix(380, 520, u / 1.5), 1000, 0.82); hangar(t, { plane: false }); plane({ x: 620, y: 1080, s: 0.95, label: "COMET" });
      eng({ x: 140, y: 1440, s: 0.8, eyes: "big", mouth: "smile", look: [1, -0.3], arms: [[0.3, 0.1], [2.2, 0.5]] });
      screen(); tagBox("COMET", 540, 360, 110, GOLD, INK, { k: pop(COMET1, t), rot: -0.04 }); }],
    // volaba el doble de alto que los demás
    [VOLABA - 0.1, (t, u) => { const k = eio(DOBLE - 0.2, DOBLE + 0.9, t); cam(540, 960, 1.0); skyDay(t, { speed: 200 });
      RT(-2000, 1750, 5000, 400, "#6fb05a", 6); propPlane(280, 1380, 0.7); plane({ x: 640, y: mix(1300, 520, k), s: 0.55, label: "COMET", rot: -0.05 });
      dashed(120, 1420, 1000, 1420, 6, "rgba(255,255,255,0.9)"); dashed(120, 560, 1000, 560, 6, "rgba(255,255,255,0.9)");
      screen(); tagBox("x2 MÁS ALTO", 540, 300, 76, "#3ddc84", INK, { k: pop(DOBLE + 0.6, t), rot: 0.03 }); if (t > at("demas") - 0.1) tagBox("LOS DEMÁS", 280, 1520, 40, "#fff", INK, { k: pop(at("demas") - 0.1, t) }); }],
    // y tenía ventanas grandes y cuadradas
    [TENIA - 0.1, (t, u) => { const k = eio(TENIA - 0.1, CUAD + 0.3, t); cam(540, mix(900, 860, k), mix(1.0, 1.15, k)); cabin(t, { round: false, before: () => pas({ x: 910, y: 1320, s: 1.0, eyes: "big", mouth: "grin", look: [-1, -0.4], body: "#5aa0e8", hair: "bun", arms: [[2.4, 0.3], [0.3, 0.1]] }) });
      screen(); if (t > CUAD - 0.1) tagBox("CUADRADAS", 540, 330, 86, GOLD, INK, { k: pop(CUAD - 0.1, t), rot: -0.04 }); }],
    // como las de tu casa
    [COMO1 - 0.1, (t, u) => { cam(540, 960, mix(1.0, 1.04, u)); c.fillStyle = LG(0, 0, 0, 1920, ["#8cc4f5", "#e7f4ff"]); c.fillRect(-1000, -1000, 3200, 4000); RT(-1000, 1500, 3200, 900, "#6fb05a", 6);
      RT(180, 700, 720, 800, "#f2d29b", 7); PL([120, 700, 540, 380, 960, 700], "#c94f3a", 7); RR(270, 820, 240, 260, 12, "#bfe3ff", 7); LN(390, 820, 390, 1080, 6); LN(270, 950, 510, 950, 6); RR(600, 1100, 180, 400, 10, "#8a5a36", 7);
      screen(); tagBox("= TU CASA", 540, 330, 86, "#fff", INK, { k: pop(CASA - 0.15, t), rot: 0.04 }); }],
    // todos querían subirse
    [TODOS - 0.1, (t, u) => { cam(560, 1020, mix(0.95, 1.0, u)); airport(t); plane({ x: 760, y: 1080, s: 0.9, label: "COMET" });
      PL([330, 1110, 420, 1110, 200, 1560, 110, 1560], "#e8e8ee", 6); for (let i = 0; i < 6; i++) LN(310 - i * 37, 1150 + i * 70, 400 - i * 37, 1150 + i * 70, 5);
      for (let i = 0; i < 6; i++) { const p = (u * 0.5 + i * 0.16) % 1, x = mix(-120, 300, p) + i * 0, y = mix(1760, 1170, Math.max(0, (p - 0.5) * 2)) ; pas({ x: x - i * 140 + 400 * p, y: 1760 - Math.max(0, (p - 0.55)) * 1200, s: 0.55, body: ["#e86a5a", "#5aa0e8", "#e8c25a", "#7ac08a", "#b98af0", "#f2a516"][i], hair: ["side", "bun", "curly", "nico", "side", "bun"][i], eyes: "happy", mouth: "grin", legs: [Math.sin(t * 10 + i) * 0.4, -Math.sin(t * 10 + i) * 0.4], ph: i }); }
      screen(); tagBox("¡TODOS QUERÍAN!", 540, 330, 74, GOLD, INK, { k: pop(TODOS, t), rot: -0.03 }); }],
    // hasta que un día, sobre el mar...
    [HASTA1 - 0.1, (t, u) => { cam(540, 960, mix(1.0, 1.08, u / 2)); sea(t); plane({ x: mix(420, 640, u / 2.1), y: 780, s: 0.7, label: "COMET", contrail: true, lit: true }); spot(0.25 * sm(0, 1.5, u)); }],
    // un Comet se rompió en pedazos
    [UNC - 0.1, (t, u) => { const k = eo(ROMP - 0.05, PEDA + 0.6, t); cam(560, mix(860, 1000, k), mix(1.4, 1.0, k), t > ROMP && t < ROMP + 0.8 ? 16 : 3); sea(t, { speed: 60 });
      plane({ x: 600, y: 820 + 600 * k * k, s: 0.8, label: "COMET", split: k * 1.2, cut: -60, rot: 0.15 * k }); flash(ROMP - 0.02, t, 0.35);
      if (t > ROMP) { c.save(); for (let i = 0; i < 16; i++) { const a = i * 2.4, d = (t - ROMP) * 380; c.globalAlpha = Math.max(0, 1 - (t - ROMP) * 0.6); RT(600 + Math.cos(a) * d, 820 + Math.sin(a) * d * 0.6 + (t - ROMP) ** 2 * 300, 18, 10, "#c3cad6", 3); } c.restore(); }
      if (t > PEDA + 0.2) { const s = eo(PEDA + 0.2, PEDA + 0.8, t); c.save(); c.globalAlpha = 1 - s * 0.5; for (let i = 0; i < 6; i++) E(560 + (i - 3) * 60, 1200 - s * 160 * (1 - Math.abs(i - 3) / 4), 30, 60 * s, "#e8f6ff", 0); c.restore(); } }],
    // nadie sabía por qué
    [NADIE - 0.1, (t, u) => { cam(540, 1150, 1.25); hangar(t, { plane: false }); blur(3); plane({ x: 540, y: 980, s: 0.7, split: 0.25, cut: -40, rot: 0.04 }); blur(0);
      eng({ x: 320, y: 1560, s: 0.9, eyes: "big", mouth: "wavy", brow: 0.6, look: [0.3, -0.5], arms: [[0.3, 0.1], [2.9, 1.2]] }); eng({ x: 760, y: 1560, s: 0.9, eyes: "big", mouth: "o", look: [-0.4, -0.4], arms: [[2.9, 1.2], [0.3, 0.1]], hc: "#f08a2a", ph: 1 });
      screen(); for (const [x, y, t0] of [[300, 640, NADIE + 0.2], [760, 600, NADIE + 0.5], [540, 470, NADIE + 0.8]]) { const p = pop(t0, t); if (p > 0) TX("?", x, y + Math.sin(t * 5 + x) * 10, 150 * p, "#fff", { st: 16 }); } }],
    // le hicieron unos arreglos
    [LEH - 0.1, (t, u) => { cam(540, 900, mix(1.5, 1.6, u)); c.fillStyle = LG(0, 300, 0, 1500, ["#dfe4ec", "#b9c1cf"]); c.fillRect(-1000, -1000, 3200, 4000); for (let i = 0; i < 8; i++) C(240 + i * 90, 700, 10, "#8a93a2", 3); for (let i = 0; i < 8; i++) C(240 + i * 90, 1100, 10, "#8a93a2", 3);
      RR(300, 760, 420, 280, 20, "#2c3b5c", 8); c.save(); c.translate(560 + Math.sin(t * 14) * 10, 1060); c.rotate(-0.6 + Math.sin(t * 14) * 0.35); RR(-30, -10, 60, 340, 20, "#8a93a2", 6); C(0, 0, 60, "#8a93a2", 6); C(0, 0, 28, "#dfe4ec", 0); c.restore();
      if ((t * 7) % 1 < 0.4) for (let i = 0; i < 5; i++) LN(520, 1050, 520 + Math.cos(i * 1.3) * 80, 1050 + Math.sin(i * 1.3) * 80, 5, "#ffd23f");
      screen(); tagBox("ARREGLADO ✓", 540, 330, 76, "#3ddc84", INK, { k: pop(ARRE + 0.2, t), rot: 0.04 }); }],
    // y lo volvieron a poner a volar
    [YLO - 0.1, (t, u) => { const k = eio(YLO, VOLAR + 0.6, t); cam(560, mix(1050, 800, k), 0.95); airport(t); plane({ x: mix(250, 900, k), y: mix(1120, 600, k * k), s: 0.75, rot: -0.25 * k, label: "COMET", fire: true });
      for (let i = 0; i < 3; i++) pas({ x: 140 + i * 160, y: 1760, s: 0.6, body: ["#7ac08a", "#e8c25a", "#5aa0e8"][i], hair: ["nico", "curly", "bun"][i], eyes: "happy", mouth: "grin", arms: [[0.3, 0.1], [2.8, 0.2 + Math.sin(t * 12 + i) * 0.4]], ph: i }); }],
    // semanas después...
    [SEM - 0.1, (t, u) => { cam(540, 860, 1.0); c.fillStyle = LG(0, 0, 0, 1920, ["#2a2440", "#14101f"]); c.fillRect(-1000, -1000, 3200, 4000); calendar(t, lin(SEM, OTRO - 0.2, t)); }],
    // otro Comet cayó
    [OTRO - 0.1, (t, u) => { cam(540, 900, mix(1.0, 1.08, u), t > CAYO - 0.1 ? 5 : 0); c.fillStyle = "#1a0a10"; c.fillRect(-1000, -1000, 3200, 4000); c.fillStyle = RG(540, 860, 50, 900, ["rgba(200,30,50,0.55)", "rgba(200,30,50,0)"]); c.fillRect(-1000, -1000, 3200, 4000);
      newspaper(t, eo(OTRO - 0.1, OTRO + 0.5, t)); flash(CAYO - 0.05, t); }],
    // metieron un avión completo en una alberca gigante (grúa)
    [ENTON - 0.1, (t, u) => { const k = eio(ENTON, ALBER + 0.3, t); cam(560, 1000, mix(0.78, 0.84, u / 3)); tank(t, { water: 0.35 + 0.5 * k, inside: () => plane({ x: 540, y: mix(250, 1150, k), s: 1.05, label: "COMET" }) });
      LN(540 - 380, mix(250, 1150, k) - 330, 540, -800, 8, "#333"); LN(540 + 300, mix(250, 1150, k) - 330, 540, -800, 8, "#333");
      eng({ x: 20, y: 1500, s: 1.0, eyes: "wide", mouth: "o", look: [1, -0.6], arms: [[0.3, 0.1], [0.3, 0.1]] });
      screen(); if (t > ALBER - 0.1) tagBox("ALBERCA GIGANTE", 540, 330, 70, "#7cc8ff", INK, { k: pop(ALBER - 0.1, t), rot: -0.03 }); }],
    // lo inflaban con agua, una y otra vez
    [INFL - 0.15, (t, u) => { const pump = 0.5 + 0.5 * Math.sin((t - INFL) * 5.5); cam(540, 960, 1.0); board(t);
      fuseRing(540, 860, pump, t); gauge(820, 1450, 0.2 + 0.7 * pump, "PRESIÓN");
      eng({ x: 300, y: 1760, s: 0.85, eyes: "big", mouth: "teeth", arms: [[1.2 + pump, 1.0], [1.2 + pump, 1.0]], hy: pump * 0.1 }); RR(380, 1380 + pump * 80, 30, 260, 8, "#555", 5); RR(300, 1370 + pump * 80, 190, 30, 10, "#e8383d", 5);
      screen(); if (t > UNAY - 0.1) tagBox("UNA Y OTRA VEZ", 540, 300, 70, GOLD, INK, { k: pop(UNAY - 0.1, t), rot: 0.03 }); }],
    // como si volara miles de veces (contador)
    [COMOSI - 0.1, (t, u) => { cam(540, 960, mix(1.0, 1.1, u / 2)); board(t); const n = Math.round(3000 * Math.pow(lin(COMOSI, HASTA2 - 0.1, t), 1.6));
      RR(170, 640, 740, 380, 40, "#0b1220", 8); TX("VUELOS", 540, 720, 60, "#7cc8ff"); TX(n.toLocaleString("en-US"), 540, 880, 170, "#ffd23f", { st: 0 });
      for (let i = 0; i < 6; i++) { const p = (t * 1.4 + i / 6) % 1; c.save(); c.globalAlpha = Math.sin(p * PI); plane({ x: mix(-200, 1300, p), y: 1300 + i * 90, s: 0.12, label: "" }); c.restore(); } }],
    // hasta que... (foco, como la referencia)
    [HASTA2 - 0.1, (t, u) => { cam(540, 1000, mix(1.6, 1.9, u)); tank(t, { water: 0.85 }); eng({ x: 540, y: 1460, s: 1.0, eyes: "wide", mouth: "line", look: [0, -0.3], brow: 0.4, sweat: Math.sin(t * 3) }); spot(0.9); }],
    // ¡crac! (primer plano de la esquina)
    [CRAC - 0.06, (t, u) => { cam(540, 960, 1.0, t < CRAC + 0.5 ? 22 : 4); c.fillStyle = LG(0, 0, 0, 1920, ["#dfe4ec", "#aab3c2"]); c.fillRect(-1000, -1000, 3200, 4000); for (let i = 0; i < 12; i++) C(140 + (i % 4) * 270, 300 + Math.floor(i / 4) * 650, 14, "#8a93a2", 4);
      RR(-200, 560, 640, 600, 28, "#2c3b5c", 10); crack(440, 1160, eo(CRAC, GRIETA + 0.6, t), 1.6, INK); flash(CRAC, t, 0.3);
      screen(); TX("¡CRAC!", 700, 420, 150 * pop(CRAC, t), "#fff", { st: 20 }); }],
    // justo en una esquina
    [JUSTO - 0.1, (t, u) => { const k = eio(JUSTO, ESQ1 + 0.2, t); cam(mix(540, 470, k), mix(960, 1180, k), mix(1.0, 1.7, k)); c.fillStyle = LG(0, 0, 0, 1920, ["#dfe4ec", "#aab3c2"]); c.fillRect(-1000, -1000, 3200, 4000);
      RR(-200, 560, 640, 600, 28, "#2c3b5c", 10); crack(440, 1160, 1, 1.6, INK); const p = pop(ESQ1 - 0.1, t); if (p > 0) { C(440, 1160, 150 * p, null, 0); c.beginPath(); c.arc(440, 1160, 150 * p, 0, TAU); stroke(14, "#e8383d"); }
      screen(); tagBox("LA ESQUINA", 540, 330, 86, "#e8383d", "#fff", { k: pop(ESQ1, t), rot: -0.04 }); }],
    // mira: cuando el avión sube...
    [MIRA - 0.1, (t, u) => { const k = eio(SUBE - 0.4, SUBE + 0.6, t); cam(540, 960, 1.0); skyDay(t, { speed: 300 }); plane({ x: mix(380, 640, k), y: mix(1250, 820, k), s: 0.75, rot: -0.3, label: "COMET" });
      screen(); tagBox("MIRA 👀", 540, 330, 80, "#fff", INK, { k: pop(MIRA, t), rot: 0.04 }); }],
    // ...la cabina se infla como un globo
    [at("la", 41.2) - 0.1, (t, u) => { const k = sm(INFLA - 0.1, GLOBO, t); cam(540, 900, 1.0); board(t); fuseRing(540, 820, k, t); if (t > GLOBO - 0.2) balloon(870, 1450, pop(GLOBO - 0.2, t) * 0.6);
      screen(); tagBox("SE INFLA", 540, 300, 80, "#ff5a6a", "#fff", { k: pop(INFLA, t), rot: -0.03 }); }],
    // esa fuerza rodea la ventana
    [ESA - 0.1, (t, u) => { cam(540, 900, 1.0); board(t); flow(t, 540, 860, 240, false, {});
      screen(); tagBox("FUERZA", 540, 300, 80, "#7cc8ff", INK, { k: pop(ESA + 0.2, t), rot: 0.03 }); }],
    // como el agua rodea una piedra (río)
    [at("como", 44.9) - 0.1, (t, u) => { cam(540, 960, 1.0); c.fillStyle = LG(0, 0, 0, 1920, ["#2f8fd0", "#1c5f9e"]); c.fillRect(-1000, -1000, 3200, 4000); RT(-1000, -1000, 3200, 1300, "#6fb05a", 0); RT(-1000, 1700, 3200, 1400, "#6fb05a", 0); LN(-1000, 300, 2200, 300, 8); LN(-1000, 1700, 2200, 1700, 8);
      flow(t, 540, 1000, 240, true, { col: "rgba(220,245,255,0.85)" }); E(540, 1000, 130, 150, LG(0, 850, 0, 1150, ["#a7a7ad", "#6c6c75"]), 9); E(500, 940, 40, 24, "rgba(255,255,255,0.4)", 0);
      screen(); tagBox("AGUA Y PIEDRA", 540, 300, 74, "#fff", INK, { k: pop(AGUA2, t), rot: -0.03 }); }],
    // en una curva, se resbala
    [ENUNA - 0.1, (t, u) => { cam(540, 900, 1.0); board(t); flow(t, 540, 860, 240, true, {});
      screen(); if (t > RESB - 0.1) tagBox("SE RESBALA ✓", 540, 300, 76, "#3ddc84", INK, { k: pop(RESB - 0.1, t), rot: 0.03 }); tagBox("CURVA", 540, 1560, 60, "#fff", INK, { k: pop(CURVA, t) }); }],
    // pero en una esquina, se amontona en un solo punto
    [PERO - 0.1, (t, u) => { const k = eio(AMON, PUNTO + 0.3, t); cam(mix(540, 670, k), mix(900, 720, k), mix(1.0, 1.8, k)); board(t); flow(t, 540, 860, 240, false, { hot: sm(AMON - 0.3, PUNTO, t) * 1.3 + 0.01 });
      screen(); if (t > AMON - 0.1) tagBox("SE AMONTONA ✗", 540, 300, 76, "#e8383d", "#fff", { k: pop(AMON - 0.1, t), rot: -0.03 }); tagBox("ESQUINA", 540, 1560, 60, "#fff", INK, { k: pop(ESQ2, t) }); }],
    // vuelo tras vuelo, el metal se cansa...
    [VUELO - 0.1, (t, u) => { const k = lin(VUELO, ROMPE, t); cam(740, 1060, mix(1.3, 1.7, k)); c.fillStyle = LG(0, 0, 0, 1920, ["#dfe4ec", "#aab3c2"]); c.fillRect(-1000, -1000, 3200, 4000);
      RR(200, 560, 640, 600, 28, "#2c3b5c", 10); const p = 0.6 + 0.4 * Math.sin(t * 8); c.fillStyle = RG(840, 1160, 4, 200, ["rgba(255,60,40," + (0.3 + 0.5 * k) * p + ")", "rgba(255,60,40,0)"]); c.fillRect(600, 900, 500, 500);
      crack(840, 1160, 0.25 + 0.5 * k, 1.4, INK);
      screen(); RR(300, 260, 480, 140, 30, "#0b1220", 6); TX("VUELO " + Math.round(1 + 2999 * Math.pow(k, 1.3)).toLocaleString("en-US"), 540, 332, 60, "#ffd23f"); if (t > CANSA - 0.1) tagBox("EL METAL SE CANSA", 540, 1560, 56, "#fff", INK, { k: pop(CANSA - 0.1, t) }); }],
    // ...hasta que se rompe
    [HASTA3 - 0.05, (t, u) => { cam(540, 960, 1.0, t > ROMPE && t < ROMPE + 0.6 ? 20 : 2); skyDay(t, { speed: 200 }); c.fillStyle = "rgba(60,0,10,0.25)"; c.fillRect(-2000, -2000, 5000, 6000);
      plane({ x: 560, y: 1000, s: 1.15, label: "COMET", split: 0.2 * eo(ROMPE, ROMPE + 0.5, t), cut: -10 }); flash(ROMPE, t, 0.35); }],
    // por eso, cada ventana de avión que has visto en tu vida...
    [POR - 0.1, (t, u) => { const k = eio(CADA, VIDA + 0.3, t); cam(540, mix(940, 880, k), mix(0.95, 1.1, k)); cabin(t, { round: true, ww: 420, wh: 560 });
      pas({ x: 760, y: 1620, s: 1.05, eyes: "big", mouth: "smile", look: [-1, -0.4], body: "#7ac08a", hair: "nico", arms: [[0.3, 0.1], [0.3, 0.1]], legL: 0.4 }); }],
    // ...es redonda
    [ES - 0.08, (t, u) => { const k = eo(ES - 0.08, REDONDA + 0.5, t); cam(540, mix(880, 820, k), mix(1.1, 1.75, k)); cabin(t, { round: true, ww: 420, wh: 560 });
      screen(); tagBox("REDONDA ✓", 540, 300, 96, "#3ddc84", INK, { k: pop(REDONDA, t), rot: -0.04 }); }],
  ];
  SH.sort((a, b) => a[0] - b[0]);

  function renderAt(t) {
    TT = t; window.__lastT = t;
    let k = 0; for (let i = 0; i < SH.length; i++) if (t >= SH[i][0]) k = i;
    c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = "source-over"; c.filter = "none"; c.fillStyle = "#000"; c.fillRect(0, 0, WD, HT);
    seed = 99; c.save(); SH[k][1](t, t - SH[k][0]); c.restore(); c.filter = "none";
    c.setTransform(1, 0, 0, 1, 0, 0); c.save(); c.globalCompositeOperation = "overlay"; c.globalAlpha = 0.07; c.drawImage(grain, 0, 0, WD, HT); c.restore();
    c.save(); c.globalCompositeOperation = "soft-light"; c.fillStyle = LG(0, 0, 0, HT, ["rgba(255,210,140,0.35)", "rgba(255,180,110,0.15)", "rgba(110,70,160,0.25)"]); c.fillRect(0, 0, WD, HT); c.restore();
    c.globalAlpha = 1; c.fillStyle = RG(540, 900, 600, 1300, ["rgba(20,10,30,0)", "rgba(20,10,30,0.38)"]); c.fillRect(0, 0, WD, HT);
  }
  window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => renderAt(window.__lastT || 0));
  renderAt(0);
})();
