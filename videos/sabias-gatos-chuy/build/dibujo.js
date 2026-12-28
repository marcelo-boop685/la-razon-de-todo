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

  const T = __TIMES__; const W = T.w; const END = T.total; const WORDS = T.words;
  const w = (k, d) => (W[k] != null ? W[k] : d);
  const CAE = w("cae", 1.88), PARADO = w("parado", 2.12), PURA = w("pura", 3.48), SUERTE = w("suerte", 4.0), ROMPEN = w("rompen", 5.6);
  const TRAE = w("trae", 7.24), GIROS = w("giroscopio", 7.9), OIDO = w("oido", 8.8), AUNQUE = w("aunque", 9.6), CABEZA = w("cabeza", 10.2), PISO = w("piso", 11.6);
  const PRIMERO = w("primero", 12.44), TORSO = w("torso", 13.1), CADERA = w("cadera", 14.2), SINAP = w("sin", 15.0), NADA = w("nada", 16.3);
  const YSIN = w("ysin", 17.25), IGUAL = w("igual", 18.2), COLA = w("cola", 18.9), ACOMODA = w("acomoda", 19.4);
  const PERO = w("pero", 20.73), ILESO = w("ileso", 22.7), NUEVA = w("nueva", 23.5), CIENTO = w("ciento", 24.8), GATOS = w("gatos", 25.8), EDIF = w("edificios", 26.6);
  const CASI = w("casi", 27.7), VIVIERON = w("vivieron", 28.2), MAYORIA = w("mayoria", 29.5), GOLPEADA = w("golpeada", 30.4);
  const CHALE = w("chale", 31.57), PUESTO = w("puesto", 32.8), PONLE = w("ponle", 33.56), MALLA = w("malla", 33.85), TACOS = w("tacos", 34.7), MICHI = w("michi", 36.0);
  const SIGUIENTE = w("siguiente", 37.0), ANIMAL = w("animal", 37.5), COMENTA = w("comenta", 38.1), LA = w("a", 38.9), PERRO = w("perro", 39.2), LB = w("b", 39.9), TIBURON = w("tiburon", 40.4);
  const FZ0 = 1.35, SLIP = 0.35; // congelado del gancho: de FZ0 hasta "Cae"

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

  // ---------- tomas (v2: más retención) ----------
  const G = 420, Y0 = 560, YLAND = 1095, TOFF = 0.33, LANDT = T.landT, LOOP0 = T.loop0, FLOOR = 1174;
  const TLAND = SLIP + Math.sqrt(2 * (YLAND - Y0) / G), SLOWK = (TLAND - FZ0 - TOFF) / (LANDT - CAE);
  const SIGN_HOOK = FZ0 + 1.0; // letrero del gancho 1 s después del susto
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

  const SH = [
    // g1 — gancho: corte seco a la caída, zoom brusco + flash, congelado, giro en cámara lenta
    [0, (t) => {
      const frozen = t >= FZ0 && t < CAE, tt = frozen ? FZ0 : t, k = hookCat(t);
      let z, cx, cy;
      if (t < FZ0) { z = mix(1.0, 1.34, eo(0, 0.1, t)) - 0.16 * sm(0.35, 1.2, t); cx = mix(540, k.x, 0.55); cy = mix(960, k.y, 0.5); }
      else if (frozen) { const u = eo(FZ0, FZ0 + 0.2, t); z = mix(1.18, 1.5, u); cx = mix(mix(540, k.x, 0.55), k.x, u); cy = mix(mix(960, k.y, 0.5), k.y, u); }
      else { const u = sm(CAE, LANDT, t); z = mix(1.5, 1.04, u) + 0.06 * Math.max(0, punch(LANDT, t, 0.1)); cx = mix(k.x, 540, u); cy = mix(k.y, 990, u); }
      const shake = t >= LANDT && t < LANDT + 0.22 ? 11 * (1 - lin(LANDT, LANDT + 0.22, t)) : t < 0.16 ? 9 * (1 - t / 0.16) : 0;
      cam(cx, cy, z, shake);
      const relief = sm(LANDT, LANDT + 0.35, t), tr = 1 - relief;
      const lalo = laloBase(tt, Object.assign(pose(P.cover, P.idle, relief), { dx: nz(tt, 9, 1) * 9 * tr, tilt: (nz(tt, 7, 3) * 0.06 - 0.06) * tr, eyes: relief < 0.5 ? "wide" : null,
        brow: mix(-0.9, -0.3, relief), look: mix(0.7, 0.5, relief), lookY: mix(-0.5, 0.5, relief), mouth: frozen ? 0.75 : mouthOf("lalo", t) }));
      const chuy = chuyChop(tt, { mouth: frozen ? 0 : mouthOf("chuy", t) });
      puesto(tt, lalo, chuy, () => {
        shadow(k.x, FLOOR, YLAND - k.y, 0.85);
        const sq = k.land ? bounce(LANDT, t) : t > CAE ? -0.3 * sm(LANDT - 0.25, LANDT, t) : 0;
        cat(k.x, k.y, 0.85, { a1: k.a1, a2: k.a2, legs: k.legs, sq: sq, wide: !k.land, walk: k.te < SLIP ? t * 1.6 : 0 });
        dust(k.x, FLOOR, LANDT, t, 1);
      });
      if (frozen) { screen(); c.fillStyle = RG(540, 960, 260, 1100, ["rgba(0,0,0,0)", "rgba(0,0,0,0.6)"]); c.fillRect(0, 0, WD, HT); c.save(); c.globalAlpha = 0.25; c.strokeStyle = "#fff"; c.lineWidth = 16; c.strokeRect(8, 8, WD - 16, HT - 16); c.restore(); }
      flash(0, t, 0.7); flash(FZ0, t); flash(LANDT, t, 0.35);
      sign([["¿CAERÁ DE ", "#fff"], ["PIE", GOLD], ["?", "#fff"]], SIGN_HOOK, t);
    }],
    // c2 — choque: push-in lento 100 → 108 %, Chuy pica con ritmo, vapor, parpadeos
    [PURA - 0.15, (t) => {
      const t0 = PURA - 0.15, t1 = TRAE - 0.15;
      cam(540 + sideBy(t), 990, mix(1.0, 1.08, sm(t0, t1, t)));
      const sh = eo(PURA, PURA + 0.22, t) * (1 - eo(PURA + 1.0, PURA + 1.3, t));
      const lalo = laloBase(t, Object.assign(pose(P.idle, P.shrug, sh), { y: 1010 - sh * 22, brow: sh > 0.5 ? -0.5 : 0.1, look: sh > 0.5 ? -0.2 : 0.5, tilt: sh * 0.1 + Math.sin(t * 1.7) * 0.03, mouth: mouthOf("lalo", t) }));
      puesto(t, lalo, chuyChop(t), () => { shadow(545, FLOOR, 0, 0.85); cat(545, YLAND, 0.85, { legs: 1, tw: Math.sin(t * 2), sq: 0.03 * Math.sin(t * 2.6) }); });
      const strike = lin(SUERTE, SUERTE + 0.15, t);
      if (t < ROMPEN - 0.05) { sign([["SUERTE ", "#fff"], ["X", "#ff4d4d"]], PURA + 0.1, t); if (strike > 0) { screen(); c.save(); c.translate(540, 470); c.rotate(-0.02); LN(-190, 4, -190 + 300 * strike, -2, 14, "#ff3b3b"); c.restore(); } }
      else sign([["CASI ", GOLD], ["SIEMPRE", "#fff"]], ROMPEN - 0.05, t);
    }],
    // s3 — sensor: el giro tiene inercia (se pasa y regresa) y la burbuja se va en contra del giro
    [TRAE - 0.15, (t) => {
      const z = eo(TRAE - 0.15, TRAE + 0.1, t); screen(); c.fillStyle = LG(0, 0, 0, HT, ["#24164a", "#3d2462"]); c.fillRect(0, 0, WD, HT);
      cam(540, 960, 1 + 0.03 * sm(TRAE, PRIMERO, t)); glow(540, 900, 700, "rgba(255,190,90,0.18)", 1);
      const th = (x) => { const sway = Math.sin(x * 2.2) * 0.32 * (1 - sm(CABEZA - 0.45, CABEZA - 0.2, x)); const d = x - (CABEZA - 0.22); return sway + (d <= 0 ? 0 : PI * (1 - Math.exp(-d / 0.2) * Math.cos(d * 8))); };
      const tilt = th(t), vel = (th(t + 0.012) - th(t - 0.012)) / 0.024;
      const hx = 330, hy = 880, sc = mix(1.6, 3.1, z);
      if (Math.abs(vel) > 2.5) { c.save(); c.globalAlpha = clamp((Math.abs(vel) - 2.5) / 8, 0, 0.8); for (let i = 0; i < 3; i++) { c.beginPath(); c.arc(hx, hy, 210 + i * 26, tilt - 1.9 - i * 0.15, tilt - 0.9); stroke(9 - i * 2, "#fff"); } c.restore(); }
      catHead(hx, hy, sc / 1.08, tilt, { wide: 1 + 0.25 * clamp(Math.abs(vel) / 8, 0, 1), shut: [blink(t, 0.3), blink(t, 0.36)] });
      const ear = [36, -54], ox = hx + (Math.cos(tilt) * ear[0] - Math.sin(tilt) * ear[1]) * sc / 1.08, oy = hy + (Math.sin(tilt) * ear[0] + Math.cos(tilt) * ear[1]) * sc / 1.08;
      const ins = popk(GIROS - 0.1, t);
      if (ins > 0) {
        const ix = 790, iy = 860, r = 200;
        c.save(); c.globalAlpha = Math.min(1, ins); c.setLineDash([16, 12]); LN(ox, oy, ix - r * 0.7, iy + r * 0.2, 6, "#fff"); c.setLineDash([]); C(ox, oy, 16, GOLD, 5); c.restore();
        c.save(); c.translate(ix, iy); c.scale(ins, ins); C(0, 0, r + 12, "#fff", 0); C(0, 0, r, "#14213a", 8);
        RR(-150, -38, 300, 76, 38, "#a6e35a", 7); RR(-138, -26, 276, 18, 9, "rgba(255,255,255,0.35)", 0);
        const bx = clamp(-vel * 24, -108, 108); E(bx, 0, 34 + Math.min(10, Math.abs(vel)), 22, "#fffbe0", 5); LN(-30, -48, -30, 48, 5, INK); LN(30, -48, 30, 48, 5, INK);
        const ap = popk(PISO - 0.5, t); if (ap > 0) { c.save(); c.scale(ap, ap); const by = 70 + Math.sin(t * 6) * 8; PL([-26, by, 26, by, 26, by + 40, 48, by + 40, 0, by + 86, -48, by + 40, -26, by + 40], GOLD, 6); c.restore(); }
        c.restore();
        if (ap > 0) TX("PISO ↓", ix, iy + r + 50, 54, GOLD, { st: 12 });
      }
      sign([["OÍDO", GOLD], [" = SENSOR", "#fff"]], OIDO - 0.15, t);
    }],
    // m4 — mecánica: flechas que se dibujan y remate con snap
    [PRIMERO - 0.15, (t) => {
      const landT = NADA - 0.15, pk = Math.max(0, punch(landT, t, 0.09));
      screen(); c.fillStyle = "#15122b"; c.fillRect(0, 0, WD, HT);
      cam(540, 960, 1 + 0.07 * pk, t >= landT && t < landT + 0.2 ? 10 * (1 - lin(landT, landT + 0.2, t)) : 0);
      for (let i = 0; i < 12; i++) LN(-100, 560 + i * 90, WD + 100, 560 + i * 90, 2, "rgba(255,255,255,0.05)");
      const r1 = eio(TORSO - 0.35, TORSO + 0.35, t), r2 = eio(CADERA - 0.3, CADERA + 0.4, t);
      const y = t < landT ? mix(860, 960, Math.pow(lin(PRIMERO, landT, t), 2)) : 960, legs = mix(0.25, 1, r2);
      const sq = t >= landT ? bounce(landT, t, 0.09) : -0.25 * sm(landT - 0.3, landT, t);
      LN(160, 1100, 920, 1100, 8, "rgba(255,255,255,0.4)"); shadow(540, 1100, (960 - y) * 2.5, 1.55);
      cat(540, y, 1.55, { a1: PI * (1 - r1), a2: PI * (1 - r2), legs: legs, sq: sq, wide: true });
      dust(540, 1100, landT, t, 1.4);
      const arrow = (cx, cy, rr, a0, a1, k, al) => { if (k <= 0) return; const ae = mix(a0, a1, k); c.save(); c.globalAlpha = al; c.beginPath(); c.arc(cx, cy, rr, Math.min(a0, ae), Math.max(a0, ae)); stroke(15, GOLD);
        const ax = cx + Math.cos(ae) * rr, ay = cy + Math.sin(ae) * rr, d = a1 > a0 ? 1 : -1, tx = -Math.sin(ae) * d, ty = Math.cos(ae) * d;
        PL([ax + tx * 40, ay + ty * 40, ax + Math.cos(ae) * 24, ay + Math.sin(ae) * 24, ax - Math.cos(ae) * 24, ay - Math.sin(ae) * 24], GOLD, 5); c.restore(); };
      arrow(540 + 75, y, 150, -2.7, 0.5, eo(TORSO - 0.4, TORSO + 0.2, t), 1 - 0.55 * lin(CADERA - 0.3, CADERA, t));
      arrow(540 - 75, y, 150, -0.5, 2.7, eo(CADERA - 0.35, CADERA + 0.2, t), 1 - 0.55 * lin(NADA, NADA + 0.3, t));
      [[TORSO - 0.35, "1. TORSO"], [CADERA - 0.3, "2. CADERA"], [landT, "3. ¡PATAS!"]].forEach((s, i) => { const k = popk(s[0], t), on = t >= s[0]; c.save(); c.translate(270 + i * 270, 650); c.scale(on ? k : 1, on ? k : 1); RR(-120, -39, 240, 78, 39, on ? GOLD : "rgba(255,255,255,0.1)", 5); TX(s[1], 0, 0, 36, on ? INK : "#9890b8"); c.restore(); });
      flash(landT, t, 0.3);
      sign([["GIRO EN ", "#fff"], ["2", GOLD], [" TIEMPOS", "#fff"]], PRIMERO, t);
    }],
    // o5 — con cola vs sin cola
    [YSIN - 0.1, (t) => {
      const r1 = eio(IGUAL - 0.1, IGUAL + 0.35, t), r2 = eio(IGUAL + 0.2, IGUAL + 0.6, t), landT = IGUAL + 0.75;
      screen(); c.fillStyle = "#1a1636"; c.fillRect(0, 0, WD, HT);
      cam(540, 960, 1 + 0.04 * Math.max(0, punch(landT, t, 0.08)), t >= landT && t < landT + 0.16 ? 7 : 0);
      const wipe = eo(YSIN - 0.1, YSIN + 0.12, t); LN(540, 560, 540, 560 + 600 * wipe, 6, "#fff");
      const y = t < landT ? mix(790, 960, Math.pow(lin(YSIN, landT, t), 1.6)) : 960, legs = mix(0.25, 1, r2);
      const sq = t >= landT ? bounce(landT, t, 0.08) : 0;
      LN(60, 1090, 500, 1090, 6, "rgba(255,255,255,0.35)"); LN(580, 1090, 1020, 1090, 6, "rgba(255,255,255,0.35)");
      shadow(270, 1090, (960 - y) * 2.5, 0.95); shadow(810, 1090, (960 - y) * 2.5, 0.95);
      cat(270, y, 0.95, { a1: PI * (1 - r1), a2: PI * (1 - r2), legs: legs, sq: sq, tail: true });
      cat(810, y, 0.95, { a1: PI * (1 - r1), a2: PI * (1 - r2), legs: legs, sq: sq, tail: false });
      dust(270, 1090, landT, t, 0.9); dust(810, 1090, landT, t, 0.9);
      TX("CON COLA", 270, 660, 46, "#fff", { st: 10 }); TX("SIN COLA", 810, 660, 46, "#fff", { st: 10 });
      if (t > landT) { const k = popk(landT, t); TX("✓", 270, 760, 90 * k, "#5be37a", { st: 12 }); TX("✓", 810, 760, 90 * k, "#5be37a", { st: 12 }); }
      sign([["COLA", GOLD], [" = EXTRA", "#fff"]], COLA - 0.1, t);
    }],
    // n6 — Nueva York en dos golpes: (1) viven, (2) corte: curitas
    [PERO - 0.15, (t) => {
      const hitT = ILESO - 0.1, beat2 = t >= MAYORIA - 0.05;
      const shake = t >= hitT && t < hitT + 0.25 ? 13 * (1 - lin(hitT, hitT + 0.25, t)) : 0;
      screen(); c.fillStyle = LG(0, 0, 0, HT, ["#06181e", "#0b2a33", "#0e3440"]); c.fillRect(0, 0, WD, HT);
      cam(540 + sideBy(t) * 0.6, 960, (beat2 ? 1.05 : 1) + 0.02 * sm(PERO, CIENTO, t), shake);
      const B = [[-40, 700, 220], [180, 560, 190], [360, 760, 160], [500, 520, 220], [710, 640, 170], [870, 580, 250]];
      const dim = lin(CIENTO - 0.3, CIENTO + 0.2, t);
      c.save(); c.globalAlpha = 1 - dim * 0.75;
      B.forEach((b, i) => { RT(b[0], b[1], b[2], 1400, "#0a1f26", 4); for (let r = 0; r < 10; r++) for (let q = 0; q < 3; q++) if ((i + r + q * 2) % 3 === 0) RT(b[0] + 24 + q * (b[2] - 50) / 3, b[1] + 40 + r * 90, 30, 46, "#3f6f7a", 0); });
      if (t < CIENTO) {
        const u = lin(PERO + 0.05, hitT, t), yy = mix(560, 1040, u * u);
        shadow(620, 1092, 1040 - yy, 0.55); cat(620, yy, 0.55, { a1: PI * (1 - eio(0.3, 0.7, u)), a2: PI * (1 - eio(0.45, 0.85, u)), legs: mix(0.3, 1, u), wide: true, sq: t >= hitT ? bounce(hitT, t, 0.07) : 0 });
        dust(620, 1092, hitT, t, 0.6);
        if (t > hitT) { const k = popk(hitT, t); TX("¡AUCH!", 640, 940, 76 * k, "#ff5c5c", { st: 12 }); }
      }
      c.restore();
      const cnt = Math.round(132 * eo(CIENTO - 0.2, GATOS + 0.1, t));
      if (t > CIENTO - 0.25 && t < CASI - 0.1) { const k = popk(CIENTO - 0.25, t) * (1 + 0.05 * Math.max(0, punch(GATOS + 0.1, t, 0.06))); c.save(); c.translate(540, 840); c.scale(k, k); TX(String(cnt), 0, 0, 260, "#fff", { st: 18 }); TX("GATOS", 0, 170, 90, GOLD, { st: 14 }); c.restore(); }
      if (t > CASI - 0.15) {
        const live = eo(CASI - 0.1, VIVIERON + 0.4, t), DEAD = [7, 22, 27];
        const order = []; for (let i = 0; i < 30; i++) if (!DEAD.includes(i)) order.push(i); order.sort((a, b) => ((a * 7) % 30) - ((b * 7) % 30));
        const NB = 24, tb0 = MAYORIA + 0.05, tb1 = GOLPEADA + 0.35, tbOf = (j) => mix(tb0, tb1, j / (NB - 1));
        let nb = 0, lastTb = -9; for (let j = 0; j < NB; j++) if (t >= tbOf(j)) { nb++; lastTb = tbOf(j); }
        for (let r = 0; r < 5; r++) for (let q = 0; q < 6; q++) {
          const i = r * 6 + q, x = 150 + q * 156, y = 700 + r * 98, k = popk(CASI - 0.15 + i * 0.012, t); if (k <= 0) continue;
          const dead = DEAD.includes(i), on = !dead && live > i / 30;
          c.save(); c.translate(x, y); c.scale(k * 0.88, k * 0.88);
          if (on && !beat2) { glow(0, 0, 80, "rgba(91,227,122,0.55)", 1); C(0, 4, 50, null, 0); c.lineWidth = 7; c.strokeStyle = "#5be37a"; c.stroke(); }
          const fill = dead ? "#22363c" : on ? (beat2 ? "#b8743f" : (i % 2 ? GOLD : CO)) : "#2f4a52";
          PL([-34, -10, -26, -48, -8, -26], fill, 4); PL([34, -10, 26, -48, 8, -26], fill, 4); E(0, 4, 40, 34, fill, 5);
          if (on) { C(-14, 0, 5, INK, 0); C(14, 0, 5, INK, 0); } else if (dead) { LN(-20, -6, -8, 6, 4); LN(-8, -6, -20, 6, 4); LN(8, -6, 20, 6, 4); LN(20, -6, 8, 6, 4); }
          const j = order.indexOf(i);
          if (beat2 && j >= 0 && j < NB) { const bk = popk(tbOf(j), t); if (bk > 0) { c.save(); c.scale(bk, bk); c.rotate(-0.5); RR(-34, -11, 68, 22, 9, "#fff", 4); RT(-9, -11, 18, 22, "#ff4d4d", 0); c.restore(); } }
          c.restore();
        }
        if (beat2) { // contador de curitas (barra, sin número inventado)
          const bump = 1 + 0.07 * Math.max(0, punch(lastTb, t, 0.06)); c.save(); c.translate(540, 600); c.scale(bump * popk(tb0 - 0.05, t), bump * popk(tb0 - 0.05, t));
          RR(-300, -30, 600, 60, 30, "#0b1d22", 5); RR(-286, -18, 572 * (nb / 27), 36, 18, "#ff4d4d", 0);
          c.save(); c.translate(-340, 0); c.rotate(-0.5); RR(-34, -12, 68, 24, 10, "#fff", 5); RT(-9, -12, 18, 24, "#ff4d4d", 0); c.restore(); c.restore();
        }
      }
      screen(); c.fillStyle = RG(540, 900, 380, 1180, ["rgba(0,0,0,0)", "rgba(0,0,0,0.62)"]); c.fillRect(0, 0, WD, HT); // viñeta suave
      flash(hitT, t, 0.25); flash(MAYORIA - 0.05, t, 0.8);
      if (t < CIENTO - 0.3) sign([["CAER PARADO ", "#fff"], ["≠", "#ff5c5c"], [" ILESO", "#fff"]], PERO + 0.2, t);
      if (t >= CASI - 0.1 && t < MAYORIA - 0.1) sign([["CASI TODOS ", "#fff"], ["VIVIERON", "#5be37a"]], CASI - 0.1, t, { size: 66 });
      if (t >= MAYORIA + 0.02) sign([["PARADO ", "#fff"], ["≠", "#ff5c5c"], [" SANO", GOLD]], MAYORIA + 0.02, t, { bg: "#5a1420" });
    }],
    // p7a — plano cerrado nuevo: Lalo y el Michi; push-in rápido al gato = match-cut a la ventana
    [CHALE - 0.15, (t) => {
      const pushT = PONLE - 0.32, pu = eio(pushT, PONLE - 0.1, t);
      cam(mix(420 + sideBy(t), 545, pu), mix(950, 1050, pu), mix(mix(1.45, 1.56, sm(CHALE - 0.15, pushT, t)), 3.4, pu));
      const lalo = laloBase(t, Object.assign({}, P.cover, { eyes: "wide", brow: -0.6, look: 0.9, lookY: 0.6, dx: nz(t, 8, 2) * 3, tilt: 0.08 + Math.sin(t * 2) * 0.03 }));
      const chuy = chuyChop(t);
      puesto(t, lalo, chuy, () => { shadow(545, FLOOR, 0, 0.85); cat(545, YLAND, 0.85, { legs: 1, tw: Math.sin(t * 2), dir: -1, wide: t > PUESTO, sq: 0.03 * Math.sin(t * 2.6) }); });
      if (pu > 0) { screen(); c.save(); c.globalAlpha = pu * 0.5; for (let i = 0; i < 16; i++) { const a = i / 16 * TAU; LN(540 + Math.cos(a) * 380, 960 + Math.sin(a) * 380, 540 + Math.cos(a) * 1200, 960 + Math.sin(a) * 1200, 10, "#fff"); } c.restore(); }
    }],
    // p7b — la malla: arranca en el gato (mismo tamaño y lugar) y abre a la ventana
    [PONLE - 0.1, (t) => {
      const u = eo(PONLE - 0.1, PONLE + 0.3, t), m = eo(MALLA - 0.2, MALLA + 0.15, t);
      screen(); c.fillStyle = LG(0, 0, 0, HT, ["#3b1e12", "#6e3a1e", "#2a140c"]); c.fillRect(0, 0, WD, HT);
      cam(mix(560, 540 + sideBy(t) * 0.5, u), mix(1000, 960, u), mix(2.4, 1, u) + 0.03 * sm(MALLA, SIGUIENTE, t), t > MALLA + 0.12 && t < MALLA + 0.35 ? 8 : 0);
      glow(540, 820, 650, "rgba(255,200,110,0.4)", 1);
      RR(140, 560, 800, 620, 24, "#4a2616", 12); c.save(); c.beginPath(); c.roundRect(170, 590, 740, 560, 14); c.clip();
      c.fillStyle = LG(0, 590, 0, 1150, ["#f7c87a", "#e19a4e"]); c.fillRect(170, 590, 740, 560);
      c.save(); c.globalAlpha = 0.35; E(560, 1072, 230, 26, "#5a1a10", 0); c.restore();
      RR(300, 1010, 480, 120, 50, "#b13a3a", 6); catSleep(560, 990, 1.25, t);
      const my = mix(590 - 580, 590, m);
      c.save(); c.translate(0, my - 590); for (let i = 0; i <= 26; i++) { LN(170 + i * 30, 590, 170 + i * 30 - 300, 1150, 4, "#c7ced6"); LN(170 + i * 30 - 300, 590, 170 + i * 30, 1150, 4, "#c7ced6"); } RT(170, 586, 740, 12, "#9aa4ad", 4); c.restore();
      c.restore(); RR(170, 590, 740, 560, 14, null, 8);
      sign([["MALLA", GOLD], [" > SUERTE", "#fff"]], MALLA + 0.25, t);
    }],
    // f8 — cierre A / B con peek expresivo del Michi
    [SIGUIENTE - 0.1, (t) => {
      cam(540, 1000, 1.12 + 0.04 * sm(SIGUIENTE - 0.1, LOOP0, t));
      puesto(t, laloBase(t, { look: 0, lookY: 0.2 }), Object.assign(chuyChop(t), { aR: [0.25, 0.08], knife: null, look: 0, lookY: 0.2 }), null);
      screen(); c.fillStyle = "rgba(10,8,28,0.72)"; c.fillRect(0, 0, WD, HT);
      sign([["¿SIGUIENTE ", "#fff"], ["ANIMAL", GOLD], ["?", "#fff"]], SIGUIENTE - 0.05, t);
      const card = (y, t0, label, letter, col, draw) => { const k = popk(t0, t); if (k <= 0) return; c.save(); c.translate(540, y); c.scale(k, k);
        c.save(); c.shadowColor = "rgba(0,0,0,0.5)"; c.shadowBlur = 30; c.shadowOffsetY = 12; RR(-380, -110, 760, 220, 40, "#fffaf0", 9); c.restore(); RR(-380, -110, 760, 220, 40, null, 9);
        C(-270, 0, 70, col, 7); TX(letter, -270, 4, 90, "#fff", { st: 10 }); TX(label, 40, 4, 84, INK); draw(); c.restore(); };
      card(720, LA - 0.05, "PERRO", "A", "#2f7de1", () => dogFace(290, 0, 0.95));
      card(990, LB - 0.05, "TIBURÓN", "B", "#e1442f", () => sharkFin(290, 0, 0.95));
      // peek: entra desde el borde izquierdo con rebote, orejas que tiemblan, mira A, luego B, luego a cámara
      const pu = backOut(lin(COMENTA - 0.25, COMENTA + 0.2, t)), px = mix(-150, 125, pu), py = 1400 + Math.sin(t * 3) * 4;
      if (pu > 0) {
        const lookA = sm(LA - 0.1, LA + 0.1, t), lookB = sm(LB - 0.1, LB + 0.1, t), toCam = sm(TIBURON + 0.5, TIBURON + 0.8, t);
        const lx = mix(mix(1, 0.7, lookB), 0, toCam), ly = mix(mix(-1, -0.4, lookB), 0, toCam);
        const tw = Math.max(0, punch(LA - 0.05, t, 0.1, 40)) + Math.max(0, punch(LB - 0.05, t, 0.1, 40));
        c.save(); c.translate(px - 120, py + 70); c.rotate(-0.35); E(0, 0, 150, 62, CO, 6); [-60, -20, 20].forEach((sx) => LN(sx, -56, sx + 8, -30, 9, CD)); c.restore();
        E(px + 30, py + 80, 28, 19, CB, 5); E(px + 96, py + 66, 28, 19, CB, 5);
        catHead(px, py, 1.3, 0.42 - 0.12 * toCam, { lx: lx, ly: ly, wide: 1 + 0.25 * (lookA - lookB * 0.5), twitch: tw, shut: [blink(t, 1.1), blink(t, 1.16) || (toCam > 0.9 && t < TIBURON + 1.05)] });
      }
    }],
    // loop — corte seco al puesto: el Michi camina en la lámina hacia donde se resbala en 00:00
    [LOOP0, (t) => {
      const u = lin(LOOP0, END, t);
      cam(540, 960, 1.0);
      puesto(t, laloBase(t, { look: 0.3, lookY: -0.6 }), chuyChop(t), () => cat(mix(372, 452, u), Y0, 0.85, { legs: 0.95, walk: t * 1.6, a1: -0.25 * sm(0.6, 1, u), a2: -0.1 * sm(0.6, 1, u) }));
    }],
  ];
  function hookCat(t) {
    const te = hookTe(t), x = Math.min(545, 440 + te * 75);
    if (te < SLIP) return { x, y: Y0, a1: mix(-0.25, -0.55, te / SLIP), a2: mix(-0.1, -0.3, te / SLIP), legs: 0.8, te };
    const u = te - SLIP, y = Math.min(YLAND, Y0 + 0.5 * G * u * u), fall = mix(-0.55, PI, eo(SLIP, SLIP + 0.6, te));
    const r1 = t < CAE ? 0 : eio(CAE + 0.02, CAE + 0.45, t), r2 = t < CAE ? 0 : eio(CAE + 0.28, LANDT - 0.06, t);
    return { x, y, a1: fall * (1 - r1), a2: fall * (1 - r2), legs: t < CAE ? 0.3 : mix(0.3, 1, r2), land: t >= LANDT, te };
  }
  function hookTe(t) { if (t < FZ0) return t + TOFF; if (t < CAE) return FZ0 + TOFF; return Math.min(TLAND, FZ0 + TOFF + (t - CAE) * SLOWK); }

  function draw(t) {
    TT = t; c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, WD, HT);
    let i = 0; while (i + 1 < SH.length && t >= SH[i + 1][0]) i++;
    c.save(); SH[i][1](t, t - SH[i][0]); c.restore();
    // corte seco: destello de 2 cuadros en los cortes duros (no en el match-cut ni en el loop)
    screen(); const ct = t - SH[i][0]; if (i > 0 && i !== 7 && i !== SH.length - 1 && ct < 0.034) { c.fillStyle = "rgba(255,255,255,0.4)"; c.fillRect(0, 0, WD, HT); }
  }
  let last = -1; const render = (t) => { if (Math.abs(t - last) < 1e-6) return; last = t; draw(t); };
  window.__drawAt = render; render(0);
  window.addEventListener("hf-seek", (e) => render((e.detail && e.detail.time) || 0));
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { last = -1; render(window.__lastT || 0); });
})();
