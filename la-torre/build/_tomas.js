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
    RT(-800, 1460, 2700, 700, LG(0, 1460, 0, 2000, ["#b0784a", "#7a4a2c"]), 0); for (let k = 0; k < 7; k++) LN(-800, 1460 + k * 75, 1900, 1460 + k * 75, 3, "rgba(0,0,0,0.2)"); RT(-800, 1428, 2700, 34, "#8a5a36", 6);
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
    if (o.night) { screen(); c.fillStyle = "rgba(10,14,40," + (0.5 * n) + ")"; c.fillRect(0, 0, WD, HT); }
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
    [S[3] - 0.05, (t, u) => { cam(640, 1270, mix(1.75, 1.95, u / 2.4)); lobby(t, 1500, { rope: false, inside: (y) => {
        nico({ x: 500, y: y, s: 0.95, eyes: t > DICE3 ? "lid" : "big", lid: 0.05, mouth: "line", look: [1, 0], brow: t > DICE3 ? -0.3 : 0 });
        manager({ x: 720, y: y - 45, s: 0.95, flip: true, bob: Math.sin(t * 6) * 0.03 }); } });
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
    [S[6] - 0.05, (t, u) => { cam(720, 1150, 1.15); room2(t, { night: 1 }); nico({ x: 1150, y: 1330, s: 1.0, legL: 0.45, legs: [-0.9, 0.9], eyes: "lid", lid: 0.03, mouth: "line", arms: [[0.7, 1.3], [0.7, 1.3]], hold: (H, R) => { RR(-0.2 * R, -2.65 * R, 0.4 * R, 0.66 * R, 0.06 * R, "#1d1d26", 5); } });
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
