"""Arma el video del 31 de diciembre (mineros): s1 (canvas), subs (1 palabra, estilo Rick), index.html con voz, música y efectos."""
import json, pathlib, re, unicodedata, subprocess, html
ROOT = pathlib.Path(__file__).resolve().parent.parent
WORDS = json.loads((ROOT / "assets" / "words.json").read_text())
TOTAL = round(WORDS[-1]["end"] + 0.9, 1)
def norm(x):
    x = unicodedata.normalize("NFD", x.lower()); return re.sub(r"[^a-z0-9]", "", "".join(c for c in x if unicodedata.category(c) != "Mn"))
WN = [[norm(w["text"]), w["start"]] for w in WORDS]
def at(p, after=0):
    for k, s in WN:
        if s >= after - 0.01 and k.startswith(p): return s
    raise SystemExit("sin palabra " + p)
js = ((ROOT / "build" / "dibujo-base.js").read_text() + (ROOT / "build" / "dibujo-extra.js").read_text() + (ROOT / "build" / "dibujo-esc.js").read_text()).replace("__TIMES__", json.dumps({"w": WN, "total": TOTAL}))
(ROOT / "compositions" / "s1.html").write_text(f"""<template>
  <style>#root{{position:absolute;inset:0;background:#000}}#cv{{position:absolute;left:0;top:0;width:1080px;height:1920px}}</style>
  <div id="root" data-composition-id="s1" data-width="1080" data-height="1920" data-duration="{TOTAL}">
    <canvas id="cv" width="1080" height="1920"></canvas>
    <div style="position:absolute;left:0;top:0;opacity:0.01;font-family:Nunito;font-weight:900;font-size:20px">Nunito ÁÉÍÓÚ 0123 ✓✗👀</div>
  </div>
  <script>
{js}
    window.__timelines = window.__timelines || {{}};
    const tl = gsap.timeline({{ paused: true }});
    tl.set({{}}, {{}}, {TOTAL});
    window.__timelines["s1"] = tl;
  </script>
</template>
""")
# ---------- subtítulos: una palabra a la vez (como la referencia) ----------
CLAVE = set("17 nadie taladro algo amarrado chile 2010 mina derrumba 33 atrapados 700 familias fallan comida atun dos atraviesa roca lado notas papelito rojas estamos bien refugio 52 capsula hombros salieron".split())
markup, tw = [], []
for i, w in enumerate(WORDS):
    s = max(0.0, w["start"] - 0.03); e = (WORDS[i + 1]["start"] - 0.03) if i + 1 < len(WORDS) else TOTAL - 0.05
    e = min(e, w["end"] + 0.5); t = w["text"].replace('"', "")
    cls = ' class="k"' if norm(t) in CLAVE else ""
    markup.append(f'    <div id="sg{i}" class="clip grp" data-layout-allow-safe-zone data-start="{s:.3f}" data-duration="{max(0.08, e - s):.3f}" data-track-index="0"><span id="st{i}"{cls}>{html.escape(t)}</span></div>')
    tw.append(f'tl.fromTo("#st{i}", {{scale: 0.8}}, {{scale: 1, duration: 0.08, ease: "back.out(3)"}}, {s:.3f});')
(ROOT / "compositions" / "subs.html").write_text(f"""<template>
  <style>
    #root {{ position: absolute; inset: 0; pointer-events: none; }}
    #root .grp {{ position: absolute; left: 90px; top: 1290px; width: 900px; height: 140px; display: flex; align-items: center; justify-content: center; }}
    #root .grp span {{ display: inline-block; font-family: "Nunito", sans-serif; font-weight: 900; font-size: 78px; color: #fff; white-space: nowrap;
      -webkit-text-stroke: 14px #111; paint-order: stroke fill; text-shadow: 0 6px 14px rgba(0,0,0,0.45); }}
    #root .grp span.k {{ color: #ffd43b; }}
  </style>
  <div id="root" data-composition-id="subs" data-width="1080" data-height="1920">
{chr(10).join(markup)}
  </div>
  <script>
    const tl = gsap.timeline({{ paused: true }});
    {(chr(10) + '    ').join(tw)}
    window.__timelines["subs"] = tl;
  </script>
</template>
""")
# ---------- audio ----------
subprocess.run(["python3", str(ROOT / "build" / "musica.py"), str(TOTAL), str(ROOT / "assets" / "musica.mp3")], check=True)
LEN = {p.stem: round(float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(p)], capture_output=True, text=True).stdout), 2) for p in (ROOT / "assets" / "sfx").glob("*.wav")}
CUTS = [at("nadie"), at("y", 4), at("chile"), at("una", 8.6), at("y", 9.9), at("700"), at("arriba"), at("las", 16.4), at("y", 19.1), at("abajo"), at("se", 22.2), at("cada"), at("escuchan"), at("hasta"), at("justo"), at("le", 31), at("y", 32.1), at("en", 33.4), at("dice"), at("sacarlos"), at("uno", 41), at("capsula"), at("y", 44.7)]
FX = [(c - 0.1, "whoosh1" if i % 2 else "whoosh2", 0.2) for i, c in enumerate(CUTS)]
CH = at("chile"); ATR = at("atraviesa"); EST = at("estamos"); UNO = at("uno", 41)
FX += [(0.0, "v_subdrop", 0.4), (0.0, "dron2", 0.32), (0.05, "latido", 0.55), (0.5, "v_gota", 0.4), (2.3, "v_gota", 0.35), (0.1, "contador", 0.3), (at("nadie") - 0.05, "viento", 0.3),
       (at("y", 4) - 0.02, "v_maquina", 0.35), (CH - 2.4, "riser2", 0.3), (at("algo", 6) - 0.05, "revela", 0.45), (CH - 0.05, "pop1", 0.4), (at("2010") - 0.05, "ding", 0.45),
       (at("derrumba") - 0.1, "retumbo", 0.6), (at("derrumba") - 0.05, "boom", 0.45), (at("derrumba") + 0.1, "crac", 0.4), (at("33") - 0.05, "contador", 0.3), (at("700") - 0.05, "v_subdrop", 0.4), (at("700"), "v_whsand", 0.35),
       (at("arriba") - 0.05, "viento", 0.3), (at("familias") - 0.05, "v_murmullo", 0.25), (at("perforan") - 0.1, "v_maquina", 0.35), (at("fallan") - 0.05, "error", 0.4), (at("fallan") + 0.25, "error2", 0.35),
       (at("abajo") - 0.05, "v_gota", 0.4), (at("cucharadas") - 0.1, "v_metal", 0.3), (at("dos", 22.9) + 0.2, "v_metal", 0.3), (at("cada") - 0.05, "ding", 0.4), (at("escuchan") - 0.05, "vibra", 0.45), (at("acercarse") - 0.05, "vibra", 0.55), (at("alejarse"), "v_subdrop", 0.3),
       (at("hasta") - 0.05, "riser2", 0.3), (ATR - 0.04, "impacto", 0.6), (ATR, "crac", 0.5), (ATR + 0.05, "boom", 0.4), (at("justo") - 0.05, "aplauso", 0.35), (at("amarran") - 0.05, "papel", 0.5), (at("sacan") - 0.4, "v_maquina", 0.3),
       (at("papelito") - 0.05, "v_pagina", 0.5), (at("rojas") - 0.05, "v_pluma", 0.4), (at("dice") - 0.05, "v_subdrop", 0.35), (EST - 0.05, "revela", 0.55), (at("33", 37.5) - 0.02, "aplauso", 0.45), (at("33", 37.5), "ding", 0.4),
       (at("sacarlos") - 0.05, "v_maquina", 0.25), (at("52") - 0.05, "contador", 0.3), (at("capsula") - 0.05, "v_metal", 0.35), (at("salieron") - 0.05, "aplauso", 0.55), (at("salieron"), "brillo2", 0.4), (at("33", 45) - 0.05, "boom", 0.3)]
FX += [(UNO + i * 0.35, "pop2" if i % 2 else "pop1", 0.25) for i in range(4)]
CAP = {"dron2": CH + 0.2, "latido": CH, "contador": CH, "v_maquina": CH, "viento": at("las", 16.4)}
AUS0 = CH - 0.1
FX = sorted(f for f in FX if 0 <= f[0] < TOTAL - 0.1)
lanes, lines = {}, []
for n, (t, s, v) in enumerate(FX):
    ln = 5
    while lanes.get(ln, -1) > t: ln += 1
    cp = CAP.get(s, 1e9); d = min(LEN[s], TOTAL - t, cp - t if cp > t else 1e9); lanes[ln] = t + d
    lines.append(f'      <audio id="fx{n:02d}" src="assets/sfx/{s}.wav" data-start="{t:.2f}" data-duration="{d:.2f}" data-track-index="{ln}" data-volume="{v}"></audio>')
VOZ = round(float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(ROOT / "assets" / "voz.mp3")], capture_output=True, text=True).stdout), 2)
(ROOT / "index.html").write_text(f"""<!doctype html>
<html lang="es" data-resolution="portrait">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=1080, height=1920" />
    <script src="assets/vendor/gsap.min.js"></script>
    <style>
      * {{ margin: 0; padding: 0; box-sizing: border-box; }}
      html, body {{ margin: 0; width: 1080px; height: 1920px; overflow: hidden; background: #000; }}
    </style>
  </head>
  <body>
    <div id="root" data-composition-id="main" data-start="0" data-duration="{TOTAL}" data-width="1080" data-height="1920">
      <div id="s1" data-composition-id="s1" data-composition-src="compositions/s1.html" data-start="0" data-duration="{TOTAL}" data-track-index="1" data-track-kind="graphics" data-width="1080" data-height="1920"></div>
      <div id="subs" data-composition-id="subs" data-composition-src="compositions/subs.html" data-start="0" data-duration="{TOTAL}" data-track-index="3" data-track-kind="captions" data-width="1080" data-height="1920" style="z-index:10"></div>
      <audio id="musica" src="assets/musica.mp3" data-start="{AUS0:.2f}" data-duration="{TOTAL - AUS0:.2f}" data-track-index="30" data-volume="0.13"></audio>
      <audio id="voz" src="assets/voz.mp3" data-start="0" data-duration="{min(VOZ, TOTAL):.2f}" data-track-index="4" data-volume="1"></audio>
{chr(10).join(lines)}
    </div>
    <script>
      window.__timelines = window.__timelines || {{}};
      const tl = gsap.timeline({{ paused: true }});
      tl.set({{}}, {{}}, {TOTAL});
      window.__timelines["main"] = tl;
    </script>
  </body>
</html>
""")
print("ok TOTAL", TOTAL, len(FX), "efectos")
