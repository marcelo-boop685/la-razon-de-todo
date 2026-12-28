  // ---------- tomas (v2: más retención) ----------
  const G = 580, Y0 = 560, YLAND = 1095, TOFF = 0.2, LANDT = T.landT, LOOP0 = T.loop0, FLOOR = 1174;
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
      flash(0, t); flash(FZ0, t); flash(LANDT, t, 0.35);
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
      const lalo = laloBase(t, Object.assign({}, P.head, { eyes: "wide", brow: -0.6, look: 0.9, lookY: 0.6, dx: nz(t, 8, 2) * 3, tilt: 0.08 + Math.sin(t * 2) * 0.03 }));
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
        E(px + 40, py + 90, 26, 18, CO, 5); E(px + 110, py + 80, 26, 18, CO, 5);
        catHead(px, py, 1.15, 0.42 - 0.12 * toCam, { lx: lx, ly: ly, wide: 1 + 0.25 * (lookA - lookB * 0.5), twitch: tw, shut: [blink(t, 1.1), blink(t, 1.16) || (toCam > 0.9 && t < TIBURON + 1.05)] });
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
