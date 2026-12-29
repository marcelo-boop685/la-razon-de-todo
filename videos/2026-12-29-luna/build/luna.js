  // ===================== "¿La Luna fue falsa?" — tomas =====================
  const MUEVE = w("mueve", 1.14), LUNA = w("luna", 2.5), AIRE = w("aire", 3.14), YQ = w("yq", 3.9), QUE = w("que", 4.59), ESTUDIO = w("estudio", 5.47);
  const AVER = w("aver", 6.42), LA_A = w("a", 8.26), FALSO = w("falso", 8.9), LB = w("b", 9.7), REAL = w("real", 10.5), COMENTA = w("comenta", 11.06);
  const YFOT = w("yfotos", 12.0), FOTOS = w("fotos", 12.36), ESTRELLA = w("estrella", 14.2);
  const PORQUE = w("porque", 15.11), SOLAZO = w("solazo", 16.23), CAMARA = w("camara", 17.43), LUZ = w("luz", 18.35), FUERTE = w("fuerte", 18.55), ESTRELLAS = w("estrellas", 19.27), SALIR = w("salir", 20.55);
  const TOMALE = w("tomale", 21.35), FOTO = w("foto", 21.79), FOCO = w("foco", 22.07), VES = w("ves", 23.63), NO = w("no", 24.86);
  const YLA = w("yla", 25.64), PALO = w("palo", 26.72), COLGARA = w("colgara", 27.88), MOVIERON = w("movieron", 28.84), CLAVARLA = w("clavarla", 29.36), SIN = w("sin", 30.44), FRENA = w("frena", 31.68);
  const AJA = w("aja", 32.45), INVENTARON = w("inventaron", 34.17), ENTONCES = w("entonces", 35.31), ESTO = w("esto", 36.59);
  const EN21 = w("en", 37.15), Y2021 = w("2021", 37.27), NAVE = w("nave", 38.43), INDIA = w("india", 38.91), FOTOGRAFIO = w("fotografio", 39.27);
  const AHI = w("ahi", 40.83), BASE = w("base", 41.55), APOLO = w("apolo", 42.03), JUSTO = w("justo", 43.23), DEJARON = w("dejaron", 43.87), PERO = w("pero", 45.15);
  const RED = "#ff4d4d", GREEN = "#5be37a";

  // ---------- texturas deterministas (semilla fija) ----------
  let seed = 7; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  const NOISE = document.createElement("canvas"); NOISE.width = 540; NOISE.height = 960;
  { const g = NOISE.getContext("2d"), im = g.createImageData(540, 960); for (let i = 0; i < im.data.length; i += 4) { const v = rnd() * 255; im.data[i] = im.data[i + 1] = im.data[i + 2] = v; im.data[i + 3] = 255; } g.putImageData(im, 0, 0); }
  const SAT = document.createElement("canvas"); SAT.width = 540; SAT.height = 960;
  { const g = SAT.getContext("2d"); g.fillStyle = "#7d7d7d"; g.fillRect(0, 0, 540, 960); seed = 99;
    for (let i = 0; i < 5000; i++) { const v = 90 + rnd() * 80 | 0; g.fillStyle = `rgba(${v},${v},${v},0.35)`; g.fillRect(rnd() * 540, rnd() * 960, 1 + rnd() * 3, 1 + rnd() * 3); }
    for (let i = 0; i < 70; i++) { const x = rnd() * 540, y = rnd() * 960, r = 3 + Math.pow(rnd(), 3) * 60; g.fillStyle = "rgba(40,40,40,0.45)"; g.beginPath(); g.ellipse(x, y, r, r * 0.92, 0, 0, TAU); g.fill(); g.fillStyle = "rgba(210,210,210,0.35)"; g.beginPath(); g.ellipse(x + r * 0.25, y + r * 0.25, r * 0.8, r * 0.72, 0, 0, TAU); g.fill(); }
  }
  const STARS = []; seed = 3; for (let i = 0; i < 70; i++) STARS.push([rnd() * 1080, rnd() * 1150, 1 + rnd() * 3, rnd() * 6]);
  function grain(a, t) { const fr = Math.floor(t * 30); c.save(); c.globalAlpha = a; c.globalCompositeOperation = "overlay"; c.drawImage(NOISE, (fr * 137) % 300, (fr * 71) % 500, 240, 460, 0, 0, WD, HT); c.restore(); }
  function scanlines(a) { c.save(); c.globalAlpha = a; c.fillStyle = "#000"; for (let y = 0; y < HT; y += 6) c.fillRect(0, y, WD, 2); c.restore(); }
  function vignette(a, r0) { c.fillStyle = RG(540, 960, r0 || 420, 1200, ["rgba(0,0,0,0)", "rgba(0,0,0," + a + ")"]); c.fillRect(0, 0, WD, HT); }

  function bigMoon(x, y, r) {
    glow(x, y, r * 2.4, "rgba(220,230,255,0.25)", 1); C(x, y, r, LG(x - r, y - r, x + r, y + r, ["#f4f1e6", "#cfcab8"]), 6);
    [[-50, -40, 30], [40, 20, 22], [-20, 60, 18], [60, -60, 14], [-70, 30, 12]].forEach((k) => E(x + k[0], y + k[1], k[2], k[2] * 0.9, "rgba(150,145,130,0.45)", 0));
  }
  // ---------- bandera: tela con ondas; amp en px; rod = palo de arriba ----------
  function flag(px, py, fw, fh, t, amp, o) {
    o = o || {}; const N = 22;
    for (let i = 0; i < N; i++) {
      const u0 = i / N, u1 = (i + 1) / N, wv = (u) => Math.sin(u * 7 - t * 6.5) * amp * u, y0 = wv(u0), y1 = wv(u1);
      const sh = 0.5 + 0.5 * Math.cos(u0 * 7 - t * 6.5);
      for (let s = 0; s < 7; s++) { const v0 = s / 7, v1 = (s + 1) / 7; c.beginPath(); c.moveTo(px + u0 * fw, py + y0 + v0 * fh); c.lineTo(px + u1 * fw + 0.6, py + y1 + v0 * fh); c.lineTo(px + u1 * fw + 0.6, py + y1 + v1 * fh); c.lineTo(px + u0 * fw, py + y0 + v1 * fh); c.closePath();
        const canton = u0 < 0.42 && v0 < 0.52; c.fillStyle = o.bw ? (canton ? "#444" : s % 2 ? "#e8e8e8" : "#9a9a9a") : (canton ? "#2c4a9a" : s % 2 ? "#f4f4f4" : "#d63a3a"); c.fill(); }
      c.save(); c.globalAlpha = 0.22 * sh; c.fillStyle = "#000"; c.fillRect(px + u0 * fw, py + y0, fw / N + 0.6, fh); c.restore();
    }
    c.beginPath(); c.moveTo(px, py); for (let i = 0; i <= N; i++) { const u = i / N; c.lineTo(px + u * fw, py + Math.sin(u * 7 - t * 6.5) * amp * u); } for (let i = N; i >= 0; i--) { const u = i / N; c.lineTo(px + u * fw, py + fh + Math.sin(u * 7 - t * 6.5) * amp * u); } c.closePath(); stroke(5);
    if (o.rod !== false) LN(px - 6, py, px + fw + 10, py, o.rodW || 9, o.rodCol || (o.bw ? "#ddd" : "#c8cdd2"));
  }
  function astronaut(x, y, s, bw) {
    c.save(); c.translate(x, y); c.scale(s, s); const suit = bw ? "#e6e6e6" : "#f2f2ee", vis = bw ? "#555" : "#d9a441";
    RR(-70, -330, 140, 90, 30, bw ? "#bbb" : "#cfcfc8", 5); // mochila
    RR(-62, -300, 124, 170, 40, suit, 6); RR(-50, -130, 44, 130, 18, suit, 6); RR(6, -130, 44, 130, 18, suit, 6); RR(-58, -10, 56, 24, 10, "#888", 5); RR(2, -10, 56, 24, 10, "#888", 5);
    RR(-98, -290, 40, 120, 18, suit, 6); RR(58, -290, 40, 120, 18, suit, 6);
    C(0, -350, 62, suit, 6); E(0, -350, 44, 34, vis, 5); E(-14, -360, 14, 8, "rgba(255,255,255,0.6)", 0); RR(-26, -250, 52, 34, 8, bw ? "#999" : "#b9c3cc", 4);
    c.restore();
  }
  function lunarGround(y0, bw, warm) {
    c.fillStyle = LG(0, y0, 0, HT, bw ? ["#a3a3a3", "#6b6b6b", "#444"] : warm ? ["#b9b2a3", "#8d8678", "#5f594f"] : ["#a7a7a7", "#7b7b7b", "#555"]);
    c.beginPath(); c.moveTo(-50, y0 + 40); c.quadraticCurveTo(540, y0 - 50, 1130, y0 + 30); c.lineTo(1130, HT + 50); c.lineTo(-50, HT + 50); c.closePath(); c.fill();
    [[180, y0 + 260, 90], [820, y0 + 180, 60], [560, y0 + 520, 130], [120, y0 + 600, 50], [930, y0 + 470, 80]].forEach((k) => { E(k[0], k[1], k[2], k[2] * 0.28, "rgba(0,0,0,0.25)", 0); E(k[0] + 6, k[1] + 5, k[2] * 0.85, k[2] * 0.2, "rgba(255,255,255,0.12)", 0); });
  }
  // la transmisión de 1969 (coordenadas de cuadro completo, sin screen())
  function tvContent(t, z) {
    c.save(); c.fillStyle = "#000"; c.fillRect(0, 0, WD, HT);
    c.translate(540, 960); c.scale(z, z); c.translate(-560, -900);
    lunarGround(1180, true);
    LN(600, 610, 600, 1290, 10, "#cfcfcf"); flag(600, 620, 330, 210, t, 26 + 8 * Math.sin(t * 1.7), { bw: true });
    astronaut(340, 1300, 0.95, true); E(600, 1292, 40, 8, "rgba(0,0,0,0.4)", 0);
    c.restore();
    grain(0.55, t); scanlines(0.16);
    c.save(); c.globalAlpha = 0.08; c.fillStyle = "#fff"; c.fillRect(0, ((t * 260) % (HT + 300)) - 300, WD, 120); c.restore();
    vignette(0.85, 360);
    TX("JULIO 1969", 140, 330, 40, "rgba(255,255,255,0.75)", { al: "left", w: 800 });
  }
  function drawOn(t0, t1, t) { return eo(t0, t1, t); }
  function redCircle(x, y, rx, ry, k) { if (k <= 0) return; c.beginPath(); c.ellipse(x, y, rx, ry, -0.12, -1.8, -1.8 + TAU * 1.05 * k); stroke(11, RED); }
  function phoneBody(x, y, s, content) { // x,y = centro de la pantalla; pantalla 126x224 * s
    const sw = 126 * s, sh = 224 * s;
    RR(x - sw / 2 - 10 * s, y - sh / 2 - 22 * s, sw + 20 * s, sh + 44 * s, 22 * s, "#15131c", 5);
    c.save(); c.beginPath(); c.rect(x - sw / 2, y - sh / 2, sw, sh); c.clip(); c.translate(x - sw / 2, y - sh / 2); c.scale(sw / WD, sh / HT); content(); c.restore();
  }
  const PHX = 505, PHY = 800; // pantalla del celular de Lalo
  const laloPhone = (t, ex) => laloBase(t, Object.assign({ aL: [-0.25, -0.08], aR: [2.05, 2.95], look: 0.9, lookY: 0.1, tilt: 0.06 }, ex || {}));
  function stand(t, lalo, chuy, extra, phone) { puesto(t, lalo, chuy, () => { if (phone) phoneBody(PHX, PHY, 1, phone); if (extra) extra(); }); }
  const PHZ = HT / 224; // zoom de cámara para que la pantalla llene el cuadro

  function stamp(txt, x, y, size, col, t0, t, rot) { if (t < t0) return; const u = lin(t0, t0 + 0.12, t), k = mix(2.2, 1, eo(0, 1, u)); c.save(); c.translate(x, y); c.rotate(rot || -0.15); c.scale(k, k); c.globalAlpha = Math.min(1, u * 3);
    c.font = "900 " + size + "px " + FONT; const tw = c.measureText(txt).width; RR(-tw / 2 - 30, -size * 0.75, tw + 60, size * 1.5, 18, null, 0); c.lineWidth = 12; c.strokeStyle = col; c.stroke(); TX(txt, 0, 4, size, col); c.restore(); }

  const SH = [
    // 0 — gancho: la transmisión ya está corriendo; círculo rojo sobre la bandera; letrero 1 s después
    [0, (t) => {
      screen(); const z = mix(1.0, 1.16, sm(0, LUNA - 0.12, t)); tvContent(t, z);
      const k = drawOn(0.2, 0.6, t); c.save(); c.translate(540, 960); c.scale(z, z); c.translate(-560, -900); redCircle(765, 730, 230, 175, k);
      if (k >= 1) { const b = popk(0.6, t); c.save(); c.translate(980, 470); c.scale(b, b); PL([0, 0, -70, 90, -40, 90, -40, 170, 40, 170, 40, 90, 70, 90].map((v, i) => i % 2 ? -v : v), RED, 6); c.restore(); }
      c.restore();
      sign([["¿SE MUEVE ", "#fff"], ["SIN AIRE", GOLD], ["?", "#fff"]], 0.35, t);
    }],
    // 1 — revelación: era el celular de Lalo en el puesto, con la Luna arriba
    [LUNA - 0.12, (t) => {
      const u = eio(LUNA - 0.12, AIRE + 0.35, t), z = Math.exp(mix(Math.log(PHZ), Math.log(1.0), u));
      cam(mix(PHX, 540, u), mix(PHY, 960, u), z);
      const hold = sm(YQ - 0.1, YQ + 0.2, t);
      const chuy = chuyChop(t, hold > 0 ? { aR: [mix(0.6, 0.35, hold), mix(-1.3, -0.4, hold)], knife: mix(0, 0.9, hold), brow: mix(0.3, -0.5, hold), look: -0.9, lookY: 0 } : {});
      stand(t, laloPhone(t, { brow: 0.5, eyes: null }), chuy, null, () => tvContent(t, 1.16 + 0.04 * u));
    }],
    // 2 — "lo grabaron en un estudio": el set imaginado, con foco, cámara y REC
    [QUE - 0.12, (t) => {
      screen(); c.fillStyle = "#0b0706"; c.fillRect(0, 0, WD, HT);
      cam(540 + sideBy(t), 980, 1.0 + 0.06 * sm(QUE, AVER, t), t < QUE + 0.05 ? 6 : 0);
      const fl = 0.85 + 0.15 * Math.sin(t * 37) * Math.sin(t * 13);
      c.save(); c.globalAlpha = 0.55 * fl; c.fillStyle = LG(540, 420, 540, 1300, ["rgba(255,240,200,0.9)", "rgba(255,240,200,0.05)"]); PL([470, 430, 610, 430, 900, 1300, 180, 1300], c.fillStyle, 0); c.restore();
      RR(470, 360, 140, 80, 16, "#222", 5); LN(540, 200, 540, 360, 8, "#333");
      c.fillStyle = "#8f8f8f"; c.beginPath(); c.ellipse(560, 1310, 420, 110, 0, PI, TAU); c.fill(); stroke(5);
      LN(600, 900, 600, 1240, 8, "#ccc"); flag(600, 910, 200, 130, t, 4, { bw: true }); astronaut(420, 1250, 0.6, true);
      // cámara de cine con trípode
      LN(170, 1060, 110, 1330, 8, "#444"); LN(170, 1060, 230, 1330, 8, "#444"); LN(170, 1060, 170, 1330, 8, "#444"); RR(90, 960, 200, 110, 14, "#1d1d1d", 5); C(140, 935, 40, "#1d1d1d", 5); C(240, 935, 40, "#1d1d1d", 5); RR(285, 990, 60, 50, 8, "#333", 5);
      if (Math.floor(t * 2.4) % 2 === 0) { C(820, 380, 18, RED, 0); TX("REC", 880, 382, 44, RED, { al: "left" }); }
      screen(); c.save(); c.globalCompositeOperation = "multiply"; c.fillStyle = "rgba(190,120,70,0.55)"; c.fillRect(0, 0, WD, HT); c.restore(); grain(0.45, t); vignette(0.8);
      sign([["¿UN ", "#fff"], ["ESTUDIO", GOLD], ["?", "#fff"]], ESTUDIO - 0.15, t, { y: 520 });
    }],
    // 3 — Don Chuy rompe la cuarta pared: A falso / B real
    [AVER - 0.12, (t) => {
      cam(mix(760, 790, sm(AVER, LA_A, t)), mix(900, 950, sm(AVER, LA_A, t)), mix(1.55, 1.7, sm(AVER - 0.12, LA_A, t)));
      const chuy = Object.assign(chuyChop(t), { aR: [0.25, 0.08], knife: null, look: 0, lookY: 0.15, brow: -0.2, tilt: 0.05 });
      stand(t, laloPhone(t, { look: 0.6 }), chuy, null, () => tvContent(t, 1.2));
      screen(); const dim = sm(LA_A - 0.3, LA_A - 0.05, t); if (dim > 0) { c.fillStyle = "rgba(10,8,28," + (0.72 * dim) + ")"; c.fillRect(0, 0, WD, HT); }
      screen();
      const card = (y, t0, label, letter, col, mark) => { const k = popk(t0, t); if (k <= 0) return; c.save(); c.translate(540, y); c.scale(k, k);
        c.save(); c.shadowColor = "rgba(0,0,0,0.5)"; c.shadowBlur = 30; c.shadowOffsetY = 12; RR(-380, -110, 760, 220, 40, "#fffaf0", 9); c.restore(); RR(-380, -110, 760, 220, 40, null, 9);
        C(-270, 0, 70, col, 7); TX(letter, -270, 4, 90, "#fff", { st: 10 }); TX(label, 30, 4, 88, INK); TX(mark, 290, 4, 80, col); c.restore(); };
      card(700, LA_A - 0.05, "FALSO", "A", "#e1442f", "✕"); card(960, LB - 0.05, "REAL", "B", "#2fae5a", "✓");
      if (t > COMENTA - 0.05) { const k = popk(COMENTA - 0.05, t) * (1 + 0.04 * Math.sin(t * 9)); c.save(); c.translate(540, 470); c.scale(k, k); RR(-300, -70, 600, 140, 50, GOLD, 8); PL([-60, 66, -20, 66, -70, 120], GOLD, 6); RT(-62, 56, 44, 12, GOLD, 0); TX("COMENTA A o B", 0, 4, 64, INK); c.restore(); }
    }],
    // 4 — la foto: sin estrellas; la lupa busca; sello 0
    [YFOT - 0.1, (t) => {
      screen(); c.fillStyle = LG(0, 0, 0, HT, ["#2a1a10", "#3d2616"]); c.fillRect(0, 0, WD, HT); for (let i = 0; i < 14; i++) RT(0, i * 140, WD, 3, "rgba(0,0,0,0.25)", 0);
      cam(540, 920, 1.0 + 0.05 * sm(YFOT, PORQUE, t), t >= ESTRELLA && t < ESTRELLA + 0.18 ? 9 : 0);
      c.save(); c.translate(540, 900); c.rotate(-0.04);
      c.save(); c.shadowColor = "rgba(0,0,0,0.6)"; c.shadowBlur = 40; c.shadowOffsetY = 20; RT(-420, -520, 840, 1040, "#f3efe6", 0); c.restore();
      c.beginPath(); c.rect(-380, -480, 760, 900); c.save(); c.clip(); c.fillStyle = "#000"; c.fillRect(-380, -480, 760, 900);
      c.translate(-380, -480); c.scale(760 / WD, 900 / 1200); lunarGround(620, false); astronaut(560, 1050, 1.25, false);
      RR(120, 620, 220, 150, 10, "#c9a24a", 5); LN(130, 770, 90, 860, 8, "#999"); LN(330, 770, 370, 860, 8, "#999"); // módulo
      c.restore(); c.restore();
      // lupa que barre el cielo
      const p = lin(FOTOS - 0.2, ESTRELLA, t), lx = 540 + Math.sin(p * 5) * 240, ly = 620 + Math.cos(p * 3.3) * 90;
      if (t > FOTOS - 0.25 && t < ESTRELLA + 0.15) { C(lx, ly, 120, "rgba(255,255,255,0.06)", 0); C(lx, ly, 120, null, 14); LN(lx + 85, ly + 85, lx + 190, ly + 190, 30, "#3b2416"); E(lx - 40, ly - 50, 30, 16, "rgba(255,255,255,0.35)", 0, -0.6); }
      screen();
      const cnt = t < ESTRELLA ? "?" : "0"; const k = popk(FOTOS, t); if (k > 0) { c.save(); c.translate(540, 1445); c.scale(k, k); RR(-280, -50, 560, 100, 50, "#14102a", 6); TX("ESTRELLAS: " + cnt, 0, 3, 54, t < ESTRELLA ? "#fff" : RED); c.restore(); }
      if (t >= ESTRELLA) { cam(540, 920, 1); stamp("0", 540, 640, 230, RED, ESTRELLA, t, -0.18); }
      screen(); vignette(0.55);
    }],
    // 5 — el solazo: la cámara se ajusta a la luz fuerte y las estrellas desaparecen
    [PORQUE - 0.12, (t) => {
      screen(); c.fillStyle = "#000"; c.fillRect(0, 0, WD, HT);
      cam(540, 960, 1.0 + 0.04 * sm(PORQUE, TOMALE, t) + 0.03 * Math.max(0, punch(SOLAZO, t, 0.12)));
      const dial = eio(LUZ - 0.1, FUERTE + 0.7, t), starA = 1 - dial;
      STARS.forEach((s, i) => { if (s[1] > 1100) return; C(s[0], s[1], s[2], "rgba(255,255,255," + (starA * (0.6 + 0.4 * Math.sin(t * 3 + s[3]))) + ")", 0); });
      const sun = 1 + 0.25 * eo(SOLAZO - 0.1, SOLAZO + 0.3, t);
      glow(230, 470, 520 * sun, "rgba(255,240,190,0.55)", 1); c.save(); c.translate(230, 470); c.rotate(t * 0.25); for (let i = 0; i < 12; i++) { c.rotate(TAU / 12); PL([0, -120 * sun, 16, -300 * sun, -16, -300 * sun], "rgba(255,248,215,0.5)", 0); } c.restore(); C(230, 470, 95 * sun, "#fffbe8", 0);
      lunarGround(1150, false, true); c.save(); c.globalAlpha = 0.25 + 0.25 * dial; c.fillStyle = "#fff6d8"; c.fillRect(-100, 1100, 1300, 900); c.restore();
      const k = popk(CAMARA - 0.1, t);
      if (k > 0) { c.save(); c.translate(700, 800); c.scale(k, k); RR(-200, -120, 400, 240, 36, "#222", 7); RR(-150, -160, 120, 50, 12, "#333", 6); C(40, 0, 92, "#111", 7); C(40, 0, 60, "#2b3f63", 5); E(18, -22, 20, 12, "rgba(255,255,255,0.5)", 0);
        // perilla: NOCHE ← → SOL
        c.translate(0, 230); C(0, 0, 80, "#f3efe6", 6); const a = mix(-2.2, -0.9, dial); LN(0, 0, Math.cos(a) * 64, Math.sin(a) * 64, 10, RED); C(0, 0, 10, INK, 0);
        TX("🌙", -120, -30, 46, "#fff"); TX("☀", 120, -30, 52, GOLD); c.restore(); }
      sign([["MUCHA LUZ = ", "#fff"], ["0 ESTRELLAS", GOLD]], ESTRELLAS - 0.1, t, { size: 66 });
    }],
    // 6 — la prueba en el puesto: foto al foco
    [TOMALE - 0.12, (t) => {
      const zin = eio(FOTO + 0.15, FOTO + 0.6, t), z = Math.exp(mix(Math.log(1.0), Math.log(PHZ * 0.62), zin));
      cam(mix(540, PHX, zin), mix(960, PHY, zin), z);
      const lalo = laloPhone(t, { aR: [2.35, 3.05], look: 0.4, lookY: -0.8, tilt: -0.05, brow: -0.2 });
      stand(t, lalo, chuyChop(t, { look: -0.6 }), null, () => {
        c.fillStyle = "#000"; c.fillRect(0, 0, WD, HT); const shot = t >= FOTO;
        glow(540, 900, shot ? 700 : 520, "rgba(255,226,150,0.9)", 1); E(540, 900, 150, 190, "#fff6d2", 0);
        if (shot && t > VES - 0.1) { const kk = popk(VES - 0.1, t); c.save(); c.translate(540, 420); c.scale(kk * 2.4, kk * 2.4); TX("★ 0", 0, 0, 90, RED, { st: 12 }); c.restore(); }
        RR(380, 1700, 320, 110, 55, "rgba(255,255,255,0.2)", 0); C(540, 1755, 46, "#fff", 0);
      });
      if (t >= FOTO && t < FOTO + 0.07) { screen(); c.fillStyle = "rgba(255,255,255," + (t < FOTO + 0.034 ? 0.85 : 0.35) + ")"; c.fillRect(0, 0, WD, HT); }
    }],
    // 7 — "...No." Lalo, cara de palo; grillos
    [NO - 0.15, (t) => {
      cam(300, 880, mix(2.05, 2.15, sm(NO - 0.15, YLA, t)));
      stand(t, laloPhone(t, { aR: [1.0, 1.6], look: 0, lookY: 0.2, brow: 0.45, tilt: -0.04, mouth: mouthOf("lalo", t) }), chuyChop(t), null, () => tvContent(t, 1.2));
    }],
    // 8 — la bandera por dentro: palo arriba, la movieron, sin aire no se frena
    [YLA - 0.12, (t) => {
      screen(); c.fillStyle = LG(0, 0, 0, HT, ["#0b1f3a", "#102b4d"]); c.fillRect(0, 0, WD, HT);
      for (let i = 0; i < 20; i++) { LN(i * 60, 0, i * 60, HT, 2, "rgba(140,190,255,0.08)"); } for (let j = 0; j < 34; j++) LN(0, j * 60, WD, j * 60, 2, "rgba(140,190,255,0.08)");
      cam(540, 930, 1.0 + 0.04 * sm(YLA, AJA, t));
      const tw = t < MOVIERON - 0.1 ? 0 : Math.sin((t - MOVIERON + 0.1) * 9) * 0.1 * Math.exp(-(t - MOVIERON) * 0.9);
      const amp = t < MOVIERON ? 5 : mix(5, 30, eo(MOVIERON, CLAVARLA + 0.3, t));
      c.save(); c.translate(360, 1180); c.rotate(tw); c.translate(-360, -1180);
      LN(360, 560, 360, 1200, 14, "#dfe5ea");
      const hi = sm(PALO - 0.15, PALO + 0.1, t) * (1 - 0.6 * sm(COLGARA + 0.2, COLGARA + 0.6, t)), pulse = 0.6 + 0.4 * Math.sin(t * 12);
      if (hi > 0) glow(560, 590, 300, "rgba(255,212,59," + (0.55 * hi * pulse) + ")", 1);
      flag(360, 590, 390, 250, t, amp, { rodCol: hi > 0.5 ? GOLD : "#c8cdd2", rodW: hi > 0.5 ? 16 : 9 });
      c.restore();
      E(360, 1205, 120, 22, "#6b6b6b", 5);
      if (t > MOVIERON - 0.05 && t < SIN) { const a = popk(MOVIERON - 0.05, t); c.save(); c.globalAlpha = 1 - lin(CLAVARLA + 0.4, SIN, t); c.translate(360, 1150); c.scale(a, a * 0.35); c.beginPath(); c.arc(0, 0, 110, 0.3, PI - 0.3); stroke(10, GOLD); c.restore(); }
      if (hi > 0) { const k = popk(PALO - 0.1, t); c.save(); c.translate(760, 470); c.scale(k, k); TX("PALO ARRIBA", 0, 0, 56, GOLD, { st: 12 }); LN(0, 34, -40, 90, 8, GOLD); c.restore(); }
      // gráfica: en la Tierra el aire frena / en la Luna no
      const gk = popk(SIN - 0.1, t);
      if (gk > 0) { const wave = (x0, lbl, dec, col) => { c.save(); c.translate(x0, 1450); c.scale(gk, gk); RR(-200, -80, 400, 160, 26, "rgba(0,0,0,0.45)", 4); TX(lbl, 0, -54, 34, "#fff");
        c.beginPath(); for (let i = 0; i <= 60; i++) { const x = -170 + i * 5.7, ph = i / 60; const y = Math.sin(ph * 22 - t * 6) * 40 * (dec ? Math.exp(-ph * 4) : 1); i ? c.lineTo(x, y + 18) : c.moveTo(x, y + 18); } stroke(7, col); c.restore(); };
        wave(300, "TIERRA (con aire)", true, "#9ad3ff"); wave(780, "LUNA (sin aire)", false, GOLD); }
      sign([["SIN AIRE, ", "#fff"], ["NO SE FRENA", GOLD]], SIN - 0.05, t, { size: 66 });
    }],
    // 9 — "¿y si todo eso lo inventaron?" Lalo desconfía; gorro de aluminio
    [AJA - 0.12, (t) => {
      const z = mix(1.9, 2.5, eio(AJA - 0.12, INVENTARON + 0.2, t));
      cam(285, 880 + 10 * Math.sin(t), z, t > INVENTARON && t < INVENTARON + 0.15 ? 6 : 0);
      const foil = t < INVENTARON ? 0 : popk(INVENTARON, t);
      stand(t, laloPhone(t, { aR: [1.0, 1.6], look: -0.3, lookY: 0, brow: 0.7, tilt: Math.sin(t * 1.4) * 0.05, foil: foil, mouth: mouthOf("lalo", t) }), chuyChop(t), null, () => tvContent(t, 1.2));
      screen(); c.save(); c.globalCompositeOperation = "multiply"; c.fillStyle = "rgba(255,120,120," + (0.35 * sm(AJA, INVENTARON, t)) + ")"; c.fillRect(0, 0, WD, HT); c.restore(); vignette(0.7);
    }],
    // 10 — "Entonces explícame esto." Don Chuy deja el cuchillo
    [ENTONCES - 0.12, (t) => {
      cam(790 + sideBy(t), 900, mix(1.65, 1.85, sm(ENTONCES, EN21, t)));
      const d = eo(ENTONCES - 0.05, ENTONCES + 0.35, t);
      const chuy = Object.assign(chuyChop(t), { aR: [mix(0.6, 0.25, d), mix(-1.3, 0.08, d)], knife: d < 0.6 ? 0.2 : null, look: -0.7, lookY: 0.1, brow: 0.75, tilt: 0.03, bob: 0 });
      stand(t, laloPhone(t, { foil: 1, look: 0.9 }), chuy, null, () => tvContent(t, 1.2));
      screen(); vignette(0.65, 380);
    }],
    // 11 — 2021: la nave de la India pasa sobre la Luna y toma la foto
    [EN21 - 0.1, (t) => {
      screen(); c.fillStyle = "#02030a"; c.fillRect(0, 0, WD, HT); STARS.forEach((s) => C(s[0], s[1] * 1.4, s[2] * 0.8, "rgba(255,255,255," + (0.35 + 0.3 * Math.sin(t * 2 + s[3])) + ")", 0));
      cam(540, 960, 1.0 + 0.05 * sm(EN21, AHI, t));
      C(540, 2950, 1700, LG(0, 1250, 0, 2000, ["#bdbdbd", "#7e7e7e"]), 0); [[300, 1420, 70], [720, 1380, 50], [520, 1560, 110], [900, 1520, 60]].forEach((k) => E(k[0], k[1], k[2], k[2] * 0.35, "rgba(0,0,0,0.22)", 0));
      const u = lin(EN21 - 0.1, AHI - 0.1, t), sx = mix(-160, 1240, u), sy = 800 + Math.sin(t * 1.5) * 12;
      if (t >= FOTOGRAFIO) { const b = lin(FOTOGRAFIO, FOTOGRAFIO + 0.25, t) * (1 - lin(AHI - 0.6, AHI - 0.1, t)); c.save(); c.globalAlpha = 0.5 * b; PL([sx - 20, sy + 60, sx + 20, sy + 60, sx + 240, 1400, sx - 240, 1400], "rgba(140,255,170,0.6)", 0); c.restore(); }
      c.save(); c.translate(sx, sy); c.rotate(0.05);
      RR(-430, -40, 300, 80, 6, "#1d3f8f", 4); for (let i = 1; i < 6; i++) LN(-430 + i * 50, -40, -430 + i * 50, 40, 3, "#7fa7ff"); LN(-130, 0, -80, 0, 8, "#999");
      RR(-80, -80, 160, 160, 14, LG(-80, -80, 80, 80, ["#e9c46a", "#b8862f"]), 6); for (let i = 0; i < 4; i++) LN(-70, -60 + i * 40, 70, -50 + i * 40, 3, "rgba(120,80,20,0.6)");
      RR(80, -40, 300, 80, 6, "#1d3f8f", 4); for (let i = 1; i < 6; i++) LN(80 + i * 50, -40, 80 + i * 50, 40, 3, "#7fa7ff"); LN(80, 0, 130, 0, 8, "#999");
      C(0, 95, 26, "#ddd", 5); RT(-52, -118, 34, 20, "#ff9933", 3); RT(-18, -118, 34, 20, "#fff", 3); RT(16, -118, 34, 20, "#138808", 3);
      c.restore();
      if (t >= FOTOGRAFIO && t < FOTOGRAFIO + 0.07) { screen(); c.fillStyle = "rgba(255,255,255," + (t < FOTOGRAFIO + 0.034 ? 0.8 : 0.3) + ")"; c.fillRect(0, 0, WD, HT); }
      screen();
      if (t > Y2021 - 0.05) { const k = popk(Y2021 - 0.05, t); c.save(); c.translate(540, 560); c.scale(k, k); TX("2021", 0, 0, 190, GOLD, { st: 16 }); c.restore(); }
      sign([["NAVE DE LA ", "#fff"], ["INDIA", "#ff9933"]], INDIA - 0.1, t, { y: 380, size: 62 });
    }],
    // 12 — la foto desde arriba: la mira se cierra sobre la base del Apolo 11
    [AHI - 0.1, (t) => {
      screen(); const zz = mix(1.0, 1.9, eio(AHI, BASE + 0.4, t)) + 0.05 * sm(BASE + 0.4, PERO, t);
      cam(560, 980, zz, t >= JUSTO && t < JUSTO + 0.15 ? 7 : 0);
      c.drawImage(SAT, -200, -300, 1480, 2630);
      c.save(); c.globalAlpha = 0.5; c.fillStyle = "#000"; c.beginPath(); c.moveTo(560, 980); c.lineTo(640, 1010); c.lineTo(640, 1022); c.lineTo(560, 994); c.fill(); c.restore();
      RT(552, 972, 16, 16, "#f0f0f0", 3);
      const k = eo(AHI, BASE + 0.1, t), r = mix(520, 70, k);
      c.save(); c.strokeStyle = GREEN; c.lineWidth = 6 / zz * 1.6; [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([sx, sy]) => { c.beginPath(); c.moveTo(560 + sx * r, 980 + sy * r * 0.6); c.lineTo(560 + sx * r, 980 + sy * r); c.lineTo(560 + sx * r * 0.6, 980 + sy * r); c.stroke(); }); c.restore();
      screen(); grain(0.25, t); scanlines(0.08);
      if (t > APOLO - 0.1) { const kk = popk(APOLO - 0.1, t); c.save(); c.translate(540, 760); c.scale(kk, kk); RR(-230, -60, 460, 120, 30, "rgba(0,0,0,0.75)", 6); TX("APOLO 11", 0, 4, 76, GOLD); c.restore(); }
      if (t > JUSTO - 0.05) { cam(540, 960, 1); stamp("AHÍ SIGUE ✓", 540, 1480, 80, GREEN, JUSTO - 0.05, t, -0.08); }
      screen(); vignette(0.5);
      TX("FOTO: CHANDRAYAAN-2 (2021)", 540, 300, 34, "rgba(255,255,255,0.8)", { w: 800 });
    }],
    // 13 — loop: de regreso al celular de Lalo… "pero se mueve" → la transmisión del cuadro 0
    [PERO - 0.2, (t) => {
      const u = eio(PERO - 0.2, PERO + 0.3, t);
      if (u < 1) { const z = Math.exp(mix(Math.log(1.0), Math.log(PHZ), u)); cam(mix(540, PHX, u), mix(960, PHY, u), z);
        stand(t, laloPhone(t, { foil: 1, look: 0.9, brow: 0.5, eyes: null }), chuyChop(t), null, () => tvContent(t, 1.0)); }
      else { screen(); tvContent(t, mix(1.0, 1.0, 0)); }
    }],
  ];

  function draw(t) {
    TT = t; c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, WD, HT);
    let i = 0; while (i + 1 < SH.length && t >= SH[i + 1][0]) i++;
    c.save(); SH[i][1](t, t - SH[i][0]); c.restore();
    screen(); const ct = t - SH[i][0]; if (i > 0 && i !== 1 && i !== SH.length - 1 && ct < 0.034) { c.fillStyle = "rgba(255,255,255,0.4)"; c.fillRect(0, 0, WD, HT); }
  }
  let last = -1; const render = (t) => { if (Math.abs(t - last) < 1e-6) return; last = t; draw(t); };
  window.__drawAt = render; render(0);
  window.addEventListener("hf-seek", (e) => render((e.detail && e.detail.time) || 0));
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { last = -1; render(window.__lastT || 0); });
})();
