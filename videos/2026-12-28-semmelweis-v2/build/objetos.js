  // ================= OBJETOS (sin contornos: degradados, sombras y brillos) =================
  const WARM = "255,170,90", COLD = "140,190,255", GERM = "120,255,150", REDC = "255,70,60";
  // --- hospital neoclásico de noche ---
  function hospital(t, o) { o = o || {}; const X = 140, Y = 700, W = 800, H = 640;
    shadow(540, Y + H + 20, 560, 60, 0.7);
    RR(X, Y, W, H, 4, LG(0, Y, 0, Y + H, ["#5e4f42", "#3a3029", "#241d19"])); // fachada
    c.fillStyle = LG(X, 0, X + W, 0, ["rgba(0,0,0,0.35)", "rgba(255,200,150,0.06)", "rgba(0,0,0,0.4)"]); c.fillRect(X, Y, W, H);
    P([X - 40, Y + 6, 540, Y - 230, X + W + 40, Y + 6]); F(LG(0, Y - 230, 0, Y, ["#6e5c4c", "#44372e"])); P([X + 60, Y - 14, 540, Y - 180, X + W - 60, Y - 14]); F("#2c241f");
    RR(X - 50, Y - 4, W + 100, 34, 3, LG(0, Y, 0, Y + 34, ["#7a6656", "#4a3c33"])); RR(X - 30, Y + H - 30, W + 60, 34, 3, "#3e332b");
    TX("HOSPITAL GENERAL", 540, Y - 62, 30, "rgba(255,225,190,0.75)", { w: 700, ls: 4 });
    for (let r = 0; r < 3; r++) for (let i = 0; i < 6; i++) { const x = X + 52 + i * 128, y = Y + 70 + r * 170, lit = ((i * 5 + r * 3) % 4) !== 0 && !(o.dark && i % 2);
      const fl = lit ? 0.85 + 0.15 * nz(t, 0.7, i + r * 9) : 0; RR(x, y, 72, 112, [36, 36, 3, 3], lit ? LG(0, y, 0, y + 112, ["#ffd98a", "#e8913c"]) : "#15110f");
      c.fillStyle = "rgba(40,25,15,0.6)"; c.fillRect(x + 34, y, 4, 112); c.fillRect(x, y + 56, 72, 4); if (lit) glow(x + 36, y + 56, 120, 0.35 * fl, WARM); }
    for (const cx of [X + 22, X + 278, X + W - 278, X + W - 22]) { RR(cx - 16, Y + 30, 32, H - 60, 3, LG(cx - 16, 0, cx + 16, 0, ["#3d322a", "#857060", "#3d322a"])); }
    const dk = o.door == null ? 0.25 : o.door; RR(480, Y + H - 260, 120, 230, [60, 60, 0, 0], "#120d0b"); RR(480, Y + H - 260, 120 * dk, 230, [60, 0, 0, 0], LG(0, Y + H - 260, 0, Y + H, ["#ffe2a8", "#f0a050"]));
    glow(540, Y + H - 120, 260, 0.5 * dk + 0.15, WARM); for (let s = 0; s < 3; s++) RR(440 - s * 30, Y + H + s * 18 - 2, 200 + s * 60, 18, 2, s % 2 ? "#4b3e35" : "#3a3029");
  }
  // --- cuna de madera vacía ---
  function cradle(t, x, y, s) { c.save(); c.translate(x, y); c.scale(s, s); shadow(0, 230, 330, 40, 0.7); c.rotate(Math.sin(t * 1.6) * 0.05);
    c.beginPath(); c.ellipse(0, 210, 330, 60, 0, 0, PI); c.lineWidth = 22; c.strokeStyle = LG(-330, 0, 330, 0, ["#3a2414", "#8a5a34", "#3a2414"]); c.stroke();
    for (const sx of [-1, 1]) { LN(sx * 200, 160, sx * 230, 240, 18, "#5a3a22"); }
    c.beginPath(); c.moveTo(-300, -40); c.quadraticCurveTo(-310, 170, 0, 180); c.quadraticCurveTo(310, 170, 300, -40); c.closePath(); F(LG(0, -40, 0, 180, ["#a06c40", "#6a4426", "#3e2715"]));
    c.save(); c.clip(); for (let i = -6; i <= 6; i++) { c.fillStyle = "rgba(0,0,0,0.18)"; c.fillRect(i * 46 - 4, -60, 8, 260); } c.restore();
    EL(0, -40, 300, 60, LG(0, -100, 0, 20, ["#d9c6a8", "#a58c6c"])); EL(0, -36, 270, 46, "#2a1d14");
    EL(-120, -50, 90, 34, LG(0, -80, 0, -20, ["#f6efe4", "#cfc3b2"])); P([-40, -60, 250, -50, 260, -20, -30, -18]); F(LG(0, -60, 0, -18, ["#a9c0dc", "#6d86a8"]));
    c.beginPath(); c.moveTo(-300, -40); c.quadraticCurveTo(-330, -300, 0, -320); c.quadraticCurveTo(160, -320, 230, -230); c.lineTo(160, -200); c.quadraticCurveTo(80, -270, 0, -268); c.quadraticCurveTo(-250, -250, -240, -40); c.closePath(); F(LG(0, -320, 0, -40, ["#e9e1d2", "#b5a993"]));
    c.restore(); }
  // --- vela (lit: encendida; outAt: momento en que se apaga) ---
  function candle(x, y, s, t, o) { o = o || {}; const out = o.outAt != null && t >= o.outAt; const ka = o.outAt != null ? clamp((t - o.outAt) / 1.6, 0, 1) : 0;
    c.save(); c.translate(x, y); c.scale(s, s); shadow(0, 6, 60, 12, 0.6);
    RR(-34, -150, 68, 150, [10, 10, 4, 4], LG(-34, 0, 34, 0, ["#b9a98e", "#f3ead6", "#cbbb9e", "#8a7a62"])); EL(0, -150, 34, 9, "#fff6e2"); EL(0, -150, 26, 6, "#e9dcc0");
    LN(0, -150, 0, -170, 4, "#2a1d12");
    if (!out) { const f = 1 + 0.08 * nz(t, 2.2, x * 0.01 + y * 0.003), sw = nz(t, 1.3, x) * 4; glow(0, -200, 130 * f, 0.55, WARM); glow(0, -195, 45, 0.6, "255,220,150");
      c.beginPath(); c.moveTo(-14, -178); c.quadraticCurveTo(-18 + sw, -215 * f, sw, -248 * f); c.quadraticCurveTo(18 + sw, -215 * f, 14, -178); c.quadraticCurveTo(0, -165, -14, -178); F(LG(0, -248, 0, -168, ["rgba(255,190,90,0.2)", "#ffb347", "#fff4c8"]));
      EL(0, -182, 6, 10, "rgba(120,160,255,0.7)"); }
    else { glow(0, -172, 14, (1 - ka) * 0.9, "255,90,30"); for (let i = 0; i < 3; i++) { const k = clamp(ka * 1.4 - i * 0.15, 0, 1); if (k <= 0 || k >= 1) continue; c.save(); c.globalAlpha = (1 - k) * 0.55; c.beginPath(); c.moveTo(0, -172);
      for (let j = 1; j < 12; j++) c.lineTo(Math.sin(j * 0.8 + t * 3 + i) * 14 * j / 4, -172 - j * 22 * (0.4 + k)); ST(5 - i, "rgba(200,200,200,1)"); c.restore(); } }
    c.restore(); }
  // --- cuarto visto desde arriba (plano) ---
  function roomTop(x, y, w, h, t, o) { o = o || {}; shadow(x + w / 2, y + h / 2 + 30, w * 0.65, h * 0.6, 0.6);
    RR(x - 22, y - 22, w + 44, h + 44, 8, "#1b1716"); RR(x, y, w, h, 4, LG(x, y, x + w, y + h, o.floor || ["#6b4e36", "#4b3626"]));
    c.save(); RR(x, y, w, h, 4); c.clip(); for (let i = 0; i < w / 40; i++) { c.fillStyle = i % 2 ? "rgba(0,0,0,0.12)" : "rgba(255,255,255,0.03)"; c.fillRect(x + i * 40, y, 40, h); }
    const n = o.beds || 6; for (let i = 0; i < n; i++) { const bx = x + 40 + (i % 2) * (w - 200), by = y + 50 + Math.floor(i / 2) * ((h - 100) / Math.ceil(n / 2)); RR(bx, by, 120, 190, 8, "#3a2a20"); RR(bx + 8, by + 8, 104, 174, 6, "#e9e2d4"); RR(bx + 16, by + 14, 88, 40, 10, "#fffaf0"); RR(bx + 8, by + 80, 104, 102, 6, o.sheet || "#9fb4cf"); }
    c.fillStyle = RG(x + w / 2, y + h / 2, 0, Math.max(w, h) * 0.7, ["rgba(" + (o.light || WARM) + ",0.22)", "rgba(0,0,0,0.25)"]); c.fillRect(x, y, w, h); c.restore();
    RR(x + w / 2 - 50, y + h + 4, 100, 18, 3, "#0b0909"); }
  // --- silueta de espaldas (mujer: falda; hombre: saco). rim = color del contraluz ---
  function silhouette(x, y, s, o) { o = o || {}; c.save(); c.translate(x, y); c.scale(s, s);
    const path = () => { c.beginPath(); if (o.kind === "woman") { c.moveTo(-170, 420); c.quadraticCurveTo(-150, 80, -120, -20); c.quadraticCurveTo(-110, -90, -60, -110); c.lineTo(60, -110); c.quadraticCurveTo(110, -90, 120, -20); c.quadraticCurveTo(150, 80, 170, 420); c.closePath(); }
      else { c.moveTo(-200, 420); c.lineTo(-200, 40); c.quadraticCurveTo(-190, -80, -70, -110); c.lineTo(70, -110); c.quadraticCurveTo(190, -80, 200, 40); c.lineTo(200, 420); c.closePath(); }
      c.moveTo(60, -180); c.arc(0, -180, 70, 0, TAU); if (o.kind === "woman") { c.moveTo(48, -250); c.arc(0, -250, 48, 0, TAU); } if (o.hat) { c.rect(-70, -300, 140, 90); c.rect(-105, -222, 210, 18); } };
    c.save(); path(); c.lineWidth = 9 / s; c.strokeStyle = "rgba(" + (o.rim || "255,170,90") + ",0.42)"; c.stroke(); c.restore(); path(); F(o.fill || "#0c0a0a"); c.save(); path(); c.clip(); const r = o.rim || "255,170,90"; c.fillStyle = RG(o.lx || 0, o.ly || -600, 50, 700, ["rgba(" + r + ",0.55)", "rgba(" + r + ",0.06)", "rgba(" + r + ",0)"]); c.fillRect(-300, -400, 600, 900); c.restore();
    c.restore(); }
  // --- puerta alta con luz ---
  function door(x, y, w, h, k, t, o) { o = o || {}; RR(x - 30, y - 30, w + 60, h + 30, [w, w, 0, 0], "#1c1513"); RR(x, y, w, h, [w / 2, w / 2, 0, 0], "#0e0a09");
    const gw = w * clamp(k, 0, 1); c.save(); RR(x, y, w, h, [w / 2, w / 2, 0, 0]); c.clip(); c.fillStyle = LG(0, y, 0, y + h, ["#fff0c8", "#ffb35a"]); c.fillRect(x + w / 2 - gw / 2, y, gw, h); c.restore();
    glow(x + w / 2, y + h * 0.55, 380 * (0.3 + k), 0.55 * (0.2 + k), o.tint || WARM); c.fillStyle = LG(0, y + h, 0, y + h + 500, ["rgba(255,190,110," + 0.3 * k + ")", "rgba(255,190,110,0)"]); P([x + w / 2 - gw / 2, y + h, x + w / 2 + gw / 2, y + h, x + w / 2 + gw * 1.6, y + h + 500, x + w / 2 - gw * 1.6, y + h + 500]); c.fill();
    if (o.sign) { RR(x + w / 2 - 110, y - 110, 220, 64, 6, "#2a201b"); TX(o.sign, x + w / 2, y - 76, 34, "rgba(255,220,180,0.9)", { w: 700, ls: 3 }); } }
  // --- lámpara de aceite ---
  function lamp(x, y, s, t) { c.save(); c.translate(x, y); c.scale(s, s); glow(0, -110, 420, 0.5 + 0.05 * nz(t, 1.5, 3), WARM); shadow(0, 8, 90, 16);
    EL(0, -20, 80, 30, LG(-80, 0, 80, 0, ["#6b4a1c", "#d9a44a", "#6b4a1c"])); RR(-24, -70, 48, 40, 6, "#8a6428");
    c.beginPath(); c.moveTo(-34, -70); c.quadraticCurveTo(-70, -130, -26, -200); c.lineTo(26, -200); c.quadraticCurveTo(70, -130, 34, -70); c.closePath(); F("rgba(255,240,210,0.16)"); c.save(); c.clip(); glow(0, -120, 70, 0.9, "255,210,140"); c.restore();
    const f = 1 + 0.07 * nz(t, 2, 1); c.beginPath(); c.moveTo(-10, -90); c.quadraticCurveTo(0, -150 * f, 10, -90); F("#ffd27a"); c.restore(); }
  // --- libro de registros con cuentas ---
  function ledger(x, y, s, t, k) { c.save(); c.translate(x, y); c.scale(s, s); withShadow(40, 20, 0.7, () => RR(-330, -200, 660, 400, 10, "#3a2418"));
    RR(-315, -190, 310, 380, 4, LG(0, -190, 0, 190, ["#efe3c8", "#d8c7a4"])); RR(5, -190, 310, 380, 4, LG(0, -190, 0, 190, ["#efe3c8", "#d2c09c"])); LN(0, -190, 0, 190, 6, "rgba(0,0,0,0.25)");
    TX("SALA 1", -160, -150, 30, "#5a2a1a", { w: 700, f: MONO }); TX("SALA 2", 160, -150, 30, "#2a4a2a", { w: 700, f: MONO });
    for (let r = 0; r < 6; r++) { const kk = clamp(k * 7 - r, 0, 1); if (kk <= 0) continue; c.save(); c.globalAlpha = kk;
      TX(["1841", "1842", "1843", "1844", "1845", "1846"][r], -260, -90 + r * 50, 22, "#6a5a45", { f: MONO, w: 400 }); TX(["7.8%", "15.8%", "9.0%", "8.2%", "6.8%", "11.4%"][r], -110, -90 + r * 50, 28, "#a2301f", { f: MONO, w: 700 });
      TX(["3.5%", "7.6%", "6.0%", "2.3%", "2.0%", "2.8%"][r], 160, -90 + r * 50, 28, "#2e6a32", { f: MONO, w: 700 }); c.restore(); }
    c.restore(); }
  // --- bisturí grande metálico ---
  function scalpel(x, y, s, rot) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); glow(0, 0, 500, 0.2, WARM);
    RR(-520, -26, 420, 52, 12, LG(0, -26, 0, 26, ["#9aa2ac", "#eef2f6", "#6d747c", "#3c4146"])); for (let i = 0; i < 9; i++) LN(-480 + i * 40, -18, -470 + i * 40, 18, 3, "rgba(0,0,0,0.25)");
    c.beginPath(); c.moveTo(-100, -18); c.lineTo(250, -18); c.quadraticCurveTo(380, -10, 420, 30); c.quadraticCurveTo(250, 40, -100, 18); c.closePath(); F(LG(0, -18, 0, 36, ["#ffffff", "#c9d0d8", "#7b838c"]));
    LN(-90, -12, 300, -14, 3, "rgba(255,255,255,0.9)"); c.restore(); }
  function drop(x, y, r) { c.beginPath(); c.moveTo(x, y - r * 1.6); c.quadraticCurveTo(x + r, y - r * 0.2, x + r, y + r * 0.3); c.arc(x, y + r * 0.3, r, 0, PI); c.quadraticCurveTo(x - r, y - r * 0.2, x, y - r * 1.6); F(LG(x - r, 0, x + r, 0, ["#7a0c0c", "#e2342a", "#7a0c0c"])); EL(x - r * 0.35, y, r * 0.18, r * 0.3, "rgba(255,255,255,0.6)"); }
  // --- mesa de autopsia vista desde arriba con sábana ---
  function slab(x, y, s, t) { c.save(); c.translate(x, y); c.scale(s, s); shadow(0, 30, 300, 520, 0.7); RR(-230, -470, 460, 940, 20, LG(-230, 0, 230, 0, ["#5f666d", "#a5adb5", "#5f666d"]));
    c.beginPath(); c.moveTo(-150, 420); c.quadraticCurveTo(-190, 0, -140, -300); c.quadraticCurveTo(-100, -420, 0, -420); c.quadraticCurveTo(100, -420, 140, -300); c.quadraticCurveTo(190, 0, 150, 420); c.closePath(); F(LG(-180, 0, 180, 0, ["#9ea6ae", "#f1f3f5", "#b8bfc6"]));
    for (let i = 0; i < 5; i++) { c.beginPath(); c.moveTo(-120 + i * 60, -200); c.quadraticCurveTo(-110 + i * 55, 100, -130 + i * 65, 400); ST(4, "rgba(0,0,0,0.08)"); } c.restore(); }
  // --- termómetro antiguo ---
  function thermometer(x, y, s, k) { c.save(); c.translate(x, y); c.scale(s, s); glow(0, 0, 500, 0.18, WARM);
    RR(-46, -560, 92, 1040, 46, "rgba(220,235,245,0.18)"); RR(-46, -560, 92, 1040, 46); ST(4, "rgba(255,255,255,0.35)"); EL(0, 540, 90, 90, "rgba(220,235,245,0.2)");
    const top = mix(330, -380, k); RR(-16, top, 32, 540 - top, 16, LG(-16, 0, 16, 0, ["#8a0c0c", "#ff3b2f", "#8a0c0c"])); EL(0, 540, 70, 70, RG(-20, 520, 5, 80, ["#ff7a6a", "#d11a12", "#6a0606"]));
    glow(0, top, 120, 0.4 * k, REDC); for (let i = 0; i <= 7; i++) { const yy = 330 - i * 101; LN(60, yy, i % 2 ? 90 : 110, yy, 4, "rgba(255,255,255,0.55)"); if (i % 2 === 0) TX((35 + i) + "°", 170, yy, 34, "rgba(255,255,255,0.6)", { f: MONO }); }
    LN(-26, -520, -26, 460, 8, "rgba(255,255,255,0.25)"); c.restore(); }
  // --- huella de zapato ---
  function shoe(x, y, rot, a, col) { c.save(); c.translate(x, y); c.rotate(rot); c.globalAlpha = a; EL(0, -22, 22, 34, col || "rgba(20,14,10,0.85)"); EL(0, 34, 17, 20, col || "rgba(20,14,10,0.85)"); c.restore(); }
  function germDot(x, y, r, t, ph, a) { const xx = x + Math.sin(t * 2 + ph) * 4, yy = y + Math.cos(t * 1.7 + ph) * 4; glow(xx, yy, r * 4, 0.7 * (a == null ? 1 : a), GERM); EL(xx, yy, r, r, "rgba(170,255,190," + (a == null ? 1 : a) + ")"); }
  // --- palangana con agua (vista 3/4) ---
  function basin(x, y, s, t, o) { o = o || {}; c.save(); c.translate(x, y); c.scale(s, s); shadow(0, 210, 380, 50, 0.7);
    c.beginPath(); c.moveTo(-360, 0); c.quadraticCurveTo(-330, 200, 0, 210); c.quadraticCurveTo(330, 200, 360, 0); c.closePath(); F(LG(-360, 0, 360, 0, ["#9aa4ad", "#f4f6f8", "#c3cad1", "#7a848d"]));
    EL(0, 0, 360, 90, LG(0, -90, 0, 90, ["#dfe5ea", "#ffffff"])); EL(0, 6, 330, 74, LG(0, -70, 0, 80, ["#2a6f8f", "#5fb6d6", "#9ad8ee"]));
    c.save(); EL(0, 6, 330, 74); c.clip(); for (let i = 0; i < 4; i++) { const k = ((t * 0.6 + i / 4) % 1); c.save(); c.globalAlpha = (1 - k) * 0.6; EL(o.rx || 0, 6, 40 + k * 300, 10 + k * 66); ST(3, "#e6f8ff"); c.restore(); }
    if (o.green) for (let i = 0; i < 18; i++) germDot(-260 + hash(i) * 520, -40 + hash(i + 5) * 90, 5, t, i, o.green); c.restore(); c.restore(); }
  function bottle(x, y, s, rot, t, pour) { c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); withShadow(30, 14, 0.5, () => RR(-70, -190, 140, 300, 30, LG(-70, 0, 70, 0, ["#1f5a3a", "#5fbf8a", "#1f5a3a"])));
    RR(-26, -270, 52, 90, 8, "#2a6a46"); RR(-32, -300, 64, 36, 6, "#c9b27a"); RR(-56, -90, 112, 110, 6, "#efe6cf"); TX("CLORO", 0, -36, 32, "#1b3d2a", { w: 700, f: MONO }); LN(-60, -150, -60, 60, 8, "rgba(255,255,255,0.35)"); c.restore(); }
  function stream(x1, y1, x2, y2, w, t) { c.save(); c.beginPath(); c.moveTo(x1 - w / 2, y1); c.quadraticCurveTo(x1, (y1 + y2) / 2, x2 - w / 3, y2); c.lineTo(x2 + w / 3, y2); c.quadraticCurveTo(x1 + w, (y1 + y2) / 2, x1 + w / 2, y1); c.closePath(); F(LG(x1 - w, 0, x1 + w, 0, ["rgba(150,220,255,0.35)", "rgba(230,250,255,0.85)", "rgba(150,220,255,0.35)"])); c.restore(); }
  // --- mano de silueta (desde arriba) ---
  function handTop(x, y, s, rot, o) { o = o || {}; c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); const col = o.col || "#d9b99a";
    const pth = () => { c.beginPath(); c.roundRect(-110, -60, 220, 230, 90); for (const [fx, fy, h, w, r] of [[-82, -60, 170, 44, -0.08], [-30, -80, 215, 46, -0.02], [24, -76, 205, 46, 0.03], [74, -50, 160, 42, 0.1]]) { c.save(); c.translate(fx, fy); c.rotate(r); c.roundRect(-w / 2, -h, w, h + 30, w / 2); c.restore(); }
      c.save(); c.translate(-108, 60); c.rotate(-0.9); c.roundRect(-24, -150, 48, 170, 24); c.restore(); c.rect(-90, 150, 180, 400); };
    pth(); F(LG(-120, 0, 120, 0, [o.dark || "#8a6a52", col, o.dark || "#8a6a52"])); if (o.sleeve) RR(-110, 260, 220, 400, 30, o.sleeve); c.restore(); }
  // --- calendario que cambia de hoja ---
  function calendar(x, y, s, a, b, k) { c.save(); c.translate(x, y); c.scale(s, s); withShadow(40, 18, 0.7, () => RR(-200, -230, 400, 460, 22, "#f5f2ec"));
    RR(-200, -230, 400, 110, [22, 22, 0, 0], LG(0, -230, 0, -120, ["#e8473d", "#b5231c"])); TX("AÑO", 0, -158, 40, "#fff", { w: 700, ls: 6 }); for (const sx of [-110, 110]) RR(sx - 12, -260, 24, 70, 12, "#3a3a3a");
    const showB = k > 0.5; TX(showB ? b : a, 0, 50, 150, "#141414", { f: MONO, w: 700 });
    if (k > 0 && k < 1) { const f = Math.abs(Math.cos(k * PI)); c.save(); c.translate(0, -120); c.scale(1, k < 0.5 ? f : -f); RR(-200, 0, 400, 350, [0, 0, 22, 22], k < 0.5 ? "#fbf9f5" : "#e6e2da"); if (k < 0.5) TX(a, 0, 170, 150, "#141414", { f: MONO, w: 700 }); c.restore(); }
    c.restore(); }
  // --- ventana con barrotes y luz de luna ---
  function cellWindow(x, y, s, t) { c.save(); c.translate(x, y); c.scale(s, s); RR(-200, -260, 400, 520, 6, "#14161d"); c.fillStyle = LG(0, -260, 0, 260, ["#33456e", "#1c2742"]); c.fillRect(-180, -240, 360, 480);
    EL(70, -120, 60, 60, "#f2efe0"); glow(70, -120, 220, 0.5, COLD); for (let i = -2; i <= 2; i++) RR(i * 72 - 9, -250, 18, 500, 9, LG(i * 72 - 9, 0, i * 72 + 9, 0, ["#22252c", "#6a707c", "#22252c"])); RR(-190, -20, 380, 16, 8, "#4a505b"); c.restore(); }
  // --- círculo de microscopio con gérmenes ---
  function lens(cx, cy, r, t, k) { c.save(); EL(cx, cy, r + 26, r + 26, "#050505"); c.beginPath(); c.arc(cx, cy, r, 0, TAU); c.clip(); c.fillStyle = RG(cx, cy, 0, r, ["#1c3a34", "#0d1f1c", "#030807"]); c.fillRect(cx - r, cy - r, r * 2, r * 2);
    for (let i = 0; i < 26; i++) { const a = hash(i) * TAU + t * 0.15 * (hash(i + 3) - 0.5), d = hash(i + 7) * r * 0.85, x = cx + Math.cos(a) * d, y = cy + Math.sin(a) * d, kk = clamp(k * 2 - hash(i + 2), 0, 1); if (kk <= 0) continue;
      c.save(); c.globalAlpha = kk; c.translate(x, y); c.rotate(hash(i + 11) * PI + t * 0.3 * (hash(i) - 0.5)); glow(0, 0, 90, 0.35, GERM);
      if (i % 3) { RR(-38, -13, 76, 26, 13, LG(0, -13, 0, 13, ["#b6ffc8", "#3fc86a", "#1e7a3c"])); } else { EL(0, 0, 18, 18, RG(-5, -5, 2, 20, ["#d8ffe0", "#4fd47a", "#1e7a3c"])); EL(30, 4, 15, 15, RG(25, 0, 2, 16, ["#d8ffe0", "#4fd47a", "#1e7a3c"])); } c.restore(); }
    for (let i = 0; i < 3; i++) { const kk = ((t * 0.5 + i / 3) % 1); c.save(); c.globalAlpha = (1 - kk) * 0.5; EL(cx, cy, r * kk, r * kk); ST(3, "rgba(160,255,190,1)"); c.restore(); }
    c.fillStyle = RG(cx - r * 0.3, cy - r * 0.3, 0, r * 1.2, ["rgba(255,255,255,0.08)", "rgba(0,0,0,0)", "rgba(0,0,0,0.55)"]); c.fillRect(cx - r, cy - r, r * 2, r * 2); c.restore(); }
  function brackets(cx, cy, w, h, col, k) { c.save(); c.globalAlpha = k; const L = 50; for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { const x = cx + sx * w / 2, y = cy + sy * h / 2; c.beginPath(); c.moveTo(x, y - sy * L); c.lineTo(x, y); c.lineTo(x - sx * L, y); ST(5, col); } c.restore(); }
  // --- lavabo moderno con grifo ---
  function sink(x, y, s, t, run) { c.save(); c.translate(x, y); c.scale(s, s); shadow(0, 190, 420, 50, 0.6);
    RR(-460, -60, 920, 60, 10, LG(0, -60, 0, 0, ["#eef3f6", "#b9c3ca"])); c.beginPath(); c.moveTo(-380, 0); c.quadraticCurveTo(-360, 200, 0, 210); c.quadraticCurveTo(360, 200, 380, 0); c.closePath(); F(LG(-380, 0, 380, 0, ["#aeb9c1", "#ffffff", "#c9d2d8"]));
    RR(-40, -360, 80, 300, 20, LG(-40, 0, 40, 0, ["#7d8790", "#f4f7fa", "#8a949c"])); RR(-40, -380, 300, 70, 35, LG(0, -380, 0, -310, ["#f4f7fa", "#8a949c"])); RR(200, -330, 70, 40, 12, "#9aa4ad");
    if (run) stream(235, -300, 235, 150, 34, t); c.restore(); }
