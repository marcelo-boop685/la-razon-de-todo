  // ===== 8. ISOMÉTRICO: maqueta 3D vista desde arriba en diagonal; la cámara vuela entre cuartos =====
  const ISO = (x, y, z) => [(x - y) * 0.866, (x + y) * 0.5 - z];
  function box(x, y, z, w, d, h, top, left, right) { const p = (a, b, cc) => ISO(a, b, cc);
    const A = p(x, y + d, z), B = p(x + w, y + d, z), Cc = p(x + w, y, z), D = p(x, y, z + h), E2 = p(x, y + d, z + h), F = p(x + w, y + d, z + h), G = p(x + w, y, z + h);
    PL([A[0], A[1], B[0], B[1], F[0], F[1], E2[0], E2[1]], left, 4); PL([B[0], B[1], Cc[0], Cc[1], G[0], G[1], F[0], F[1]], right, 4); PL([D[0], D[1], G[0], G[1], F[0], F[1], E2[0], E2[1]], top, 4); }
  function isoTX(s, x, y, z, size, col) { const [a, b] = ISO(x, y, z); TX(s, a, b, size, col, { st: 10, sc: "#1e1517" }); }
  function person(x, y, col, s, t, ph, o) { o = o || {}; const [a, b] = ISO(x, y, 0); const bob = Math.abs(Math.sin(t * 6 + ph)) * (o.walk ? 8 : 0);
    E(a, b, 26 * s, 13 * s, "rgba(0,0,0,0.2)", 0); RR(a - 22 * s, b - 90 * s - bob, 44 * s, 80 * s, 20 * s, col, 4); C(a, b - 112 * s - bob, 24 * s, "#fdfdfd", 4); if (o.hair) { c.beginPath(); c.arc(a, b - 112 * s - bob, 24 * s, PI * 1.05, PI * 1.95); c.closePath(); fs(o.hair, 4); } if (o.belly) E(a + 14 * s, b - 52 * s - bob, 18 * s, 20 * s, col, 4); }
  function bedI(x, y, t, ph, sad) { box(x, y, 0, 70, 140, 30, "#fff", "#d6d6e0", "#b8b8c8"); box(x, y + 100, 30, 70, 40, 18, sad ? "#c9b0c0" : "#b8c8e8", "#9aa8c8", "#8a98b8"); const [a, b] = ISO(x + 35, y + 25, 50); C(a, b, 18, "#fdfdfd", 4); }
  function ground() { RT(0, 0, WD, HT, LG(0, 0, 0, HT, ["#bfe3f2", "#e7f4ea"]), 0); }
  function building(t) {
    box(-420, -420, -40, 840, 840, 40, "#9bd18a", "#7fb46f", "#6a9c5c");
    box(-300, -260, 0, 600, 520, 300, "#e9dcc0", "#d8c39c", "#c4ab80"); box(-320, -280, 300, 640, 560, 30, "#b45a44", "#9a4a38", "#853e2e");
    for (let i = 0; i < 4; i++) for (let r = 0; r < 2; r++) { const [a, b] = ISO(-300 + 70 + i * 130, 260, 60 + r * 120); PL([a, b, a + 52, b - 30, a + 52, b - 100, a, b - 70], (i + r) % 3 ? "#f7d27a" : "#3c3f5f", 3); }
    for (let i = 0; i < 3; i++) for (let r = 0; r < 2; r++) { const [a, b] = ISO(300, -260 + 90 + i * 150, 60 + r * 120); PL([a, b, a - 52, b - 30, a - 52, b - 100, a, b - 70], (i + r) % 2 ? "#f7d27a" : "#3c3f5f", 3); }
  }
  function room(ox, t, col, kind, k) { // cuarto sin techo
    box(ox - 260, -260, -20, 520, 520, 20, kind ? "#f0e6d2" : "#4a4458", "#bba", "#998"); box(ox - 260, -260, 0, 20, 520, 160, col, col, col); box(ox - 260, -260, 0, 520, 20, 160, col, col, col);
    for (let i = 0; i < 3; i++) bedI(ox - 200 + i * 150, -180, t, i, !kind && i === 1 && t > DIEZ);
    if (k) for (let i = 0; i < 3; i++) person(ox - 170 + i * 150, 150, kind ? "#6fae7e" : "#26242e", 1.1, t, i, { hair: kind ? "#6b3d22" : "#2a1c14", walk: true });
  }
  function view(cx, cy, z, rot) { c.setTransform(1, 0, 0, 1, 0, 0); c.translate(540, 960); c.scale(z, z); c.translate(-cx, -cy); }
  const SH = [
    [0, (t) => { ground(); const k = eio(0, NADIE, t); view(0, mix(-120, -60, k), mix(0.7, 1.05, k)); building(t);
      const [a, b] = ISO(0, 0, 420 + Math.sin(t * 3) * 10); screen(); c.save(); c.setTransform(1, 0, 0, 1, 0, 0); tagBox("1846", 540, 330, 100, GOLD, INK, { k: pop(0.2, t), rot: -0.04 }); c.restore();
      if (t > HOSP) tagBox("HOSPITAL GENERAL", 540, 470, 56, "#fff", INK, { k: pop(HOSP, t) }); }],
    [NADIE, (t) => { ground(); view(0, -40, 1.25); building(t); for (let i = 0; i < 3; i++) person(-160 + i * 150, 380 + Math.sin(i) * 10, "#e98fb0", 1.3, t, i, { hair: "#8a4a2a", belly: true });
      screen(); tagBox("¡AHÍ NO!", 540, 360, 96, "#e8383d", "#fff", { k: pop(QUERIA, t), rot: -0.05 }); }],
    [VIENA, (t) => { ground(); const k = eio(VIENA, ENLA, t); view(mix(0, 0, k), mix(-60, 20, k), mix(1.0, 0.75, k)); room(-300, t, "#5a5470", 0, t > DOS); room(320, t, "#e3c9a0", 1, t > DOS + 0.3);
      screen(); tagBox("SALA 1", 300, 470, 60, "#26242e", "#fff", { k: pop(DOS, t) }); tagBox("SALA 2", 780, 470, 60, "#6fae7e", "#fff", { k: pop(DOS + 0.3, t) }); }],
    [ENLA, (t) => { ground(); const k = eio(ENLA, ENLA + 0.8, t); view(mix(10, 320, k), mix(20, 0, k), mix(0.75, 1.4, k)); room(-300, t, "#5a5470", 0, true); room(320, t, "#e3c9a0", 1, true);
      screen(); tagBox("PARTERAS", 540, 380, 80, "#6fae7e", "#fff", { k: pop(PARTE, t) }); if (t > BIEN) tagBox("✓ BIEN", 540, 520, 70, "#3ddc84", INK, { k: pop(BIEN, t) }); }],
    [PERO, (t) => { ground(); const k = eio(PERO, PERO + 0.8, t); view(mix(320, -300, k), 0, 1.4); room(-300, t, "#5a5470", 0, true); room(320, t, "#e3c9a0", 1, true);
      screen(); tagBox("DOCTORES", 540, 380, 80, "#26242e", "#fff", { k: pop(DOCT, t) }); if (t > UNA) tagBox("1 DE CADA 10", 540, 520, 76, "#e8383d", "#fff", { k: pop(DIEZ - 0.1, t), rot: -0.03 }); flash(DIEZ, t, 0.3, "rgba(255,60,60,"); }],
  ];
  run(SH, (t) => { c.fillStyle = RG(540, 960, 600, 1300, ["rgba(0,0,0,0)", "rgba(0,0,0,0.18)"]); c.fillRect(0, 0, WD, HT); });
