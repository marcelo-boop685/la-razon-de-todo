  // ================== "El doctor que se tomó un caldo de bacterias" — escenas ==================
  const barry = (o) => guy(Object.assign({ body: "#f4f7fb", suit: true, tie: "#c0304a", hair: "side", hc: "#8a5a34", pants: "#3a4866", shoe: "#2a2020" }, o));
  const BARRY = { hair: "side", hc: "#8a5a34", body: "#f4f7fb", coat: true };
  const doc = (i, o) => guy(Object.assign({ body: ["#cfe0ee", "#d8e6dc", "#e6dccb"][i % 3], suit: true, tie: ["#2b3a66", "#7a3a2a", "#3a6a4a"][i % 3], hair: ["curly", "bun", "side"][i % 3], hc: ["#9a9aa4", "#5a3020", "#d8d8de"][i % 3], glasses: i % 3 !== 1, mustache: i % 3 === 2 ? "#d8d8de" : null, pants: "#2a2f40" }, o));
  const wife = (o) => guy(Object.assign({ body: "#e98fb0", hair: "bun", hc: "#b5562e", pants: "#5a3a6a" }, o));
  const WIFE = { hair: "bun", hc: "#b5562e", body: "#e98fb0" };
  // ---------- suspenso del gancho: luz que parpadea + orillas oscuras ----------
  function susp(t, a) { screen(); const fl = (Math.sin(t * 31) + Math.sin(t * 17.3)) > 1.55 ? 0.3 : 0; if (fl) { c.fillStyle = "rgba(0,0,0," + fl * a + ")"; c.fillRect(0, 0, 1080, 1920); }
    c.fillStyle = RG(540, 900, 380, 1250, ["rgba(0,0,0,0)", "rgba(0,0,0," + 0.72 * a + ")"]); c.fillRect(0, 0, 1080, 1920); }
  // ---------- la bacteria (sacacorchos) ----------
  function pylori(x, y, s, rot, t, o) {
    o = o || {}; const col = o.col || GRN; c.save(); c.translate(x, y); c.rotate(rot || 0); c.scale(s, s);
    const W = (u) => Math.sin(u * 7.5 - t * (o.sp || 9)) * 26 * (1 - 0.35 * u);
    for (let i = -1; i <= 1; i++) { c.beginPath(); for (let k = 0; k <= 10; k++) { const u = k / 10; c.lineTo(-120 - u * 95, W(0) * (1 - u) + i * 26 * u + Math.sin(u * 7 + t * 14 + i) * 13 * u); } stroke(6, "#2f6b2a"); }
    const path = () => { c.beginPath(); for (let k = 0; k <= 26; k++) { const u = k / 26; c.lineTo(-120 + u * 240, W(u)); } };
    path(); stroke(74, INK); path(); stroke(58, col); c.save(); c.translate(0, -13); path(); stroke(10, "rgba(255,255,255,0.45)"); c.restore();
    if (o.face === true) { const hy = W(0.93); for (const sd of [-1, 1]) { E(100 + sd * 13, hy - 9, 12, 15, "#fff", 4); C(103 + sd * 13, hy - 6, 5.5, INK, 0); LN(100 + sd * 5, hy - 30, 100 + sd * 24, hy - 25 - 6, 5); } c.beginPath(); c.arc(101, hy + 8, 10, 0.1 * PI, 0.9 * PI); stroke(5); }
    c.restore();
  }
  function glass(x, y, s, lv, t, o) { // vaso con caldo
    o = o || {}; c.save(); c.translate(x, y); if (o.rot) c.rotate(o.rot); c.scale(s, s);
    const P = () => { c.beginPath(); c.moveTo(-100, -150); c.lineTo(-78, 150); c.quadraticCurveTo(0, 172, 78, 150); c.lineTo(100, -150); c.closePath(); };
    P(); c.fillStyle = "rgba(220,240,255,0.35)"; c.fill(); c.save(); P(); c.clip(); c.rotate(-(o.rot || 0));
    const top = 165 - 290 * lv; c.fillStyle = LG(0, top, 0, 180, ["#c9b45a", "#8f8a34", "#5e6a24"]); c.fillRect(-300, top, 600, 700); E(0, top, 210, 13, "#e2d285", 0);
    for (let i = 0; i < 9; i++) { const k = (t * 0.45 + i * 0.17) % 1; if (170 - k * 280 > top) C(-70 + (i * 53) % 140, 170 - k * 280, 5 + (i % 3) * 3, "rgba(255,255,220,0.55)", 0); }
    if (o.germs) for (let i = 0; i < o.germs; i++) { const gy = 120 - ((i * 71) % 200) * lv; pylori(Math.sin(t * 0.9 + i * 2) * 48, gy, 0.26, Math.sin(t * 0.7 + i) * 0.6 + (i % 2 ? PI * 0.95 : 0), t + i, { col: ["#9be35a", "#6fd18a", "#c6e85a"][i % 3] }); }
    c.restore(); P(); stroke(9); LN(-78, -120, -64, 90, 12, "rgba(255,255,255,0.65)"); c.restore();
  }
  // ---------- estómago ----------
  const stPath = () => { c.beginPath(); c.moveTo(-50, -330); c.lineTo(-50, -175); c.bezierCurveTo(-50, -60, -70, 0, -150, 55); c.bezierCurveTo(-190, 85, -250, 80, -300, 55); c.lineTo(-325, 140); c.bezierCurveTo(-250, 180, -190, 195, -130, 232); c.bezierCurveTo(60, 330, 270, 190, 255, -40); c.bezierCurveTo(245, -180, 120, -215, 35, -190); c.lineTo(35, -330); c.closePath(); };
  function stomach(x, y, s, t, o) {
    o = o || {}; c.save(); c.translate(x, y); c.scale(s * (1 + 0.012 * Math.sin(t * 4)), s * (1 - 0.012 * Math.sin(t * 4)));
    stPath(); c.fillStyle = RG(60, 0, 20, 380, ["#ffb3ae", "#ee7f84", "#cf5563"]); c.fill(); c.save(); stPath(); c.clip();
    c.beginPath(); c.moveTo(-10, -330); c.lineTo(-10, -150); c.bezierCurveTo(-15, -30, -60, 60, -150, 100); c.lineTo(-330, 100); stroke(10, "rgba(150,40,60,0.35)");
    for (let i = 0; i < 4; i++) { c.beginPath(); c.arc(40, -20, 70 + i * 45, -0.4, 1.7); stroke(8, "rgba(150,40,60,0.28)"); }
    if (o.acid) { const yy = 215 - 190 * o.acid; c.fillStyle = "rgba(200,225,60,0.75)"; c.beginPath(); c.moveTo(-400, 500); for (let k = -400; k <= 400; k += 20) c.lineTo(k, yy + Math.sin(k * 0.04 + t * 5) * 9); c.lineTo(400, 500); c.fill(); for (let i = 0; i < 12; i++) { const k = (t * 0.7 + i * 0.13) % 1; if (225 - k * 200 > yy) C(-100 + (i * 61) % 320, 235 - k * 200, 8 + (i % 3) * 4, "rgba(255,255,200,0.7)", 0); } }
    c.restore(); stPath(); stroke(11);
    c.beginPath(); c.arc(80, -90, 95, -1.5, -0.4); stroke(13, "rgba(255,255,255,0.5)");
    if (o.ulcer) { const p = 1 + 0.08 * Math.sin(t * 9); for (const [ux, uy, r] of [[120, 60, 46], [10, 130, 30]]) { C(ux, uy, r * 1.7 * p, RG(ux, uy, r * 0.6, r * 1.7 * p, ["rgba(180,10,30,0.8)", "rgba(180,10,30,0)"]), 0); E(ux, uy, r, r * 0.8, "#8c1226", 7); E(ux, uy, r * 0.55, r * 0.4, "#f3d9a0", 4); } }
    
    c.restore();
  }
  // ---------- fondos ----------
  function lab(t, o) {
    o = o || {}; bg(o.dark ? ["#141c30", "#22304a"] : ["#bfe0e6", "#e6f3ee"]);
    const D = o.dark; for (let k = 0; k < 2; k++) { RT(-900, 520 + k * 250, 2900, 26, D ? "#2f3e5c" : "#8fb3bd", 5); for (let i = 0; i < 14; i++) { const x = -420 + i * 150 + (k * 60), y = 520 + k * 250, h = 70 + (i * 37) % 70; RR(x, y - h, 60 + (i % 3) * 14, h, 12, D ? "#33476a" : ["#e8a15a", "#7fb8e8", "#a5d6a0", "#e8d15a", "#c99ae0"][(i + k) % 5], 5); RT(x + 16, y - h - 18, 30, 20, D ? "#2a3a58" : "#fff", 4); } }
    RT(-900, 1180, 2900, 40, D ? "#3a4a68" : "#ffffff", 6); RT(-900, 1220, 2900, 1400, D ? "#1c2740" : "#8fb8c4", 6);
    if (o.counter === false) { RT(-900, 1180, 2900, 1600, D ? "#1c2740" : "#c4dcdc", 6); }
  }
  function room(t, o) { o = o || {}; bg(o.cols || ["#f7e2c4", "#efcfa6"]); for (let i = -4; i < 10; i++) RT(i * 170, -600, 60, 2100, "rgba(255,255,255,0.18)", 0); RT(-900, 1420, 2900, 1400, o.floor || "#a9764c", 7);
    if (o.win !== false) { RR(690, 430, 290, 360, 16, LG(0, 430, 0, 790, ["#7cc0f2", "#d8f0ff"]), 9); LN(835, 430, 835, 790, 7); LN(690, 610, 980, 610, 7); }
    if (o.pic) { RR(110, 470, 230, 200, 10, "#fff", 9); head(195, 580, 38, { hair: "side", hc: "#8a5a34", eyes: "happy", mouth: "smile" }); head(270, 585, 36, { hair: "bun", hc: "#b5562e", eyes: "happy", mouth: "smile" }); } }
  function board(t) { bg(["#143a63", "#0d2442"]); for (let x = -1000; x < 2200; x += 80) LN(x, -2000, x, 4000, 2, "rgba(255,255,255,0.06)"); for (let y = -2000; y < 4000; y += 80) LN(-1000, y, 2200, y, 2, "rgba(255,255,255,0.06)"); }
  function phone(x, y, s, rot) { c.save(); c.translate(x, y); c.rotate(rot || 0); c.scale(s, s); c.beginPath(); c.moveTo(-10, -90); c.quadraticCurveTo(-50, 0, -10, 90); stroke(44, INK); c.beginPath(); c.moveTo(-10, -90); c.quadraticCurveTo(-50, 0, -10, 90); stroke(30, "#d23c46"); C(0, -92, 34, "#d23c46", 7); C(0, 92, 34, "#d23c46", 7); c.restore(); }
  function cal(n, t0, t, col) { const k = pop(t0, t); c.save(); c.translate(540, 560); c.rotate(-0.05); c.scale(k, k); RR(-200, -170, 400, 380, 30, "#fff", 10); RR(-200, -170, 400, 110, [30, 30, 0, 0], col || RED, 10); for (const x of [-110, 110]) RR(x - 14, -210, 28, 74, 12, "#666", 5); TX("DÍA", 0, -112, 74, "#fff"); TX(String(n), 0, 78, 230, INK); c.restore(); }
  function pig(x, y, s, t, o) { o = o || {}; c.save(); c.translate(x, y + Math.abs(Math.sin(t * 7 + (o.ph || 0))) * (o.hop || 0) * -40); c.scale(s * (o.flip ? -1 : 1), s); const P = "#f7a8b8";
    for (const lx of [-110, -50, 50, 110]) RR(lx - 20, 60, 40, 90, 14, "#e88aa0", 7); c.beginPath(); c.arc(-190, -20, 26, 0, 1.6 * PI); stroke(11); E(-20, 0, 175, 118, LG(0, -110, 0, 110, ["#ffc6d0", P, "#e88aa0"]), 9);
    PL([85, -95, 70, -175, 135, -130], "#e88aa0", 7); PL([190, -110, 215, -180, 160, -140], "#e88aa0", 7); C(140, -45, 98, P, 9); E(185, -20, 46, 36, "#ffc6d0", 7); E(172, -20, 8, 13, INK, 0); E(200, -20, 8, 13, INK, 0);
    for (const ex of [115, 178]) { if (o.happy) { c.beginPath(); c.arc(ex, -68, 14, 1.15 * PI, 1.85 * PI); stroke(8); } else C(ex, -72, 10, INK, 0); } c.beginPath(); c.arc(170, 18, 26, 0.15 * PI, 0.85 * PI); stroke(7); c.restore(); }
  function roo(x, y, s, t) { c.save(); c.translate(x, y - Math.abs(Math.sin(t * 5)) * 120 * s); c.scale(s, s); const K = "#b5733a"; c.beginPath(); c.moveTo(-60, 60); c.quadraticCurveTo(-190, 110, -230, 40); stroke(44, INK); c.beginPath(); c.moveTo(-60, 60); c.quadraticCurveTo(-190, 110, -230, 40); stroke(28, K); E(0, 20, 80, 120, K, 8, 0.25); E(20, 40, 44, 74, "#e6b98a", 0, 0.25); E(-10, 120, 62, 44, K, 8); RR(-20, 140, 130, 30, 15, K, 8); E(70, -130, 58, 42, K, 8, 0.2); E(40, -205, 16, 52, K, 7, -0.2); E(75, -208, 16, 52, K, 7, 0.15); C(88, -140, 7, INK, 0); C(122, -122, 9, INK, 0); LN(50, -30, 110, 10, 16); c.restore(); }
  // la pared del estómago: capa protectora + tejido
  function wall(t, o) {
    o = o || {}; bg(["#4a1626", "#7a2438"]); c.fillStyle = LG(0, 0, 0, 820, ["#8fae2c", "#c9dc4a"]); c.fillRect(-1000, -1000, 3200, 2090); for (let i = 0; i < 20; i++) { const k = (t * 0.35 + i * 0.137) % 1; C((i * 173) % 1080, 780 - k * 800, 9 + (i % 4) * 7, "rgba(255,255,210,0.5)", 0); }
    const hole = o.hole || 0; // capa protectora
    c.beginPath(); c.moveTo(-200, 780); for (let x = -200; x <= 1280; x += 20) c.lineTo(x, 780 + Math.sin(x * 0.018 + t * 2) * 10 + hole * 330 * Math.exp(-Math.pow((x - 540) / 210, 4))); c.lineTo(1280, 1080); c.lineTo(-200, 1080); c.closePath(); c.fillStyle = o.glow ? "#9fe0ff" : "#bfe6f2"; c.fill(); stroke(9);
    if (o.glow) { c.save(); c.globalAlpha = 0.5 + 0.4 * Math.sin(t * 8); LN(-200, 780, 1280, 780, 26, "#ffffff"); c.restore(); }
    RT(-300, 1070, 1700, 1500, LG(0, 1070, 0, 1700, ["#f08a90", "#c04a5c"]), 9); for (let i = -1; i < 9; i++) { RR(i * 140, 1085, 126, 170, 34, "#f6a5a6", 6); C(i * 140 + 63, 1175, 20, "#c04a5c", 0); }
    if (o.burn) { const p = 0.7 + 0.3 * Math.sin(t * 12); c.fillStyle = RG(540, 1120, 20, 360 * o.burn, ["rgba(255,60,20," + p + ")", "rgba(255,40,20,0)"]); c.fillRect(100, 700, 900, 900); E(540, 1130, 170 * o.burn, 80 * o.burn, "#7a0f20", 9); E(540, 1130, 110 * o.burn, 44 * o.burn, "#e8b04a", 0); }
  }
  function pill(x, y, s, rot) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); RR(-170, -65, 340, 130, 65, "#fff", 11); c.save(); c.beginPath(); c.roundRect(-170, -65, 340, 130, 65); c.clip(); RT(-170, -65, 170, 130, RED, 0); c.restore(); RR(-170, -65, 340, 130, 65, null, 11); LN(0, -65, 0, 65, 7); RR(-130, -42, 220, 18, 9, "rgba(255,255,255,0.55)", 0); for (const sd of [-1, 1]) { C(75 + sd * 26, -4, 10, INK, 0); LN(75 + sd * 14, -34, 75 + sd * 42, -42, 7); } c.beginPath(); c.arc(75, 16, 18, 0.1 * PI, 0.9 * PI); stroke(7); c.restore(); }

  // ---------- tiempos ----------
  const CALDO = at("caldo"), YNI = at("y", 3.7), POR = at("por", 5.5), AUS = at("australia"), SELL = at("se", 9), BAR1 = at("barry", 9.5), MILL = at("millones"), HER = at("heridas"), CASI = at("y", 13.8), E1 = at("es", 16.2), E2 = at("es", 17.1), E3 = at("es", 18.1), B2 = at("barry", 19), NO = at("no", 19.8),
    QUE = at("que", 20.2), YNO = at("y", 21.9), CREEN = at("creen"), INT = at("intenta"), CERD = at("cerditos"), FALLA = at("falla"), NOP = at("no", 25.2), PAC = at("paciente"), SOLO = at("solo"), EL = at("el", 28.6), ASI = at("asi", 29.4), VASO = at("vaso"), YSE = at("y", 30.7), TOMA = at("toma", 31),
    TER = at("tercer"), NAU = at("nauseas"), LUE = at("luego"), VOM = at("vomito"), ALI = at("y", 34.7), DIEZ = at("dia", 36.2), LEM = at("le", 37), YAHI = at("y", 38.8), EST = at("estan", 39), BAC = at("bacterias", 39.5), ERA = at("esta", 41.7), RESP = at("respuesta"), SEN = at("se", 43.2), CAPA = at("en", 44.7),
    SIN = at("y", 46.4), ESC = at("escudo"), TUP = at("tu", 47.5), QUEMA = at("quema"), PORE = at("por", 49), CALMA = at("calma"), SEC = at("se", 51.5), ANTI = at("antibioticos"), EN05 = at("en", 53.1), GANO = at("gano"), NOB = at("nobel"), VEZ = at("y", 55.6), SI = at("si", 56.6);

  // ================== estilo oscuro: siluetas negras con borde de luz, letreros encima ==================
  const SILC = document.createElement("canvas"); SILC.width = WD; SILC.height = HT; const sc = SILC.getContext("2d"); let SILD = 0, RCLIP = null; const RIM = document.createElement("canvas"); RIM.width = WD; RIM.height = HT; const rc = RIM.getContext("2d");
  function sil(fn, isGuy) { return function (o, ...rest) {
    if (SILD) return fn.call(this, o, ...rest);
    let held = null; if (isGuy && o && o.hold) { const real = o.hold; o = Object.assign({}, o, { hold: (...a) => { held = [real, a, c.getTransform()]; } }); }
    const m = c; SILD = 1; sc.setTransform(1, 0, 0, 1, 0, 0); sc.globalCompositeOperation = "source-over"; sc.globalAlpha = 1; sc.filter = "none"; sc.clearRect(0, 0, WD, HT); sc.setTransform(m.getTransform());
    c = sc; let r; try { r = fn.call(this, o, ...rest); } finally { c = m; SILD = 0; }
    sc.setTransform(1, 0, 0, 1, 0, 0); sc.globalCompositeOperation = "source-in"; sc.fillStyle = LG(0, 0, 0, HT, ["#121018", "#07060a"]); sc.fillRect(0, 0, WD, HT); sc.globalCompositeOperation = "source-over";
    m.save(); m.setTransform(1, 0, 0, 1, 0, 0); m.filter = "none"; m.drawImage(SILC, 0, 0); m.restore(); rc.save(); if (RCLIP) { rc.beginPath(); rc.rect(...RCLIP); rc.clip(); } rc.shadowColor = "rgba(255,206,90,0.95)"; rc.shadowBlur = 34; rc.drawImage(SILC, 0, 0); rc.shadowBlur = 10; rc.shadowColor = "rgba(255,236,180,0.9)"; rc.drawImage(SILC, 0, 0); rc.restore();
    if (held) { m.save(); m.setTransform(held[2]); held[0](...held[1]); m.restore(); }
    return r; }; }
  guy = sil(guy, true); head = sil(head); bust = sil(bust); fist = sil(fist); pig = sil(pig); roo = sil(roo);
  const TQ = []; let TFL = 0; const tagBox0 = tagBox;
  tagBox = function (...a) { if (TFL) return tagBox0(...a); TQ.push([a, c.getTransform(), c.globalAlpha]); };
  function grade(t) {
    screen(); c.globalAlpha = 1; c.filter = "none";
    c.save(); c.globalCompositeOperation = "saturation"; c.fillStyle = "rgba(60,60,60,0.5)"; c.fillRect(0, 0, WD, HT); c.restore();
    c.save(); c.globalCompositeOperation = "multiply"; c.fillStyle = "#5a5c6c"; c.fillRect(0, 0, WD, HT); c.restore();
    const br = 0.06 * Math.sin(t * 0.9) + ((Math.sin(t * 29) + Math.sin(t * 13.7)) > 1.75 ? 0.18 : 0);
    c.fillStyle = "rgba(0,0,0," + Math.max(0, br) + ")"; c.fillRect(0, 0, WD, HT);
    for (const d of DUST) { const x = (d[0] * WD + t * 14 * (d[3] - 0.5)) % WD, y = (d[1] * HT - t * 22 * d[3] + HT * 4) % HT; c.globalAlpha = 0.18 + 0.2 * Math.sin(t * 2 + d[3] * 9); C((x + WD) % WD, y, d[2], "#ffe8b0", 0); } c.globalAlpha = 1;
    c.fillStyle = RG(540, 860, 260, 1250, ["rgba(0,0,0,0)", "rgba(0,0,0,0.88)"]); c.fillRect(0, 0, WD, HT);
  }
  function flushTags() { TFL = 1; for (const [a, m, al] of TQ) { c.save(); c.setTransform(m); c.globalAlpha = al; tagBox0(...a); c.restore(); } TQ.length = 0; TFL = 0; }
  const SH = [
    // gancho: a punto de tomárselo
    [0, (t, u) => { cam(540, 960, mix(1.0, 1.1, eo(0, 2, t)), t < 0.4 ? 8 : 2); lab(t, { dark: true }); c.fillStyle = RG(740, 950, 30, 700, ["rgba(190,230,80,0.45)", "rgba(190,230,80,0)"]); c.fillRect(-200, 0, 1500, 1920);
      bust(380, 780, 250, Object.assign({ eyes: "wide", mouth: "o", look: [1.4, 0.7], noBlink: true }, BARRY)); const k = sm(0, 1.9, t);
      const tr = Math.sin(t * 41) * 5 + Math.sin(t * 23) * 3; glass(mix(845, 790, k) + tr, mix(1090, 940, k), 1.25, 0.8, t, { germs: 6, rot: -0.1 * k }); fist(mix(945, 890, k) + tr, mix(1130, 985, k), 75, -0.1);
      susp(t, 1); if (t < 1.05) tag("HISTORIA REAL", 0.0, t + 0.3, RED, "#fff", 72); else tag("¿SE LO VA A TOMAR?", 1.05, t, RED, "#fff", 74, 0.03); }],
    // el caldo, lleno de bacterias
    [CALDO - 0.1, (t, u) => { cam(540, 900, mix(1.0, 1.25, u / 1.8)); bg(["#1b2a18", "#35521f"]); glass(540, 900, 3.0, 0.86, t, { germs: 9 }); susp(t, 0.8); if (t > at("bacterias") - 0.1) tag("BACTERIAS VIVAS", at("bacterias") - 0.1, t, GRN, INK, 78); }],
    // la esposa no sabe nada
    [YNI - 0.1, (t, u) => { cam(540, 960, mix(1.0, 1.07, u / 1.8)); room(t, { pic: true }); wife({ x: 520, y: 1600, s: 2.0, eyes: "happy", mouth: "smile", arms: [[0.4, 0.2], [2.0, 1.0]], hold: (h) => phone(h[1][0] - 26, h[1][1] - 10, 0.85, 0.15) });
      for (let i = 0; i < 3; i++) { const k = (t * 0.9 + i / 3) % 1; c.save(); c.globalAlpha = Math.sin(k * PI); TX("♪", 240 + i * 60, 900 - k * 200, 90, "#fff", { st: 12 }); c.restore(); } tag("ELLA NO LO SABE", at("esposa") - 0.1, t, "#fff", INK, 76, 0.03); }],
    // ¿por qué haría algo así?
    [POR - 0.1, (t, u) => { cam(540, 900, mix(1.05, 1.2, u)); lab(t, { dark: true, counter: false }); barry({ x: 540, y: 1560, s: 1.8, eyes: "big", mouth: "wavy", look: [0, 0.4], sweat: 0.5 + 0.5 * Math.sin(t * 5), arms: [[0.5, 0.2], [1.2, 1.4]], hold: (h) => glass(h[1][0], h[1][1] - 20, 0.5, 0.8, t, { germs: 2 }) }); spot(0.8, 540, 950); qmarks(540, 560, t); susp(t, 0.6); }],
    // Australia, 1984
    [AUS - 0.1, (t, u) => { cam(mix(500, 580, u / 2.5), 960, 1.0); bg(["#ff9d5a", "#ffd79a"]); C(800, 560, 150, "#fff0c0", 0); for (let i = 0; i < 4; i++) cloud(((i * 420 + t * 40) % 1700) - 300, 420 + (i % 2) * 130, 70, ["#fff", "#ffe6cc"], 0);
      E(200, 1230, 620, 170, "#d9793a", 0); E(1000, 1260, 560, 150, "#c9652c", 0); RT(-900, 1230, 2900, 1500, LG(0, 1230, 0, 1900, ["#d9713a", "#a8471f"]), 0);
      RR(130, 860, 520, 400, 14, "#f4f1e6", 9); RT(130, 860, 520, 60, "#5aa0e8", 9); for (let r = 0; r < 2; r++) for (let i = 0; i < 4; i++) if (!(r && i === 1)) RR(170 + i * 118, 950 + r * 130, 82, 86, 8, "#8fd0ee", 6); RR(280, 1090, 100, 170, 8, "#7a4a3a", 7); RR(330, 740, 120, 120, 14, "#fff", 8); RT(380, 760, 20, 80, RED, 0); RT(350, 790, 80, 20, RED, 0);
      roo(mix(700, 960, u / 2.4), 1390, 0.85, t); tag("AUSTRALIA", AUS, t, "#fff", INK, 92); if (t > at("1984") - 0.1) { screen(); tagBox("1984", 540, 500, 110, RED, "#fff", { k: pop(at("1984") - 0.1, t), rot: 0.04 }); } }],
    // se llama Barry Marshall
    [SELL - 0.1, (t, u) => { cam(540, 900, mix(1.25, 1.12, eo(0, 1, u))); lab(t, {}); barry({ x: 540, y: 1560, s: 2.0, eyes: "big", mouth: "grin", arms: [[1.0, -1.2], [2.6, 0.3 + 0.3 * Math.sin(t * 11)]] }); RT(-900, 1220, 2900, 1400, "#8fb8c4", 6); RT(-900, 1180, 2900, 40, "#fff", 6);
      tag("BARRY MARSHALL", BAR1 - 0.05, t, GOLD, INK, 78); }],
    // millones sufren úlceras
    [MILL - 0.1, (t, u) => { cam(540, 1000, mix(1.12, 0.95, u / 2)); bg(["#46506e", "#7a86a6"]); RT(-900, 1300, 2900, 1400, "#39415a", 6);
      for (let r = 0; r < 3; r++) for (let i = 0; i < 6; i++) { const s = 0.6 + r * 0.3, x = -60 + i * (215 + r * 40) - r * 60 + (r % 2) * 90; guy({ x, y: 1150 + r * 240, s, body: ["#e86a5a", "#5aa0e8", "#e8c25a", "#7ac08a", "#b98af0", "#f2a516"][(i + r) % 6], hair: ["side", "bun", "curly", "nico"][(i + r * 2) % 4], eyes: (i + r) % 2 ? "squint" : "closed", mouth: "wavy", brow: -0.6, arms: [[0.75, -1.9], [0.75, -1.9]], rot: Math.sin(t * 5 + i + r) * 0.05, ph: i }); }
      tag("ÚLCERAS", at("ulceras") - 0.1, t, RED, "#fff", 100); }],
    // heridas en el estómago
    [HER - 0.1, (t, u) => { cam(540, 900, mix(1.0, 1.35, u / 1.2)); bg(["#3a0f1c", "#6a1e30"]); stomach(530, 880, 1.45, t, { ulcer: true }); }],
    // casi todos los médicos repiten
    [CASI - 0.1, (t, u) => { cam(540, 980, mix(1.0, 1.06, u / 2.4)); room(t, { cols: ["#d7e3ee", "#b8cadb"], floor: "#6f7f94", win: false }); RR(80, 420, 920, 330, 16, "#fff", 9); TX("CONGRESO MÉDICO", 540, 500, 66, "#2b3a66"); for (let i = 0; i < 3; i++) RT(170, 570 + i * 50, 740 - i * 90, 18, "#c6d2de", 0);
      for (let i = 0; i < 3; i++) doc(i, { x: 200 + i * 340, y: 1530, s: 1.45, eyes: "closed", mouth: Math.sin(t * 16 + i * 2) > 0 ? "open" : "line", mo: 0.6, hy: Math.sin(t * 7) * 0.09, arms: [[0.9, -2.0], [0.9, -2.0]], ph: i }); }],
    // es el estrés
    [E1 - 0.08, (t, u) => { cam(540, 940, 1.05, 7); bg(["#c94a3a", "#7a1f2a"]); rays(540, 850, "rgba(255,255,255,0.07)", t); guy({ x: 540, y: 1500, s: 1.9, body: "#5aa0e8", hair: "nico", hc: "#2a1a14", eyes: "spiral", mouth: "teeth", arms: [[2.7, 0.5], [2.7, 0.5]], tint: "rgba(255,60,40,0.18)" });
      for (let i = 0; i < 5; i++) { const a = -PI / 2 + (i - 2) * 0.5; c.save(); c.translate(540 + Math.cos(a) * 400, 860 + Math.sin(a) * 330); c.rotate(Math.sin(t * 9 + i) * 0.2); RR(-55, -65, 110, 130, 8, "#fff", 6); for (let k = 0; k < 3; k++) RT(-35, -35 + k * 28, 70, 9, "#b8b8c4", 0); c.restore(); } tag("¿ESTRÉS?", E1, t, "#fff", INK, 100, -0.05); }],
    // es la comida
    [E2 - 0.08, (t, u) => { cam(540, 940, mix(1.0, 1.1, u)); bg(["#ffb13d", "#e0641f"]); rays(540, 900, "rgba(255,255,255,0.12)", t); E(540, 1080, 400, 130, "#fff", 10); E(540, 1070, 320, 92, "#e9eef3", 6);
      for (let i = 0; i < 3; i++) { const x = 350 + i * 190; c.beginPath(); c.arc(x, 1060, 125, PI, TAU); c.closePath(); fs("#f2c14a", 9); for (let k = 0; k < 6; k++) C(x - 95 + k * 38, 1060 - 122 * Math.sin(PI * (k + 0.9) / 6.8), 24, ["#6dbb4a", "#d8432f", "#8a4a2a"][k % 3], 5); c.beginPath(); c.arc(x + 12, 1068, 108, PI, TAU); c.closePath(); fs("#ffd873", 7); }
      for (let i = 0; i < 4; i++) { const k = (t * 1.2 + i * 0.25) % 1; c.save(); c.globalAlpha = 1 - k; c.beginPath(); c.moveTo(300 + i * 160, 900 - k * 170); c.bezierCurveTo(340 + i * 160, 850 - k * 170, 260 + i * 160, 800 - k * 170, 300 + i * 160, 740 - k * 170); stroke(16, "#fff"); c.restore(); } tag("¿LA COMIDA?", E2, t, "#fff", INK, 96, 0.04); }],
    // es el ácido
    [E3 - 0.08, (t, u) => { cam(540, 900, mix(1.05, 1.15, u)); bg(["#5a7a1a", "#263a0c"]); stomach(530, 900, 1.4, t, { acid: mix(0.3, 1, eo(0, 0.7, u)), face: { eyes: "wide", mouth: "wavy", noBlink: true } }); tag("¿EL ÁCIDO?", E3, t, "#fff", INK, 100, -0.04); }],
    // Barry dice que no
    [B2 - 0.1, (t, u) => { const n = t > NO - 0.15; cam(540, 900, n ? 1.25 : 1.05, n && t < NO + 0.25 ? 14 : 0); lab(t, {}); bust(540, 850, 250, Object.assign({ eyes: "big", mouth: n ? "line" : "frown", brow: 0.9, look: [Math.sin(t * 13) * 1.6, 0], mx: Math.sin(t * 13) * 0.12 }, BARRY)); tag("NO.", NO - 0.05, t, RED, "#fff", 150); }],
    // hay alguien más ahí adentro
    [QUE - 0.1, (t, u) => { const k = sm(0, 1.3, u); cam(540, 900, mix(1.0, 1.35, u / 1.7), 3); bg(["#12060c", "#2a0c18"]); c.save(); c.globalAlpha = 0.35; stomach(530, 900, 2.0, t); c.restore();
      for (const [x, y, s, p] of [[360, 760, 1, 0], [730, 840, 1.25, 0.25], [480, 1060, 1.15, 0.5], [800, 1120, 0.8, 0.7], [250, 1010, 0.7, 0.8]]) if (k > p) { const b = ((t + x) % 2.1) < 0.12 ? 0.1 : 1; for (const sd of [-1, 1]) { E(x + sd * 30 * s, y, 23 * s, 30 * s * b, "#d8ff6a", 0); C(x + sd * 30 * s + 6 * Math.sin(t * 2), y, 9 * s * b, "#12060c", 0); } } tag("¿QUIÉN?", at("alguien"), t, "#fff", INK, 100); }],
    // no le creen
    [YNO - 0.1, (t, u) => { cam(540, 960, 1.05, 5); room(t, { cols: ["#d7e3ee", "#b8cadb"], floor: "#6f7f94", win: false }); for (let i = 0; i < 3; i++) doc(i, { x: 190 + i * 350, y: 1240, s: 1.45, eyes: "happy", mouth: "laugh", arms: [[1.2, 0.4], [0.5, -1.4]], hy: -Math.abs(Math.sin(t * 13 + i)) * 0.12, ph: i }); barry({ x: 540, y: 2080, s: 1.55, eyes: "closed", mouth: "frown", brow: -0.8 }); for (const [x, y] of [[190, 560], [560, 470], [900, 580]]) TX("JA", x + Math.sin(t * 20 + x) * 8, y, 100, "#fff", { st: 14 }); }],
    // con cerditos
    [INT - 0.1, (t, u) => { cam(560, 980, mix(1.0, 1.08, u / 1.8)); bg(["#8fd0f2", "#d8f2ff"]); RT(-900, 1180, 2900, 1500, "#7cc05a", 7); for (let i = -2; i < 8; i++) { RT(i * 180, 940, 44, 270, "#c98a52", 7); } RT(-900, 990, 2900, 36, "#dba26a", 7); RT(-900, 1090, 2900, 36, "#dba26a", 7);
      pig(740, 1110, 1.05, t, { flip: true }); pig(800, 1620, 0.85, t, { flip: true, ph: 1, hop: 0.4 }); barry({ x: 210, y: 1560, s: 1.75, eyes: "big", mouth: "smile", look: [1, 0.5], arms: [[0.4, 0.1], [1.5, 0.2]], hold: (h) => glass(h[1][0] + 20, h[1][1] - 40, 0.55, 0.7, t, { germs: 2 }) }); }],
    [at("y", 24.5) - 0.1, (t, u) => { cam(560, 1000, 1.1, t > FALLA && t < FALLA + 0.3 ? 14 : 0); bg(["#8fd0f2", "#d8f2ff"]); RT(-900, 1180, 2900, 1500, "#7cc05a", 7); pig(400, 1090, 1.3, t, { happy: true, hop: 1 }); pig(740, 1620, 1.0, t, { happy: true, hop: 1, ph: 1.2, flip: true }); for (let i = 0; i < 5; i++) sparkle(220 + i * 170, 780 + (i % 2) * 130, 40, 0.5 + 0.5 * Math.sin(t * 8 + i)); tag("FALLÓ ✗", FALLA - 0.05, t, RED, "#fff", 110); }],
    // no puede en un paciente
    [NOP - 0.1, (t, u) => { cam(540, 980, mix(1.0, 1.06, u / 2)); room(t, { cols: ["#cfe8e4", "#a9d0cc"], floor: "#6d9a98" }); LN(230, 1290, 230, 1470, 18); LN(940, 1290, 940, 1470, 18); RR(170, 930, 40, 420, 14, "#8a94a4", 8); RR(190, 1160, 780, 130, 40, "#fff", 9); RR(200, 1070, 230, 120, 40, "#f2f6fa", 8); head(330, 1040, 98, { hair: "curly", hc: "#4a2a1a", eyes: "wide", mouth: "wavy", look: [1, -0.5], noBlink: true }); RR(400, 1090, 580, 190, 60, "#7fb0e0", 9);
      glass(700, 860 + Math.sin(t * 3) * 12, 0.9, 0.75, t, { germs: 4 }); const k = pop(PAC - 0.1, t); if (k > 0) { c.save(); c.translate(700, 860); c.scale(k, k); c.beginPath(); c.arc(0, 0, 215, 0, TAU); stroke(46, INK); c.beginPath(); c.arc(0, 0, 215, 0, TAU); stroke(32, RED); LN(-150, -150, 150, 150, 46); LN(-150, -150, 150, 150, 32, RED); c.restore(); } tag("PROHIBIDO", PAC, t, RED, "#fff", 92, 0.03); }],
    // solo le queda una persona
    [SOLO - 0.1, (t, u) => { cam(540, 1000, mix(0.9, 1.1, u / 1.6)); bg(["#10131f", "#1c2236"]); RT(-900, 1400, 2900, 1400, "#0b0e18", 0); PL([460, -200, 620, -200, 900, 1500, 180, 1500], "rgba(255,245,200,0.16)", 0); E(540, 1500, 360, 70, "rgba(255,245,200,0.28)", 0); barry({ x: 540, y: 1520, s: 1.6, eyes: "big", mouth: "line", look: [Math.sin(t * 4.5) * 1.5, 0] }); }],
    [EL - 0.1, (t, u) => { cam(540, 860, mix(1.0, 1.45, eo(0, 0.5, u)), u < 0.4 ? 10 : 2); bg(["#10131f", "#2a1c30"]); rays(540, 860, "rgba(255,220,120,0.08)", t); bust(540, 850, 270, Object.assign({ eyes: "wide", mouth: "o", noBlink: true }, BARRY)); tag("ÉL MISMO", at("mismo") - 0.1, t, GOLD, INK, 110, -0.03, 340); }],
    // agarra el vaso
    [ASI - 0.1, (t, u) => { const k = eio(ASI + 0.2, VASO + 0.1, t); cam(540, 960, mix(1.0, 1.15, k)); lab(t, { dark: true }); c.fillStyle = RG(540, 1000, 30, 600, ["rgba(190,230,80,0.4)", "rgba(190,230,80,0)"]); c.fillRect(-200, 200, 1500, 1500); const up = eo(VASO + 0.15, VASO + 0.55, t) * 90; glass(540, 990 - up, 1.35, 0.8, t, { germs: 6 }); LN(mix(1500, 790, k), mix(1250, 1090, k) - up, 1700, 1500, 190); LN(mix(1500, 790, k), mix(1250, 1090, k) - up, 1700, 1500, 170, "#f4f7fb"); fist(mix(1400, 690, k), mix(1200, 1030, k) - up, 105, 0.1); }],
    // y se lo toma
    [YSE - 0.1, (t, u) => { const k = lin(YSE, TER - 0.15, t); cam(560, 860, 1.12, 5); bg(["#2a3a18", "#12200c"]); rays(540, 850, "rgba(200,255,120,0.09)", t); bust(480, 860, 270, Object.assign({ eyes: "squint", mouth: "o", mo: 1.5, mx: 0.12 }, BARRY)); const g = Math.sin(t * 18) * 8; glass(735, 990 + g * 0.4, 1.15, mix(0.8, 0.12, k), t, { germs: k < 0.7 ? 4 : 0, rot: mix(-0.7, -1.35, k) }); fist(850, 1040, 88, -0.8); tag("¡GLUP!", TOMA - 0.05, t, GRN, INK, 130, 0.05); }],
    // tercer día: náuseas
    [TER - 0.1, (t, u) => { cam(540, 1000, 1.0); bg(["#5e7a3a", "#2c3f22"]); const w = NAU - 0.1 < t; barry({ x: 540 + Math.sin(t * 5) * 14, y: 1720, s: 1.9, eyes: w ? "spiral" : "lid", lid: -0.05, bags: true, mouth: "wavy", tint: "rgba(110,190,60,0.42)", rot: Math.sin(t * 4) * 0.05, arms: [[0.75, -1.9], [0.75, -1.9]], sweat: 0.6 }); cal(3, TER - 0.05, t); }],
    // luego vómito
    [LUE - 0.1, (t, u) => { const run = t < VOM - 0.1; cam(540, 960, 1.05, run ? 6 : 10); room(t, { cols: ["#cfe6ea", "#a4ccd4"], floor: "#7fa0aa", win: false }); for (let i = 0; i < 9; i++) for (let k = 0; k < 6; k++) RR(-60 + i * 140, 420 + k * 140, 126, 126, 8, "rgba(255,255,255,0.35)", 0);
      if (run) barry({ x: mix(150, 520, lin(LUE, VOM, t)), y: 1560, s: 1.75, eyes: "wide", mouth: "teeth", tint: "rgba(110,190,60,0.5)", legs: [Math.sin(t * 22) * 0.7, -Math.sin(t * 22) * 0.7], arms: [[1.2, 0.5], [0.9, -2.1]], rot: 0.12, noBlink: true });
      else { barry({ x: 330, y: 1580, s: 1.75, eyes: "squint", mouth: "wavy", tint: "rgba(110,190,60,0.5)", rot: 0.38 + Math.sin(t * 16) * 0.03, arms: [[0.4, 0.2], [0.9, 0.2]] }); }
      RR(690, 1000, 300, 90, 20, "#fff", 9); RR(740, 760, 230, 260, 20, "#fff", 9); c.beginPath(); c.moveTo(640, 1130); c.lineTo(960, 1130); c.quadraticCurveTo(950, 1330, 880, 1420); c.lineTo(740, 1420); c.quadraticCurveTo(650, 1330, 640, 1130); c.closePath(); fs("#fff", 10); E(800, 1130, 170, 42, "#e6eef4", 9); if (!run) { TX("¡BUAJ!", 620, 620 + Math.sin(t * 22) * 8, 150 * pop(VOM - 0.1, t), GRN, { st: 22 }); } }],
    // aliento horrible
    [ALI - 0.1, (t, u) => { cam(540, 940, mix(1.0, 1.06, u / 1.5)); room(t, { win: false }); const k = eo(0.1, 0.8, u); bust(230, 860, 190, Object.assign({ eyes: "closed", mouth: "open", tint: "rgba(110,190,60,0.35)", look: [1, 0] }, BARRY)); for (let i = 0; i < 6; i++) { const kk = ((t * 0.7 + i / 6) % 1); c.save(); c.globalAlpha = 0.85 * Math.sin(kk * PI) * k; cloud(330 + kk * 420, 930 + Math.sin(t * 4 + i * 2) * 50, 46 + kk * 46, ["#c6e85a", "#8fbf3a", "#6a9a2a"], 4); c.restore(); }
      bust(830 + 20 * k, 860, 190, Object.assign({ eyes: "squint", mouth: "wavy", tint: "rgba(120,200,90,0.2)" }, WIFE)); fist(850, 915, 50, 0.2); tag("QUÉ ALIENTO…", at("aliento"), t, GRN, INK, 84); }],
    // día diez
    [DIEZ - 0.1, (t, u) => { cam(540, 960, mix(1.1, 1.0, eo(0, 0.4, u))); bg(["#2b3a66", "#141c36"]); rays(540, 600, "rgba(255,255,255,0.07)", t); const v = lin(DIEZ - 0.1, at("diez") - 0.05, t); c.save(); c.translate(0, 330); cal(Math.round(mix(3, 10, v)), DIEZ - 0.4, t); c.restore(); }],
    // cámara al estómago
    [LEM - 0.1, (t, u) => { cam(540, 950, mix(1.0, 1.08, u / 1.8)); bg(["#1b3a44", "#0f242c"]); RR(90, 1150, 900, 110, 40, "#dfeaf0", 10); bust(330, 900, 0.01, { body: "#dfeaf0" }); c.save(); c.translate(360, 1010); c.rotate(-0.25); head(0, 0, 175, { hair: "side", hc: "#8a5a34", eyes: "wide", mouth: "o", mo: 1.8, look: [1, 0.4], noBlink: true }); c.restore(); RR(520, 1010, 500, 180, 70, "#8ec5c0", 10);
      const k = lin(0, 1.3, u); c.beginPath(); c.moveTo(980, 420); c.bezierCurveTo(1000, 800, 640, 560, 420 + 8 * Math.sin(t * 8), 1070); stroke(40, INK); stroke(26, "#3a3f50"); for (let i = 0; i < 7; i++) { const p = (i / 7 + t * 0.5) % 1; const q = 1 - p, bx = q * q * q * 980 + 3 * q * q * p * 1000 + 3 * q * p * p * 640 + p * p * p * 420, by = q * q * q * 420 + 3 * q * q * p * 800 + 3 * q * p * p * 560 + p * p * p * 1070; C(bx, by, 9, "#ffd23f", 0); }
      RR(800, 330, 220, 150, 20, "#3a3f50", 9); C(910, 405, 40, "#6fd1ff", 8); tag("CÁMARA", at("camara") - 0.1, t, "#fff", INK, 88, 0.03, 300); }],
    // y ahí están (pantalla)
    [YAHI - 0.1, (t, u) => { cam(540, 860, mix(1.0, 1.15, eo(0, 0.6, u)), t > EST - 0.05 && t < EST + 0.3 ? 16 : 0); bg(["#0c141c", "#1a2a36"]); RR(90, 500, 900, 700, 40, "#2b2f3c", 12); c.save(); c.beginPath(); c.roundRect(130, 540, 820, 620, 24); c.clip(); c.fillStyle = RG(540, 850, 40, 560, ["#ffb0a8", "#a83a4c"]); c.fillRect(100, 500, 900, 700);
      for (let i = 0; i < 6; i++) pylori(230 + (i * 263) % 640 + Math.sin(t + i) * 26, 640 + (i * 167) % 440, 0.95, i * 1.1 + Math.sin(t * 2 + i) * 0.3, t + i); for (let y = 545; y < 1160; y += 14) LN(130, y, 950, y, 2, "rgba(0,0,0,0.14)"); c.restore(); RR(130, 540, 820, 620, 24, null, 9); C(200, 595, 16, RED, 0); TX("REC", 265, 597, 38, "#fff"); RT(460, 1200, 160, 70, "#2b2f3c", 9); flash(EST - 0.04, t); tag("¡AHÍ ESTÁN!", EST - 0.05, t, GRN, INK, 92); }],
    // bacterias por todos lados
    [BAC - 0.1, (t, u) => { cam(540, 960, mix(1.2, 0.95, u / 2), 4); c.fillStyle = RG(540, 900, 60, 1100, ["#ffb0a8", "#c04a5c", "#5a1424"]); c.fillRect(-900, -900, 3000, 3800); const n = Math.min(26, 5 + Math.floor(u * 15)); for (let i = 0; i < n; i++) pylori((i * 347 + 120) % 1080 + Math.sin(t * 1.2 + i) * 30, (i * 523 + 260) % 1900, 0.8 + (i % 4) * 0.22, i * 0.9 + t * 0.4 * (i % 2 ? 1 : -1), t + i, { col: ["#7fd14a", "#a4dc4a", "#5bbf8a"][i % 3] }); }],
    // esta era la respuesta
    [ERA - 0.1, (t, u) => { cam(540, 900, mix(1.05, 1.0, u)); board(t); stomach(420, 900, 1.15, t); const k = pop(ERA + 0.15, t); c.save(); c.translate(790, 780); c.scale(k, k); c.beginPath(); c.arc(0, 0, 190, 0, TAU); c.fillStyle = "#ffd9d2"; c.fill(); stroke(16, "#fff"); pylori(0, 0, 1.15, -0.4, t); c.restore(); LN(540, 960, 640, 880, 10, "#fff"); tag("LA RESPUESTA", RESP - 0.1, t, OK, INK, 90); }],
    // se entierran como sacacorchos
    [SEN - 0.1, (t, u) => { const k = eio(SEN + 0.1, CAPA, t); cam(540, 900, mix(1.0, 1.12, k), 3); wall(t, { hole: k * 0.35 }); for (let i = 0; i < 3; i++) pylori(540 + (i - 1) * 310, mix(480, 890, Math.min(1, k * (1.15 - (i % 2) * 0.2))), 1.25, PI / 2, t + i, { sp: 22 }); if (k > 0.35) for (let i = 0; i < 12; i++) { const p = (t * 2.4 + i * 0.21) % 1, sd = i % 2 ? 1 : -1; c.save(); c.globalAlpha = 1 - p; C(540 + ((i % 3) - 1) * 310 + sd * p * 120, 780 - p * 110 + p * p * 80, 13, "#dff4fb", 4); c.restore(); } tag("COMO SACACORCHOS", at("sacacorchos") - 0.05, t, GRN, INK, 72); }],
    // la capa que protege
    [CAPA - 0.05, (t, u) => { cam(540, 930, mix(1.12, 1.0, eo(0, 0.6, u))); wall(t, { glow: true }); c.save(); c.translate(540, 900); const k = pop(CAPA + 0.1, t); c.scale(k, k); c.beginPath(); c.moveTo(0, -150); c.quadraticCurveTo(80, -110, 140, -115); c.quadraticCurveTo(150, 70, 0, 160); c.quadraticCurveTo(-150, 70, -140, -115); c.quadraticCurveTo(-80, -110, 0, -150); fs("#3f8fe0", 12); TX("✓", 0, 10, 170, "#fff"); c.restore(); tag("TU ESCUDO", at("protege") - 0.1, t, "#7cc8ff", INK, 96); }],
    // sin ese escudo
    [SIN - 0.1, (t, u) => { const k = eo(ESC - 0.1, ESC + 0.4, t); cam(540, 930, 1.05, t > ESC - 0.1 && t < ESC + 0.4 ? 15 : 2); wall(t, { hole: mix(0.35, 1, k) }); for (let i = 0; i < 2; i++) pylori(300 + i * 480, 900, 1.05, PI / 2 + (i ? 0.3 : -0.3), t + i, { sp: 18 }); flash(ESC - 0.05, t, 0.2); tag("SIN ESCUDO ✗", ESC - 0.05, t, RED, "#fff", 90); }],
    // tu propio ácido te quema
    [TUP - 0.1, (t, u) => { const k = eo(at("acido", 47.9) - 0.1, QUEMA + 0.2, t); cam(540, 1000, mix(1.1, 1.4, k), 4 + 9 * k); wall(t, { hole: 1, burn: k }); for (let i = 0; i < 7; i++) { const p = (t * 1.7 + i / 7) % 1; const x = 440 + (i * 71) % 210, y = 560 + p * 540; PL([x, y - 44, x + 25, y + 8, x, y + 34, x - 25, y + 8], "#d8ee4a", 7); } if (k > 0.3) for (let i = 0; i < 6; i++) { const p = (t * 1.1 + i / 6) % 1; c.save(); c.globalAlpha = (1 - p) * 0.8; C(400 + i * 56, 1060 - p * 260, 24 + p * 34, "#f4e8e0", 0); c.restore(); } tag("¡TE QUEMA!", QUEMA - 0.1, t, RED, "#fff", 100, 0.04); }],
    // no se curan con calma
    [PORE - 0.1, (t, u) => { cam(540, 940, mix(1.0, 1.05, u / 2)); bg(["#a8d8c8", "#e6f2d8"]); C(540, 860, 420, "rgba(255,255,255,0.3)", 0); c.save(); c.translate(0, Math.sin(t * 2.5) * 22); E(540, 1490, 260, 40, "rgba(0,0,0,0.15)", 0); E(430, 1385, 170, 52, "#8a6ac0", 9, 0.15); E(650, 1385, 170, 52, "#8a6ac0", 9, -0.15); guy({ x: 540, y: 1400, s: 1.8, legL: 0, body: "#b98af0", hair: "nico", eyes: "closed", mouth: t > CALMA ? "wavy" : "smile", arms: [[1.2, -0.7], [1.2, -0.7]] }); c.restore(); if (t > CALMA - 0.1) { const k = pop(CALMA - 0.1, t); c.save(); c.translate(540, 900); c.scale(k, k); for (const [w, q] of [[70, INK], [48, RED]]) { LN(-220, -220, 220, 220, w, q); LN(220, -220, -220, 220, w, q); } c.restore(); } tag("¿CON CALMA?", at("curan") - 0.1, t, "#fff", INK, 88); }],
    // antibióticos
    [SEC - 0.1, (t, u) => { const k = eo(ANTI - 0.15, ANTI + 0.3, t); cam(540, 940, 1.05, t > ANTI && t < ANTI + 0.4 ? 14 : 0); bg(["#ffb3ae", "#cf5563"]); for (let i = 0; i < 5; i++) { const a = -0.9 + i * 0.5; pylori(mix(700 + (i % 2) * 150, 800 + Math.cos(a) * 900, k), mix(640 + i * 150, 900 + Math.sin(a) * 1100, k), 1.0, k * 9 + i, t + i); } for (let i = 0; i < 5; i++) LN(-100, 760 + i * 70, mix(-200, 330, k) - (i % 2) * 90, 760 + i * 70, 12, "rgba(255,255,255,0.6)"); pill(mix(-260, 560, k), 900, 1.7, -0.12 + 0.06 * Math.sin(t * 12)); if (k > 0.2 && k < 1) burst(720, 890, 260, 420, 14, "#fff", 16); tag("ANTIBIÓTICOS ✓", ANTI, t, OK, INK, 84); }],
    // 2005: el Nobel
    [EN05 - 0.1, (t, u) => { cam(540, 960, mix(1.12, 1.0, eo(0, 1.2, u))); bg(["#5a1230", "#2a0818"]); rays(540, 860, "rgba(255,215,110,0.13)", t); PL([-60, 0, 210, 0, 120, 1500, -60, 1500], "#a01a38", 9); PL([1140, 0, 870, 0, 960, 1500, 1140, 1500], "#a01a38", 9); RT(-900, 1480, 2900, 1200, "#7a4a2a", 9);
      barry({ x: 540, y: 1600, s: 1.9, body: "#1c1c28", tie: "#f4f4f4", hc: "#9a8a7c", eyes: "happy", mouth: "grin", arms: [[2.5, 0.2], [2.5, 0.2]], hy: -Math.abs(Math.sin(t * 6)) * 0.05, hold: (h) => { const g = pop(GANO, t); if (g > 0) { C(h[1][0], h[1][1] - 60, 92 * g, "#f2c230", 10); C(h[1][0], h[1][1] - 60, 70 * g, "#ffdf6a", 5); TX("★", h[1][0], h[1][1] - 56, 88 * g, "#c9921c"); } } }); screen(); confetti(t); tag("2005", at("2005") - 0.1, t, "#fff", INK, 100); if (t > NOB - 0.1) { screen(); tagBox("PREMIO NOBEL", 540, 490, 88, GOLD, INK, { k: pop(NOB - 0.1, t), rot: 0.03 }); } }],
    // esa vez sí le avisó a su esposa
    [VEZ - 0.1, (t, u) => { cam(540, 960, 1.0); c.save(); c.beginPath(); c.rect(-100, -100, 1280, 1000); c.clip(); RCLIP = [0, 0, 1080, 900]; c.translate(0, -60); bg(["#2b3a66", "#4a5a8a"]); bust(400, 620, 200, Object.assign({}, BARRY, { hc: "#9a8a7c", body: "#1c1c28", eyes: t > SI ? "happy" : "big", mouth: Math.sin(t * 15) > 0 ? "open" : "smile", mo: 0.7 })); phone(610, 660, 1.1, -0.15); c.restore();
      c.save(); c.beginPath(); c.rect(-100, 900, 1280, 1200); c.clip(); RCLIP = [0, 900, 1080, 1020]; c.translate(0, 900); bg(["#ffd7b0", "#f0a878"]); const y = t > SI - 0.1; bust(680, 270, 185, Object.assign({}, WIFE, { hc: "#c98a6a", eyes: y ? "lid" : "big", lid: -0.08, mouth: y ? "smirk" : "line", brow: y ? 0.5 : -0.1, look: [-0.4, y ? 0 : -0.4] })); phone(480, 300, 1.05, 0.1); c.restore(); RCLIP = null; RT(-100, 890, 1280, 22, "#fff", 8); tag("SÍ LE AVISÓ ✓", SI - 0.05, t, OK, INK, 84, -0.03, 250); }],
  ];
  SH.sort((a, b) => a[0] - b[0]);

  function renderAt(t) {
    TT = t; window.__lastT = t;
    let k = 0; for (let i = 0; i < SH.length; i++) if (t >= SH[i][0]) k = i;
    c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = "source-over"; c.filter = "none"; c.fillStyle = "#000"; c.fillRect(0, 0, WD, HT);
    seed = 99; TQ.length = 0; rc.clearRect(0, 0, WD, HT); c.save(); SH[k][1](t, t - SH[k][0]); c.restore(); c.filter = "none";
    c.setTransform(1, 0, 0, 1, 0, 0); c.save(); c.globalCompositeOperation = "overlay"; c.globalAlpha = 0.07; c.drawImage(grain, 0, 0, WD, HT); c.restore();
    grade(t); c.save(); c.globalCompositeOperation = "screen"; c.drawImage(RIM, 0, 0); c.restore(); c.save(); c.globalCompositeOperation = "overlay"; c.globalAlpha = 0.05; c.drawImage(grain, 0, 0, WD, HT); c.restore(); flushTags();
  }
  window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => renderAt(window.__lastT || 0));
  renderAt(0);
})();
