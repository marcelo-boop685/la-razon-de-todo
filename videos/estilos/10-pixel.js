  // ===== 10. PIXEL ART RETRO: como videojuego de 8 bits, con marcador y vidas =====
  const SMALL = document.createElement("canvas"); SMALL.width = 180; SMALL.height = 320; const sg = SMALL.getContext("2d");
  function pix(fn) { // dibuja la escena completa y la baja a 180x320 pixeles
    const main = c; const g = OFF.getContext("2d"); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, WD, HT); c = g; try { fn(); } finally { c = main; }
    sg.imageSmoothingEnabled = true; sg.clearRect(0, 0, 180, 320); sg.drawImage(OFF, 0, 0, 180, 320);
    // reduce colores (posterizado) para que se vea de consola vieja
    const im = sg.getImageData(0, 0, 180, 320), d = im.data; for (let i = 0; i < d.length; i += 4) for (let j = 0; j < 3; j++) d[i + j] = Math.round(d[i + j] / 51) * 51; sg.putImageData(im, 0, 0);
    c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.imageSmoothingEnabled = false; c.drawImage(SMALL, 0, 0, WD, HT); c.restore(); }
  const PF = '"Courier New", monospace';
  function ptx(s, x, y, size, col, al) { c.font = "900 " + size + "px " + PF; c.textAlign = al || "center"; c.textBaseline = "middle"; c.fillStyle = "#000"; for (const [dx, dy] of [[6, 6], [-3, 0], [3, 0], [0, 3], [0, -3]]) c.fillText(s, x + dx, y + dy); c.fillStyle = col; c.fillText(s, x, y); }
  function heart(x, y, s, col) { const P = [[1, 0], [2, 0], [4, 0], [5, 0], [0, 1], [1, 1], [2, 1], [3, 1], [4, 1], [5, 1], [6, 1], [0, 2], [1, 2], [2, 2], [3, 2], [4, 2], [5, 2], [6, 2], [1, 3], [2, 3], [3, 3], [4, 3], [5, 3], [2, 4], [3, 4], [4, 4], [3, 5]]; for (const [a, b] of P) RT(x + a * s, y + b * s, s, s, col, 0); }
  function hud(t, lives, broke) { screen(); RT(0, 0, WD, 170, "#000", 0); ptx("VIENA", 60, 60, 44, "#fff", "left"); ptx("1846", 60, 115, 44, "#ffd23f", "left");
    ptx("NIVEL 1-1", 1020, 60, 44, "#fff", "right"); for (let i = 0; i < 5; i++) heart(640 + i * 72, 95, 8, i < lives ? "#ff3b5c" : (broke && i === lives ? (Math.floor(t * 10) % 2 ? "#ff3b5c" : "#333") : "#333")); }
  function pop8(s, x, y, size, col, t0, t) { if (t < t0) return; const k = Math.floor(clamp((t - t0) * 8, 0, 1) * 4) / 4; c.save(); c.translate(x, y); c.scale(0.5 + 0.5 * k, 0.5 + 0.5 * k); ptx(s, 0, 0, size, col); c.restore(); }
  const SH = [
    [0, (t) => { pix(() => { const k = eo(0, 2, t); cam(540, mix(1200, 1000, k), 1.0); hospital(t); }); hud(t, 5); pop8("PRESIONA START", 540, 1250, 56, Math.floor(t * 3) % 2 ? "#fff" : "#ffd23f", 0.3, t); }],
    [NADIE, (t) => { pix(() => { cam(540, 1050, 1.0); ward(t, { dark: true }); const x = mix(1200, 600, eo(NADIE, NADIE + 0.8, t)); mom({ x: x, y: 1500, s: 1.4, eyes: "big", mouth: "frown", tears: true, legs: [Math.sin(t * 12) * 0.3, -Math.sin(t * 12) * 0.3] }); }); hud(t, 5);
      pop8("¡AHÍ NO!", 540, 420, 110, "#ff3b5c", QUERIA, t); }],
    [VIENA, (t) => { pix(() => { cam(540, 960, 1.0); RT(-900, -900, 2900, 3800, "#5c94fc", 0); for (let i = 0; i < 20; i++) RT(-200 + i * 90, 1500, 86, 86, "#c84c0c", 5);
        for (let i = 0; i < 2; i++) { const x = 200 + i * 440; RT(x, 760, 240, 740, i ? "#00a800" : "#6b6b6b", 8); RT(x + 70, 1100, 100, 400, "#000", 0); } }); hud(t, 5);
      pop8("SALA 1", 320, 650, 64, "#fff", DOS, t); pop8("SALA 2", 760, 650, 64, "#fff", DOS + 0.3, t); }],
    [ENLA, (t) => { pix(() => { cam(540, 1050, 1.0); ward(t, {}); midw({ x: 300, y: 1500, s: 1.2, eyes: "dot", mouth: "smile" }); for (let i = 0; i < 3; i++) mom({ x: 560 + i * 180, y: 1500 - Math.max(0, Math.sin((t - CASI - i * 0.2) * 6)) * 60 * (t > CASI ? 1 : 0), s: 0.95, eyes: "happy", mouth: "smile", ph: i }); }); hud(t, 5);
      pop8("PARTERAS", 540, 420, 90, "#7cfc00", PARTE, t); pop8("+1UP  ✓", 540, 560, 70, "#ffd23f", BIEN, t); }],
    [PERO, (t) => { const shake = t > DIEZ && t < DIEZ + 0.4 ? 14 : 0; pix(() => { cam(540, 1050, 1.0, shake); ward(t, { dark: true }); for (let i = 0; i < 3; i++) doc({ x: 230 + i * 310, y: 1500, s: 1.1, flip: i === 2 }); }); const broke = t > DIEZ; hud(t, broke ? 4 : 5, broke);
      pop8("DOCTORES", 540, 420, 90, "#ff3b5c", DOCT, t); pop8("1 DE CADA 10", 540, 600, 80, "#fff", UNA, t); }],
  ];
  run(SH, (t) => { c.globalAlpha = 0.12; for (let y = 0; y < HT; y += 6) RT(0, y, WD, 2, "#000", 0); });
