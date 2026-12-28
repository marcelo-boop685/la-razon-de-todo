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

  // ---------- tiempos (palabras clave) ----------
  const ESTE = at("este"), NADIE = at("nadie"), VIENA = at("en", 5.6), ENLA = at("en", 8.1), CASI = at("casi"), PERO = at("pero"), MORIA = at("moria"), LASM = at("las", 14.8),
    UN = at("un", 17.3), SEMM = at("semmelweis"), NOENT = at("no", 19), HASTA = at("hasta"), CORTA = at("corta"), YMUERE = at("y", 23.8), FIEBRE = at("fiebre"), YENT = at("y", 26.5), VE = at("ve", 27),
    LOSD = at("los", 27.8), DIRECTO = at("directo"), SIN = at("sin", 30.6), LES = at("les"), LAVEN = at("lavense"), CLORO = at("cloro"), LASM2 = at("las", 35.5), CIEN = at("cien"),
    PERO2 = at("pero", 38), INSI = at("insinuas"), MATAMOS = at("matamos"), SEB = at("se", 42.4), LO2 = at("lo", 43.5), YANOS = at("y", 44.7), MANI = at("manicomio"), DONDE = at("donde", 47), HERIDA = at("herida"),
    LOQ = at("lo", 49.4), GERM = at("germenes"), BICHOS = at("bichos"), VIAJAN = at("viajan"), PORESO = at("por", 55.3), TODOS = at("todos", 57), LAVAN = at("lavan");
  const MOMC = ["#e98fb0", "#b98af0", "#f0b45a", "#7ac0e8", "#ef7a6a"];

  // ================== TOMAS ==================
  const SH = [
    // gancho: el hospital de noche, 1846
    [0, (t, u) => { cam(540, mix(1000, 960, eo(0, 2, t)), mix(0.82, 1.0, eo(0, 2, t))); hospital(t, { glow: true });
      screen(); tagBox("1846", 540, 300, 120, GOLD, INK, { k: pop(0.25, t), rot: -0.04 }); }],
    // este era el hospital
    [ESTE - 0.05, (t, u) => { cam(540, 1180, mix(1.35, 1.5, u)); hospital(t);
      screen(); tagBox("VIENA, AUSTRIA", 540, 330, 60, "#fff", INK, { k: pop(ESTE + 0.1, t), rot: 0.03 }); }],
    // nadie quería tener a su bebé ahí
    [NADIE - 0.1, (t, u) => { cam(540, 1080, mix(1.0, 1.12, u)); hospital(t); c.fillStyle = "rgba(10,10,30,0.35)"; c.fillRect(-900, -900, 3000, 4000);
      mom({ x: 540, y: 2180, s: 1.5, eyes: "big", mouth: "frown", brow: -0.8, look: [-0.6, 0], tears: true, hx: Math.sin(t * 9) * 0.06, ph: 1 });
      screen(); tagBox("¡AHÍ NO!", 540, 330, 90, RED, "#fff", { k: pop(NADIE + 0.6, t), rot: -0.05 }); }],
    // dos salas de partos
    [VIENA - 0.05, (t, u) => { cam(540, 960, mix(1.08, 1.0, u)); ward(t);
      for (const [x, lab, col] of [[270, "SALA 1", "#3b3550"], [810, "SALA 2", "#f1c27a"]]) { RR(x - 190, 640, 380, 860, [190, 190, 0, 0], "#6b4a32", 10); RR(x - 160, 680, 320, 820, [160, 160, 0, 0], col, 8); tagBox(lab, x, 560, 56, "#fff", INK, { k: pop(VIENA + (x > 500 ? 0.6 : 0.2), t) }); }
      TX("DOCTORES", 270, 1000, 50, "#fff", { st: 10 }); TX("PARTERAS", 810, 1000, 50, "#fff", { st: 10 }); }],
    // la sala de las parteras (luminosa)
    [ENLA - 0.05, (t, u) => { cam(mix(500, 580, u), 1080, 1.0); ward(t);
      for (let i = 0; i < 3; i++) bed(200 + i * 340, 1520, 0.7, { who: { eyes: "happy", mouth: "smile", hair: ["bun", "side", "curly"][i], ph: i }, blanket: ["#f7b8c8", "#b8e0c8", "#f7e0a0"][i] });
      midw({ x: 540, y: 1840, s: 0.95, eyes: "dot", mouth: "smile", arms: [[0.4, 0.3], [2.4, 0.5]], ph: 2 });
      screen(); tagBox("PARTERAS", 540, 320, 70, "#7ac08a", INK, { k: pop(ENLA + 0.4, t), rot: 0.03 }); }],
    // casi todas salían bien
    [CASI - 0.05, (t, u) => { cam(540, 1060, mix(1.15, 1.25, u)); ward(t);
      mom({ x: mix(380, 620, u), y: 1780, s: 1.1, eyes: "happy", mouth: "grin", blush: true, legs: [Math.sin(t * 9) * 0.3, -Math.sin(t * 9) * 0.3], arms: [[1.2, 0.9], [1.2, 0.9]],
        hold: (h, R, lw) => { E(0.05 * R, -1.25 * R - 1.0 * R, 0.55 * R, 0.4 * R, "#fff3d6", lw); head(-0.25 * R, -1.25 * R - 1.15 * R, 0.3 * R, { eyes: "closed", mouth: "smile", noBrow: true }); } });
      screen(); tagBox("✓ BIEN", 540, 330, 90, "#3ddc84", INK, { k: pop(CASI + 0.6, t), rot: -0.04 }); }],
    // pero en la de los doctores… (oscura)
    [PERO - 0.05, (t, u) => { cam(540, 1080, mix(1.0, 1.08, u), 2); ward(t, { dark: true });
      for (let i = 0; i < 3; i++) bed(200 + i * 340, 1520, 0.7, { who: { eyes: "lid", lid: 0.05, mouth: "frown", hair: ["bun", "side", "curly"][i], ph: i, sweat: 0.5 }, blanket: "#7a7f96" });
      doc({ x: 300, y: 2060, s: 1.15, eyes: "dot", mouth: "line", ph: 1 }); doc({ x: 780, y: 2060, s: 1.15, eyes: "dot", mouth: "line", hc: "#555", flip: true, ph: 2 });
      spot(0.5); screen(); tagBox("DOCTORES", 540, 320, 70, "#3b3550", "#fff", { k: pop(PERO + 0.5, t), rot: 0.03 }); }],
    // moría una de cada diez
    [MORIA - 0.05, (t, u) => { cam(540, 960, 1.0); RT(-200, -200, 1500, 2400, "#1d1a26", 0);
      for (let i = 0; i < 10; i++) { const x = 230 + (i % 2) * 620 - 0 + ((i % 2) ? -310 : 0), y = 520 + Math.floor(i / 2) * 170; const dead = i === 7 && t > MORIA + 1.0;
        bed(i % 2 ? 760 : 320, 470 + Math.floor(i / 2) * 170, 0.42, { who: { eyes: dead ? "closed" : "dot", mouth: dead ? "line" : "smile", hair: ["bun", "side", "curly"][i % 3], ph: i }, blanket: dead ? "#5a5f72" : MOMC[i % 5], x: dead }); void x; void y; }
      screen(); tagBox("1 DE CADA 10", 540, 1600, 84, RED, "#fff", { k: pop(MORIA + 1.0, t), rot: -0.03 }); }],
    // las mamás suplicaban
    [LASM - 0.05, (t, u) => { cam(540, 1150, mix(1.3, 1.45, u), 3); ward(t, { dark: true });
      mom({ x: 380, y: 1930, s: 1.1, eyes: "big", mouth: "open", mo: 0.6 + 0.3 * Math.sin(t * 12), brow: -0.9, tears: true, legL: 0.7, arms: [[2.3, -0.6], [2.3, -0.6]], look: [1, -0.5], ph: 3 });
      doc({ x: 780, y: 1990, s: 1.1, eyes: "dot", mouth: "line", flip: true, ph: 1 });
      screen(); tagBox("¡AHÍ NO, POR FAVOR!", 540, 330, 64, "#fff", INK, { k: pop(LASM + 0.5, t), rot: 0.04 }); }],
    // un doctor: Ignaz Semmelweis
    [UN - 0.05, (t, u) => { cam(540, mix(1080, 1020, u), mix(1.05, 1.2, eo(UN, UN + 1.5, t))); RT(-300, -300, 1700, 2600, RG(540, 900, 50, 1100, ["#6a5a8a", "#2a2338"]), 0);
      sem({ x: 540, y: 1450, s: 1.55, eyes: "big", mouth: "smile", look: [0.2, 0], ph: 0 });
      screen(); RR(140, 1470, 800, 150, 30, "#fff", 8); TX("IGNAZ SEMMELWEIS", 540, 1530, 58, INK); TX("médico, 28 años", 540, 1590, 34, "#6a5a8a", { w: 800 });
      if (t < SEMM + 0.4) { c.save(); c.globalAlpha = 1 - lin(UN, UN + 0.5, t); RT(0, 0, WD, HT, "#000", 0); c.restore(); } }],
    // no entiende por qué
    [NOENT - 0.05, (t, u) => { cam(540, 900, mix(1.4, 1.55, u)); RT(-300, -300, 1700, 2600, "#2a2338", 0);
      RR(150, 300, 780, 420, 20, "#1f3a2c", 10); TX("SALA 1: 10%", 540, 430, 60, "#f4f4e8", { w: 800 }); TX("SALA 2: 4%", 540, 560, 60, "#f4f4e8", { w: 800 }); TX("¿POR QUÉ?", 540, 660, 44, GOLD, { w: 800 });
      sem({ x: 540, y: 1400, s: 1.25, eyes: "dot", mouth: "wavy", brow: 0.5, look: [0, -1], arms: [[0.2, 0.1], [2.8, 1.4]], ph: 2 }); qmarks(820, 980, t); }],
    // su amigo se corta con un bisturí
    [HASTA - 0.05, (t, u) => { cam(540, 1250, mix(1.0, 1.08, u)); RT(-300, -300, 1700, 2600, LG(0, 0, 0, 1900, ["#3a4048", "#23272e"]), 0); RT(-300, 1500, 1700, 900, "#1a1c20", 0);
      cadaverTable(560, 1420, 1.0);
      doc({ x: 250, y: 2300, s: 1.25, body: "#5a5468", hair: "curly", hc: "#3a2418", eyes: t > CORTA ? "wide" : "dot", mouth: t > CORTA ? "o" : "line", arms: [[0.4, 0.3], [1.6, 0.6]], ph: 1,
        hold: (h, R) => scalpel(h[1][0] + 30, h[1][1] - 10, 0.6, -0.3) });
      screen(); tagBox("SU AMIGO", 540, 320, 64, "#fff", INK, { k: pop(HASTA + 0.3, t), rot: -0.03 }); flash(CORTA, t, 0.3, "rgba(232,56,61,"); }],
    // primer plano: el corte
    [CORTA + 0.4, (t, u) => { cam(540, 900, mix(1.0, 1.1, u), 4); RT(-300, -300, 1700, 2600, "#3a2a2e", 0);
      hand(560, 1100, 2.0, -0.15, { sleeve: "#5a5468" }); scalpel(340, 700, 1.6, 0.6);
      const k = eo(CORTA + 0.4, CORTA + 0.9, t); LN(470, 820, mix(470, 640, k), mix(820, 760, k), 14, RED);
      for (let i = 0; i < 4; i++) { const kk = (t * 1.2 + i * 0.25) % 1; E(600 - i * 30, 790 + kk * 220, 12, 18, RED, 0); }
      screen(); tagBox("¡AUCH!", 540, 320, 90, RED, "#fff", { k: pop(CORTA + 0.5, t), rot: 0.05 }); }],
    // y muere con la misma fiebre
    [YMUERE - 0.05, (t, u) => { cam(540, 1250, mix(1.25, 1.4, u)); ward(t, { dark: true });
      bed(540, 1420, 1.0, { who: { eyes: "spiral", mouth: "wavy", hair: "curly", hc: "#3a2418", sweat: 0.6, tint: "rgba(255,80,60,0.18)" }, blanket: "#7a7f96" });
      const k = eo(FIEBRE, FIEBRE + 0.8, t); RR(840, 780, 60, 380, 30, "#fff", 7); RR(856, mix(1100, 820, k), 28, mix(40, 320, k), 14, RED, 0); C(870, 1170, 46, RED, 7);
      spot(0.55, 540, 1100); screen(); tagBox("LA MISMA FIEBRE", 540, 330, 64, RED, "#fff", { k: pop(FIEBRE, t), rot: -0.03 }); }],
    // y entonces lo ve
    [YENT - 0.05, (t, u) => { cam(540, 900, mix(1.2, 1.9, eio(YENT, VE + 0.6, t))); RT(-300, -300, 1700, 2600, "#2a2338", 0);
      sem({ x: 540, y: 1330, s: 1.25, eyes: t > VE ? "wide" : "dot", mouth: t > VE ? "o" : "line", ph: 0 });
      if (t > VE) { const k = pop(VE, t); c.save(); c.translate(540, 470); c.scale(k, k); C(0, 0, 70, "#ffe14a", 8); RR(-30, 60, 60, 50, 10, "#9aa3b2", 6); for (let i = 0; i < 8; i++) { const a = i * TAU / 8; LN(Math.cos(a) * 95, Math.sin(a) * 95, Math.cos(a) * 140, Math.sin(a) * 140, 10, "#ffe14a"); } c.restore(); }
      spot(0.6, 540, 820); }],
    // de los cadáveres directo a los partos (mapa desde arriba)
    [LOSD - 0.05, (t, u) => { cam(540, 1110, 1.0); RT(-300, -300, 1700, 2600, "#e8dcc4", 0);
      RR(90, 380, 400, 520, 30, "#8f949e", 8); TX("CADÁVERES", 290, 440, 46, "#fff", { st: 10 }); cadaverTable(290, 720, 0.5);
      RR(590, 980, 400, 520, 30, "#f1c27a", 8); TX("PARTOS", 790, 1040, 46, "#fff", { st: 10 }); bed(790, 1350, 0.55, { who: { eyes: "dot", mouth: "smile", hair: "bun" } });
      dashed(330, 900, 330, 1040, 10, INK); dashed(330, 1040, 590, 1040, 10, INK);
      const k = eio(LOSD + 0.3, DIRECTO + 0.9, t); const px = k < 0.4 ? 300 : mix(300, 680, (k - 0.4) / 0.6), py = k < 0.4 ? mix(830, 1180, k / 0.4) : mix(1180, 1220, (k - 0.4) / 0.6);
      doc({ x: px, y: py + 160, s: 0.6, eyes: "dot", mouth: "smile", legs: [Math.sin(t * 12) * 0.4, -Math.sin(t * 12) * 0.4], ph: 1, hold: (h, R) => { for (const hh of h) germ(hh[0], hh[1], 0.2 * R, t, hh[0], GREEN_G); } });
      screen(); tagBox("¡DIRECTO!", 540, 300, 80, GOLD, INK, { k: pop(DIRECTO, t), rot: -0.04 }); }],
    // sin lavarse las manos (primer plano con gérmenes)
    [SIN - 0.05, (t, u) => { cam(540, 960, mix(1.0, 1.12, u), 2); RT(-300, -300, 1700, 2600, "#3a2a2e", 0);
      hand(540, 1050, 2.0, 0.05, { dirt: 1 }); for (let i = 0; i < 7; i++) germ(330 + (i * 67) % 400, 520 + (i * 131) % 600 + Math.sin(t * 5 + i) * 15, 40 + (i % 3) * 12, t, i);
      screen(); tagBox("SIN LAVARSE", 540, 300, 80, RED, "#fff", { k: pop(SIN + 0.2, t), rot: 0.04 }); }],
    // les pide algo muy simple
    [LES - 0.05, (t, u) => { cam(540, 1060, mix(1.05, 1.15, u)); ward(t);
      basin(780, 1180, 0.9, t, {}); sem({ x: 320, y: 1600, s: 1.1, eyes: "big", mouth: "smile", arms: [[0.2, 0.1], [1.9, -0.3]], look: [1, 0], ph: 0 });
      screen(); tagBox("ALGO MUY SIMPLE", 540, 320, 66, "#fff", INK, { k: pop(LES + 0.4, t), rot: -0.03 }); }],
    // lávense las manos con cloro
    [LAVEN - 0.05, (t, u) => { cam(540, 960, mix(1.0, 1.08, u)); RT(-300, -300, 1700, 2600, LG(0, 0, 0, 1900, ["#cfe6f5", "#a8cfe8"]), 0);
      basin(540, 1250, 1.6, t, { bubbles: true, bottle: false }); const w = Math.sin(t * 14) * 30;
      hand(430 + w, 980, 1.15, 0.5, {}); hand(650 - w, 980, 1.15, -0.5, {});
      for (let i = 0; i < 5; i++) { const k = (t * 0.9 + i * 0.2) % 1; c.save(); c.globalAlpha = 1 - k; germ(540 + (i - 2) * 120, 800 - k * 500, 32, t, i); c.restore(); }
      screen(); tagBox("CON CLORO", 540, 320, 90, "#3a8fd0", "#fff", { k: pop(CLORO, t), rot: 0.04 }); }],
    // las muertes bajan
    [LASM2 - 0.05, (t, u) => { cam(540, 900, 1.0); RT(-300, -300, 1700, 2600, "#2a2338", 0); chart(t, eo(LASM2 + 0.2, CIEN, t));
      screen(); tagBox("1 DE CADA 100", 540, 1500, 84, "#3ddc84", INK, { k: pop(CIEN, t), rot: -0.03 }); }],
    // pero los doctores se ofenden
    [PERO2 - 0.05, (t, u) => { cam(540, 1150, mix(1.0, 1.1, u), 2); ward(t, { dark: true });
      for (let i = 0; i < 4; i++) doc({ x: 180 + i * 240, y: 2050 + (i % 2) * 30, s: 0.95, eyes: "angry", brow: 1, mouth: "frown", hc: ["#2a1c14", "#777", "#3a2418", "#555"][i], mustache: i % 2 ? "#444" : null, arms: [[0.9, 1.6], [0.9, 1.6]], flip: i > 1, ph: i });
      screen(); tagBox("¡OFENDIDOS!", 540, 320, 84, RED, "#fff", { k: pop(at("ofenden"), t), rot: -0.04 }); }],
    // ¿insinúas que nosotros las matamos?
    [INSI - 0.05, (t, u) => { cam(540, 900, mix(1.6, 1.8, u), 6); RT(-300, -300, 1700, 2600, RG(540, 900, 50, 1000, ["#c0303a", "#5a0e18"]), 0); speedLines(540, 900, 0.35);
      doc({ x: 540, y: 1740, s: 1.3, eyes: "angry", brow: 1.2, mouth: "open", mo: 0.6 + 0.4 * Math.abs(Math.sin(t * 10)), hc: "#777", mustache: "#555", arms: [[0.4, 0.2], [2.6, 0.3]], ph: 0 });
      screen(); tagBox("¿NOSOTROS?", 540, 320, 96, "#fff", INK, { k: pop(MATAMOS - 0.4, t), rot: 0.05 }); }],
    // se burlan de él
    [SEB - 0.05, (t, u) => { cam(540, 1150, mix(1.05, 1.0, u)); ward(t, { dark: true }); spot(0.3, 540, 1300);
      sem({ x: 540, y: 2010, s: 1.0, eyes: "big", mouth: "frown", brow: -0.7, look: [0, 1], ph: 0 });
      for (const [x, f] of [[170, false], [910, true], [330, false], [750, true]]) doc({ x, y: 2090 + (x % 3) * 10, s: 0.85, eyes: "happy", mouth: "laugh", hy: -Math.abs(Math.sin(t * 10 + x)) * 0.1, arms: [[0.3, 0.2], [1.5, -0.2]], flip: f, ph: x });
      for (let i = 0; i < 4; i++) { const k = (t * 1.2 + i / 4) % 1; c.save(); c.globalAlpha = Math.sin(k * PI); TX("JA", 200 + i * 230, 900 - k * 160, 70, "#fff", { st: 10 }); c.restore(); } }],
    // lo sacan del hospital
    [LO2 - 0.05, (t, u) => { cam(540, 1080, 1.0, 3); hospital(t);
      const k = eo(LO2, LO2 + 0.8, t); sem({ x: mix(540, 260, k), y: mix(1500, 1720, k), s: 0.9, rot: -0.6 * k, eyes: "spiral", mouth: "o", arms: [[2.4, 0.3], [2.4, 0.3]], ph: 0 });
      for (let i = 0; i < 6; i++) { const kk = eo(LO2 + 0.1, LO2 + 1.2, t); c.save(); c.translate(mix(540, 160 + i * 140, kk), mix(1400, 1100 + (i % 3) * 120, kk)); c.rotate(kk * (i + 1)); RT(-40, -50, 80, 100, "#f4f0e4", 4); c.restore(); }
      screen(); tagBox("¡FUERA!", 540, 320, 96, RED, "#fff", { k: pop(at("sacan"), t), rot: -0.05 }); }],
    // años después: encerrado en un manicomio
    [YANOS - 0.05, (t, u) => { cam(540, 1060, mix(1.0, 1.15, u)); RT(-300, -300, 1700, 2600, "#1c2238", 0);
      for (let r = 0; r < 14; r++) for (let i = 0; i < 8; i++) RR(-60 + i * 160 + (r % 2) * 80, 100 + r * 110, 150, 100, 8, "#232a44", 3);
      bars(330, 480, 420, 420); RT(-300, 1500, 1700, 900, "#141828", 0);
      sem({ x: 540, y: 1840, s: 1.0, eyes: "lid", lid: 0.1, mouth: "frown", legL: 0.75, hc: "#8a8a8a", mustache: "#8a8a8a", ph: 0 });
      screen(); tagBox(t < MANI ? "AÑOS DESPUÉS…" : "MANICOMIO", 540, 320, 76, "#fff", INK, { k: t < MANI ? pop(YANOS + 0.1, t) : pop(MANI, t), rot: 0.03 }); }],
    // donde muere de una herida infectada
    [DONDE - 0.05, (t, u) => { cam(540, 1100, mix(1.4, 1.6, u)); RT(-300, -300, 1700, 2600, "#141828", 0);
      hand(540, 1000, 1.5, 0.1, { sleeve: "#4a3d66" }); RR(400, 1020, 280, 70, 20, "#f4f0e4", 6); E(540, 1055, 50, 22, "rgba(200,60,60,0.7)", 0);
      for (let i = 0; i < 4; i++) germ(420 + i * 90, 900 + Math.sin(t * 4 + i) * 20, 30, t, i, "#a0d84a");
      spot(0.75, 540, 960); screen(); tagBox("HERIDA INFECTADA", 540, 320, 64, RED, "#fff", { k: pop(HERIDA, t), rot: -0.03 }); }],
    // lo que él no podía ver: los gérmenes (microscopio)
    [LOQ - 0.05, (t, u) => { cam(540, 960, mix(1.0, 1.05, u)); RT(-300, -300, 1700, 2600, "#1f2a3a", 0);
      if (t < GERM - 0.2) { RT(-300, -300, 1700, 2600, RG(540, 800, 50, 900, ["#4a5a7a", "#1f2a3a"]), 0); microscope(540, 1000, 1.5); }
      else { lens(540, 900, 380 * eo(GERM - 0.2, GERM + 0.3, t) + 1, t, 9); screen(); tagBox("GÉRMENES", 540, 1500, 90, GREEN_G, INK, { k: pop(GERM, t), rot: -0.04 }); } }],
    // bichos tan chiquitos
    [BICHOS - 0.05, (t, u) => { cam(540, 960, mix(1.1, 1.0, u)); RT(-300, -300, 1700, 2600, RG(540, 900, 50, 1000, ["#f4ffe8", "#bfe0a8"]), 0);
      for (let i = 0; i < 6; i++) germ(240 + (i % 3) * 300, 650 + Math.floor(i / 3) * 420 + Math.abs(Math.sin(t * 6 + i)) * -40, 95, t, i, ["#7fd14a", "#5bbf8a", "#e8b84a"][i % 3]);
      screen(); tagBox("TAN CHIQUITOS", 540, 300, 76, "#fff", INK, { k: pop(BICHOS + 0.4, t), rot: 0.03 }); }],
    // viajan en tus manos sin que lo notes
    [VIAJAN - 0.05, (t, u) => { cam(540, 1000, 1.0); RT(-300, -300, 1700, 2600, LG(0, 0, 0, 1900, ["#f6e7c9", "#e8cfa0"]), 0);
      hand(300, 1150, 1.1, 0.9, { sleeve: "#5aa0e8" }); hand(780, 1150, 1.1, -0.9, { sleeve: "#e86a5a" });
      for (let i = 0; i < 5; i++) { const k = ((t - VIAJAN) * 0.8 + i * 0.2) % 1; const x = mix(330, 760, k), y = 820 - Math.sin(k * PI) * 260; germ(x, y, 36, t, i); }
      screen(); tagBox("SIN QUE LO NOTES", 540, 320, 66, GOLD, INK, { k: pop(at("notes"), t), rot: -0.03 }); }],
    // por eso hoy…
    [PORESO - 0.05, (t, u) => { cam(540, 1100, mix(1.0, 1.1, u)); modern(t);
      scrub({ x: 380, y: 1840, s: 1.0, eyes: "dot", mouth: "smile", ph: 0 }); scrub({ x: 720, y: 1860, s: 1.0, eyes: "dot", mouth: "smile", hair: "side", hc: "#7b4a2a", flip: true, ph: 1 });
      screen(); tagBox("HOY", 540, 320, 110, GOLD, INK, { k: pop(at("hoy"), t), rot: -0.04 }); }],
    // todos los doctores… se lavan las manos
    [TODOS - 0.05, (t, u) => { const k = eo(TODOS, LAVAN + 0.6, t); cam(540, mix(1100, 1000, k), mix(1.0, 1.15, k)); modern(t);
      basin(540, 1260, 1.5, t, { bubbles: t > LAVAN - 0.2, bottle: false }); const w = Math.sin(t * 14) * 28 * (t > LAVAN - 0.2 ? 1 : 0);
      hand(430 + w, 990, 1.1, 0.5, { sleeve: "#3aa8b8" }); hand(650 - w, 990, 1.1, -0.5, { sleeve: "#3aa8b8" });
      for (let i = 0; i < 4; i++) { const kk = clamp((t - LAVAN) * 0.9 + i * 0.1, 0, 1); if (kk > 0) germ(540 + (i - 1.5) * 260 * (1 + kk), 850 - kk * 600, 34, t, i); }
      screen(); tagBox("SE LAVAN LAS MANOS ✓", 540, 320, 62, "#3ddc84", INK, { k: pop(LAVAN, t), rot: -0.03 }); }],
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
