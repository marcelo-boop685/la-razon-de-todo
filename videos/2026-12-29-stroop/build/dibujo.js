(function () {
  // ===== "¿Los gatos siempre caen de pie?" — Don Chuy, Lalo y el Michi. 2D plano. Todo es función de t =====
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

  const T = {"total": 31.35, "w": {"te": 8.36, "normal": 9.72, "tu": 10.52, "lee": 11.12, "aunque": 11.84, "para": 13.48, "frenar": 14.96, "lectura": 15.56, "cuesta": 17.0, "lo": 17.88, "psicologo": 18.48, "1935": 19.16, "hoy": 21.04, "medir": 21.88, "concentrado": 22.6, "cuantas": 24.12, "comenta": 25.32, "numero": 25.8, "pasaselo": 26.8, "voz": 28.4, "otra": 29.32, "mas": 30.36}, "p0": 2.0799999999999996, "pend": 7.8, "tb": 8.15, "prueba": [{"palabra": "ROJO", "color": "azul", "start": 0.0}, {"palabra": "VERDE", "color": "rojo", "start": 2.08}, {"palabra": "AZUL", "color": "amarillo", "start": 3.23}, {"palabra": "AMARILLO", "color": "verde", "start": 4.23}, {"palabra": "ROJO", "color": "amarillo", "start": 5.13}, {"palabra": "AZUL", "color": "rojo", "start": 5.93}, {"palabra": "VERDE", "color": "azul", "start": 6.63}, {"palabra": "AMARILLO", "color": "rojo", "start": 7.25}], "words": [{"who": "chuy", "start": 0.08, "end": 0.2}, {"who": "chuy", "start": 0.24, "end": 0.3}, {"who": "chuy", "start": 0.32, "end": 0.72}, {"who": "chuy", "start": 0.96, "end": 1.24}, {"who": "chuy", "start": 1.28, "end": 1.76}, {"who": "chuy", "start": 8.36, "end": 8.44}, {"who": "chuy", "start": 8.52, "end": 9.04}, {"who": "chuy", "start": 9.48, "end": 9.64}, {"who": "chuy", "start": 9.72, "end": 10.18}, {"who": "chuy", "start": 10.52, "end": 10.6}, {"who": "chuy", "start": 10.64, "end": 11.0}, {"who": "chuy", "start": 11.12, "end": 11.24}, {"who": "chuy", "start": 11.32, "end": 11.64}, {"who": "chuy", "start": 11.84, "end": 12.12}, {"who": "chuy", "start": 12.2, "end": 12.28}, {"who": "chuy", "start": 12.36, "end": 12.44}, {"who": "chuy", "start": 12.48, "end": 12.52}, {"who": "chuy", "start": 12.6, "end": 13.0}, {"who": "chuy", "start": 13.48, "end": 13.64}, {"who": "chuy", "start": 13.72, "end": 13.88}, {"who": "chuy", "start": 13.92, "end": 13.96}, {"who": "chuy", "start": 14.04, "end": 14.4}, {"who": "chuy", "start": 14.56, "end": 14.68}, {"who": "chuy", "start": 14.76, "end": 14.92}, {"who": "chuy", "start": 14.96, "end": 15.4}, {"who": "chuy", "start": 15.44, "end": 15.48}, {"who": "chuy", "start": 15.56, "end": 16.06}, {"who": "chuy", "start": 16.48, "end": 16.52}, {"who": "chuy", "start": 16.6, "end": 16.84}, {"who": "chuy", "start": 16.88, "end": 16.92}, {"who": "chuy", "start": 17.0, "end": 17.35}, {"who": "chuy", "start": 17.88, "end": 17.96}, {"who": "chuy", "start": 18.04, "end": 18.36}, {"who": "chuy", "start": 18.4, "end": 18.44}, {"who": "chuy", "start": 18.48, "end": 18.92}, {"who": "chuy", "start": 19.0, "end": 19.08}, {"who": "chuy", "start": 19.16, "end": 20.55}, {"who": "chuy", "start": 20.92, "end": 21.0}, {"who": "chuy", "start": 21.04, "end": 21.24}, {"who": "chuy", "start": 21.32, "end": 21.4}, {"who": "chuy", "start": 21.48, "end": 21.56}, {"who": "chuy", "start": 21.64, "end": 21.8}, {"who": "chuy", "start": 21.88, "end": 22.04}, {"who": "chuy", "start": 22.2, "end": 22.36}, {"who": "chuy", "start": 22.44, "end": 22.52}, {"who": "chuy", "start": 22.6, "end": 23.08}, {"who": "chuy", "start": 23.16, "end": 23.56}, {"who": "chuy", "start": 24.12, "end": 24.36}, {"who": "chuy", "start": 24.44, "end": 24.85}, {"who": "chuy", "start": 25.32, "end": 25.64}, {"who": "chuy", "start": 25.68, "end": 25.72}, {"who": "chuy", "start": 25.8, "end": 26.13}, {"who": "chuy", "start": 26.64, "end": 26.76}, {"who": "chuy", "start": 26.8, "end": 27.24}, {"who": "chuy", "start": 27.28, "end": 27.32}, {"who": "chuy", "start": 27.4, "end": 27.64}, {"who": "chuy", "start": 27.72, "end": 27.8}, {"who": "chuy", "start": 27.88, "end": 27.96}, {"who": "chuy", "start": 28.0, "end": 28.04}, {"who": "chuy", "start": 28.12, "end": 28.28}, {"who": "chuy", "start": 28.32, "end": 28.36}, {"who": "chuy", "start": 28.4, "end": 28.52}, {"who": "chuy", "start": 28.6, "end": 28.86}, {"who": "chuy", "start": 29.32, "end": 29.56}, {"who": "chuy", "start": 29.72, "end": 29.91}, {"who": "chuy", "start": 30.36, "end": 30.52}, {"who": "chuy", "start": 30.6, "end": 30.88}]}; const W = T.w; const END = T.total; const WORDS = T.words;
  const w = (k, d) => (W[k] != null ? W[k] : d);
  const FONT = '"Nunito", "Inter", sans-serif';
  const INK = "#1b1424", GOLD = "#ffd43b";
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
  function glow(x, y, r, col, a) { c.save(); c.globalAlpha = a == null ? 1 : a; c.fillStyle = RG(x, y, 0, r, [col, "rgba(0,0,0,0)"]); c.fillRect(x - r, y - r, r * 2, r * 2); c.restore(); }
  function cam(x, y, z, sh, rot) {
    z = z || 1; let sx = 0, sy = 0; if (sh) { sx = nz(TT, 7, 1) * sh; sy = nz(TT, 6, 2) * sh; }
    c.setTransform(1, 0, 0, 1, 0, 0); c.translate(WD / 2 + sx, HT / 2 + sy); if (rot) c.rotate(rot); c.scale(z, z); c.translate(-x, -y);
  }
  function screen() { c.setTransform(1, 0, 0, 1, 0, 0); }
  // pop seco: 0.8 → 1.05 → 1.0 en ~5 cuadros
  const popk = (t0, t) => t < t0 ? 0 : t < t0 + 0.1 ? mix(0.8, 1.05, (t - t0) / 0.1) : t < t0 + 0.17 ? mix(1.05, 1, (t - t0 - 0.1) / 0.07) : 1;
  // letrero de una línea arriba-centro; parts = [[texto, color], ...]
  function sign(parts, t0, t, o) {
    o = o || {}; const k = popk(t0, t); if (k <= 0) return; const size = o.size || 74, y = o.y || 470;
    c.font = "900 " + size + "px " + FONT; let tw = 0; parts.forEach((p) => (tw += c.measureText(p[0]).width));
    const pw = size * 0.55, h = size * 1.5; screen(); c.save(); c.translate(540, y); c.scale(k, k); c.rotate(o.rot || -0.02);
    c.save(); c.shadowColor = "rgba(0,0,0,0.45)"; c.shadowBlur = 30; c.shadowOffsetY = 12;
    RR(-tw / 2 - pw, -h / 2, tw + pw * 2, h, h * 0.3, o.bg || "#1f1b3d", 9); c.restore();
    RR(-tw / 2 - pw, -h / 2, tw + pw * 2, h, h * 0.3, null, 9);
    let x = -tw / 2; c.textAlign = "left"; c.textBaseline = "middle";
    parts.forEach((p) => { c.fillStyle = p[1] || "#fff"; c.fillText(p[0], x, size * 0.05); x += c.measureText(p[0]).width; });
    c.restore();
  }
  function speaking(who, t) { for (const x of WORDS) { if (x.who === who && t >= x.start - 0.02 && t <= x.end + 0.02) return true; } return false; }
  const mouthOf = (who, t) => speaking(who, t) ? 0.3 + 0.7 * Math.abs(Math.sin(t * 19 + (who === "lalo" ? 1 : 0))) : 0.06;
  const blink = (t, ph, per) => ((t + ph) % (per || 3.7)) < 0.09;

  // ---------- escenario: puesto de tacos de noche ----------
  const BULBS = []; for (let i = 0; i < 17; i++) BULBS.push(i);
  const BULBC = ["#ffd43b", "#ff9f43", "#ff6b81", "#ffe08a", "#ffb347"];
  function nightSky() {
    c.fillStyle = LG(0, -400, 0, 1700, ["#0a0820", "#1d1442", "#3a2358"]); c.fillRect(-2000, -2000, 5080, 6000);
    for (let i = 0; i < 40; i++) { const x = (i * 263) % 1180 - 50, y = 40 + ((i * 131) % 420); C(x, y, 2 + (i % 3), "rgba(255,255,255," + (0.25 + 0.2 * Math.sin(TT * 2 + i)) + ")", 0); }
    // edificios del fondo
    const B = [[-60, 520, 240], [170, 430, 200], [360, 560, 170], [520, 470, 230], [740, 410, 190], [920, 540, 230]];
    B.forEach((b, i) => {
      RT(b[0], b[1], b[2], 1300, i % 2 ? "#1a1436" : "#211a42", 0);
      for (let r = 0; r < 9; r++) for (let q = 0; q < 3; q++) {
        const on = ((i * 7 + r * 3 + q * 5) % 5) === 0; RT(b[0] + 26 + q * (b[2] - 60) / 3, b[1] + 40 + r * 80, 34, 44, on ? "#f7c26b" : "#2c2552", 0);
      }
    });
  }
  function foquitos(y0, sag, ph) {
    c.beginPath(); for (let i = 0; i <= 40; i++) { const u = i / 40, x = -40 + u * 1160, y = y0 + Math.sin(u * PI) * sag; i ? c.lineTo(x, y) : c.moveTo(x, y); } stroke(4, "#0d0a16");
    BULBS.forEach((i) => {
      const u = (i + 0.5) / BULBS.length, x = -40 + u * 1160, y = y0 + Math.sin(u * PI) * sag + 16, col = BULBC[(i + ph) % BULBC.length];
      const fl = 0.75 + 0.25 * Math.sin(TT * 3 + i * 1.7);
      glow(x, y + 8, 70, col, 0.35 * fl); LN(x, y - 14, x, y - 2, 6, "#0d0a16"); E(x, y + 10, 13, 17, col, 3);
    });
  }
  function backWall() {
    c.fillStyle = LG(0, 690, 0, 1200, ["#8a4a26", "#5a2c19", "#341811"]); c.fillRect(50, 690, 980, 520);
    // tablero de menú
    RR(400, 712, 280, 64, 14, "#2b1a10", 5); TX("TACOS", 540, 746, 40, "#ffd43b");
    // foco del puesto
    LN(540, 778, 540, 790, 4, "#120c08"); glow(540, 830, 420, "rgba(255,214,120,0.55)", 1); E(540, 806, 22, 28, "#fff3c4", 4);
  }
  function roof() {
    // lámina acanalada vista de frente
    c.save(); c.beginPath(); c.rect(-40, 600, 1160, 100); c.clip();
    for (let i = 0; i < 30; i++) { const x = -40 + i * 40; RT(x, 600, 40, 100, i % 2 ? "#5c7f86" : "#77a0a6", 0); LN(x, 600, x, 700, 2, "rgba(0,0,0,0.25)"); }
    c.restore(); RT(-40, 600, 1160, 100, null, 6); RT(-40, 690, 1160, 16, "#3b555a", 5);
    RT(70, 700, 22, 900, "#6d7680", 4); RT(988, 700, 22, 900, "#6d7680", 4); // postes
  }
  function counter(t) {
    RT(30, 1170, 1020, 34, LG(0, 1170, 0, 1204, ["#eef2f5", "#a6b0b9"]), 5);
    c.fillStyle = LG(0, 1204, 0, 1640, ["#9aa5af", "#6b7680", "#4f5963"]); c.fillRect(40, 1204, 1000, 440);
    for (let i = 0; i < 9; i++) RT(70 + i * 112, 1214, 10, 420, "rgba(255,255,255,0.13)", 0);
    RT(40, 1204, 1000, 440, null, 5); RT(-100, 1640, 1280, 400, "#241c33", 0);
    // tabla y carne
    RR(790, 1150, 200, 26, 8, "#c98b4f", 4); [[820, 1146], [852, 1142], [884, 1147], [950, 1143]].forEach((p, i) => E(p[0], p[1], 16, 9, i % 2 ? "#b5461d" : "#d0632a", 3));
    // comal
    glow(130, 1170, 170, "rgba(255,120,40,0.45)", 1); E(130, 1166, 120, 26, "#1c1717", 5); E(130, 1160, 96, 16, "#2b2422", 0);
    [[90, 1158], [130, 1162], [170, 1156]].forEach((p) => E(p[0], p[1], 20, 8, "#c2552a", 3));
    c.save(); c.globalAlpha = 0.4; for (let i = 0; i < 3; i++) { c.beginPath(); for (let k = 0; k < 14; k++) { const yy = 1140 - k * 16 - ((t * 60) % 16), xx = 95 + i * 34 + Math.sin(t * 3 + k * 0.6 + i) * (6 + k); k ? c.lineTo(xx, yy) : c.moveTo(xx, yy); } stroke(6, "#fff"); } c.restore();
    for (let i = 0; i < 7; i++) { const ph = (t * 0.45 + i / 7) % 1, sx = i % 3 === 2 ? 880 : 130; c.save(); c.globalAlpha = 0.28 * Math.sin(ph * PI); C(sx + Math.sin(t * 1.7 + i * 2) * 26 + (i - 3) * 8, 1130 - ph * 330, 16 + ph * 34, "#fff", 0); c.restore(); } // vapor
  }

  // ---------- personajes ----------
  const SK = { chuy: "#c98a5a", lalo: "#e3ab7c" };
  function arm(sx, sy, a1, a2, sleeve, skin, lw) {
    const ex = sx + Math.sin(a1) * 105, ey = sy + Math.cos(a1) * 105, hx = ex + Math.sin(a2) * 100, hy = ey + Math.cos(a2) * 100;
    LN(sx, sy, ex, ey, lw + 10, INK); LN(ex, ey, hx, hy, lw + 8, INK); LN(sx, sy, ex, ey, lw, sleeve); LN(ex, ey, hx, hy, lw - 4, skin);
    C(hx, hy, 23, skin, 5); return [hx, hy];
  }
  function person(o) {
    const who = o.who, x = o.x + (o.dx || 0), y = o.y + (o.bob || 0), skin = SK[who];
    const shirt = who === "chuy" ? "#2d5fa3" : "#f2b705";
    // torso
    c.beginPath(); c.moveTo(x - 120, y + 360); c.lineTo(x - 125, y + 40); c.quadraticCurveTo(x - 120, y - 10, x - 60, y - 14); c.lineTo(x + 60, y - 14); c.quadraticCurveTo(x + 120, y - 10, x + 125, y + 40); c.lineTo(x + 120, y + 360); c.closePath(); fs(shirt, 6);
    if (who === "chuy") { RR(x - 85, y + 40, 170, 330, 26, "#f7f5ef", 5); LN(x - 60, y + 42, x - 30, y - 10, 6, "#f7f5ef"); LN(x + 60, y + 42, x + 30, y - 10, 6, "#f7f5ef"); RR(x - 40, y + 120, 80, 50, 10, "#e9e4d8", 4); }
    else { RT(x - 123, y + 120, 246, 22, "#e0533d", 0); C(x, y + 70, 26, "#e0533d", 4); }
    // brazos (ángulos absolutos: 0 = abajo, + = derecha de pantalla)
    const aL = o.aL || [-0.25, -0.08], aR = o.aR || [0.25, 0.08];
    const arms = () => { const hL = arm(x - 112, y + 16, aL[0], aL[1], shirt, skin, 40), hR = arm(x + 112, y + 16, aR[0], aR[1], shirt, skin, 40);
      if (o.knife != null) { // cuchillo en la mano derecha de pantalla (0 = hoja hacia abajo)
        c.save(); c.translate(hR[0], hR[1]); c.rotate(o.knife); RR(-8, -14, 16, 50, 6, "#3a2516", 4); PL([-10, 30, 10, 30, 12, 110, -14, 100], "#dfe5ea", 5); c.restore();
      } };
    if (!o.front) arms();
    // cuello y cabeza
    RT(x - 26, y - 40, 52, 40, skin, 5);
    c.save(); c.translate(x, y - 120); c.rotate(o.tilt || 0);
    C(-92, 6, 22, skin, 5); C(92, 6, 22, skin, 5); C(0, 0, 95, skin, 6);
    const ey = -8, ex = who === "lalo" ? 36 : 34, er = who === "lalo" ? 25 : 19, px = o.look || 0, py = o.lookY || 0;
    const per = who === "lalo" ? 2.9 : 4.1, ph = who === "lalo" ? 0.7 : 2.1, shutE = [o.eyes === "closed" || blink(TT, ph, per), o.eyes === "closed" || blink(TT, ph - 0.06, per)]; // parpadeo asimétrico
    const wide = o.eyes === "wide" ? 1.3 : 1;
    [-ex, ex].forEach((xx, ei) => { if (shutE[ei]) LN(xx - er, ey, xx + er, ey, 6); else { E(xx, ey, er * wide, er * 1.12 * wide, "#fff", 5); C(xx + px * 8, ey + py * 8 + 2, er * 0.45, INK, 0); C(xx + px * 8 + 4, ey + py * 8 - 3, er * 0.15, "#fff", 0); } });
    const br = o.brow || 0; // + = enojado/serio, - = sorprendido
    LN(-ex - 24, -42 - (br < 0 ? -br * 18 : 0) + br * 4, -ex + 22, -46 - (br < 0 ? -br * 18 : 0) + br * 14, who === "chuy" ? 11 : 8);
    LN(ex - 22, -46 - (br < 0 ? -br * 18 : 0) + br * 14, ex + 24, -42 - (br < 0 ? -br * 18 : 0) + br * 4, who === "chuy" ? 11 : 8);
    E(0, 22, 15, 13, who === "chuy" ? "#b4744a" : "#d6966a", 4);
    const m = o.mouth || 0; E(0, 58, 26 + m * 4, 4 + m * 20, "#6b1d25", 5); if (m > 0.4) E(0, 58 + m * 10, 12, 5 * m, "#e86a7a", 0);
    if (who === "chuy") { // bigote y gorra roja
      E(-30, 40, 38, 15, "#3b2416", 4, 0.25); E(30, 40, 38, 15, "#3b2416", 4, -0.25);
      c.beginPath(); c.arc(0, -40, 92, PI, TAU); c.closePath(); fs("#d0342c", 6); E(0, -44, 104, 20, "#a52620", 6); C(0, -128, 10, "#a52620", 4);
    } else { // gorra verde al revés y mechones
      c.beginPath(); c.arc(0, -44, 90, PI * 1.02, TAU * 0.99); c.closePath(); fs("#2e9e5b", 6); RR(-34, -142, 68, 26, 10, "#227a46", 5);
      PL([-60, -58, -40, -36, -26, -60, -8, -34, 6, -60, 24, -36, 40, -58, 58, -38], "#3b2416", 4, true);
      if (o.foil > 0) { c.save(); c.translate(0, -70); c.scale(o.foil, o.foil); PL([-96, 0, -40, -150, 0, -118, 44, -168, 96, 0], "#c9d1d8", 6);
        PL([-70, -10, -34, -96], null, 4, true); PL([10, -10, 22, -120], null, 4, true); PL([50, -6, 60, -90], null, 4, true); E(-10, -60, 26, 12, "rgba(255,255,255,0.55)", 0, -0.5); c.restore(); }
    }
    c.restore();
    if (o.front) arms();
  }
  // poses (ángulos absolutos)
  const P = {
    idle: { aL: [-0.25, -0.08], aR: [0.25, 0.08] },
    alarm: { aL: [-2.6, -2.9], aR: [2.6, 2.9] },
    shrug: { aL: [-1.25, -2.5], aR: [1.25, 2.5] },
    head: { aL: [-2.5, 2.2], aR: [2.5, -2.2] },
    point: { aL: [-0.25, -0.08], aR: [2.25, 2.45] },
    cross: { aL: [-0.35, 1.45], aR: [0.35, -1.45] },
    cover: { aL: [1.571, -2.72], aR: [-1.571, 2.72], front: true }, // se cubre la cara: codos al pecho, manos a los cachetes
  };
  const pose = (a, b, u) => ({ front: u < 0.5 ? a.front : b.front, aL: [mix(a.aL[0], b.aL[0], u), mix(a.aL[1], b.aL[1], u)], aR: [mix(a.aR[0], b.aR[0], u), mix(a.aR[1], b.aR[1], u)] });
  function chuyChop(t, extra) {
    const per = 0.3, p = ((t / per) % 1 + 1) % 1, v = p < 0.2 ? mix(1, -1, Math.pow(p / 0.2, 2)) : mix(-1, 1, sm(0.2, 1, p)); // golpe rápido, sube lento
    const fore = -1.3 - 0.27 * v;
    return Object.assign({ who: "chuy", x: 790, y: 1010, aL: [-0.25, -0.08], aR: [0.6, fore], knife: 0.15 * v, mouth: mouthOf("chuy", t), look: 0.5, lookY: 0.8, brow: 0.3, bob: (1 - v) * 1.5, tilt: Math.sin(t * 1.3) * 0.02 }, extra || {});
  }

  // ---------- el Michi ----------
  const CO = "#f08a24", CD = "#c45f12", CB = "#ffd7a0";
  function catLeg(x, y, ang, len, s) { const fx = x + Math.sin(ang) * len, fy = y + Math.cos(ang) * len; LN(x, y, fx, fy, 30 * s, INK); LN(x, y, fx, fy, 20 * s, CO); E(fx, fy, 15 * s, 11 * s, CB, 4 * s); }
  // a1: giro mitad de adelante, a2: mitad de atrás (alrededor del centro). legs: 0 encogidas .. 1 estiradas
  function cat(x, y, s, o) {
    o = o || {}; const a1 = o.a1 || 0, a2 = o.a2 == null ? a1 : o.a2, legs = o.legs == null ? 1 : o.legs, sq = o.sq || 0, dir = o.dir || 1;
    c.save(); c.translate(x, y); c.scale(dir * s * (1 + sq * 0.25), s * (1 - sq * 0.25)); const k = 1;
    const L = mix(30, 62, legs);
    // mitad de atrás
    c.save(); c.rotate(a2);
    if (o.tail !== false) { c.beginPath(); c.moveTo(-70, -10); c.bezierCurveTo(-130, -20 + (o.tw || 0) * 30, -150, -90, -118 + Math.sin(TT * 3) * 10, -130); stroke(32, INK); c.beginPath(); c.moveTo(-70, -10); c.bezierCurveTo(-130, -20 + (o.tw || 0) * 30, -150, -90, -118 + Math.sin(TT * 3) * 10, -130); stroke(22, CO); }
    const wk = o.walk ? Math.sin(o.walk * 7) * 0.35 : 0;
    catLeg(-55, 22, -0.15 + (1 - legs) * 0.8 + wk, L, k); catLeg(-28, 26, 0.1 + (1 - legs) * 0.8 - wk, L, k);
    E(-35, 4, 62, 46, CO, 6); [-62, -40, -18].forEach((sx) => LN(sx, -38, sx + 8, -10, 9, CD));
    c.restore();
    // mitad de adelante
    c.save(); c.rotate(a1);
    catLeg(30, 26, -0.1 - (1 - legs) * 0.8 - wk, L, k); catLeg(56, 22, 0.15 - (1 - legs) * 0.8 + wk, L, k);
    E(32, 2, 56, 44, CO, 6); E(40, 22, 30, 18, CB, 0); [18, 40].forEach((sx) => LN(sx, -40, sx - 6, -12, 9, CD));
    // cabeza
    c.save(); c.translate(98, -34);
    PL([-44, -22, -36, -78, -6, -40], CO, 6); PL([44, -22, 36, -78, 6, -40], CO, 6); PL([-36, -30, -31, -62, -14, -38], "#ff9fb0", 0); PL([36, -30, 31, -62, 14, -38], "#ff9fb0", 0);
    E(0, 0, 54, 46, CO, 6); LN(-10, -44, -6, -26, 8, CD); LN(10, -44, 6, -26, 8, CD);
    if (o.sleep) { c.beginPath(); c.arc(-20, 2, 12, 0.2, PI - 0.2); stroke(6); c.beginPath(); c.arc(20, 2, 12, 0.2, PI - 0.2); stroke(6); }
    else { const ew = o.wide ? 1.35 : 1; E(-20, -2, 12 * ew, 15 * ew, "#c7f464", 4); E(20, -2, 12 * ew, 15 * ew, "#c7f464", 4); E(-20, -1, 4, 11 * ew, INK, 0); E(20, -1, 4, 11 * ew, INK, 0); }
    PL([-7, 14, 7, 14, 0, 22], "#ff7f9a", 3); c.beginPath(); c.moveTo(0, 22); c.quadraticCurveTo(-8, 32, -16, 26); c.moveTo(0, 22); c.quadraticCurveTo(8, 32, 16, 26); stroke(4);
    [[-30, 18, -70, 12], [-30, 24, -68, 30], [30, 18, 70, 12], [30, 24, 68, 30]].forEach((l) => LN(l[0], l[1], l[2], l[3], 3));
    c.restore(); c.restore(); c.restore();
  }
  function catSleep(x, y, s, t) {
    const br = 1 + 0.035 * Math.sin(t * 2.4);
    c.save(); c.translate(x, y); c.scale(s, s * br);
    c.beginPath(); c.moveTo(80, 30); c.bezierCurveTo(150, 30, 150, -60, 60, -70); stroke(32, INK); c.beginPath(); c.moveTo(80, 30); c.bezierCurveTo(150, 30, 150, -60, 60, -70); stroke(22, CO);
    E(0, 0, 120, 62, CO, 6); [-40, -10, 20, 50].forEach((sx) => LN(sx, -58, sx + 6, -30, 9, CD));
    c.save(); c.translate(-92, 6); PL([-40, -20, -32, -70, -4, -38], CO, 6); PL([40, -20, 32, -70, 4, -38], CO, 6); E(0, 0, 50, 42, CO, 6);
    c.beginPath(); c.arc(-18, 2, 11, 0.2, PI - 0.2); stroke(6); c.beginPath(); c.arc(18, 2, 11, 0.2, PI - 0.2); stroke(6); PL([-6, 14, 6, 14, 0, 20], "#ff7f9a", 3); c.restore();
    c.restore();
    c.save(); c.globalAlpha = 0.85; ["z", "z", "Z"].forEach((z, i) => { const ph = (t * 0.6 + i * 0.33) % 1; TX(z, x - 120 * s + ph * 60, y - 90 * s - ph * 120, 40 + i * 10, "#fff", { st: 8 }); }); c.restore();
  }
  function dogFace(x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); E(-52, 0, 26, 50, "#8a5a32", 5, 0.3); E(52, 0, 26, 50, "#8a5a32", 5, -0.3); C(0, 0, 56, "#d9a066", 6); E(0, 26, 30, 22, "#f3d6b0", 4); E(0, 14, 13, 10, INK, 0); C(-20, -12, 8, INK, 0); C(20, -12, 8, INK, 0); E(0, 40, 9, 10, "#ff7f9a", 3); c.restore(); }
  function sharkFin(x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(-80, 38 + i * 14); for (let k = 0; k <= 16; k++) c.lineTo(-80 + k * 10, 38 + i * 14 + Math.sin(k * 0.9 + TT * 4) * 5); stroke(6, "#9ad3ff"); } PL([-40, 36, 10, -60, 44, 36], "#5f7d95", 6); PL([10, -60, 22, 10, 44, 36], "#7d9bb3", 0); c.restore(); }

  // ---------- escena base del puesto ----------
  function puesto(t, lalo, chuy, extra) {
    nightSky(); foquitos(150, 120, 0); backWall();
    person(lalo); person(chuy); counter(t); roof(); foquitos(260, 70, 2);
    if (extra) extra();
  }
  const laloBase = (t, ex) => Object.assign({ who: "lalo", x: 270, y: 1010, mouth: mouthOf("lalo", t), look: 0.6, bob: Math.sin(t * 2) * 3 }, P.idle, ex || {});

  const punch = (t0, t, d, f) => t < t0 ? 0 : Math.exp(-(t - t0) / (d || 0.08)) * Math.cos((t - t0) * (f || 34));
  const bounce = (t0, t, d) => (t < t0 ? 0 : 1.15 * Math.exp(-(t - t0) / (d || 0.08)) * Math.cos((t - t0) * 30)); // squash>0 / stretch<0
  const backOut = (u) => { const s = 1.9; u = clamp(u, 0, 1) - 1; return 1 + (s + 1) * u * u * u + s * u * u; };
  function shadow(x, fy, h, s) { const k = clamp(1 - h / 520, 0.15, 1); c.save(); c.globalAlpha = 0.42 * k; E(x, fy, 100 * s * (0.45 + 0.55 * k), 15 * s * (0.45 + 0.55 * k), "#05030a", 0); c.restore(); }
  function dust(x, fy, t0, t, s) { if (t < t0 || t > t0 + 0.4) return; const u = lin(t0, t0 + 0.4, t); c.save(); c.globalAlpha = 1 - u; for (let i = -2; i <= 2; i++) { if (!i) continue; LN(x + i * 34 * s, fy - 4, x + i * (60 + 70 * u) * s, fy - 22 * s - 18 * u * s, 6, "#fff"); C(x + i * (70 + 60 * u) * s, fy - 10, (8 + 10 * u) * s, "rgba(255,255,255,0.5)", 0); } c.restore(); }
  function flash(t0, t, a) { if (t < t0 || t > t0 + 0.07) return; screen(); c.fillStyle = "rgba(255,255,255," + ((t < t0 + 0.034 ? 1 : 0.45) * (a || 1)) + ")"; c.fillRect(0, 0, WD, HT); }
  function catHead(x, y, s, rot, o) {
    o = o || {}; c.save(); c.translate(x, y); c.rotate(rot || 0); c.scale(s, s);
    const tw = o.twitch || 0;
    c.save(); c.translate(-30, -40); c.rotate(-tw * 0.3); c.translate(30, 40); PL([-44, -22, -36, -78, -6, -40], CO, 6); PL([-36, -30, -31, -62, -14, -38], "#ff9fb0", 0); c.restore();
    c.save(); c.translate(30, -40); c.rotate(tw * 0.15); c.translate(-30, 40); PL([44, -22, 36, -78, 6, -40], CO, 6); PL([36, -30, 31, -62, 14, -38], "#ff9fb0", 0); c.restore();
    E(0, 0, 58, 50, CO, 6); LN(-10, -46, -6, -28, 8, CD); LN(10, -46, 6, -28, 8, CD);
    const ew = o.wide || 1, lx = (o.lx || 0) * 6, ly = (o.ly || 0) * 6;
    [-21, 21].forEach((ex, i) => { if (o.shut && o.shut[i]) { c.beginPath(); c.arc(ex, -2, 12, PI + 0.3, TAU - 0.3); stroke(6); return; } E(ex, -2, 13 * ew, 16 * ew, "#c7f464", 4); E(ex + lx, -2 + ly, 4.5 * ew, 11 * ew, INK, 0); C(ex + lx + 3, -8 + ly, 3, "#fff", 0); });
    PL([-7, 16, 7, 16, 0, 24], "#ff7f9a", 3); c.beginPath(); c.moveTo(0, 24); c.quadraticCurveTo(-8, 34, -16, 28); c.moveTo(0, 24); c.quadraticCurveTo(8, 34, 16, 28); stroke(4);
    [[-32, 20, -74, 12], [-32, 26, -72, 32], [32, 20, 74, 12], [32, 26, 72, 32]].forEach((l) => LN(l[0], l[1], l[2], l[3], 3));
    c.restore();
  }
  const sideBy = (t) => nz(t, 0.35, 4) * 6; // micro-movimiento de cámara (nunca quieta)

  // ===================== "Di el COLOR, no la palabra" (efecto Stroop) =====================
  const PR = T.prueba, P0 = T.p0, PEND = T.pend;
  const TE = w("te", 8.36), NORMAL = w("normal", 9.72), TU = w("tu", 10.52), LEE = w("lee", 11.12), AUNQUE = w("aunque", 11.84);
  const PARA = w("para", 13.48), FRENAR = w("frenar", 14.96), LECTURA = w("lectura", 15.56), CUESTA = w("cuesta", 17.0);
  const LO = w("lo", 17.88), PSICO = w("psicologo", 18.48), Y1935 = w("1935", 19.16), HOY = w("hoy", 21.04), MEDIR = w("medir", 21.88), CONC = w("concentrado", 22.6);
  const CUANTAS = w("cuantas", 24.12), COMENTA = w("comenta", 25.32), NUMERO = w("numero", 25.8), PASASELO = w("pasaselo", 26.8), VOZ = w("voz", 28.4);
  const OTRA = w("otra", 29.32), MAS = w("mas", 30.36);
  const COL = { rojo: "#ff3b30", azul: "#3d8bff", verde: "#34c759", amarillo: "#ffd60a" };
  const BG = "#14111f";

  function bg(t, pulse) {
    screen(); c.fillStyle = BG; c.fillRect(0, 0, WD, HT);
    c.fillStyle = RG(540, 900, 100, 1100, ["rgba(70,60,120," + (0.35 + 0.15 * (pulse || 0)) + ")", "rgba(0,0,0,0)"]); c.fillRect(0, 0, WD, HT);
  }
  function bigWord(txt, ink, x, y, size, k, rot) {
    if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(rot || 0); c.scale(k, k);
    c.font = "900 " + size + "px " + FONT; c.textAlign = "center"; c.textBaseline = "middle";
    c.lineJoin = "round"; c.lineWidth = size * 0.16; c.strokeStyle = "#0a0812"; c.strokeText(txt, 0, 6);
    c.fillStyle = ink; c.fillText(txt, 0, 0); c.restore();
  }
  // cuál palabra de la prueba va en t
  function cur(t) { let i = 0; while (i + 1 < PR.length && t >= PR[i + 1].start) i++; return i; }
  function heart(x, y, s, col) { c.save(); c.translate(x, y); c.scale(s, s); c.beginPath(); c.moveTo(0, 30); c.bezierCurveTo(-70, -20, -30, -70, 0, -35); c.bezierCurveTo(30, -70, 70, -20, 0, 30); c.fillStyle = col; c.fill(); c.restore(); }
  function brain(x, y, s) {
    c.save(); c.translate(x, y); c.scale(s, s);
    const P = "#ff9fc3", D = "#d9709a";
    [[-120, -30, 110, 120], [-40, -90, 120, 90], [70, -70, 120, 100], [130, 30, 90, 90], [-90, 60, 110, 80], [20, 50, 120, 90]].forEach((b) => E(b[0], b[1], b[2], b[3], P, 7));
    E(0, 0, 230, 160, P, 0); [[-150, -20, -60, -60], [-40, -120, 20, -40], [60, -100, 120, -30], [-60, 40, 30, 90], [80, 40, 170, 10]].forEach((l) => { c.beginPath(); c.moveTo(l[0], l[1]); c.quadraticCurveTo((l[0] + l[2]) / 2 + 30, (l[1] + l[3]) / 2 - 30, l[2], l[3]); stroke(8, D); });
    c.beginPath(); c.moveTo(0, -150); c.quadraticCurveTo(-20, 0, 10, 150); stroke(8, D);
    c.restore();
  }
  function lane(y, label, col, speed, t, blocked, x0, x1) {
    RR(x0, y - 60, x1 - x0, 120, 60, "rgba(255,255,255,0.08)", 4);
    TX(label, x0 + 120, y + 4, 50, col, { st: 10 });
    const L = x1 - x0 - 300, p = blocked ? Math.min(0.25, ((t * speed) % 1)) : (t * speed) % 1;
    for (let k = 0; k < 3; k++) { const u = (p + k / 3) % 1; if (blocked && u > 0.32) continue; const ax = x0 + 260 + u * L; PL([ax - 30, y - 26, ax + 20, y, ax - 30, y + 26], col, 4); }
  }

  const SH = [
    // 0 — la prueba: ROJO en azul desde el cuadro 0; luego 7 palabras cada vez más rápido
    [0, (t) => {
      const i = cur(t), it = PR[i], ts = it.start, nx = i + 1 < PR.length ? PR[i + 1].start : PEND;
      const beat = Math.max(0, punch(ts, t, 0.12, 20));
      bg(t, beat);
      cam(540, 960, 1 + 0.04 * beat + 0.03 * lin(0, PEND, t), i >= 5 ? 3 : 0);
      const k = i === 0 ? 1 + 0.02 * Math.sin(t * 5) : mix(1.6, 1, eo(ts, ts + 0.12, t));
      const size = it.palabra.length > 5 ? 165 : it.palabra.length > 4 ? 215 : 260;
      bigWord(it.palabra, COL[it.color], 540, 880, size, k, (i % 2 ? 0.03 : -0.03));
      screen();
      // barra de tiempo de cada palabra
      if (i > 0) { const u = lin(ts, nx, t); RR(140, 1060, 800, 26, 13, "rgba(255,255,255,0.12)", 0); RR(140, 1060, 800 * (1 - u), 26, 13, u > 0.7 ? "#ff3b30" : "#fff", 0); }
      // puntitos de avance
      for (let d = 0; d < PR.length; d++) C(540 + (d - 3.5) * 54, 1140, 14, d < i ? "#fff" : d === i ? GOLD : "rgba(255,255,255,0.2)", 0);
      // corazón que late más rápido
      const bpm = mix(1.4, 3.6, lin(P0, PEND, t)), hb = Math.pow(Math.max(0, Math.sin(t * bpm * PI)), 8);
      heart(960, 300, 0.9 + 0.25 * hb, "#ff3b30"); TX(i === 0 ? "" : (i) + "/7", 960, 372, 34, "rgba(255,255,255,0.7)");
      sign([["DI EL ", "#fff"], ["COLOR", GOLD], [". NO LEAS.", "#fff"]], 0, t, { y: 470, size: 70 });
      if (t >= P0 - 0.25 && t < P0 + 0.25) { const g = popk(P0 - 0.25, t); c.save(); c.translate(540, 1300); c.scale(g, g); TX("¡RÁPIDO!", 0, 0, 80, "#fff", { st: 14 }); c.restore(); }
    }],
    // 1 — ¿te trabaste? las respuestas para contar los errores
    [PEND, (t) => {
      bg(t, 0); cam(540, 960, 1);
      if (t < T.tb) { TX("¡ALTO!", 540, 900, 160, "#fff", { st: 14 }); return; }
      screen();
      sign([["¿TE ", "#fff"], ["TRABASTE", GOLD], ["?", "#fff"]], T.tb + 0.1, t, { y: 330 });
      for (let j = 1; j < PR.length; j++) {
        const col = (j - 1) % 2, row = Math.floor((j - 1) / 2), x = col ? 790 : 290, y = 560 + row * 175, k = popk(T.tb + 0.15 + j * 0.09, t);
        if (k <= 0) continue; c.save(); c.translate(x, y); c.scale(k, k);
        RR(-230, -70, 460, 140, 30, "rgba(255,255,255,0.07)", 0);
        bigWord(PR[j].palabra, COL[PR[j].color], -60, -6, PR[j].palabra.length > 5 ? 44 : 62, 1);
        TX("→", 90, -4, 50, "#fff"); C(175, -4, 34, COL[PR[j].color], 5);
        c.restore();
      }
      if (t > NORMAL - 0.1) { const k = popk(NORMAL - 0.1, t); c.save(); c.translate(540, 1500); c.scale(k, k); RR(-260, -55, 520, 110, 55, "#2fae5a", 6); TX("ES NORMAL ✓", 0, 3, 56, "#fff"); c.restore(); }
    }],
    // 2 — tu cerebro lee solo: dos carriles, LEER rápido y COLOR lento; se frena la lectura
    [TU - 0.12, (t) => {
      bg(t, 0); cam(540, 960, 1 + 0.03 * sm(TU, LO, t));
      brain(540, 560, 0.95 + 0.03 * Math.sin(t * 3));
      const brake = t >= FRENAR - 0.05;
      lane(980, "LEER", "#fff", 2.2, t, brake, 90, 990);
      lane(1130, "COLOR", GOLD, brake ? 1.1 : 0.45, t, false, 90, 990);
      if (brake) { const k = popk(FRENAR - 0.05, t); c.save(); c.translate(560, 980); c.scale(k, k); C(0, 0, 70, "#ff3b30", 8); RT(-42, -12, 84, 24, "#fff", 0); c.restore(); }
      sign([["LEER = ", "#fff"], ["AUTOMÁTICO", GOLD]], LEE - 0.1, t, { y: 300, size: 66 });
      if (t > CUESTA - 0.1) { const k = popk(CUESTA - 0.1, t); c.save(); c.translate(780, 420); c.scale(k, k); PL([0, -60, 30, 0, 0, 30, -30, 0], "#7fd3ff", 6); c.restore();
        c.save(); c.translate(230, 330); c.scale(k, k); TX("¡UF!", 0, 0, 70, "#fff", { st: 12 }); c.restore(); }
    }],
    // 3 — 1935: J. Ridley Stroop
    [LO - 0.12, (t) => {
      bg(t, 0); cam(540, 960, 1 + 0.05 * sm(LO, HOY, t));
      c.save(); c.translate(540, 900); c.rotate(-0.05);
      c.save(); c.shadowColor = "rgba(0,0,0,0.6)"; c.shadowBlur = 40; c.shadowOffsetY = 18; RT(-300, -400, 600, 800, "#efe6cf", 0); c.restore();
      TX("JOURNAL OF", 0, -320, 34, "#5a4a30"); TX("EXPERIMENTAL PSYCHOLOGY", 0, -275, 34, "#5a4a30"); LN(-250, -240, 250, -240, 4, "#5a4a30");
      TX("Studies of interference", 0, -190, 36, "#2a2118"); TX("in serial verbal reactions", 0, -145, 36, "#2a2118"); TX("J. RIDLEY STROOP", 0, -85, 40, "#2a2118");
      for (let r = 0; r < 9; r++) RT(-250, -20 + r * 42, 500 - (r % 3) * 60, 14, "rgba(90,74,48,0.35)", 0);
      c.restore();
      if (t > Y1935 - 0.05) { const k = popk(Y1935 - 0.05, t); screen(); cam(540, 960, 1); c.save(); c.translate(540, 470); c.scale(k, k); c.rotate(-0.08); TX("1935", 0, 0, 220, GOLD, { st: 18 }); c.restore(); }
      sign([["UN ", "#fff"], ["PSICÓLOGO", GOLD]], PSICO - 0.1, t, { y: 300, size: 64 });
    }],
    // 4 — hoy mide qué tan concentrado estás: medidor
    [HOY - 0.12, (t) => {
      bg(t, 0); cam(540, 960, 1);
      c.save(); c.translate(540, 900);
      const segs = ["#ff3b30", "#ff9500", "#ffd60a", "#34c759"];
      segs.forEach((col, s) => { c.beginPath(); c.arc(0, 0, 330, PI + s * PI / 4 + 0.02, PI + (s + 1) * PI / 4 - 0.02); stroke(70, col); });
      const a = PI + PI * mix(0.15, 0.85, eio(MEDIR - 0.1, CONC + 0.6, t)) + 0.04 * Math.sin(t * 13) * (t < CONC + 0.6 ? 1 : 0.3);
      LN(0, 0, Math.cos(a) * 280, Math.sin(a) * 280, 16, "#fff"); C(0, 0, 34, "#fff", 0);
      TX("DISTRAÍDO", -280, 80, 40, "#ff3b30"); TX("CONCENTRADO", 270, 80, 40, "#34c759");
      c.restore();
      sign([["MIDE TU ", "#fff"], ["CONCENTRACIÓN", GOLD]], MEDIR - 0.1, t, { y: 360, size: 60 });
    }],
    // 5 — ¿cuántas fallaste? ruleta de números + comenta
    [CUANTAS - 0.12, (t) => {
      bg(t, 0); cam(540, 960, 1);
      const spin = t < COMENTA ? (t * 14) : 14 * COMENTA;
      c.save(); c.beginPath(); c.rect(0, 600, WD, 520); c.clip(); for (let d = -2; d <= 2; d++) { const v = ((Math.floor(spin) + d) % 8 + 8) % 8; const fr = spin % 1; const y = 860 + (d - fr) * 190; const a = 1 - Math.min(1, Math.abs(d - fr) / 2.4);
        c.save(); c.globalAlpha = a; TX(String(v), 540, y, d === 0 ? 260 : 170, d === 0 ? GOLD : "#fff", { st: 14 }); c.restore(); } c.restore();
      RR(330, 740, 420, 240, 40, null, 0); c.save(); c.lineWidth = 8; c.strokeStyle = "rgba(255,255,255,0.5)"; c.strokeRect(330, 740, 420, 240); c.restore();
      sign([["¿CUÁNTAS ", "#fff"], ["FALLASTE", GOLD], ["?", "#fff"]], CUANTAS - 0.05, t, { y: 400 });
      if (t > COMENTA - 0.05) { const k = popk(COMENTA - 0.05, t) * (1 + 0.04 * Math.sin(t * 9)); c.save(); c.translate(540, 1480); c.scale(k, k); RR(-340, -70, 680, 140, 50, GOLD, 8); PL([-60, 66, -20, 66, -70, 120], GOLD, 6); RT(-62, 56, 44, 12, GOLD, 0); TX("COMENTA TU NÚMERO", 0, 4, 58, INK); c.restore(); }
    }],
    // 6 — pásaselo a alguien
    [PASASELO - 0.12, (t) => {
      bg(t, 0); cam(540, 960, 1);
      const ph = (x, y, rot, txt, ink) => { c.save(); c.translate(x, y); c.rotate(rot); RR(-150, -280, 300, 560, 40, "#1d1a2b", 8); RR(-125, -240, 250, 480, 22, "#000", 0); bigWord(txt, ink, 0, 0, txt.length > 5 ? 56 : 74, 1); c.restore(); };
      ph(290, 900, -0.1, "ROJO", COL.azul); ph(790, 900, 0.1, "VERDE", COL.rojo);
      const u = eio(PASASELO, PASASELO + 0.6, t); c.save(); c.globalAlpha = Math.min(1, u * 3);
      c.beginPath(); c.moveTo(400, 640); c.quadraticCurveTo(540, 470, 680, 640); stroke(16, GOLD); PL([660, 600, 720, 660, 640, 680], GOLD, 0); c.restore();
      sign([["PÁSASELO ", "#fff"], ["A ALGUIEN", GOLD]], PASASELO, t, { y: 340, size: 64 });
      if (t > VOZ - 0.2) { const k = popk(VOZ - 0.2, t); c.save(); c.translate(540, 1480); c.scale(k, k); TX("¡EN VOZ ALTA!", 0, 0, 64, "#fff", { st: 12 }); c.restore(); }
    }],
    // 7 — ¿otra vez? más rápido → palabras al flash y regreso al cuadro 0
    [OTRA - 0.12, (t) => {
      const fl = Math.floor((t - OTRA) / 0.11), any = t > MAS + 0.1;
      bg(t, any ? 1 : 0); cam(540, 960, 1 + (any ? 0.03 : 0), any ? 4 : 0);
      if (!any) { sign([["¿OTRA VEZ? ", "#fff"], ["MÁS RÁPIDO", GOLD]], OTRA - 0.05, t, { y: 470, size: 66 }); bigWord("?", "#fff", 540, 880, 300, popk(OTRA, t)); return; }
      const p = PR[1 + ((fl % 7) + 7) % 7]; bigWord(p.palabra, COL[p.color], 540, 880, p.palabra.length > 5 ? 165 : p.palabra.length > 4 ? 215 : 260, 1, (fl % 2 ? 0.04 : -0.04));
    }],
    // 8 — loop: igual que el cuadro 0
    [END - 0.22, (t) => { SH[0][1](0); }],
  ];

  function draw(t) {
    TT = t; c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, WD, HT);
    let i = 0; while (i + 1 < SH.length && t >= SH[i + 1][0]) i++;
    c.save(); SH[i][1](t, t - SH[i][0]); c.restore();
    screen(); const ct = t - SH[i][0]; if (i > 1 && i < SH.length - 2 && ct < 0.034) { c.fillStyle = "rgba(255,255,255,0.35)"; c.fillRect(0, 0, WD, HT); }
  }
  let last = -1; const render = (t) => { if (Math.abs(t - last) < 1e-6) return; last = t; draw(t); };
  window.__drawAt = render; render(0);
  window.addEventListener("hf-seek", (e) => render((e.detail && e.detail.time) || 0));
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { last = -1; render(window.__lastT || 0); });
})();
