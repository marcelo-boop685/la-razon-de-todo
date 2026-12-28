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
  const blink = (t, ph) => ((t + ph) % 3.7) < 0.1;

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
    c.save(); c.globalAlpha = 0.35; for (let i = 0; i < 3; i++) { c.beginPath(); for (let k = 0; k < 12; k++) { const yy = 1140 - k * 14, xx = 95 + i * 34 + Math.sin(t * 3 + k * 0.6 + i) * 10; k ? c.lineTo(xx, yy) : c.moveTo(xx, yy); } stroke(6, "#fff"); } c.restore();
  }

  // ---------- personajes ----------
  const SK = { chuy: "#c98a5a", lalo: "#e3ab7c" };
  function arm(sx, sy, a1, a2, sleeve, skin, lw) {
    const ex = sx + Math.sin(a1) * 105, ey = sy + Math.cos(a1) * 105, hx = ex + Math.sin(a2) * 100, hy = ey + Math.cos(a2) * 100;
    LN(sx, sy, ex, ey, lw + 10, INK); LN(ex, ey, hx, hy, lw + 8, INK); LN(sx, sy, ex, ey, lw, sleeve); LN(ex, ey, hx, hy, lw - 4, skin);
    C(hx, hy, 23, skin, 5); return [hx, hy];
  }
  function person(o) {
    const who = o.who, x = o.x, y = o.y + (o.bob || 0), skin = SK[who];
    const shirt = who === "chuy" ? "#2d5fa3" : "#f2b705";
    // torso
    c.beginPath(); c.moveTo(x - 120, y + 360); c.lineTo(x - 125, y + 40); c.quadraticCurveTo(x - 120, y - 10, x - 60, y - 14); c.lineTo(x + 60, y - 14); c.quadraticCurveTo(x + 120, y - 10, x + 125, y + 40); c.lineTo(x + 120, y + 360); c.closePath(); fs(shirt, 6);
    if (who === "chuy") { RR(x - 85, y + 40, 170, 330, 26, "#f7f5ef", 5); LN(x - 60, y + 42, x - 30, y - 10, 6, "#f7f5ef"); LN(x + 60, y + 42, x + 30, y - 10, 6, "#f7f5ef"); RR(x - 40, y + 120, 80, 50, 10, "#e9e4d8", 4); }
    else { RT(x - 123, y + 120, 246, 22, "#e0533d", 0); C(x, y + 70, 26, "#e0533d", 4); }
    // brazos (ángulos absolutos: 0 = abajo, + = derecha de pantalla)
    const aL = o.aL || [-0.25, -0.08], aR = o.aR || [0.25, 0.08];
    const hL = arm(x - 112, y + 16, aL[0], aL[1], shirt, skin, 40), hR = arm(x + 112, y + 16, aR[0], aR[1], shirt, skin, 40);
    if (o.knife != null) { // cuchillo en la mano derecha de pantalla (0 = hoja hacia abajo)
      c.save(); c.translate(hR[0], hR[1]); c.rotate(o.knife); RR(-8, -14, 16, 50, 6, "#3a2516", 4); PL([-10, 30, 10, 30, 12, 110, -14, 100], "#dfe5ea", 5); c.restore();
    }
    // cuello y cabeza
    RT(x - 26, y - 40, 52, 40, skin, 5);
    c.save(); c.translate(x, y - 120); c.rotate(o.tilt || 0);
    C(-92, 6, 22, skin, 5); C(92, 6, 22, skin, 5); C(0, 0, 95, skin, 6);
    const ey = -8, ex = who === "lalo" ? 36 : 34, er = who === "lalo" ? 25 : 19, px = o.look || 0, py = o.lookY || 0;
    const shut = o.eyes === "closed" || blink(TT, who === "lalo" ? 0.7 : 2.1);
    const wide = o.eyes === "wide" ? 1.3 : 1;
    [-ex, ex].forEach((xx) => { if (shut) LN(xx - er, ey, xx + er, ey, 6); else { E(xx, ey, er * wide, er * 1.12 * wide, "#fff", 5); C(xx + px * 8, ey + py * 8 + 2, er * 0.45, INK, 0); C(xx + px * 8 + 4, ey + py * 8 - 3, er * 0.15, "#fff", 0); } });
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
  }
  // poses (ángulos absolutos)
  const P = {
    idle: { aL: [-0.25, -0.08], aR: [0.25, 0.08] },
    alarm: { aL: [-2.6, -2.9], aR: [2.6, 2.9] },
    shrug: { aL: [-1.25, -2.5], aR: [1.25, 2.5] },
    head: { aL: [-2.5, 2.2], aR: [2.5, -2.2] },
    point: { aL: [-0.25, -0.08], aR: [2.25, 2.45] },
    cross: { aL: [-0.35, 1.45], aR: [0.35, -1.45] },
  };
  const pose = (a, b, u) => ({ aL: [mix(a.aL[0], b.aL[0], u), mix(a.aL[1], b.aL[1], u)], aR: [mix(a.aR[0], b.aR[0], u), mix(a.aR[1], b.aR[1], u)] });
  function chuyChop(t, extra) {
    const ch = Math.sin(t * 14), fore = -1.3 + 0.25 * ch;
    return Object.assign({ who: "chuy", x: 790, y: 1010, aL: [-0.25, -0.08], aR: [0.6, fore], knife: 0.15 * ch, mouth: mouthOf("chuy", t), look: 0.5, lookY: 0.8, brow: 0.3, bob: Math.abs(ch) * 2 }, extra || {});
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
    catLeg(-55, 22, -0.15 + (1 - legs) * 0.8, L, k); catLeg(-28, 26, 0.1 + (1 - legs) * 0.8, L, k);
    E(-35, 4, 62, 46, CO, 6); [-62, -40, -18].forEach((sx) => LN(sx, -38, sx + 8, -10, 9, CD));
    c.restore();
    // mitad de adelante
    c.save(); c.rotate(a1);
    catLeg(30, 26, -0.1 - (1 - legs) * 0.8, L, k); catLeg(56, 22, 0.15 - (1 - legs) * 0.8, L, k);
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

  // ---------- tomas ----------
  // Gancho: cálculo de la caída del Michi en el "tiempo de escena" te
  const G = 580, Y0 = 560, YLAND = 1095, TLAND = SLIP + Math.sqrt(2 * (YLAND - Y0) / G);
  function hookTe(t) { if (t < FZ0) return t; if (t < CAE) return FZ0; return Math.min(TLAND + 2, FZ0 + (t - CAE) * 0.62); }
  function hookCat(te) {
    if (te < SLIP) return { x: 440 + te * 90, y: Y0, a1: 0, a2: 0, legs: 1 };
    const u = te - SLIP, y = Math.min(YLAND, Y0 + 0.5 * G * u * u), x = 440 + SLIP * 90 + u * 60;
    const fall = eo(SLIP, SLIP + 0.5, te) * PI; // se voltea de cabeza
    const r1 = eio(FZ0 + 0.03, FZ0 + 0.17, te), r2 = eio(FZ0 + 0.14, FZ0 + 0.3, te); // giro en 2 tiempos tras descongelar
    return { x: Math.min(x, 545), y: y, a1: fall * (1 - r1), a2: fall * (1 - r2), legs: te > FZ0 ? mix(0.2, 1, r2) : 0.35, land: te >= TLAND };
  }
  const SH = [
    // g1 — gancho
    [0, (t) => {
      const te = hookTe(t), frozen = t >= FZ0 && t < CAE, k = hookCat(te), landT = CAE + (TLAND - FZ0) / 0.62;
      const zf = frozen ? eo(FZ0, FZ0 + 0.25, t) : t >= CAE ? 1 - eo(CAE, CAE + 0.35, t) : 0;
      const shake = t > landT && t < landT + 0.25 ? 9 : 0;
      cam(mix(540, k.x + 30, zf), mix(940, k.y, zf), mix(1.0, 1.4, zf), shake);
      const la = te < 0.12 ? P.idle : pose(P.idle, P.alarm, eo(0.12, 0.4, te));
      const lalo = laloBase(te, Object.assign({}, t > landT ? pose(P.alarm, P.head, 0.6) : la, { eyes: "wide", brow: -0.8, look: 0.4, lookY: te < 1 ? -1 : 0.3, mouth: frozen ? 0.8 : mouthOf("lalo", t) }));
      const chuy = chuyChop(frozen ? FZ0 : t, { mouth: frozen ? 0 : mouthOf("chuy", t) });
      puesto(frozen ? FZ0 : t, lalo, chuy, () => {
        const sq = k.land ? Math.max(0, 1 - (t - landT) / 0.25) * Math.sin(lin(landT, landT + 0.25, t) * PI) : 0;
        cat(k.x, k.y, 0.85, { a1: k.a1, a2: k.a2, legs: k.legs, sq: sq * 1.2, wide: te > SLIP && !k.land });
        if (k.land && t < landT + 0.35) { c.save(); c.globalAlpha = 1 - lin(landT, landT + 0.35, t); for (let i = -2; i <= 2; i++) LN(k.x + i * 40, 1180, k.x + i * 70, 1160 - Math.abs(i) * 6, 6, "#fff"); c.restore(); }
      });
      if (frozen) { screen(); c.fillStyle = RG(540, 960, 300, 1100, ["rgba(0,0,0,0)", "rgba(0,0,0,0.55)"]); c.fillRect(0, 0, WD, HT); c.save(); c.globalAlpha = 1 - lin(FZ0, FZ0 + 0.12, t); c.fillStyle = "#fff"; c.fillRect(0, 0, WD, HT); c.restore(); }
      sign([["¿CAERÁ DE ", "#fff"], ["PIE", GOLD], ["?", "#fff"]], FZ0, t < CAE + 0.6 ? t : -1);
    }],
    // c2 — choque
    [PURA - 0.15, (t) => {
      cam(540, 1000, 1.12);
      const sh = eo(PURA, PURA + 0.25, t) * (1 - eo(PURA + 1.0, PURA + 1.3, t));
      const lalo = laloBase(t, Object.assign(pose(P.idle, P.shrug, sh), { y: 1010 - sh * 18, brow: sh > 0.5 ? -0.5 : 0, look: 0.5 }));
      puesto(t, lalo, chuyChop(t), () => cat(545, YLAND, 0.85, { legs: 1, tw: Math.sin(t * 2) }));
      const strike = lin(SUERTE, SUERTE + 0.15, t);
      if (t < ROMPEN - 0.05) { sign([["SUERTE ", "#fff"], ["X", "#ff4d4d"]], PURA + 0.1, t); if (strike > 0) { screen(); c.save(); c.translate(540, 470); c.rotate(-0.02); LN(-190, 4, -190 + 300 * strike, -2, 14, "#ff3b3b"); c.restore(); } }
      else sign([["CASI ", GOLD], ["SIEMPRE", "#fff"]], ROMPEN - 0.05, t);
    }],
    // s3 — sensor en el oído
    [TRAE - 0.15, (t) => {
      const z = eo(TRAE - 0.15, TRAE + 0.15, t); screen(); c.fillStyle = LG(0, 0, 0, HT, ["#24164a", "#3d2462"]); c.fillRect(0, 0, WD, HT);
      glow(540, 900, 700, "rgba(255,190,90,0.18)", 1);
      const flip = eio(CABEZA - 0.2, CABEZA + 0.45, t), tilt = Math.sin(t * 2.2) * 0.35 * (1 - flip) + flip * PI;
      const hx = 340, hy = 880; c.save(); c.translate(hx, hy); c.scale(mix(1.6, 3.2, z), mix(1.6, 3.2, z)); c.rotate(tilt);
      PL([-44, -22, -36, -78, -6, -40], CO, 3); PL([44, -22, 36, -78, 6, -40], CO, 3); PL([-36, -30, -31, -62, -14, -38], "#ff9fb0", 0); E(0, 0, 54, 46, CO, 3); LN(-10, -44, -6, -26, 4, CD); LN(10, -44, 6, -26, 4, CD);
      E(-20, -2, 12, 15, "#c7f464", 2); E(20, -2, 12, 15, "#c7f464", 2); E(-20, -1, 4, 11, INK, 0); E(20, -1, 4, 11, INK, 0); PL([-7, 14, 7, 14, 0, 22], "#ff7f9a", 2);
      const ear = [36, -52]; c.restore();
      // punto del oído en pantalla
      const sc = mix(1.6, 3.2, z), ox = hx + (Math.cos(tilt) * ear[0] - Math.sin(tilt) * ear[1]) * sc, oy = hy + (Math.sin(tilt) * ear[0] + Math.cos(tilt) * ear[1]) * sc;
      const ins = popk(GIROS - 0.1, t);
      if (ins > 0) {
        const ix = 790, iy = 860, r = 200;
        c.save(); c.globalAlpha = Math.min(1, ins); c.setLineDash([16, 12]); LN(ox, oy, ix - r * 0.7, iy + r * 0.2, 6, "#fff"); c.setLineDash([]); C(ox, oy, 16, GOLD, 5); c.restore();
        c.save(); c.translate(ix, iy); c.scale(ins, ins); C(0, 0, r + 12, "#fff", 0); C(0, 0, r, "#14213a", 8);
        // nivel de burbuja: siempre horizontal respecto al piso
        RR(-150, -38, 300, 76, 38, "#a6e35a", 7); RR(-138, -26, 276, 18, 9, "rgba(255,255,255,0.35)", 0);
        const bx = Math.sin(t * 2.2) * 6 * (1 - flip); E(bx, 0, 34, 22, "#fffbe0", 5); LN(-30, -48, -30, 48, 5, INK); LN(30, -48, 30, 48, 5, INK);
        const ap = popk(PISO - 0.5, t); if (ap > 0) { c.save(); c.scale(ap, ap); const by = 70 + Math.sin(t * 6) * 8; PL([-26, by, 26, by, 26, by + 40, 48, by + 40, 0, by + 86, -48, by + 40, -26, by + 40], GOLD, 6); c.restore(); }
        c.restore();
        if (ap > 0) TX("PISO ↓", ix, iy + r + 50, 54, GOLD, { st: 12 });
      }
      sign([["OÍDO", GOLD], [" = SENSOR", "#fff"]], OIDO - 0.15, t);
    }],
    // m4 — giro en 2 tiempos
    [PRIMERO - 0.15, (t) => {
      screen(); c.fillStyle = "#15122b"; c.fillRect(0, 0, WD, HT); for (let i = 0; i < 12; i++) LN(0, 560 + i * 90, WD, 560 + i * 90, 2, "rgba(255,255,255,0.05)");
      const r1 = eio(TORSO - 0.35, TORSO + 0.35, t), r2 = eio(CADERA - 0.3, CADERA + 0.4, t), landT = NADA - 0.15;
      const y = t < landT ? mix(860, 960, lin(PRIMERO, landT, t)) : 960, legs = mix(0.25, 1, r2);
      const sq = t > landT ? Math.max(0, 1 - (t - landT) / 0.3) * Math.sin(lin(landT, landT + 0.3, t) * PI) : 0;
      LN(160, 1100, 920, 1100, 8, "rgba(255,255,255,0.4)");
      cat(540, y, 1.55, { a1: PI * (1 - r1), a2: PI * (1 - r2), legs: legs, sq: sq, wide: true });
      // flechas curvas amarillas
      const arc = (cx, cy, rr, a0, a1, k) => { if (k <= 0) return; c.beginPath(); c.arc(cx, cy, rr, a0, mix(a0, a1, k)); stroke(14, GOLD); const ae = mix(a0, a1, k); const ax = cx + Math.cos(ae) * rr, ay = cy + Math.sin(ae) * rr; C(ax, ay, 14, GOLD, 0); };
      arc(540 + 70, y, 150, -2.6, 0.6, lin(TORSO - 0.35, TORSO + 0.25, t) * (1 - lin(CADERA, CADERA + 0.3, t) * 0.6));
      arc(540 - 70, y, 150, -0.5, 2.7, lin(CADERA - 0.3, CADERA + 0.3, t) * (1 - lin(NADA, NADA + 0.4, t) * 0.6));
      // pasos 1-2-3
      const step = t < TORSO - 0.35 ? 0 : t < CADERA - 0.3 ? 1 : t < landT ? 2 : 3;
      ["CABEZA", "TORSO", "CADERA", "¡PATAS!"].forEach((s, i) => { if (i === 0) return; const on = step >= i; RR(150 + (i - 1) * 270, 610, 240, 78, 39, on ? GOLD : "rgba(255,255,255,0.1)", 5); TX(i + ". " + s, 270 + (i - 1) * 270, 650, 36, on ? INK : "#9890b8"); });
      if (t > landT && t < landT + 0.4) { c.save(); c.globalAlpha = 1 - lin(landT, landT + 0.4, t); for (let i = -2; i <= 2; i++) LN(540 + i * 60, 1104, 540 + i * 100, 1080, 7, "#fff"); c.restore(); }
      sign([["GIRO EN ", "#fff"], ["2", GOLD], [" TIEMPOS", "#fff"]], PRIMERO, t);
    }],
    // o5 — con cola vs sin cola
    [YSIN - 0.1, (t) => {
      screen(); c.fillStyle = "#1a1636"; c.fillRect(0, 0, WD, HT);
      const wipe = eo(YSIN - 0.1, YSIN + 0.15, t); LN(540, 560, 540, 560 + 600 * wipe, 6, "#fff");
      const r1 = eio(IGUAL - 0.1, IGUAL + 0.35, t), r2 = eio(IGUAL + 0.2, IGUAL + 0.6, t), landT = IGUAL + 0.75;
      const y = t < landT ? mix(790, 960, lin(YSIN, landT, t)) : 960, legs = mix(0.25, 1, r2);
      const sq = t > landT ? Math.max(0, 1 - (t - landT) / 0.3) * Math.sin(lin(landT, landT + 0.3, t) * PI) : 0;
      LN(60, 1090, 500, 1090, 6, "rgba(255,255,255,0.35)"); LN(580, 1090, 1020, 1090, 6, "rgba(255,255,255,0.35)");
      cat(270, y, 0.95, { a1: PI * (1 - r1), a2: PI * (1 - r2), legs: legs, sq: sq, tail: true });
      cat(810, y, 0.95, { a1: PI * (1 - r1), a2: PI * (1 - r2), legs: legs, sq: sq, tail: false });
      TX("CON COLA", 270, 660, 46, "#fff", { st: 10 }); TX("SIN COLA", 810, 660, 46, "#fff", { st: 10 });
      if (t > landT) { const k = popk(landT, t); c.save(); c.globalAlpha = Math.min(1, k); TX("✓", 270, 760, 90 * k, "#5be37a", { st: 12 }); TX("✓", 810, 760, 90 * k, "#5be37a", { st: 12 }); c.restore(); }
      sign([["COLA", GOLD], [" = EXTRA", "#fff"]], COLA - 0.1, t);
    }],
    // n6 — Nueva York
    [PERO - 0.15, (t) => {
      screen(); c.fillStyle = LG(0, 0, 0, HT, ["#06181e", "#0b2a33", "#0e3440"]); c.fillRect(0, 0, WD, HT);
      const B = [[0, 700, 200], [180, 560, 190], [360, 760, 160], [500, 520, 220], [710, 640, 170], [870, 580, 230]];
      const dim = lin(CIENTO - 0.3, CIENTO + 0.2, t);
      c.save(); c.globalAlpha = 1 - dim * 0.75;
      B.forEach((b, i) => { RT(b[0], b[1], b[2], 1400, "#0a1f26", 4); for (let r = 0; r < 10; r++) for (let q = 0; q < 3; q++) if ((i + r + q * 2) % 3 === 0) RT(b[0] + 24 + q * (b[2] - 50) / 3, b[1] + 40 + r * 90, 30, 46, "#3f6f7a", 0); });
      // gatito silueta que cae y se lastima
      if (t < CIENTO) { const u = lin(PERO + 0.1, ILESO - 0.1, t); const yy = mix(620, 1100, u * u); cat(620, yy, 0.55, { a1: PI * (1 - eio(0.3, 0.7, u)), a2: PI * (1 - eio(0.45, 0.85, u)), legs: mix(0.3, 1, u), wide: true });
        if (t > ILESO - 0.1) { const k = popk(ILESO - 0.1, t); TX("¡AUCH!", 640, 960, 70 * k, "#ff5c5c", { st: 12 }); } }
      c.restore();
      // contador 0 → 132
      const cnt = Math.round(132 * eo(CIENTO - 0.2, GATOS + 0.1, t));
      if (t > CIENTO - 0.25 && t < CASI - 0.1) { const k = popk(CIENTO - 0.25, t); c.save(); c.translate(540, 840); c.scale(k, k); TX(String(cnt), 0, 0, 260, "#fff", { st: 18 }); TX("GATOS", 0, 170, 90, GOLD, { st: 14 }); c.restore(); }
      // bloques de siluetas: 6 x 5 = 30 (cada uno representa a varios gatos)
      if (t > CASI - 0.15) {
        const live = eo(CASI - 0.1, VIVIERON + 0.4, t), band = eo(MAYORIA - 0.1, GOLPEADA + 0.3, t);
        for (let r = 0; r < 5; r++) for (let q = 0; q < 6; q++) {
          const i = r * 6 + q, x = 150 + q * 156, y = 640 + r * 112, k = popk(CASI - 0.15 + i * 0.012, t); if (k <= 0) continue;
          const dead = i === 7 || i === 22 || i === 27, on = !dead && live > i / 30;
          c.save(); c.translate(x, y); c.scale(k * 0.95, k * 0.95);
          PL([-34, -10, -26, -48, -8, -26], on ? CO : "#2f4a52", 4); PL([34, -10, 26, -48, 8, -26], on ? CO : "#2f4a52", 4); E(0, 4, 40, 34, on ? CO : "#2f4a52", 5);
          if (on) { C(-14, 0, 5, INK, 0); C(14, 0, 5, INK, 0); }
          if (on && band > ((i * 7) % 30) / 30 && (i * 7) % 10 < 7) { c.save(); c.rotate(-0.5); RR(-30, -10, 60, 20, 8, "#fff", 4); RT(-8, -10, 16, 20, "#ff4d4d", 0); c.restore(); }
          c.restore();
        }
      }
      if (t < CASI - 0.1) sign([["CAER PARADO ", "#fff"], ["≠", "#ff5c5c"], [" ILESO", "#fff"]], PERO + 0.2, t < CIENTO - 0.3 ? t : -1);
      if (t >= CASI - 0.1 && t < MAYORIA) sign([["CASI TODOS ", "#fff"], ["VIVIERON", "#5be37a"]], CASI - 0.1, t, { size: 66 });
      if (t >= MAYORIA) sign([["PARADO ", "#fff"], ["≠", "#ff5c5c"], [" SANO", GOLD]], MAYORIA, t, { bg: "#5a1420" });
    }],
    // p7 — "Chale... ¿y el puesto?"
    [CHALE - 0.15, (t) => {
      cam(540, 1000, 1.12);
      const lalo = laloBase(t, Object.assign({}, P.head, { eyes: "wide", brow: -0.6, look: 0.2, lookY: -0.8 }));
      const chuy = Object.assign(chuyChop(t), pose({ aL: [-0.25, -0.08], aR: [0.6, -1.3] }, P.point, eo(PUESTO - 0.3, PUESTO, t)), { knife: -mix(-1.3, 2.45, eo(PUESTO - 0.3, PUESTO, t)), look: -0.5, lookY: -0.5 });
      puesto(t, lalo, chuy, () => cat(545, YLAND, 0.85, { legs: 1, tw: Math.sin(t * 2) }));
    }],
    // p7b — la malla
    [PONLE - 0.1, (t) => {
      screen(); c.fillStyle = LG(0, 0, 0, HT, ["#3b1e12", "#6e3a1e", "#2a140c"]); c.fillRect(0, 0, WD, HT);
      glow(540, 820, 650, "rgba(255,200,110,0.4)", 1);
      // ventana del puesto con el Michi dormido detrás
      RR(140, 560, 800, 620, 24, "#4a2616", 12); c.save(); c.beginPath(); c.roundRect(170, 590, 740, 560, 14); c.clip();
      c.fillStyle = LG(0, 590, 0, 1150, ["#f7c87a", "#e19a4e"]); c.fillRect(170, 590, 740, 560);
      RR(300, 1010, 480, 120, 50, "#b13a3a", 6); catSleep(560, 990, 1.25, t);
      // malla metálica que baja
      const m = eo(MALLA - 0.2, MALLA + 0.15, t), my = mix(590 - 580, 590, m);
      c.save(); c.translate(0, my - 590); for (let i = 0; i <= 26; i++) { LN(170 + i * 30, 590, 170 + i * 30 - 300, 1150, 4, "#c7ced6"); LN(170 + i * 30 - 300, 590, 170 + i * 30, 1150, 4, "#c7ced6"); } RT(170, 586, 740, 12, "#9aa4ad", 4); c.restore();
      c.restore(); RR(170, 590, 740, 560, 14, null, 8);
      if (t > MALLA + 0.12 && t < MALLA + 0.5) { cam(540, 960, 1, 8); screen(); }
      sign([["MALLA", GOLD], [" > SUERTE", "#fff"]], MALLA + 0.25, t);
    }],
    // f8 — cierre A / B
    [SIGUIENTE - 0.1, (t) => {
      cam(540, 1000, 1.12);
      puesto(t, laloBase(t, { look: 0, lookY: 0.2 }), Object.assign(chuyChop(t), { aR: [0.25, 0.08], knife: null, look: 0, lookY: 0.2 }), null);
      screen(); c.fillStyle = "rgba(10,8,28,0.72)"; c.fillRect(0, 0, WD, HT);
      sign([["¿SIGUIENTE ", "#fff"], ["ANIMAL", GOLD], ["?", "#fff"]], SIGUIENTE - 0.05, t);
      const card = (y, t0, label, letter, col, draw) => { const k = popk(t0, t); if (k <= 0) return; c.save(); c.translate(540, y); c.scale(k, k);
        c.save(); c.shadowColor = "rgba(0,0,0,0.5)"; c.shadowBlur = 30; c.shadowOffsetY = 12; RR(-380, -110, 760, 220, 40, "#fffaf0", 9); c.restore(); RR(-380, -110, 760, 220, 40, null, 9);
        C(-270, 0, 70, col, 7); TX(letter, -270, 4, 90, "#fff", { st: 10 }); TX(label, 40, 4, 84, INK); draw(); c.restore(); };
      card(720, LA - 0.05, "PERRO", "A", "#2f7de1", () => dogFace(290, 0, 0.95));
      card(990, LB - 0.05, "TIBURÓN", "B", "#e1442f", () => sharkFin(290, 0, 0.95));
      // el Michi asoma desde la esquina de abajo
      const pk = eo(COMENTA - 0.2, COMENTA + 0.3, t); c.save(); c.translate(170, mix(1900, 1700, pk)); c.rotate(0.15);
      PL([-44, -22, -36, -78, -6, -40], CO, 6); PL([44, -22, 36, -78, 6, -40], CO, 6); E(0, 0, 60, 52, CO, 6);
      E(-20, -8, 13, 16, "#c7f464", 4); E(20, -8, 13, 16, "#c7f464", 4); E(-18, -14, 4, 10, INK, 0); E(22, -14, 4, 10, INK, 0); PL([-7, 12, 7, 12, 0, 20], "#ff7f9a", 3); c.restore();
    }],
  ];

  function draw(t) {
    TT = t; c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, WD, HT);
    let i = 0; while (i + 1 < SH.length && t >= SH[i + 1][0]) i++;
    c.save(); SH[i][1](t, t - SH[i][0]); c.restore();
    // corte: destello corto en cada cambio de toma
    screen(); const ct = t - SH[i][0]; if (i > 0 && ct < 0.08) { c.fillStyle = "rgba(255,255,255," + (0.35 * (1 - ct / 0.08)) + ")"; c.fillRect(0, 0, WD, HT); }
  }
  let last = -1; const render = (t) => { if (Math.abs(t - last) < 1e-6) return; last = t; draw(t); };
  window.__drawAt = render; render(0);
  window.addEventListener("hf-seek", (e) => render((e.detail && e.detail.time) || 0));
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { last = -1; render(window.__lastT || 0); });
})();
