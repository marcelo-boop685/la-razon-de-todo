(function () {
  // ===== Semmelweis v2 — estilo "objeto bajo foco": fondo oscuro, cuadrícula, partículas, sin contornos =====
  const WD = 1080, HT = 1920;
  const cv = document.getElementById("cv"); const c = cv.getContext("2d");
  const PI = Math.PI, TAU = PI * 2;
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const lin = (a, b, x) => clamp((x - a) / (b - a), 0, 1);
  const sm = (a, b, x) => { const u = lin(a, b, x); return u * u * (3 - 2 * u); };
  const eo = (a, b, x) => 1 - Math.pow(1 - lin(a, b, x), 3);
  const eio = (a, b, x) => { const u = lin(a, b, x); return u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2; };
  const mix = (a, b, u) => a + (b - a) * u;
  const hash = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const nz = (t, f, s) => Math.sin(t * f * 6.283 + (s || 0)) * 0.5 + Math.sin(t * f * 2.71 * 6.283 + 1.3 + (s || 0)) * 0.3 + Math.sin(t * f * 5.13 * 6.283 + 2.1 + (s || 0)) * 0.2;
  const spring = (t0, t, f, d) => { if (t < t0) return 0; const x = t - t0; return 1 - Math.exp(-x / (d || 0.18)) * Math.cos(x * (f || 18)); };
  const pop = (t0, t) => clamp(spring(t0, t, 15, 0.11), 0, 1.25);
  const T = __TIMES__; const END = T.total; const WS = T.w; const RAW = T.raw;
  const at = (p, after) => { after = after || 0; for (const [k, s] of WS) if (s >= after - 0.01 && k.startsWith(p)) return s; throw new Error("sin palabra " + p); };
  const SANS = '"Poppins", "Inter", sans-serif', MONO = '"JetBrains Mono", "Space Mono", monospace';
  let TT = 0;
  // ---------- básicos ----------
  function P(pts) { c.beginPath(); c.moveTo(pts[0], pts[1]); for (let i = 2; i < pts.length; i += 2) c.lineTo(pts[i], pts[i + 1]); c.closePath(); }
  function F(fill) { c.fillStyle = fill; c.fill(); }
  function RR(x, y, w, h, r, fill) { c.beginPath(); c.roundRect(x, y, w, h, r); if (fill) F(fill); }
  function EL(x, y, rx, ry, fill, rot) { c.beginPath(); c.ellipse(x, y, Math.abs(rx) + 0.01, Math.abs(ry) + 0.01, rot || 0, 0, TAU); if (fill) F(fill); }
  function LN(x1, y1, x2, y2, lw, col) { c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.lineWidth = lw; c.strokeStyle = col; c.lineCap = "round"; c.stroke(); }
  function ST(lw, col) { c.lineWidth = lw; c.strokeStyle = col; c.lineCap = "round"; c.lineJoin = "round"; c.stroke(); }
  function LG(x0, y0, x1, y1, cols) { const g = c.createLinearGradient(x0, y0, x1, y1); cols.forEach((k, i) => g.addColorStop(i / (cols.length - 1), k)); return g; }
  function RG(x, y, r0, r1, cols) { const g = c.createRadialGradient(x, y, r0, x, y, r1); cols.forEach((k, i) => g.addColorStop(i / (cols.length - 1), k)); return g; }
  function TX(s, x, y, size, col, o) { o = o || {}; c.font = (o.w || 600) + " " + size + "px " + (o.f || SANS); c.textAlign = o.al || "center"; c.textBaseline = "middle"; if (o.ls) c.letterSpacing = o.ls + "px"; c.fillStyle = col; c.fillText(s, x, y); c.letterSpacing = "0px"; }
  function shadow(x, y, rx, ry, a) { EL(x, y, rx, ry, RG(x, y, 0, rx, ["rgba(0,0,0," + (a || 0.55) + ")", "rgba(0,0,0,0)"])); }
  function withShadow(blur, oy, a, fn) { c.save(); c.shadowColor = "rgba(0,0,0," + (a || 0.6) + ")"; c.shadowBlur = blur; c.shadowOffsetY = oy; fn(); c.restore(); }
  // brillo pre-dibujado (rápido)
  const GL = {}; function glowSprite(col) { if (GL[col]) return GL[col]; const s = document.createElement("canvas"); s.width = s.height = 128; const g = s.getContext("2d"); const r = g.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, "rgba(" + col + ",1)"); r.addColorStop(0.25, "rgba(" + col + ",0.45)"); r.addColorStop(1, "rgba(" + col + ",0)"); g.fillStyle = r; g.fillRect(0, 0, 128, 128); GL[col] = s; return s; }
  function glow(x, y, r, a, col) { if (a <= 0) return; c.save(); c.globalAlpha = clamp(a, 0, 1); c.globalCompositeOperation = "lighter"; c.drawImage(glowSprite(col || "255,170,90"), x - r, y - r, r * 2, r * 2); c.restore(); }
  // ---------- cámara ----------
  let CAM = { x: 540, y: 960, z: 1 };
  function cam(x, y, z, sh, rot) { z = z || 1; let sx = 0, sy = 0; if (sh) { sx = nz(TT, 9, 1) * sh; sy = nz(TT, 8, 2) * sh; }
    const dx = nz(TT, 0.12, 5) * 6, dy = nz(TT, 0.1, 9) * 6; CAM = { x: x, y: y, z: z };
    c.setTransform(1, 0, 0, 1, 0, 0); c.translate(WD / 2 + sx, HT / 2 + sy); if (rot) c.rotate(rot); c.scale(z, z); c.translate(-x - dx / z, -y - dy / z); }
  function screen() { c.setTransform(1, 0, 0, 1, 0, 0); }
  // ---------- fondo: negro cálido, cuadrícula, foco y partículas ----------
  const DOTS = []; for (let i = 0; i < 60; i++) DOTS.push([hash(i * 3.1), hash(i * 7.7), 2 + hash(i * 1.3) * 7, hash(i * 9.1), hash(i * 4.4)]);
  function bg(t, o) { o = o || {}; const tint = o.tint || "255,170,90";
    screen(); c.fillStyle = o.base || "#0b0a0a"; c.fillRect(0, 0, WD, HT);
    // cuadrícula en el mundo (se mueve con la cámara)
    c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.translate(WD / 2, HT / 2); c.scale(CAM.z, CAM.z); c.translate(-CAM.x, -CAM.y);
    const g = o.grid || 135, x0 = Math.floor((CAM.x - 700 / CAM.z) / g) * g, y0 = Math.floor((CAM.y - 1100 / CAM.z) / g) * g;
    c.strokeStyle = "rgba(" + tint + "," + (o.ga == null ? 0.075 : o.ga) + ")"; c.lineWidth = 2 / CAM.z; c.beginPath();
    for (let x = x0; x < CAM.x + 700 / CAM.z; x += g) { c.moveTo(x, y0); c.lineTo(x, CAM.y + 1100 / CAM.z); }
    for (let y = y0; y < CAM.y + 1100 / CAM.z; y += g) { c.moveTo(x0, y); c.lineTo(CAM.x + 700 / CAM.z, y); } c.stroke(); c.restore();
    // foco
    screen(); const sp = o.spot || [540, 1000, 900]; c.fillStyle = RG(sp[0], sp[1], 0, sp[2], ["rgba(" + tint + "," + (o.sa || 0.32) + ")", "rgba(" + tint + "," + ((o.sa || 0.32) * 0.35) + ")", "rgba(" + tint + ",0)"]); c.fillRect(0, 0, WD, HT);
  }
  function dust(t, o) { o = o || {}; screen(); const tint = o.tint || "255,175,100";
    for (const d of DOTS) { const x = ((d[0] * 1.2 + Math.sin(t * 0.2 + d[3] * 9) * 0.03) % 1.2) * WD - 60, y = (((d[1] - t * 0.012 * (0.5 + d[4])) % 1 + 1) % 1) * HT; const tw = 0.35 + 0.35 * Math.sin(t * (0.8 + d[4]) + d[3] * 20);
      glow(x, y, d[2] * 4, tw * (o.a || 0.8), tint); } }
  function finish(t) { screen(); c.fillStyle = RG(540, 960, 520, 1250, ["rgba(0,0,0,0)", "rgba(0,0,0,0.72)"]); c.fillRect(0, 0, WD, HT); }
  // ---------- etiqueta tipo "contador" ----------
  function uiTag(x, y, small, big, k, o) { if (k <= 0) return; o = o || {}; c.save(); c.translate(x, y); const s = clamp(k, 0, 1.2); c.scale(s, s);
    c.font = "700 " + (o.bs || 64) + "px " + MONO; const w = Math.max(c.measureText(big).width + 56, 190), h = (o.bs || 64) * 1.55 + (small ? 30 : 0);
    withShadow(30, 10, 0.6, () => RR(-w / 2, -h / 2, w, h, 16, "rgba(18,16,16,0.92)")); RR(-w / 2, -h / 2, w, h, 16); ST(2.5, "rgba(255,255,255,0.32)");
    if (small) TX(small, 0, -h / 2 + 26, 24, "rgba(255,255,255,0.6)", { w: 500 }); TX(big, 0, small ? 14 : 4, o.bs || 64, o.col || "#fff", { f: MONO, w: 700 }); c.restore(); }
  // ---------- subtítulos estilo "editor de texto" ----------
  const KEY = __KEYS__; // índices de palabras clave (recuadro azul)
  const CH = []; { let cur = []; RAW.forEach((w, i) => { cur.push(i); const brk = /[.,;:?!…]$/.test(w[0]); if (brk || cur.length >= 4) { CH.push(cur); cur = []; } }); if (cur.length) CH.push(cur); }
  function captions(t) { screen(); let ch = null; for (const g of CH) { if (RAW[g[0]][1] - 0.05 <= t) ch = g; }
    if (!ch) return; const last = ch[ch.length - 1]; if (t > RAW[last][2] + 0.6) { const nx = CH[CH.indexOf(ch) + 1]; if (!nx || RAW[nx[0]][1] - 0.05 > t) return; }
    const y = 372, size = 52; const parts = ch.map((i) => { const spoken = RAW[i][1] - 0.04 <= t; c.font = (spoken ? 700 : 500) + " " + size + "px " + SANS; return { i: i, s: RAW[i][0], spoken: spoken, w: c.measureText(RAW[i][0]).width }; });
    const gap = 15, tw = parts.reduce((a, p) => a + p.w, 0) + gap * (parts.length - 1); let x = 540 - tw / 2;
    for (const p of parts) { const key = KEY.includes(p.i) && p.spoken;
      if (key) { const k = eo(RAW[p.i][1] - 0.04, RAW[p.i][1] + 0.12, t); c.save(); c.globalAlpha = k; RR(x - 10, y - 36, p.w + 20, 74, 6, "rgba(40,82,220,0.55)"); RR(x - 10, y - 36, p.w + 20, 74, 6); ST(3, "#4f7dff");
        for (const [hx, hy] of [[x - 10, y - 36], [x + p.w + 10, y + 38]]) { c.beginPath(); c.arc(hx, hy, 7, 0, TAU); F("#4f7dff"); } c.restore(); }
      c.save(); c.shadowColor = "rgba(0,0,0,0.8)"; c.shadowBlur = 12; TX(p.s, x + p.w / 2, y + 2, size, p.spoken ? "#fff" : "rgba(255,255,255,0.42)", { w: p.spoken ? 700 : 500 }); c.restore(); x += p.w + gap; }
  }
