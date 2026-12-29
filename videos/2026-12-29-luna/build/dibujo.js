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

  const T = {"total": 46.45, "w": {"mueve": 1.14, "luna": 2.5, "aire": 3.14, "yq": 3.9, "que": 4.59, "estudio": 5.47, "aver": 6.42, "a": 8.26, "falso": 8.9, "b": 9.7, "real": 10.5, "comenta": 11.06, "yfotos": 12.0, "fotos": 12.36, "estrella": 14.2, "porque": 15.11, "solazo": 16.23, "camara": 17.43, "luz": 18.35, "fuerte": 18.55, "estrellas": 19.27, "salir": 20.55, "tomale": 21.35, "foto": 21.79, "foco": 22.07, "ves": 23.63, "no": 24.86, "yla": 25.64, "palo": 26.72, "colgara": 27.88, "movieron": 28.84, "clavarla": 29.36, "sin": 30.44, "frena": 31.68, "aja": 32.45, "inventaron": 34.17, "entonces": 35.31, "esto": 36.59, "en": 37.15, "2021": 37.27, "nave": 38.43, "india": 38.91, "fotografio": 39.27, "ahi": 40.83, "base": 41.55, "apolo": 42.03, "justo": 43.23, "dejaron": 43.87, "pero": 45.147}, "words": [{"who": "lalo", "start": 0.18, "end": 0.42}, {"who": "lalo", "start": 0.5, "end": 0.9}, {"who": "lalo", "start": 0.98, "end": 1.06}, {"who": "lalo", "start": 1.14, "end": 2.1}, {"who": "lalo", "start": 2.14, "end": 2.18}, {"who": "lalo", "start": 2.26, "end": 2.34}, {"who": "lalo", "start": 2.38, "end": 2.42}, {"who": "lalo", "start": 2.5, "end": 2.74}, {"who": "lalo", "start": 2.82, "end": 2.9}, {"who": "lalo", "start": 2.98, "end": 3.06}, {"who": "lalo", "start": 3.14, "end": 3.74}, {"who": "chuy", "start": 3.9, "end": 4.22}, {"who": "lalo", "start": 4.59, "end": 4.67}, {"who": "lalo", "start": 4.71, "end": 4.75}, {"who": "lalo", "start": 4.87, "end": 5.15}, {"who": "lalo", "start": 5.23, "end": 5.31}, {"who": "lalo", "start": 5.35, "end": 5.39}, {"who": "lalo", "start": 5.47, "end": 5.97}, {"who": "chuy", "start": 6.42, "end": 6.5}, {"who": "chuy", "start": 6.58, "end": 6.9}, {"who": "chuy", "start": 6.98, "end": 7.06}, {"who": "chuy", "start": 7.1, "end": 7.14}, {"who": "chuy", "start": 7.22, "end": 7.38}, {"who": "chuy", "start": 7.42, "end": 7.9}, {"who": "chuy", "start": 8.26, "end": 8.42}, {"who": "chuy", "start": 8.66, "end": 8.82}, {"who": "chuy", "start": 8.9, "end": 9.3}, {"who": "chuy", "start": 9.7, "end": 9.94}, {"who": "chuy", "start": 10.18, "end": 10.34}, {"who": "chuy", "start": 10.5, "end": 10.74}, {"who": "chuy", "start": 11.06, "end": 11.5}, {"who": "lalo", "start": 12.0, "end": 12.04}, {"who": "lalo", "start": 12.08, "end": 12.12}, {"who": "lalo", "start": 12.2, "end": 12.28}, {"who": "lalo", "start": 12.36, "end": 13.16}, {"who": "lalo", "start": 13.2, "end": 13.24}, {"who": "lalo", "start": 13.4, "end": 13.64}, {"who": "lalo", "start": 13.72, "end": 13.88}, {"who": "lalo", "start": 14.0, "end": 14.12}, {"who": "lalo", "start": 14.2, "end": 14.68}, {"who": "chuy", "start": 15.11, "end": 15.35}, {"who": "chuy", "start": 15.43, "end": 15.67}, {"who": "chuy", "start": 15.75, "end": 15.99}, {"who": "chuy", "start": 16.07, "end": 16.15}, {"who": "chuy", "start": 16.23, "end": 16.95}, {"who": "chuy", "start": 17.27, "end": 17.35}, {"who": "chuy", "start": 17.43, "end": 17.67}, {"who": "chuy", "start": 17.71, "end": 17.75}, {"who": "chuy", "start": 17.83, "end": 18.15}, {"who": "chuy", "start": 18.19, "end": 18.23}, {"who": "chuy", "start": 18.27, "end": 18.31}, {"who": "chuy", "start": 18.35, "end": 18.47}, {"who": "chuy", "start": 18.55, "end": 18.87}, {"who": "chuy", "start": 18.95, "end": 19.03}, {"who": "chuy", "start": 19.11, "end": 19.19}, {"who": "chuy", "start": 19.27, "end": 19.75}, {"who": "chuy", "start": 19.83, "end": 19.91}, {"who": "chuy", "start": 19.99, "end": 20.47}, {"who": "chuy", "start": 20.497, "end": 20.523}, {"who": "chuy", "start": 20.55, "end": 20.95}, {"who": "chuy", "start": 21.35, "end": 21.67}, {"who": "chuy", "start": 21.79, "end": 21.91}, {"who": "chuy", "start": 21.95, "end": 21.99}, {"who": "chuy", "start": 22.07, "end": 22.23}, {"who": "chuy", "start": 22.31, "end": 22.39}, {"who": "chuy", "start": 22.47, "end": 23.35}, {"who": "chuy", "start": 23.63, "end": 23.83}, {"who": "chuy", "start": 23.91, "end": 24.45}, {"who": "lalo", "start": 24.86, "end": 25.1}, {"who": "chuy", "start": 25.64, "end": 25.72}, {"who": "chuy", "start": 25.76, "end": 25.8}, {"who": "chuy", "start": 25.88, "end": 26.2}, {"who": "chuy", "start": 26.28, "end": 26.52}, {"who": "chuy", "start": 26.6, "end": 26.68}, {"who": "chuy", "start": 26.72, "end": 26.92}, {"who": "chuy", "start": 26.96, "end": 27.24}, {"who": "chuy", "start": 27.32, "end": 27.48}, {"who": "chuy", "start": 27.52, "end": 27.56}, {"who": "chuy", "start": 27.64, "end": 27.68}, {"who": "chuy", "start": 27.72, "end": 27.8}, {"who": "chuy", "start": 27.88, "end": 28.32}, {"who": "chuy", "start": 28.68, "end": 28.76}, {"who": "chuy", "start": 28.84, "end": 29.16}, {"who": "chuy", "start": 29.24, "end": 29.32}, {"who": "chuy", "start": 29.36, "end": 29.92}, {"who": "chuy", "start": 30.32, "end": 30.36}, {"who": "chuy", "start": 30.44, "end": 30.6}, {"who": "chuy", "start": 30.68, "end": 31.02}, {"who": "chuy", "start": 31.24, "end": 31.48}, {"who": "chuy", "start": 31.56, "end": 31.64}, {"who": "chuy", "start": 31.68, "end": 32.04}, {"who": "lalo", "start": 32.45, "end": 32.97}, {"who": "lalo", "start": 33.357, "end": 33.41}, {"who": "lalo", "start": 33.49, "end": 33.57}, {"who": "lalo", "start": 33.65, "end": 33.81}, {"who": "lalo", "start": 33.89, "end": 34.05}, {"who": "lalo", "start": 34.09, "end": 34.13}, {"who": "lalo", "start": 34.17, "end": 34.77}, {"who": "chuy", "start": 35.31, "end": 35.79}, {"who": "chuy", "start": 35.87, "end": 36.43}, {"who": "chuy", "start": 36.59, "end": 36.79}, {"who": "chuy", "start": 37.15, "end": 37.23}, {"who": "chuy", "start": 37.27, "end": 38.19}, {"who": "chuy", "start": 38.27, "end": 38.35}, {"who": "chuy", "start": 38.43, "end": 38.59}, {"who": "chuy", "start": 38.67, "end": 38.75}, {"who": "chuy", "start": 38.79, "end": 38.83}, {"who": "chuy", "start": 38.91, "end": 39.23}, {"who": "chuy", "start": 39.27, "end": 39.79}, {"who": "chuy", "start": 39.83, "end": 39.87}, {"who": "chuy", "start": 39.95, "end": 40.29}, {"who": "chuy", "start": 40.71, "end": 40.75}, {"who": "chuy", "start": 40.83, "end": 41.07}, {"who": "chuy", "start": 41.19, "end": 41.39}, {"who": "chuy", "start": 41.43, "end": 41.47}, {"who": "chuy", "start": 41.55, "end": 41.79}, {"who": "chuy", "start": 41.87, "end": 41.95}, {"who": "chuy", "start": 42.03, "end": 42.35}, {"who": "chuy", "start": 42.51, "end": 42.79}, {"who": "chuy", "start": 43.23, "end": 43.47}, {"who": "chuy", "start": 43.55, "end": 43.71}, {"who": "chuy", "start": 43.75, "end": 43.79}, {"who": "chuy", "start": 43.87, "end": 44.29}, {"who": "lalo", "start": 45.147, "end": 45.32}, {"who": "lalo", "start": 45.4, "end": 45.48}, {"who": "lalo", "start": 45.56, "end": 46.08}]}; const W = T.w; const END = T.total; const WORDS = T.words;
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
    nightSky(); bigMoon(830, 400, 115); foquitos(150, 120, 0); backWall();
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
