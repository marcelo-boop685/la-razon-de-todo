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

  const T = {"total": 34.571, "w": {"olvidaste": 1.889, "no": 3.667, "cabeza": 4.733, "tu": 5.622, "cerrar": 7.0, "pestana": 7.444, "cada": 8.511, "puerta": 9.667, "corte": 11.044, "escena": 11.489, "capitulo": 13.0, "ymanda": 14.111, "archivo": 14.956, "enfocarse": 15.622, "nuevo": 16.822, "por": 17.578, "parado": 18.467, "nada": 19.578, "yno": 20.452, "regresar": 21.356, "arregla": 22.6, "en": 23.489, "experimento": 24.022, "volver": 24.644, "devolvio": 25.889, "recuerdo": 26.333, "lo": 27.267, "recordar": 28.467, "haciendo": 29.667, "justo": 30.422, "cruzar": 31.133, "asi": 32.111, "proxima": 32.822, "cruces": 33.563}, "words": [{"who": "voz", "start": 0.022, "end": 0.111}, {"who": "voz", "start": 0.2, "end": 0.467}, {"who": "voz", "start": 0.511, "end": 0.556}, {"who": "voz", "start": 0.644, "end": 0.822}, {"who": "voz", "start": 0.867, "end": 0.911}, {"who": "voz", "start": 1.0, "end": 1.089}, {"who": "voz", "start": 1.133, "end": 1.533}, {"who": "voz", "start": 1.578, "end": 1.622}, {"who": "voz", "start": 1.711, "end": 1.8}, {"who": "voz", "start": 1.889, "end": 2.333}, {"who": "voz", "start": 2.378, "end": 2.422}, {"who": "voz", "start": 2.511, "end": 2.6}, {"who": "voz", "start": 2.733, "end": 3.211}, {"who": "voz", "start": 3.667, "end": 3.756}, {"who": "voz", "start": 3.844, "end": 4.111}, {"who": "voz", "start": 4.2, "end": 4.467}, {"who": "voz", "start": 4.556, "end": 4.644}, {"who": "voz", "start": 4.733, "end": 5.378}, {"who": "voz", "start": 5.622, "end": 5.711}, {"who": "voz", "start": 5.8, "end": 6.244}, {"who": "voz", "start": 6.289, "end": 6.333}, {"who": "voz", "start": 6.467, "end": 6.778}, {"who": "voz", "start": 6.822, "end": 6.867}, {"who": "voz", "start": 7.0, "end": 7.222}, {"who": "voz", "start": 7.311, "end": 7.4}, {"who": "voz", "start": 7.444, "end": 7.933}, {"who": "voz", "start": 8.511, "end": 8.644}, {"who": "voz", "start": 8.733, "end": 8.822}, {"who": "voz", "start": 8.911, "end": 9.0}, {"who": "voz", "start": 9.03, "end": 9.356}, {"who": "voz", "start": 9.489, "end": 9.622}, {"who": "voz", "start": 9.667, "end": 10.156}, {"who": "voz", "start": 10.2, "end": 10.244}, {"who": "voz", "start": 10.333, "end": 10.6}, {"who": "voz", "start": 10.659, "end": 10.778}, {"who": "voz", "start": 10.867, "end": 10.956}, {"who": "voz", "start": 11.044, "end": 11.311}, {"who": "voz", "start": 11.356, "end": 11.4}, {"who": "voz", "start": 11.489, "end": 11.911}, {"who": "voz", "start": 12.2, "end": 12.289}, {"who": "voz", "start": 12.378, "end": 12.467}, {"who": "voz", "start": 12.526, "end": 12.822}, {"who": "voz", "start": 12.867, "end": 12.911}, {"who": "voz", "start": 13.0, "end": 13.6}, {"who": "voz", "start": 13.889, "end": 13.978}, {"who": "voz", "start": 14.111, "end": 14.244}, {"who": "voz", "start": 14.289, "end": 14.333}, {"who": "voz", "start": 14.422, "end": 14.778}, {"who": "voz", "start": 14.822, "end": 14.867}, {"who": "voz", "start": 14.956, "end": 15.4}, {"who": "voz", "start": 15.489, "end": 15.578}, {"who": "voz", "start": 15.622, "end": 16.111}, {"who": "voz", "start": 16.2, "end": 16.289}, {"who": "voz", "start": 16.333, "end": 16.378}, {"who": "voz", "start": 16.467, "end": 16.733}, {"who": "voz", "start": 16.822, "end": 17.089}, {"who": "voz", "start": 17.578, "end": 17.622}, {"who": "voz", "start": 17.711, "end": 17.889}, {"who": "voz", "start": 17.978, "end": 18.067}, {"who": "voz", "start": 18.097, "end": 18.333}, {"who": "voz", "start": 18.467, "end": 18.789}, {"who": "voz", "start": 19.133, "end": 19.4}, {"who": "voz", "start": 19.444, "end": 19.489}, {"who": "voz", "start": 19.578, "end": 19.878}, {"who": "voz", "start": 20.452, "end": 20.467}, {"who": "voz", "start": 20.644, "end": 20.889}, {"who": "voz", "start": 21.356, "end": 21.978}, {"who": "voz", "start": 22.244, "end": 22.333}, {"who": "voz", "start": 22.422, "end": 22.511}, {"who": "voz", "start": 22.6, "end": 23.011}, {"who": "voz", "start": 23.489, "end": 23.578}, {"who": "voz", "start": 23.622, "end": 23.667}, {"who": "voz", "start": 24.022, "end": 24.556}, {"who": "voz", "start": 24.644, "end": 24.822}, {"who": "voz", "start": 24.911, "end": 25.0}, {"who": "voz", "start": 25.044, "end": 25.444}, {"who": "voz", "start": 25.533, "end": 25.622}, {"who": "voz", "start": 25.711, "end": 25.8}, {"who": "voz", "start": 25.889, "end": 26.186}, {"who": "voz", "start": 26.214, "end": 26.244}, {"who": "voz", "start": 26.333, "end": 26.789}, {"who": "voz", "start": 27.267, "end": 27.311}, {"who": "voz", "start": 27.4, "end": 27.489}, {"who": "voz", "start": 27.578, "end": 27.667}, {"who": "voz", "start": 27.756, "end": 28.2}, {"who": "voz", "start": 28.289, "end": 28.378}, {"who": "voz", "start": 28.467, "end": 29.0}, {"who": "voz", "start": 29.089, "end": 29.178}, {"who": "voz", "start": 29.311, "end": 29.622}, {"who": "voz", "start": 29.667, "end": 30.244}, {"who": "voz", "start": 30.422, "end": 30.689}, {"who": "voz", "start": 30.867, "end": 31.044}, {"who": "voz", "start": 31.074, "end": 31.103}, {"who": "voz", "start": 31.133, "end": 31.533}, {"who": "voz", "start": 32.111, "end": 32.289}, {"who": "voz", "start": 32.422, "end": 32.556}, {"who": "voz", "start": 32.644, "end": 32.733}, {"who": "voz", "start": 32.822, "end": 33.178}, {"who": "voz", "start": 33.267, "end": 33.356}, {"who": "voz", "start": 33.444, "end": 33.533}, {"who": "voz", "start": 33.563, "end": 33.889}, {"who": "voz", "start": 33.978, "end": 34.067}, {"who": "voz", "start": 34.111, "end": 34.511}]}; const W = T.w; const END = T.total; const WORDS = T.words;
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
