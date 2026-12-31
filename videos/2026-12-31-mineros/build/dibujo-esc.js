  // ================== "33 hombres atrapados a 700 metros" — escenas (31-dic) ==================
  function susp(t, a) { screen(); const fl = (Math.sin(t * 31) + Math.sin(t * 17.3)) > 1.55 ? 0.3 : 0; if (fl) { c.fillStyle = "rgba(0,0,0," + fl * a + ")"; c.fillRect(0, 0, 1080, 1920); }
    c.fillStyle = RG(540, 900, 360, 1250, ["rgba(0,0,0,0)", "rgba(0,0,0," + 0.75 * a + ")"]); c.fillRect(0, 0, 1080, 1920); }
  function dust(t, n, a) { for (let i = 0; i < (n || 30); i++) { const k = (t * 0.15 + i * 0.137) % 1; c.save(); c.globalAlpha = (a || 0.5) * Math.sin(k * PI); C((i * 197 + Math.sin(t + i) * 40) % 1080, 1900 - k * 1900, 3 + (i % 4) * 2, "#f4d8a8", 0); c.restore(); } }
  // ---------- mineros ----------
  const MCOL = ["#f28a1e", "#e86a3a", "#d8a02a", "#c97a2a", "#e0b040"];
  function lamp(x, y, R, dir, a) { c.save(); c.globalAlpha = a == null ? 1 : a; const d = dir == null ? 0.25 : dir; c.fillStyle = RG(x, y, 10, R * 9, ["rgba(255,244,190,0.55)", "rgba(255,244,190,0)"]); c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(d - 0.32) * R * 9, y + Math.sin(d - 0.32) * R * 9); c.lineTo(x + Math.cos(d + 0.32) * R * 9, y + Math.sin(d + 0.32) * R * 9); c.closePath(); c.fill(); c.restore(); C(x, y, R * 0.14, "#fff8c0", R * 0.04); }
  function miner(o) { const g = guy(Object.assign({ hair: "helmet", hc: "#f5c518", body: MCOL[(o.i || 0) % 5], pants: "#2a3a5a", stripes: null, tint: "rgba(120,80,40,0.18)" }, o)); if (o.lamp !== false) lamp(g.hx, g.hy - g.R * 0.72, g.R, o.ld == null ? (o.flip ? PI - 0.2 : 0.2) : o.ld, o.la); return g; }
  function mbust(x, y, R, o) { bust(x, y, R, Object.assign({ hair: "helmet", hc: "#f5c518", body: "#f28a1e", tint: "rgba(120,80,40,0.2)" }, o)); if (o.lamp !== false) lamp(x, y - R * 0.72, R, o.ld == null ? 0.25 : o.ld, o.la); if (o.dirt) for (const [dx, dy, r] of [[-0.5, 0.35, 0.12], [0.45, -0.25, 0.09], [0.1, 0.55, 0.07]]) C(x + dx * R, y + dy * R, r * R, "rgba(90,60,30,0.35)", 0); }
  // ---------- roca, cueva y corte de la tierra ----------
  function cave(t, o) { o = o || {}; bg(o.cols || ["#2a1a10", "#4a2e1a", "#1a0e08"]); seed = 21; for (let i = 0; i < 26; i++) { const x = rnd() * 1300 - 110, y = rnd() * 2100 - 90, r = 60 + rnd() * 140; E(x, y, r, r * 0.7, "rgba(0,0,0,0.18)", 0, rnd() * 3); E(x - r * 0.2, y - r * 0.2, r * 0.6, r * 0.35, "rgba(255,200,140,0.06)", 0, rnd() * 3); }
    RT(-900, 1500, 2900, 1500, o.floor || "#3a2414", 7); for (let i = 0; i < 8; i++) E(60 + i * 140, 1520, 70, 20, "rgba(0,0,0,0.25)", 0); }
  function rocks(t, t0, n, y1) { seed = 5; for (let i = 0; i < n; i++) { const x = rnd() * 1080, d = rnd() * 0.5, sz = 30 + rnd() * 60, k = lin(t0 + d, t0 + d + 0.55, t); if (k <= 0) continue; const y = mix(-100, y1 - (i % 4) * 40, k * k); c.save(); c.translate(x, y); c.rotate(k * 4 + i); PL([-sz, -sz * 0.4, -sz * 0.3, -sz, sz * 0.8, -sz * 0.6, sz, sz * 0.3, 0, sz * 0.8, -sz * 0.8, sz * 0.5], ["#7a5a3a", "#6a4a2a", "#8a6a4a"][i % 3], 7); c.restore(); } }
  const LAY = ["#c9a26a", "#b08050", "#94643e", "#7a5034", "#62402a", "#4a301e"];
  function section(t, o) { o = o || {}; const g = o.g || 420, H = o.H || 1400; sky(["#6fb8f0", "#f8d8a0"], -400, g); RT(-900, g, 2900, 30, "#d9b27a", 6);
    for (let i = 0; i < 6; i++) { RT(-900, g + 30 + i * H / 6, 2900, H / 6 + 4, LAY[i], 0); seed = 40 + i; for (let k = 0; k < 9; k++) E(rnd() * 1200 - 60, g + 60 + i * H / 6 + rnd() * H / 6, 30 + rnd() * 50, 14 + rnd() * 16, "rgba(0,0,0,0.12)", 0); }
    RT(-900, g + 30 + H, 2900, 3000, "#3a2416", 0); const ry = g + H - 40; RR(600, ry - 70, 300, 120, 50, "#2a1a10", 8); c.fillStyle = RG(750, ry, 10, 200, ["rgba(255,220,140,0.6)", "rgba(255,220,140,0)"]); c.fillRect(560, ry - 140, 380, 260);
    for (let i = 0; i < (o.men == null ? 6 : o.men); i++) { C(640 + i * 44, ry + 10, 11, SKIN, 3); C(640 + i * 44, ry - 2, 11, "#f5c518", 3); }
    PL([200, g, 240, g + 80, 300, g + 200, 450, g + 400, 520, g + 700, 610, ry - 60], null, 18, true); c.strokeStyle = "rgba(30,15,5,0.5)"; c.lineWidth = 26; c.stroke(); }
  function rig(x, y, s, t, o) { o = o || {}; c.save(); c.translate(x, y); c.scale(s, s); const sh = o.on ? Math.sin(t * 40) * 3 : 0; c.translate(sh, 0);
    for (const sd of [-1, 1]) LN(sd * 110, 0, sd * 26, -560, 16); for (let k = 1; k < 7; k++) { const yy = -k * 80, w = mix(110, 26, k / 7); LN(-w, yy, w, yy, 9); LN(-w, yy, mix(110, 26, (k - 1) / 7), yy + 80, 6); } c.strokeStyle = INK;
    RR(-170, -40, 340, 60, 12, "#e8a020", 8); RR(-200, -140, 130, 100, 12, "#2a6ad0", 8); C(0, -570, 22, RED, 7); LN(0, -560, 0, 0, 12, "#9aa4b0"); c.restore(); }
  function bit(x, y, s, rot, t, o) { o = o || {}; c.save(); c.translate(x, y); c.rotate(rot || 0); c.scale(s, s); RT(-60, -900, 120, 760, LG(-60, 0, 60, 0, ["#6a7480", "#c8d0da", "#5a6470"]), 8);
    c.save(); c.beginPath(); c.rect(-60, -900, 120, 760); c.clip(); for (let i = -12; i < 4; i++) { const yy = i * 70 + ((t * (o.spin || 0) * 300) % 70); LN(-70, yy - 40, 70, yy + 10, 10, "rgba(0,0,0,0.25)"); } c.restore();
    PL([-75, -140, 75, -140, 50, -40, 0, 0, -50, -40], "#8a949e", 8); for (let i = -2; i <= 2; i++) PL([i * 26 - 9, -40 + Math.abs(i) * -14, i * 26 + 9, -40 + Math.abs(i) * -14, i * 22, -14 + Math.abs(i) * -10], "#d8a020", 4);
    if (o.notes) { for (let i = 0; i < o.notes; i++) { const yy = -320 - i * 120; RR(-80, yy, 160, 90, 6, ["#fff", "#f4ecd0", "#e8f0ff"][i % 3], 6, ); LN(-90, yy + 25, 90, yy + 25, 14, "rgba(200,200,190,0.9)"); for (let k = 0; k < 3; k++) RT(-55, yy + 42 + k * 14, 110, 5, i === 0 ? "#d02a2a" : "#7a8090", 0); } }
    c.restore(); }
  function desert(t, o) { o = o || {}; sky(o.night ? ["#0b1030", "#2a2a5a"] : ["#5aaef0", "#bfe4ff"], -400, 1100); if (o.night) for (let i = 0; i < 30; i++) C((i * 211) % 1080, (i * 97) % 800, 3, "rgba(255,255,255,0.6)", 0); else C(830, 380, 90, "#fff6c8", 0);
    E(200, 1110, 640, 170, o.night ? "#5a4038" : "#d8a870", 0); E(930, 1120, 560, 150, o.night ? "#4a342e" : "#c99060", 0); RT(-900, 1100, 2900, 1600, o.night ? "#6a4a3a" : "#e0b884", 0); for (let i = 0; i < 14; i++) E((i * 173) % 1100, 1200 + (i * 67) % 500, 30, 10, "rgba(0,0,0,0.1)", 0); }
  function tent(x, y, s, col) { c.save(); c.translate(x, y); c.scale(s, s); PL([-150, 0, 0, -190, 150, 0], col, 8); PL([-30, 0, 0, -120, 30, 0], "rgba(0,0,0,0.35)", 0); LN(0, -190, 0, -240, 6); c.restore(); }
  function flag(x, y, s, t) { c.save(); c.translate(x, y); c.scale(s, s); LN(0, 0, 0, -300, 9, "#8a8a90"); const w = (k) => Math.sin(t * 6 + k * 3) * 8; c.save(); c.beginPath(); c.moveTo(0, -300); for (let k = 0; k <= 10; k++) c.lineTo(k * 18, -300 + w(k / 10)); for (let k = 10; k >= 0; k--) c.lineTo(k * 18, -180 + w(k / 10)); c.closePath(); c.clip();
    RT(-10, -310, 200, 70, "#fff", 0); RT(-10, -240, 200, 80, "#d52b1e", 0); RT(-10, -310, 66, 70, "#0039a6", 0); star(30, -270, 16, "#fff", 0); c.restore(); c.beginPath(); c.moveTo(0, -300); for (let k = 0; k <= 10; k++) c.lineTo(k * 18, -300 + w(k / 10)); c.lineTo(180, -180 + w(1)); for (let k = 10; k >= 0; k--) c.lineTo(k * 18, -180 + w(k / 10)); stroke(6); c.restore(); }
  function can(x, y, s, lv) { c.save(); c.translate(x, y); c.scale(s, s); RT(-150, -70, 300, 140, LG(-150, 0, 150, 0, ["#9aa4b0", "#e8eef4", "#8a94a0"]), 9); E(0, 70, 150, 34, "#8a94a0", 9); E(0, -70, 150, 34, "#d8dee6", 9); E(0, -70, 120, 24, "#c9a06a", 5); RT(-150, -30, 300, 60, "#2a6ad0", 0); TX("ATÚN", 0, 0, 44, "#fff"); RT(-150, -70, 300, 140, null, 9); c.restore(); }
  function spoon(x, y, s, rot, full) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); LN(0, 0, 0, 260, 20, INK); LN(0, 0, 0, 260, 12, "#c8d0da"); E(0, -40, 46, 62, "#c8d0da", 8); if (full) E(0, -50, 30, 24, "#c9a06a", 4); c.restore(); }
  function noteBig(x, y, s, k, t) { c.save(); c.translate(x, y); c.rotate(-0.04 + 0.01 * Math.sin(t * 2)); c.scale(s, s); RR(-430, -300, 860, 600, 10, "#fbf6e6", 10); for (let i = 0; i < 9; i++) LN(-400, -220 + i * 60, 400, -220 + i * 60, 3, "rgba(80,120,200,0.25)"); LN(-460, -230, 460, -230, 40, "rgba(220,220,210,0.85)");
    const L = ["ESTAMOS BIEN", "EN EL REFUGIO", "LOS 33"]; for (let i = 0; i < 3; i++) { const kk = lin(i / 3, (i + 1) / 3, k); if (kk <= 0) continue; c.save(); c.beginPath(); c.rect(-420, -170 + i * 150, 840 * kk, 150); c.clip(); TX(L[i], 0, -95 + i * 150, i === 2 ? 130 : 96, "#d0201e"); c.restore(); } c.restore(); }
  function capsule(x, y, s, o) { o = o || {}; c.save(); c.translate(x, y); c.scale(s, s); RR(-70, -330, 140, 660, 70, "#f4f4f4", 9); RT(-70, -170, 140, 120, "#d52b1e", 0); RT(-70, 60, 140, 120, "#0039a6", 0); RR(-70, -330, 140, 660, 70, null, 9); RR(-40, -110, 80, 200, 30, "#2a3a4a", 7);
    if (o.man) { c.save(); c.beginPath(); c.roundRect(-40, -110, 80, 200, 30); c.clip(); C(0, -40, 34, SKIN, 5); c.beginPath(); c.arc(0, -52, 36, PI, TAU); c.closePath(); fs("#f5c518", 5); C(-12, -38, 5, INK, 0); C(12, -38, 5, INK, 0); c.restore(); } LN(0, -330, 0, -1200, 8, "#5a5a60"); c.restore(); }
  function cnt(n, x, y, sz, col) { screen(); TX(String(n), x, y, sz, col || GOLD, { st: 20 }); }
  function samerica(t, k) { bg(["#1a4a7a", "#0e2e52"]); for (let i = 0; i < 12; i++) LN(-100, 200 + i * 150, 1200, 200 + i * 150, 2, "rgba(255,255,255,0.06)");
    const P = [560, 380, 720, 400, 840, 500, 930, 640, 990, 780, 950, 920, 870, 1030, 800, 1150, 730, 1270, 660, 1390, 600, 1500, 560, 1620, 520, 1730, 470, 1790, 455, 1680, 470, 1500, 460, 1300, 470, 1100, 455, 900, 420, 760, 410, 640, 460, 500];
    PL(P, "#8ac06a", 9); const CH = [455, 880, 505, 880, 505, 1100, 515, 1300, 525, 1500, 540, 1640, 500, 1760, 470, 1790, 455, 1680, 470, 1500, 460, 1300, 470, 1100]; c.save(); c.globalAlpha = 0.4 + 0.6 * k; PL(CH, "#e8383d", 8); c.restore();
    const p = 0.6 + 0.4 * Math.sin(t * 8); C(485, 1010, 20 + 14 * p, "rgba(255,230,80,0.5)", 0); star(485, 1010, 26, GOLD, 5); }
  function hearts(t, n) { for (let i = 0; i < n; i++) { const k = (t * 0.6 + i / n) % 1; c.save(); c.globalAlpha = Math.sin(k * PI); TX("♥", 120 + (i * 151) % 860, 1250 - k * 700, 70, "#ff5a6a", { st: 10 }); c.restore(); } }

  // ---------- tiempos ----------
  const D17 = at("17"), NADIE = at("nadie"), YDE = at("y", 4), REP = at("repente"), TAL = at("taladro"), ALGO = at("algo", 6), CHILE = at("chile"), A2010 = at("2010"), UNA = at("una", 8.6), DERR = at("derrumba"), Y33 = at("y", 9.9), A33 = at("33"), A700 = at("700"),
    ARR = at("arriba"), FAM = at("familias"), LAS = at("las", 16.4), PERF = at("perforan"), YFA = at("y", 19.1), FALL = at("fallan"), ABAJO = at("abajo"), COM = at("comida"), SER = at("se", 22.2), CUCH = at("cucharadas"), CADA = at("cada"), ESC = at("escuchan"),
    ACER = at("acercarse"), ALEJ = at("alejarse"), HASTA = at("hasta"), ATRAV = at("atraviesa"), JUSTO = at("justo"), LE = at("le", 31), AMARR = at("amarran"), YCUAN = at("y", 32.1), SACAN = at("sacan"), EN = at("en", 33.4), PAPEL = at("papelito"), ROJAS = at("rojas"), DICE = at("dice"),
    ESTAMOS = at("estamos"), SACAR = at("sacarlos"), A52 = at("52"), UNO = at("uno", 41), CAPS = at("capsula"), HOMB = at("hombros"), YSAL = at("y", 44.7), SALI = at("salieron"), FIN33 = at("33", 45);

  const SH = [
    // 1. gancho: en la oscuridad, día 17
    [0, (t, u) => { cam(540, 900, mix(1.3, 1.45, u / 2), 2); cave(t, { cols: ["#120a06", "#2a1a10", "#0a0604"] }); mbust(540, 880, 250, { eyes: "lid", lid: -0.12, bags: true, mouth: "line", dirt: true, look: [0, 0.4], ld: PI / 2 - 0.2, la: 0.9 }); dust(t, 30, 0.4); susp(t, 1);
      cnt(Math.max(1, Math.round(mix(1, 17, eo(0, D17 + 0.6, t)))), 540, 380, 200, "#fff"); if (t > D17) tag("DÍAS", D17 + 0.3, t, RED, "#fff", 70, 0.03, 520); }],
    // 2. arriba, nadie sabe nada (familias de noche junto al agujero)
    [NADIE - 0.08, (t, u) => { cam(540, 1050, mix(1.0, 1.1, u / 2)); desert(t, { night: true }); E(540, 1320, 230, 60, "#1a0e08", 8); for (let i = 0; i < 4; i++) { const x = [170, 360, 720, 910][i]; guy({ x, y: 1600, s: 1.25, body: ["#e98fb0", "#5aa0e8", "#b98af0", "#7ac08a"][i], hair: ["bun", "side", "curly", "bun"][i], hc: "#3a2418", eyes: "big", mouth: "frown", brow: -0.7, look: [x < 540 ? 1 : -1, 1], arms: [[0.75, -1.9], [0.75, -1.9]], flip: x > 540, ph: i }); }
      susp(t, 0.6); tag("¿ESTÁN BIEN?", NADIE + 0.3, t, "#fff", INK, 92); }],
    // 3. y de repente, el taladro subió con algo amarrado
    [YDE - 0.08, (t, u) => { const k = eo(TAL, ALGO + 0.4, t); cam(540, mix(1100, 820, k), mix(1.0, 1.35, k), t > REP && t < REP + 0.35 ? 12 : 3); desert(t, { night: true }); rig(540, 1260, 1.3, t, { on: true }); E(540, 1270, 160, 40, "#1a0e08", 6);
      bit(540, mix(1700, 1200, k), 0.9, 0, t, { notes: 1, spin: 1 }); if (t > ALGO - 0.1) { const p = 0.5 + 0.5 * Math.sin(t * 10); C(540, mix(1700, 1200, k) - 340, 120 + 20 * p, "rgba(255,240,150,0.25)", 0); } susp(t, 0.5); tag("¿QUÉ ES ESO?", ALGO, t, GOLD, INK, 92, -0.03); }],
    // 4. Chile, 2010
    [CHILE - 0.08, (t, u) => { cam(mix(600, 500, eo(0, 1.5, u)), mix(1000, 1050, u / 1.5), mix(0.95, 1.4, eio(0, 1.5, u))); samerica(t, eo(0, 0.6, u)); tag("CHILE", CHILE, t, RED, "#fff", 96, -0.03); if (t > A2010 - 0.1) { screen(); tagBox("2010", 760, 560, 110, "#fff", INK, { k: pop(A2010 - 0.1, t), rot: 0.04 }); } }],
    // 5. una mina se derrumba
    [UNA - 0.08, (t, u) => { const sh = t > DERR - 0.1 ? 22 * (1 - lin(DERR, DERR + 1.0, t)) + 3 : 2; cam(540, 960, 1.05, sh); cave(t, {}); for (let i = 0; i < 4; i++) { RT(120 + i * 250, 600, 40, 900, "#8a5a2a", 7); } RT(80, 580, 920, 50, "#8a5a2a", 7);
      miner({ x: 540, y: 1560, s: 1.6, eyes: "wide", mouth: "teeth", noBlink: true, arms: [[2.7, 0.6], [2.7, 0.6]], ld: -PI / 2 }); rocks(t, DERR - 0.1, 16, 1500); flash(DERR, t, 0.25, "rgba(255,220,160,"); if (t > DERR) { c.save(); c.globalAlpha = 0.5 * lin(DERR, DERR + 0.6, t); screen(); c.fillStyle = "#c9a06a"; c.fillRect(0, 0, 1080, 1920); c.restore(); } tag("¡DERRUMBE!", DERR, t, RED, "#fff", 100, 0.04); }],
    // 6. 33 hombres quedan atrapados
    [Y33 - 0.08, (t, u) => { cam(540, 1000, mix(1.15, 1.0, eo(0, 1.6, u))); cave(t, { cols: ["#1a100a", "#3a2416", "#140a06"] });
      for (let r = 0; r < 3; r++) for (let i = 0; i < 6; i++) { const x = -40 + i * 215 + (r % 2) * 100, s = 0.62 + r * 0.24; miner({ x, y: 1080 + r * 250, s, i: i + r, eyes: (i + r) % 3 ? "big" : "lid", lid: -0.1, mouth: "line", look: [0, 0.5], ld: PI / 2 + (i - 2.5) * 0.12, la: 0.6, ph: i + r }); }
      cnt(Math.min(33, Math.round(mix(1, 33, eo(A33 - 0.1, A33 + 0.5, t)))), 540, 420, 220); tag("ATRAPADOS", at("atrapados"), t, RED, "#fff", 84, 0.03, 620); }],
    // 7. a 700 metros bajo tierra (corte de la tierra, la cámara baja)
    [A700 - 0.08, (t, u) => { const k = eio(0, 1.8, u); cam(540, mix(500, 1530, k), mix(1.0, 1.1, k)); section(t, { g: 420, H: 1400 }); for (let i = 0; i <= 7; i++) { const yy = 450 + i * 200; LN(60, yy, 110, yy, 7, "#fff"); TX(i * 100 + " m", 190, yy, 38, "#fff", { st: 8 }); } LN(60, 450, 60, 1850, 7, "#fff");
      tent(820, 420, 0.6, "#e86a3a"); tent(960, 420, 0.5, "#5aa0e8"); screen(); cnt(Math.round(mix(0, 700, k)) + " m", 540, 380, 150, "#fff"); }],
    // 8. arriba, las familias acampan
    [ARR - 0.08, (t, u) => { cam(540, 1000, mix(1.06, 1.0, u / 2.4)); desert(t, {}); tent(170, 1250, 1.0, "#e86a3a"); tent(420, 1210, 0.8, "#5aa0e8"); tent(900, 1240, 1.05, "#7ac08a"); flag(640, 1230, 1.1, t);
      for (let i = 0; i < 5; i++) guy({ x: 120 + i * 210, y: 1640, s: 1.05, body: ["#e98fb0", "#5aa0e8", "#b98af0", "#e8c25a", "#7ac08a"][i], hair: ["bun", "side", "curly", "nico", "bun"][i], hc: "#3a2418", eyes: "big", mouth: i % 2 ? "frown" : "line", look: [0, 0.6], arms: [[0.4, 0.2], [0.4, 0.2]], ph: i });
      tag("CAMPAMENTO ESPERANZA", FAM, t, GOLD, INK, 70); }],
    // 9. las máquinas perforan, una y otra vez
    [LAS - 0.08, (t, u) => { const k = lin(PERF - 0.2, YFA, t); cam(540, mix(700, 1150, k), mix(1.0, 0.9, k)); section(t, { g: 420, H: 1400, men: 6 }); rig(330, 420, 0.5, t, { on: true }); rig(780, 420, 0.42, t, { on: true });
      for (const [x0, x1, d] of [[330, 400, 0], [780, 950, 0.25], [330, 250, 0.5]]) { const q = lin(d, d + 0.55, k); if (q > 0) LN(x0, 440, mix(x0, x1, q), mix(440, 1650, q), 14, "#9aa4b0"); } tag("UNA Y OTRA VEZ", at("una", 17.9), t, "#fff", INK, 80); }],
    // 10. ...y fallan
    [YFA - 0.08, (t, u) => { cam(560, 1300, 1.25, t > FALL && t < FALL + 0.3 ? 12 : 2); section(t, { g: 420, H: 1000 }); for (const [x1, y1] of [[400, 1380], [950, 1400], [250, 1360]]) { LN(x1, 700, x1, y1, 14, "#9aa4b0"); const kk = pop(FALL - 0.1, t); c.save(); c.translate(x1, y1 + 40); c.scale(kk, kk); LN(-40, -40, 40, 40, 22, RED); LN(40, -40, -40, 40, 22, RED); c.restore(); } tag("FALLAN ✗", FALL - 0.05, t, RED, "#fff", 100); }],
    // 11. abajo, la comida apenas alcanza
    [ABAJO - 0.08, (t, u) => { cam(540, 980, mix(1.0, 1.08, u / 2.4)); cave(t, {}); for (let i = 0; i < 3; i++) miner({ x: 230 + i * 310, y: 1560, s: 1.35, legL: 0.5, i, eyes: i === 1 ? "lid" : "big", lid: -0.05, bags: true, mouth: "frown", look: [0, 1], ld: PI / 2, la: 0.7, arms: [[0.4, 0.4], [0.4, 0.4]], ph: i });
      can(540, 1260, 0.6, 0.1); tag("CASI SIN COMIDA", COM, t, RED, "#fff", 84); }],
    // 12. dos cucharadas de atún
    [SER - 0.08, (t, u) => { cam(540, 960, mix(1.1, 1.25, u / 1.7)); cave(t, { cols: ["#2a1a10", "#3a2416", "#1a0e08"] }); c.fillStyle = RG(540, 960, 40, 700, ["rgba(255,230,160,0.35)", "rgba(0,0,0,0)"]); c.fillRect(-300, -300, 1700, 2500);
      can(540, 1120, 1.4, 0.05); const n = t > at("dos", 22.9) + 0.25 ? 2 : 1; for (let i = 0; i < n; i++) spoon(400 + i * 280, 760 + Math.sin(t * 3 + i) * 10, 1.1, i ? 0.2 : -0.2, true); cnt(n, 900, 480, 170); tag("2 CUCHARADAS", CUCH, t, GOLD, INK, 84); }],
    // 13. cada dos días
    [CADA - 0.08, (t, u) => { cam(540, 960, 1.0); cave(t, {}); const k = lin(CADA, ESC - 0.1, t); c.save(); c.translate(540, 900); c.rotate(-0.04); RR(-260, -240, 520, 460, 30, "#fff", 10); RR(-260, -240, 520, 120, [30, 30, 0, 0], RED, 10); TX("CADA", 0, -180, 70, "#fff"); TX(k > 0.5 ? "48" : "24", 0, 30, 220, INK); TX("HORAS", 0, 165, 60, INK); c.restore(); tag("CADA 2 DÍAS", CADA + 0.2, t, "#fff", INK, 84); }],
    // 14. escuchan los taladros acercarse... y alejarse
    [ESC - 0.08, (t, u) => { const near = t < ALEJ - 0.1; const a = near ? lin(ESC, ACER + 0.8, t) : 1 - lin(ALEJ - 0.1, ALEJ + 0.6, t); cam(540, 900, mix(1.1, 1.3, u / 2.7), 2 + a * 8); cave(t, { cols: ["#1a100a", "#3a2416", "#140a06"] }); RT(780, -200, 600, 2400, "#5a3a22", 8);
      mbust(440, 900, 240, { eyes: near ? "big" : "lid", lid: -0.1, mouth: near ? "o" : "frown", look: [1.5, 0], brow: near ? 0.5 : -0.6, ld: 0, la: 0.6, dirt: true }); fist(690, 880, 60, 0.2);
      for (let i = 0; i < 4; i++) { c.save(); c.globalAlpha = a * (0.4 + 0.6 * ((Math.sin(t * 12 - i) + 1) / 2)); c.beginPath(); c.arc(1000, 900, 120 + i * 70, PI * 0.75, PI * 1.25); stroke(14, "#ffd23f"); c.restore(); } if (a > 0.3) TX("BRRR", 900, 560, 70 + 50 * a, "#fff", { st: 12 }); tag(near ? "¡SE ACERCA!" : "SE ALEJA…", near ? ACER : ALEJ, t, near ? OK : "#fff", INK, 88); }],
    // 15. hasta que uno atraviesa la roca (¡la broca sale de la pared!)
    [HASTA - 0.08, (t, u) => { const k = eo(ATRAV, ATRAV + 0.45, t); const sh = t > ATRAV && t < ATRAV + 0.6 ? 20 : 3 + 4 * lin(HASTA, ATRAV, t); cam(540, 900, mix(1.2, 1.05, k), sh); cave(t, {});
      if (k > 0) { c.save(); c.globalAlpha = 1; E(560, 760, 220 * k, 120 * k, "#140a06", 8); c.restore(); } bit(560, mix(300, 1120, k), 1.1, 0, t, { spin: 3 }); if (k > 0) { seed = 3; for (let i = 0; i < 14; i++) { const a = rnd() * TAU, r = 200 + 300 * lin(ATRAV, ATRAV + 0.6, t); c.save(); c.globalAlpha = 1 - lin(ATRAV + 0.3, ATRAV + 0.9, t); C(560 + Math.cos(a) * r, 760 + Math.sin(a) * r * 0.6, 20 + rnd() * 30, "#a07850", 6); c.restore(); } }
      flash(ATRAV, t, 0.3, "rgba(255,240,200,"); tag("¡ATRAVIESA!", ATRAV + 0.1, t, GOLD, INK, 96, 0.04); }],
    // 16. justo a su lado: festejan
    [JUSTO - 0.08, (t, u) => { cam(540, 1000, 1.05, 3); cave(t, {}); bit(540, 1000, 0.9, 0, t, {}); for (let i = 0; i < 4; i++) { const x = [150, 330, 750, 930][i]; miner({ x, y: 1620, s: 1.25, i, eyes: "happy", mouth: "laugh", hy: -Math.abs(Math.sin(t * 11 + i)) * 0.15, arms: [[2.6, 0.3 + 0.3 * Math.sin(t * 14 + i)], [2.6, 0.3]], flip: x > 540, ld: x > 540 ? PI + 0.5 : -0.5, la: 0.7, ph: i }); }
      tag("¡JUSTO AL LADO!", JUSTO, t, OK, INK, 88); }],
    // 17. le amarran notas
    [LE - 0.08, (t, u) => { cam(540, 860, mix(1.2, 1.35, u / 1.1)); cave(t, { cols: ["#2a1a10", "#4a2e1a", "#1a0e08"] }); bit(540, 1400, 1.4, 0, t, { notes: t > AMARR + 0.2 ? 2 : 1 }); fist(380, 900, 75, 0.3); fist(700, 930, 75, -0.3); tag("NOTAS", at("notas"), t, "#fff", INK, 96); }],
    // 18. y cuando arriba lo sacan
    [YCUAN - 0.08, (t, u) => { const k = eo(YCUAN, SACAN + 0.3, t); cam(540, 1000, 1.05, 3); desert(t, {}); rig(540, 1230, 1.2, t, {}); E(540, 1240, 160, 40, "#3a2414", 6); bit(540, mix(1900, 1260, k), 0.75, 0, t, { notes: 2 });
      for (let i = 0; i < 4; i++) { const x = [140, 300, 780, 940][i]; guy({ x, y: 1640, s: 1.05, body: i % 2 ? "#e8a020" : "#2a6ad0", hair: "helmet", hc: "#fff", eyes: "wide", mouth: "o", look: [x < 540 ? 1 : -1, -0.5], noBlink: true, flip: x > 540, arms: [[0.4, 0.2], [0.4, 0.2]], ph: i }); } tag("¡LO SACAN!", SACAN, t, GOLD, INK, 92); }],
    // 19. en un papelito con letras rojas (manos que lo desdoblan)
    [EN - 0.08, (t, u) => { const k = eio(PAPEL, ROJAS + 0.3, t); cam(540, 900, mix(1.0, 1.15, u / 2)); bg(["#5a9ad8", "#cfe8ff"]); susp(t, 0.35);
      c.save(); c.translate(540, 900); c.scale(mix(0.3, 1, k), 1); RR(-430, -300, 860, 600, 10, "#fbf6e6", 10); c.restore(); if (k > 0.8) { c.save(); c.globalAlpha = lin(0.8, 1, k); for (let i = 0; i < 3; i++) { c.beginPath(); for (let x = -300; x <= 300; x += 20) c.lineTo(540 + x, 780 + i * 120 + Math.sin(x * 0.08 + i) * 18); stroke(16, "#d0201e"); } c.restore(); }
      fist(mix(330, 120, k), 900, 80, 0.2); fist(mix(750, 960, k), 900, 80, -0.2); tag("LETRAS ROJAS", ROJAS, t, RED, "#fff", 84); }],
    // 20. dice: "Estamos bien en el refugio los 33"
    [DICE - 0.08, (t, u) => { const k = lin(ESTAMOS - 0.1, at("33", 37.5) + 0.3, t); cam(540, 880, mix(1.08, 1.0, eo(0, 1, u))); bg(["#ffd88a", "#ffb060"]); rays(540, 880, "rgba(255,255,255,0.18)", t); noteBig(540, 880, 1.15, k, t); flash(at("33", 37.5), t, 0.3); if (t > at("33", 37.5)) sparkle(900, 560, 50, 0.6 + 0.4 * Math.sin(t * 9)); }],
    // 21. sacarlos tomó 52 días más
    [SACAR - 0.08, (t, u) => { const k = eio(SACAR, UNO - 0.1, t); cam(540, mix(700, 1300, k), 1.0); section(t, { g: 420, H: 1200 }); LN(540, 430, 540, 1600, 60, "#2a1a10"); capsule(540, mix(520, 1450, k), 0.55, {}); rig(540, 430, 0.5, t, {});
      screen(); cnt(Math.round(mix(1, 52, lin(A52 - 0.2, UNO, t))), 540, 1640, 170); tag("DÍAS MÁS", A52 + 0.3, t, RED, "#fff", 76, 0.03, 1790); }],
    // 22. uno por uno
    [UNO - 0.08, (t, u) => { cam(540, 1000, 1.0); desert(t, { night: true }); rig(540, 1150, 1.1, t, {}); const p = ((t - UNO) * 1.2) % 1; capsule(540, mix(1500, 1000, eo(0, 0.6, p)), 0.6, { man: true }); E(540, 1170, 120, 34, "#1a0e08", 6);
      cnt(Math.min(33, 1 + Math.floor((t - UNO) * 8)) + " / 33", 540, 420, 150, "#fff"); tag("UNO POR UNO", UNO + 0.1, t, GOLD, INK, 84, 0.03, 600); }],
    // 23. una cápsula apenas más ancha que sus hombros
    [CAPS - 0.08, (t, u) => { cam(540, 900, mix(1.25, 1.1, eo(0, 1.4, u))); bg(["#1a2a3a", "#0e1620"]); capsule(540, 960, 1.6, {}); c.save(); c.beginPath(); c.roundRect(540 - 64, 960 - 176, 128, 320, 48); c.clip(); mbust(540, 860, 78, { eyes: "wide", mouth: "line", noBlink: true, lamp: false }); c.restore();
      for (const sd of [-1, 1]) { LN(540 + sd * 150, 760, 540 + sd * 150, 1160, 8, "#fff"); PL([540 + sd * 150, 940, 540 + sd * 120, 960, 540 + sd * 150, 980], "#fff", 0); } tag("ANGOSTÍSIMA", at("ancha") - 0.1, t, "#fff", INK, 88); }],
    // 24. y salieron los 33
    [YSAL - 0.08, (t, u) => { cam(540, 1000, mix(1.1, 1.0, eo(0, 1, u))); desert(t, {}); rays(540, 700, "rgba(255,255,255,0.14)", t); flag(820, 1240, 1.2, t);
      for (let i = 0; i < 5; i++) { const x = 130 + i * 205; if (i % 2) miner({ x, y: 1640, s: 1.15, i, eyes: "happy", mouth: "laugh", lamp: false, hy: -Math.abs(Math.sin(t * 10 + i)) * 0.15, arms: [[2.6, 0.3], [2.6, 0.3]], ph: i }); else guy({ x, y: 1640, s: 1.1, body: ["#e98fb0", "#b98af0", "#7ac08a"][i / 2], hair: ["bun", "curly", "side"][i / 2], hc: "#3a2418", eyes: "happy", mouth: "laugh", hy: -Math.abs(Math.sin(t * 10 + i)) * 0.15, arms: [[2.6, 0.3], [2.6, 0.3]], ph: i }); }
      screen(); confetti(t); hearts(t, 6); if (t > FIN33 - 0.1) { screen(); tagBox("LOS 33 ✓", 540, 420, 120, OK, INK, { k: pop(FIN33 - 0.1, t), rot: -0.03 }); } }],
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
