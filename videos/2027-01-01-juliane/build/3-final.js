  // ---- subtítulos (palabra por palabra)
  // mismas frases, tamaño, lugar y color que la prueba de 10 s; el tiempo de cada palabra sale de la voz
  const NF = [6, 2, 2, 4, 5, 4, 3, 3, 3, 2, 1, 5, 1, 5, 3, 4, 4, 4, 3, 5, 3, 5, 2, 3, 3, 3, 2, 2, 3, 5, 1, 5, 4, 3, 4, 6, 3, 4, 4, 4, 4], FR0 = []; { let i = 0; for (const n of NF) { FR0.push(WORDS.slice(i, i + n).map((w) => ({ t: w.t === "PARTE" ? "parte" : w.t === "CAES," ? "caes," : w.t, s: w.s, e: w.e }))); i += n; } if (i !== WORDS.length) throw new Error("frases " + i + " palabras " + WORDS.length); }
  function subs(t) { for (let i = 0; i < FR0.length; i++) { const g = FR0[i], a = g[0].s - 0.03, end = Math.min(g[g.length - 1].e + 0.55, i + 1 < FR0.length ? FR0[i + 1][0].s - 0.04 : 99); if (t < a || t > end) continue; c.font = "700 62px Montserrat"; const sp = 18, ws = g.map((x) => c.measureText(x.t).width), tot = ws.reduce((p, q) => p + q, 0) + sp * (g.length - 1); let x = 540 - tot / 2; c.textBaseline = "middle"; c.textAlign = "left"; let n = 0; g.forEach((z, j) => { if (t >= z.s - 0.03) n = j; }); g.forEach((z, j) => { const tj = z.s - 0.03, al = lin(tj - 0.02, tj + 0.1, t); if (al > 0) { c.globalAlpha = al; c.shadowColor = "rgba(0,0,10,0.9)"; c.shadowBlur = 22; c.shadowOffsetY = 3; c.fillStyle = j === n ? "#ffffff" : "rgba(214,222,242,0.82)"; c.fillText(z.t, x, 395 + (1 - al) * 10); c.fillText(z.t, x, 395 + (1 - al) * 10); } x += ws[j] + sp; }); c.globalAlpha = 1; c.shadowBlur = 0; c.shadowOffsetY = 0; c.shadowColor = "transparent"; } }

  function renderAt(t) { window.__lastT = t; c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = "source-over"; c.shadowBlur = 0; c.fillStyle = "#000"; c.fillRect(0, 0, W, H); if (t >= T.NEGRO) { historia(t); final(t, 0); return; }
    c.save(); if (t < T.CAE) cabina(t); else caida(t); c.restore();
    const wh = Math.max(Math.exp(-Math.abs(t - T.CAE) * (t < T.CAE ? 16 : 5)), 0.55 * (t >= T.ROMPE ? Math.exp(-(t - T.ROMPE) * 12) : 0)); if (wh > 0.01) { c.fillStyle = `rgba(222,232,255,${wh})`; c.fillRect(0, 0, W, H); }
final(t, 0.62); }
  function final(t, v) { if (v) { c.fillStyle = RG(540, 860, 620, 1280, ["rgba(3,4,14,0)", `rgba(3,4,14,${v})`]); c.fillRect(0, 0, W, H); }
    if (t < T.NEGRO || t > E.UP) { const fr = Math.round(t * 30); c.save(); c.globalCompositeOperation = "overlay"; c.globalAlpha = 0.1; c.drawImage(grain, -((fr * 97) % 200), -((fr * 53) % 300), W * 1.3, H * 1.3); c.restore(); }
    c.fillStyle = `rgba(0,0,0,${1 - lin(0, 0.18, t)})`; c.fillRect(0, 0, W, H); subs(t); }
  window.__renderAt = renderAt; window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => renderAt(window.__lastT || 0)); renderAt(0);
})();
