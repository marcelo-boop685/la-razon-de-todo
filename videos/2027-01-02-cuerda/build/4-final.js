
  // ================= SUBTÍTULOS (iguales a los de Juliane) =================
  const FR0 = []; { let i = 0; for (const n of GUION.NF) { FR0.push(GUION.W.slice(i, i + n)); i += n; } }
  function subs(t) { for (let i = 0; i < FR0.length; i++) { const g = FR0[i], a = g[0].s - 0.03, end = Math.min(g[g.length - 1].e + 0.55, i + 1 < FR0.length ? FR0[i + 1][0].s - 0.04 : 99); if (t < a || t > end) continue; c.font = "700 62px Montserrat"; const sp = 18, ws = g.map((x) => c.measureText(x.t).width), tot = ws.reduce((p, q) => p + q, 0) + sp * (g.length - 1); let x = 540 - tot / 2; c.textBaseline = "middle"; c.textAlign = "left"; let n = 0; g.forEach((z, j) => { if (t >= z.s - 0.03) n = j; }); g.forEach((z, j) => { const tj = z.s - 0.03, al = lin(tj - 0.02, tj + 0.1, t); if (al > 0) { c.globalAlpha = al; c.shadowColor = "rgba(0,0,10,0.9)"; c.shadowBlur = 22; c.shadowOffsetY = 3; c.fillStyle = j === n ? "#ffffff" : "rgba(214,222,242,0.82)"; c.fillText(z.t, x, 395 + (1 - al) * 10); c.fillText(z.t, x, 395 + (1 - al) * 10); } x += ws[j] + sp; }); c.globalAlpha = 1; c.shadowBlur = 0; c.shadowOffsetY = 0; c.shadowColor = "transparent"; } }
  function negro(t) { velo("235,245,255", 0.9 * Math.exp(-(t - E.NEG) * 16)); }
  const ESC = [[0, caes], [E.GRI, grieta], [E.NEG, negro], [E.OJO, ojos], [E.FUERA, fuera], [E.SUBIR, subir], [E.VER, ver], [E.BAJA, baja], [E.TUN, tunel], [E.VISTA, vista], [E.ARR, arrastra], [E.CAMP, campamento], [E.REW, rebobina], [E.ATRAS, atras], [E.NAVAJA, navaja], [E.CAE2, cae2], [E.SOLO, solo], [E.AB, ab]];
  function escena(t) { let f = caes; for (const [a, g] of ESC) if (t >= a) f = g; c.save(); f(t); c.restore(); }
  function renderAt(t) { window.__lastT = t; c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = "source-over"; c.shadowBlur = 0; c.filter = "none"; c.fillStyle = "#000"; c.fillRect(0, 0, W, H); escena(t);
    if (t < E.NEG || t > E.OJO) { const fr = Math.round(t * 30); c.save(); c.globalCompositeOperation = "overlay"; c.globalAlpha = 0.1; c.drawImage(grain, -((fr * 97) % 200), -((fr * 53) % 300), W * 1.3, H * 1.3); c.restore(); }
    subs(t); }
  window.__renderAt = renderAt; window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => renderAt(window.__lastT || 0)); renderAt(0);
})();
