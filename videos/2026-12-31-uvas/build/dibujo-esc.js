  // ================== "¿Por qué comemos 12 uvas?" — escenas (31-dic) ==================
  const SEP = "#b08850";
  function sepia(a) { screen(); c.save(); c.globalCompositeOperation = "color"; c.globalAlpha = a == null ? 0.85 : a; c.fillStyle = SEP; c.fillRect(0, 0, WD, HT); c.restore();
    c.save(); c.globalCompositeOperation = "multiply"; c.globalAlpha = 0.25 * (a == null ? 1 : a); c.fillStyle = "#e8c890"; c.fillRect(0, 0, WD, HT); c.restore(); }
  function susp(t, a) { screen(); c.fillStyle = RG(540, 900, 360, 1250, ["rgba(0,0,0,0)", "rgba(0,0,0," + 0.75 * a + ")"]); c.fillRect(0, 0, 1080, 1920); }
  // ---------- uva y racimo ----------
  function grape(x, y, r, o) { o = o || {}; const lw = Math.max(3, r * 0.12);
    C(x, y, r, RG(x - r * 0.35, y - r * 0.35, r * 0.1, r * 1.15, o.red ? ["#f0b0e0", "#9a3a8a", "#4a1a50"] : ["#efffc0", "#a6d84e", "#5a8a22"]), lw);
    E(x - r * 0.36, y - r * 0.4, r * 0.24, r * 0.14, "rgba(255,255,255,0.8)", 0, -0.6);
    if (o.face) { for (const sd of [-1, 1]) { E(x + sd * r * 0.3, y - r * 0.05, r * 0.13, r * 0.17, "#fff", lw * 0.5); C(x + sd * r * 0.3 + r * 0.03, y - r * 0.02, r * 0.07, INK, 0); } c.beginPath(); c.arc(x, y + r * 0.22, r * 0.2, 0.1 * PI, 0.9 * PI); stroke(lw * 0.7); } }
  function bunch(x, y, s, t, o) { o = o || {}; c.save(); c.translate(x, y); c.rotate(Math.sin(t * 2) * 0.05); c.scale(s, s);
    c.beginPath(); c.moveTo(0, -150); c.quadraticCurveTo(10, -200, 40, -230); stroke(16, INK); stroke(9, "#7a5a2a");
    c.beginPath(); c.moveTo(20, -170); c.bezierCurveTo(90, -260, 190, -210, 170, -140); c.bezierCurveTo(120, -150, 60, -140, 20, -170); fs("#5aa83a", 8);
    const rows = [[-75, -110, 3], [-110, -40, 4], [-75, 30, 3], [-40, 95, 2], [0, 150, 1]];
    for (const [x0, yy, n] of rows) for (let i = 0; i < n; i++) grape(x0 + i * 75, yy, 46, o);
    c.restore(); }
  // ---------- reloj y campana ----------
  function clock(x, y, R, m, o) { o = o || {}; C(x, y, R * 1.1, o.rim || GOLD2, R * 0.05); C(x, y, R, "#fff8e6", R * 0.05);
    for (let i = 0; i < 60; i++) { const a = i / 60 * TAU, l = i % 5 ? 0.06 : 0.14; LN(x + Math.cos(a) * R * 0.88, y + Math.sin(a) * R * 0.88, x + Math.cos(a) * R * (0.88 - l), y + Math.sin(a) * R * (0.88 - l), R * (i % 5 ? 0.012 : 0.03)); }
    for (const [n, a] of [["12", -PI / 2], ["3", 0], ["6", PI / 2], ["9", PI]]) TX(n, x + Math.cos(a) * R * 0.6, y + Math.sin(a) * R * 0.6 + R * 0.02, R * 0.26, INK);
    const am = m / 60 * TAU - PI / 2, ah = (11 + m / 60) / 12 * TAU - PI / 2;
    LN(x, y, x + Math.cos(ah) * R * 0.45, y + Math.sin(ah) * R * 0.45, R * 0.07); LN(x, y, x + Math.cos(am) * R * 0.75, y + Math.sin(am) * R * 0.75, R * 0.045); C(x, y, R * 0.07, RED, R * 0.02); }
  function bell(x, y, s, sw) { c.save(); c.translate(x, y); c.rotate(sw); c.scale(s, s);
    RR(-22, -200, 44, 50, 14, "#8a6a2a", 8); c.beginPath(); c.moveTo(-60, -160); c.bezierCurveTo(-70, -40, -110, 40, -170, 110); c.lineTo(170, 110); c.bezierCurveTo(110, 40, 70, -40, 60, -160); c.quadraticCurveTo(0, -185, -60, -160); c.closePath(); c.fillStyle = LG(-170, 0, 170, 0, ["#a8741c", "#ffd86a", "#e0a830", "#8a5a12"]); c.fill(); stroke(10);
    RR(-185, 100, 370, 34, 17, "#c9921c", 9); c.save(); c.rotate(-sw * 1.6); C(0, 175, 34, "#6a4a1a", 9); c.restore(); c.restore(); }
  function dong(x, y, t0, t) { const k = lin(t0, t0 + 0.6, t); if (t < t0 || k >= 1) return; c.save(); c.globalAlpha = 1 - k; for (let i = 0; i < 3; i++) { c.beginPath(); c.arc(x, y, 120 + k * 260 + i * 70, -PI * 0.85, -PI * 0.15); stroke(14, "#fff"); } c.restore(); }
  // ---------- fiesta ----------
  function fireworks(t, n, top) { for (let i = 0; i < (n || 4); i++) { const per = 1.6 + (i % 3) * 0.35, k = ((t + i * 0.53) % per) / per; const x = 160 + (i * 263) % 760, y = (top || 260) + (i * 137) % 380; const col = ["#ffd23f", "#ff5a6a", "#7fd14a", "#5ac8ff", "#d08aff"][i % 5];
      if (k < 0.3) { const q = k / 0.3; C(x, y + 600 * (1 - q), 8, col, 0); } else { const q = (k - 0.3) / 0.7; c.save(); c.globalAlpha = 1 - q * q; for (let j = 0; j < 16; j++) { const a = j / 16 * TAU; const r = 230 * eo(0, 0.6, q); LN(x + Math.cos(a) * r * 0.6, y + Math.sin(a) * r * 0.6 + q * 40, x + Math.cos(a) * r, y + Math.sin(a) * r + q * 50, 9, col); } c.restore(); } } }
  function nightSky(t) { bg(["#0b1030", "#24205a", "#4a2a6a"]); for (let i = 0; i < 40; i++) { const tw = 0.5 + 0.5 * Math.sin(t * 3 + i); C((i * 211) % 1080, (i * 97) % 900, 3 + (i % 3), "rgba(255,255,255," + 0.6 * tw + ")", 0); } }
  function houses(t, y0, o) { o = o || {}; for (let i = -1; i < 8; i++) { const w = 170 + (i * 37) % 60, h = 260 + (i * 71) % 220, x = i * 160 - 40; RT(x, y0 - h, w, h + 900, o.col || ["#2a2650", "#33305e", "#3a2f62"][(i + 3) % 3], 7);
      PL([x - 10, y0 - h, x + w / 2, y0 - h - 90, x + w + 10, y0 - h], o.roof || "#1c1a3a", 7); for (let r = 0; r < 3; r++) for (let k = 0; k < 2; k++) { const on = ((i * 3 + r * 2 + k) % 5) !== 0; RR(x + 30 + k * (w - 100), y0 - h + 50 + r * 90, 50, 56, 6, on ? (o.win || "#ffd872") : "#1a1838", 5); } } }
  function table(x, y, w, o) { o = o || {}; RR(x - w / 2, y, w, 40, 10, "#fff", 8); c.beginPath(); c.moveTo(x - w / 2, y + 30); c.lineTo(x - w / 2 - 30, y + 330); c.lineTo(x + w / 2 + 30, y + 330); c.lineTo(x + w / 2, y + 30); c.closePath(); fs(o.cloth || "#d23c46", 8);
    for (let i = 0; i < 9; i++) LN(x - w / 2 - 20 + i * (w + 40) / 8, y + 330, x - w / 2 + 10 + i * (w - 20) / 8, y + 40, 4, "rgba(255,255,255,0.18)"); }
  function topHat(x, y, R) { RR(x - 0.55 * R, y - 1.2 * R, 1.1 * R, 1.1 * R, 0.08 * R, "#1a1a22", R * 0.06); RT(x - 0.55 * R, y - 0.38 * R, 1.1 * R, 0.2 * R, "#a0203a", R * 0.04); E(x, y - 0.08 * R, 0.95 * R, 0.17 * R, "#1a1a22", R * 0.06); }
  function champ(x, y, s, rot) { c.save(); c.translate(x, y); c.rotate(rot || 0); c.scale(s, s); c.beginPath(); c.moveTo(-50, -130); c.lineTo(50, -130); c.lineTo(28, 20); c.quadraticCurveTo(0, 40, -28, 20); c.closePath(); fs("rgba(230,245,255,0.5)", 7);
    c.save(); c.beginPath(); c.moveTo(-44, -90); c.lineTo(44, -90); c.lineTo(28, 20); c.quadraticCurveTo(0, 40, -28, 20); c.closePath(); c.fillStyle = "#f4d860"; c.fill(); c.restore(); for (let i = 0; i < 4; i++) C(-15 + i * 10, -40 - (i * 17) % 40, 4, "#fff", 0); LN(0, 30, 0, 120, 9); E(0, 125, 46, 12, "rgba(230,245,255,0.6)", 7); c.restore(); }
  function bottle(x, y, s, rot) { c.save(); c.translate(x, y); c.rotate(rot || 0); c.scale(s, s); c.beginPath(); c.moveTo(-16, -200); c.lineTo(16, -200); c.lineTo(18, -110); c.quadraticCurveTo(60, -80, 60, -20); c.lineTo(60, 160); c.lineTo(-60, 160); c.lineTo(-60, -20); c.quadraticCurveTo(-60, -80, -18, -110); c.closePath(); fs("#1f5a3a", 9); RR(-20, -215, 40, 70, 8, GOLD, 7); RR(-50, 20, 100, 80, 10, "#f4ead0", 6); c.restore(); }
  function paper(x, y, s, rot, t, o) { o = o || {}; c.save(); c.translate(x, y); c.rotate(rot || 0); c.scale(s, s); RR(-300, -400, 600, 800, 8, "#f2e6c8", 10);
    TX(o.name || "NOTICIAS", 0, -330, 66, INK); LN(-270, -285, 270, -285, 6); LN(-270, -270, 270, -270, 3); TX(o.year || "1882", 0, -215, 62, RED);
    RR(-260, -170, 250, 210, 6, "#d8c8a0", 5); if (o.pic) o.pic(-135, -65); for (let i = 0; i < 6; i++) RT(20, -165 + i * 34, 240, 12, "#b8a888", 0); for (let i = 0; i < 9; i++) RT(-260, 70 + i * 34, i % 4 === 3 ? 300 : 520, 12, "#b8a888", 0); c.restore(); }
  function tower(x, y, s, t, o) { o = o || {}; c.save(); c.translate(x, y); c.scale(s, s); RT(-330, -260, 660, 900, "#c98a5a", 9); for (let r = 0; r < 3; r++) for (let i = 0; i < 5; i++) RR(-280 + i * 115, -170 + r * 170, 70, 110, [35, 35, 0, 0], "#ffd872", 6);
    RT(-140, -560, 280, 300, "#d89a68", 9); PL([-170, -560, 0, -700, 170, -560], "#5a3a2a", 9); C(0, -420, 105, "#fff8e6", 9); clock(0, -420, 95, o.m == null ? 59 : o.m); LN(0, -700, 0, -790, 9); bell(0, -630, 0.25, Math.sin(t * 9) * (o.ring || 0) * 0.4); c.restore(); }
  function vine(t) { bg(["#ffd28a", "#ffefc8"]); C(780, 430, 120, "#fff4c0", 0); E(240, 960, 700, 220, "#a8c860", 0); E(900, 1000, 620, 200, "#8ab84a", 0); RT(-900, 1000, 2900, 1500, "#9ac050", 0);
    for (let r = 0; r < 4; r++) for (let i = -1; i < 9; i++) { const yy = 1060 + r * 170, xx = i * 150 + (r % 2) * 70; LN(xx, yy, xx, yy - 110, 9, "#7a5a2a"); C(xx, yy - 130, 46, "#5aa83a", 6); grape(xx + 20, yy - 90, 16); grape(xx - 8, yy - 96, 16); } }
  function crowd(t, y0, n, o) { o = o || {}; for (let i = 0; i < n; i++) { const r = i % 2, x = 40 + ((i * 233) % 1000); guy({ x, y: y0 + r * 160, s: 0.9 + r * 0.25, body: ["#6a4a3a", "#3a4a6a", "#5a3a4a", "#4a5a3a"][i % 4], hair: ["side", "bun", "curly", "nico"][i % 4], hc: "#3a2418", mustache: i % 3 === 0 ? "#3a2418" : null, eyes: o.eyes || (i % 2 ? "happy" : "dot"), mouth: o.mouth || (Math.sin(t * 14 + i) > 0 ? "laugh" : "open"), hy: o.bounce ? -Math.abs(Math.sin(t * 10 + i)) * 0.1 : 0, arms: o.arms ? o.arms(i) : [[0.4, 0.3], [2.2, 0.6]], ph: i,
      hold: o.hold ? (h) => o.hold(h, i) : null }); } }
  function cheeks(x, y, R, k) { for (const sd of [-1, 1]) C(x + sd * R * (0.7 + 0.1 * k), y + R * 0.3, R * (0.25 + 0.18 * k), SKIN, R * 0.075); for (const sd of [-1, 1]) C(x + sd * R * 0.75, y + R * 0.32, R * 0.12, "rgba(255,120,140,0.45)", 0); }
  const PERS = { hair: "nico", hc: "#2a1a14", body: "#5aa0e8" };
  function room(t, o) { o = o || {}; bg(o.cols || ["#f7e2c4", "#efcfa6"]); for (let i = -4; i < 10; i++) RT(i * 170, -600, 60, 2100, "rgba(255,255,255,0.18)", 0); RT(-900, 1420, 2900, 1400, o.floor || "#a9764c", 7);
    if (o.win !== false) { RR(690, 430, 290, 360, 16, LG(0, 430, 0, 790, ["#7cc0f2", "#d8f0ff"]), 9); LN(835, 430, 835, 790, 7); LN(690, 610, 980, 610, 7); }
    if (o.pic) { RR(110, 470, 230, 200, 10, "#fff", 9); head(195, 580, 38, { hair: "side", hc: "#8a5a34", eyes: "happy", mouth: "smile" }); head(270, 585, 36, { hair: "bun", hc: "#b5562e", eyes: "happy", mouth: "smile" }); } }
  const NINA = { hair: "bun", hc: "#5a3020", body: "#e98fb0" };

  // ---------- tiempos ----------
  const MILL = at("millones"), ALGO = at("algo", 2.5), YCASI = at("y", 4.1), PORQ = at("por", 5.3), ALAS = at("a", 5.9), DOCE1 = at("12"), SEV = at("se", 7.1), DOCE2 = at("12", 7.9), UNA = at("una", 9.3), CAMP = at("campanada"),
    UNOS = at("unos"), OTROS = at("otros"), ATRA = at("atragantan"), YOTR = at("y", 13.8), DEBA = at("debajo"), PERO = at("pero"), QUIEN = at("quien"), MUCHA = at("mucha"), A1909 = at("1909"), CUANDO = at("cuando"), SOBR = at("sobraron"),
    YLAS = at("y", 22.4), SUERTE = at("suerte"), PERO2 = at("pero", 24.6), A1882 = at("1882"), QUEYA = at("que", 27), RARO = at("raro"), MADRID = at("madrid"), COMER = at("comer", 31), CAMPS = at("campanadas"), PARA = at("para", 32.7),
    RICOS = at("ricos"), CEN = at("cenaban"), CHAMP = at("champan"), OSEA = at("o", 35.6), ESTA2 = at("esta", 36.4), DOCE3 = at("12", 37.5), CON = at("con", 38.8), BROMA = at("broma"), A140 = at("140");

  const SH = [
    // 1. gancho: alguien a punto de meterse algo a la boca, de noche
    [0, (t, u) => { cam(540, 900, mix(1.25, 1.4, u / MILL), 3); nightSky(t); houses(t, 1500, {}); c.fillStyle = RG(540, 900, 60, 900, ["rgba(255,200,120,0.25)", "rgba(0,0,0,0)"]); c.fillRect(-500, -500, 2100, 2900);
      bust(540, 860, 230, Object.assign({ eyes: "wide", mouth: "o", mo: 1.2, look: [0.6, 0.9], noBlink: true }, PERS)); const tr = Math.sin(t * 41) * 4; grape(660 + tr, 1100 - eo(0, 0.9, u) * 60, 70); fist(720 + tr, 1160 - eo(0, 0.9, u) * 60, 70, -0.2);
      susp(t, 0.9); tag("31 DE DICIEMBRE", 0.05, t + 0.2, RED, "#fff", 74); }],
    // 2. millones de personas (techos de la ciudad)
    [MILL - 0.08, (t, u) => { cam(540, 1050, mix(1.0, 0.86, u / 1.7)); nightSky(t); fireworks(t, 5, 200); houses(t, 1150, {});
      for (let i = 0; i < 14; i++) { const r = i % 3; const g = guy({ x: -40 + (i * 177) % 1160, y: 1500 + r * 130, s: 0.7 + r * 0.18, body: ["#e86a5a", "#5aa0e8", "#e8c25a", "#7ac08a", "#b98af0"][i % 5], hair: ["side", "bun", "curly", "nico"][i % 4], eyes: "big", mouth: "smile", look: [0, -1], arms: [[0.4, 0.2], [2.6, 0.3]], ph: i }); } tag("MILLONES", MILL, t, GOLD, INK, 96); }],
    // 3. algo rarísimo: cachetes llenos (golpe de cámara)
    [ALGO - 0.08, (t, u) => { const k = eo(0, 0.35, u); cam(540, 900, mix(1.5, 1.15, k), u < 0.3 ? 14 : 3); bg(["#ff8a3d", "#c9302c"]); rays(540, 900, "rgba(255,255,255,0.1)", t);
      bust(540, 880, 270, Object.assign({ eyes: "wide", mouth: "o", mo: 0.5, noBlink: true, brow: 0.6 }, PERS)); cheeks(540, 880, 270, 0.6 + 0.4 * Math.sin(t * 14)); tag("¿¡RARÍSIMO!?", ALGO + 0.3, t, "#fff", INK, 100, 0.04); }],
    // 4. nadie sabe por qué
    [YCASI - 0.08, (t, u) => { cam(540, 960, mix(1.05, 1.15, u / 1.8)); bg(["#14182e", "#262a48"]); PL([440, -200, 640, -200, 900, 1600, 180, 1600], "rgba(255,245,200,0.14)", 0); E(540, 1560, 360, 70, "rgba(255,245,200,0.25)", 0);
      guy(Object.assign({ x: 540, y: 1560, s: 1.75, eyes: "big", mouth: "line", look: [Math.sin(t * 4) * 1.4, -0.4], arms: [[0.4, 0.2], [2.8, 1.6 + 0.2 * Math.sin(t * 16)]] }, PERS)); qmarks(540, 560, t); tag("¿POR QUÉ?", PORQ, t, "#fff", INK, 100); }],
    // 5. a las doce en punto: el reloj
    [ALAS - 0.08, (t, u) => { const m = mix(59.2, 60, eio(ALAS, at("punto") + 0.2, t)); cam(540, 880, mix(1.0, 1.25, eo(0, 1.2, u)), t > at("punto") && t < at("punto") + 0.3 ? 10 : 0); bg(["#1b1440", "#3a1e5a"]); rays(540, 880, "rgba(255,215,110,0.08)", t);
      clock(540, 880, 360, m, {}); flash(at("punto"), t, 0.3, "rgba(255,240,180,"); if (t > at("punto")) tag("12:00", at("punto"), t, GOLD, INK, 120, 0.03); }],
    // 6. se van a meter 12 uvas a la boca: contador
    [SEV - 0.08, (t, u) => { cam(540, 900, mix(1.0, 1.12, u / 2)); bg(["#2a5a2a", "#123012"]); rays(540, 880, "rgba(200,255,120,0.08)", t); const n = Math.min(12, Math.floor(lin(SEV, UNA, t) * 13));
      bust(540, 870, 230, Object.assign({ eyes: "big", mouth: "o", mo: 1.1, look: [0, 0.6] }, NINA)); cheeks(540, 870, 230, n / 12); for (let i = 0; i < 12 - n; i++) grape(170 + (i % 6) * 148, 1180 + Math.floor(i / 6) * 120, 52);
      const fly = ((t - SEV) * 6.5) % 1; if (n < 12) grape(mix(400, 540, fly), mix(1180, 960, fly) - Math.sin(fly * PI) * 120, 52); screen(); TX(String(n), 900, 500, 170 * (0.9 + 0.1 * pop(SEV + n / 7, t)), GOLD, { st: 22 }); tag("12 UVAS", DOCE2, t, GRN, INK, 96, -0.03); }],
    // 7. una por cada campanada
    [UNA - 0.08, (t, u) => { cam(540, 900, 1.05, 3); bg(["#3a1e5a", "#14102e"]); const ph = (t - UNA) * 4.2; bell(540, 760, 1.6, Math.sin(ph * PI) * 0.35); for (let i = 0; i < 4; i++) dong(540, 760, UNA + i * 0.48, t);
      for (let i = 0; i < 12; i++) { const k = lin(UNA + i * 0.1, UNA + i * 0.1 + 0.2, t); grape(140 + (i % 6) * 160, 1060 + Math.floor(i / 6) * 115, 50 * k); } tag("¡DONG!", CAMP + 0.2, t, "#fff", INK, 100, 0.05); }],
    // 8. unos piden un deseo
    [UNOS - 0.08, (t, u) => { cam(540, 920, mix(1.1, 1.0, eo(0, 1, u))); bg(["#ffb7d5", "#a46ad8"]); rays(540, 600, "rgba(255,255,255,0.12)", t); bust(540, 900, 230, Object.assign({ eyes: "closed", mouth: "smile", hy: 0 }, NINA));
      grape(700, 1130, 46); fist(720, 1170, 60, -0.3); for (let i = 0; i < 5; i++) { const a = t * 1.4 + i * TAU / 5; star(540 + Math.cos(a) * 330, 520 + Math.sin(a) * 90, 40, GOLD, 6, a); } tag("1 DESEO POR UVA", at("deseo") - 0.1, t, "#fff", INK, 80); }],
    // 9. otros se atragantan
    [OTROS - 0.08, (t, u) => { const ch = t > ATRA - 0.05; cam(540, 960, 1.05, ch ? 10 : 2); room(t, { cols: ["#ffe0b0", "#f0b878"], floor: "#a9764c", win: false });
      guy({ x: 400, y: 1560, s: 1.75, body: "#f2a516", hair: "curly", hc: "#3a2418", eyes: ch ? "squint" : "big", mouth: ch ? "o" : "smile", mo: 1.4, tint: ch ? "rgba(255,40,40,0.35)" : null, arms: [[0.9, -2.0], [0.4, 0.2]], rot: ch ? Math.sin(t * 20) * 0.05 : 0 });
      guy({ x: 760, y: 1580, s: 1.6, body: "#7ac08a", hair: "bun", hc: "#5a3020", eyes: "wide", mouth: "open", arms: [[1.6 + 0.5 * Math.sin(t * 18), -0.6], [0.4, 0.2]], flip: true, noBlink: true });
      if (ch) for (let i = 0; i < 3; i++) { const k = ((t * 2 + i / 3) % 1); c.save(); c.globalAlpha = 1 - k; TX("!", 250 + i * 70, 700 - k * 120, 110, RED, { st: 14 }); c.restore(); } tag("¡SE ATRAGANTA!", ATRA, t, RED, "#fff", 84); }],
    // 10. debajo de la mesa
    [YOTR - 0.08, (t, u) => { cam(540, 1230, mix(0.95, 1.05, u / 2.2)); room(t, { cols: ["#ffe9c8", "#f7cfa0"], floor: "#8a5a3a", pic: false }); fireworks(t, 2, 520);
      for (const [x, f] of [[150, 0], [930, 1]]) { RR(x - 60, 1290, 40, 320, 10, "#3a4866", 7); RR(x + 20, 1290, 40, 320, 10, "#3a4866", 7); E(x - 40, 1615, 50, 24, INK, 0); E(x + 40, 1615, 50, 24, INK, 0); }
      table(540, 980, 900, { cloth: "#d23c46" }); for (let i = 0; i < 4; i++) bunch(260 + i * 180, 930, 0.28, t + i);
      const k = eo(at("comen") - 0.2, at("mesa"), t); c.save(); c.beginPath(); c.rect(80, 1340, 920, 400); c.clip(); bust(540, mix(1800, 1460, k), 120, Object.assign({ eyes: "happy", mouth: "smile", look: [0, -1] }, NINA)); cheeks(540, mix(1800, 1460, k), 120, 0.5); c.restore(); tag("DEBAJO DE LA MESA", DEBA, t, GOLD, INK, 76, 0.03); }],
    // 11. ¿quién inventó esto?
    [PERO - 0.08, (t, u) => { cam(540, 880, mix(1.0, 1.4, eio(0, 1.4, u)), 2); bg(["#0b0814", "#1c1030"]); c.fillStyle = RG(540, 880, 40, 600, ["rgba(160,230,80,0.35)", "rgba(0,0,0,0)"]); c.fillRect(-500, -500, 2100, 2900);
      grape(540, 880, 230, { face: true }); qmarks(830, 640, t, 3); susp(t, 0.8); tag("¿QUIÉN LO INVENTÓ?", QUIEN, t, "#fff", INK, 84); }],
    // 12. mucha gente cree que... 1909 (viñedo, sepia)
    [MUCHA - 0.08, (t, u) => { cam(540, 960, mix(1.12, 1.0, eo(0, 1.6, u))); vine(t); guy({ x: 540, y: 1560, s: 1.7, body: "#c9a06a", hair: "side", hc: "#5a3a20", mustache: "#5a3a20", eyes: "happy", mouth: "smile", pants: "#5a4a3a", arms: [[0.4, 0.2], [2.4, 0.5]], hold: (h) => bunch(h[1][0], h[1][1] + 60, 0.35, t) });
      sepia(mix(0.4, 0.85, eo(A1909 - 0.3, A1909 + 0.3, t))); if (t > A1909 - 0.1) { screen(); tagBox("1909", 540, 380, 130, RED, "#fff", { k: pop(A1909 - 0.1, t), rot: -0.04 }); } }],
    // 13. en España sobraron muchísimas uvas
    [CUANDO - 0.08, (t, u) => { const k = eo(SOBR, at("uvas", 22) + 0.3, t); cam(540, 1000, mix(1.0, 0.9, k), t > SOBR ? 3 : 0); bg(["#ffe08a", "#ffb84a"]); for (let i = 0; i < 6; i++) RT(-100, -200 + i * 140, 1300, 70, i % 2 ? "rgba(200,40,40,0.12)" : "rgba(255,220,60,0.12)", 0);
      guy({ x: 540, y: 1560, s: 1.6, body: "#c9a06a", hair: "side", hc: "#5a3a20", mustache: "#5a3a20", eyes: k > 0.5 ? "wide" : "big", mouth: k > 0.5 ? "o" : "smile", noBlink: true, pants: "#5a4a3a", arms: [[2.6, 0.2], [2.6, 0.2]] });
      seed = 7; const n = Math.floor(10 + k * 70); for (let i = 0; i < n; i++) { const a = rnd(), b = rnd(); const x = 540 + (a - 0.5) * 1200 * (1 - b * 0.6), y = 1600 - b * 700 * k; grape(x, y, 44); } sepia(0.55); tag("ESPAÑA", CUANDO + 0.2, t, RED, GOLD, 84); if (t > SOBR) tag("¡SOBRARON!", SOBR + 0.1, t, GRN, INK, 92, 0.04, 520); }],
    // 14. las vendieron como "uvas de la suerte"
    [YLAS - 0.08, (t, u) => { cam(540, 960, mix(1.0, 1.08, u / 2.2)); bg(["#f4d8a0", "#d8a868"]); RT(-900, 1250, 2900, 1500, "#9a6a3a", 7); RR(120, 980, 840, 300, 16, "#7a4a2a", 9); RT(100, 640, 880, 70, "#d23c46", 8); for (let i = 0; i < 6; i++) PL([100 + i * 147, 710, 173 + i * 147, 790, 247 + i * 147, 710], i % 2 ? "#fff" : "#d23c46", 6);
      for (let i = 0; i < 4; i++) { const x = 230 + i * 210, y = 1060; RR(x - 80, y - 110, 160, 200, 30, "rgba(255,255,255,0.75)", 7); bunch(x, y + 10, 0.32, t + i); RR(x - 70, y - 100, 140, 40, 10, GOLD, 5); TX("SUERTE", x, y - 80, 28, INK); }
      guy({ x: 830, y: 1660, s: 1.35, body: "#c9a06a", hair: "side", hc: "#5a3a20", mustache: "#5a3a20", eyes: "happy", mouth: "grin", pants: "#5a4a3a", arms: [[2.5, 0.4], [0.4, 0.2]], flip: true }); sepia(0.55); tag("UVAS DE LA SUERTE", at("uvas", 23.3), t, GOLD, INK, 80); }],
    // 15. pero... periódicos de 1882 (el periódico gira hacia la cámara)
    [PERO2 - 0.08, (t, u) => { const k = eo(0, 1.0, u); cam(540, 900, 1.0, u < 0.25 ? 6 : 0); bg(["#1a1208", "#3a2a14"]); rays(540, 900, "rgba(255,220,150,0.07)", t);
      paper(540, 900, mix(0.15, 1.2, k), mix(9, 0, k) + 0.03 * Math.sin(t * 2), t, { year: "1882", pic: (x, y) => { tower(x, y + 140, 0.22, t, {}); } }); sepia(0.5); if (t > A1882 - 0.1) { screen(); tagBox("1882", 540, 300, 130, RED, "#fff", { k: pop(A1882 - 0.1, t), rot: 0.04 }); } }],
    // 16. ya contaban algo más raro (acercamiento al dibujo del periódico)
    [QUEYA - 0.08, (t, u) => { const k = eio(0, 1.6, u); cam(mix(540, 380, k), mix(900, 780, k), mix(1.2, 2.6, k)); bg(["#1a1208", "#3a2a14"]); paper(540, 900, 1.2, 0, t, { year: "1882", pic: (x, y) => { tower(x, y + 140, 0.22, t, {}); } }); sepia(0.5); screen(); qmarks(540, 560, t); tag("¿ALGO MÁS RARO?", RARO - 0.1, t, "#fff", INK, 84); }],
    // 17. en Madrid: la plaza de noche con el reloj
    [MADRID - 0.08, (t, u) => { cam(540, mix(820, 960, eo(0, 1.6, u)), mix(1.25, 0.95, eo(0, 1.6, u))); nightSky(t); houses(t, 1150, { col: "#3a3050" }); tower(540, 1150, 1.0, t, { m: 59 }); RT(-900, 1150, 2900, 1500, "#4a4058", 6); for (let i = 0; i < 30; i++) E((i * 137) % 1080, 1200 + (i * 71) % 600, 40, 14, "rgba(255,255,255,0.08)", 0);
      crowd(t, 1500, 8, { mouth: "smile", eyes: "big", arms: () => [[0.4, 0.2], [0.4, 0.2]] }); sepia(0.45); tag("MADRID", MADRID, t, RED, GOLD, 96); }],
    // 18. a comer uvas con las campanadas
    [COMER - 0.08, (t, u) => { cam(540, 1000, 1.05, 3); nightSky(t); tower(540, 1150, 1.0, t, { m: 0, ring: 1 }); for (let i = 0; i < 3; i++) dong(540, 560, CAMPS + i * 0.4, t); RT(-900, 1150, 2900, 1500, "#4a4058", 6);
      crowd(t, 1450, 9, { eyes: "squint", mouth: "o", arms: () => [[0.4, 0.2], [2.4, 1.3]], hold: (h, i) => grape(h[1][0], h[1][1] - 10, 22) }); sepia(0.45); tag("UVAS CON CAMPANADAS", CAMPS, t, GOLD, INK, 74); }],
    // 19. para burlarse...
    [PARA - 0.08, (t, u) => { cam(540, 1000, 1.08, 6); bg(["#f2c86a", "#d88a3a"]); rays(540, 900, "rgba(255,255,255,0.12)", t); crowd(t, 1350, 7, { eyes: "happy", mouth: "laugh", bounce: true, arms: (i) => [[1.2, 0.4], [0.5, -1.4]] });
      for (const [x, y] of [[190, 560], [560, 470], [900, 580]]) TX("JA", x + Math.sin(t * 20 + x) * 8, y, 110, "#fff", { st: 14 }); sepia(0.45); tag("¡BURLA!", at("burlarse"), t, RED, "#fff", 100); }],
    // 20. de los ricos, que cenaban uvas con champán
    [RICOS - 0.08, (t, u) => { cam(540, 980, mix(1.0, 1.1, u / 1.9)); bg(["#5a1230", "#2a0818"]); for (let i = 0; i < 5; i++) C(140 + i * 200, 420, 40, "rgba(255,220,140,0.35)", 0); RT(-900, 1400, 2900, 1500, "#3a1420", 6);
      const ps = [[290, { hair: "side", hc: "#d8d8de", mustache: "#d8d8de" }], [790, { hair: "bun", hc: "#3a2418" }]];
      for (const [x, o] of ps) { const g = guy(Object.assign({ x, y: 1540, s: 1.55, body: "#1c1c28", suit: true, tie: "#f4f4f4", eyes: "lid", lid: -0.1, mouth: "smirk", brow: 0.4, arms: [[0.4, 0.2], [2.2, 0.8]], flip: x > 540, hold: (h) => champ(h[1][0], h[1][1] - 40, 0.75, x > 540 ? 0.2 : -0.2) }, o)); if (x < 540) topHat(g.hx, g.hy - g.R * 0.82, g.R); }
      table(540, 1250, 700, { cloth: "#f4ead0" }); bottle(540, 1100, 0.8, 0); bunch(380, 1210, 0.3, t); bunch(700, 1210, 0.3, t + 1); sepia(0.4); tag("LOS RICOS", RICOS, t, GOLD, INK, 96); if (t > CHAMP - 0.1) tag("UVAS + CHAMPÁN", CHAMP - 0.1, t, "#fff", INK, 80, 0.03, 520); }],
    // 21. o sea... (de vuelta a hoy)
    [OSEA - 0.08, (t, u) => { cam(540, 900, mix(1.35, 1.2, u / 0.8)); nightSky(t); fireworks(t, 3, 220); bust(540, 900, 230, Object.assign({ eyes: "lid", lid: -0.1, mouth: "line", look: [1.2, 0], noBlink: true }, PERS)); }],
    // 22. esta noche vas a pedir 12 deseos
    [ESTA2 - 0.08, (t, u) => { cam(540, 1000, mix(0.95, 1.05, u / 2.3)); nightSky(t); fireworks(t, 5, 180); houses(t, 1100, {}); RT(-900, 1100, 2900, 1500, "#2a2048", 6); table(540, 1180, 900, { cloth: "#d23c46" });
      for (let i = 0; i < 3; i++) guy({ x: 220 + i * 320, y: 1180, s: 1.15, legL: 0, body: ["#5aa0e8", "#e98fb0", "#f2a516"][i], hair: ["nico", "bun", "curly"][i], hc: "#2a1a14", eyes: "closed", mouth: "smile", arms: [[0.4, 0.2], [2.3, 0.9]], hold: (h) => grape(h[1][0], h[1][1] - 10, 22), ph: i });
      const n = Math.min(12, Math.floor(lin(DOCE3, CON, t) * 13)); screen(); TX(String(n || 12), 900, 470, 150, GOLD, { st: 20 }); tag("12 DESEOS", DOCE3, t, GOLD, INK, 92); }],
    // 23. con una broma de hace más de 140 años (lo viejo y lo nuevo, uno arriba del otro)
    [CON - 0.08, (t, u) => { cam(540, 960, 1.0); c.save(); c.beginPath(); c.rect(-100, -100, 1280, 1000); c.clip(); c.translate(0, -320); nightSky(t); tower(540, 1150, 0.8, t, { m: 0, ring: 1 }); crowd(t, 1250, 6, { eyes: "happy", mouth: "laugh", bounce: true }); sepia(0.5); c.restore();
      c.save(); c.beginPath(); c.rect(-100, 900, 1280, 1200); c.clip(); c.translate(0, 900); nightSky(t); fireworks(t, 3, 60); bust(540, 250, 175, Object.assign({ eyes: "happy", mouth: "smile" }, PERS)); cheeks(540, 250, 175, 0.6); c.restore(); screen(); RT(0, 890, 1080, 22, "#fff", 8);
      tag("UNA BROMA", BROMA, t, RED, "#fff", 92, -0.03, 250); if (t > A140 - 0.1) { screen(); tagBox("+140 AÑOS", 540, 760, 110, GOLD, INK, { k: pop(A140 - 0.1, t), rot: 0.03 }); } }],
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
