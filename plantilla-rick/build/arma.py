"""Arma el video del avión: s1 (canvas), subs (1 palabra, estilo Rick), index.html con voz, música y efectos."""
import json, pathlib, re, unicodedata, subprocess, html
ROOT = pathlib.Path(__file__).resolve().parent.parent
WORDS = json.loads((ROOT / "assets" / "words.json").read_text())
TOTAL = round(WORDS[-1]["end"] + 1.4, 1)
def norm(x):
    x = unicodedata.normalize("NFD", x.lower()); return re.sub(r"[^a-z0-9]", "", "".join(c for c in x if unicodedata.category(c) != "Mn"))
WN = [[norm(w["text"]), w["start"]] for w in WORDS]
def at(p, after=0):
    for k, s in WN:
        if s >= after - 0.01 and k.startswith(p): return s
    raise SystemExit("sin palabra " + p)
js = ((ROOT / "build" / "dibujo-base.js").read_text() + (ROOT / "build" / "dibujo-esc.js").read_text()).replace("__TIMES__", json.dumps({"w": WN, "total": TOTAL}))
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
CLAVE = {"1952", "avion", "moderno", "ventanas", "partir", "aire", "comet", "doble", "cuadradas", "casa", "todos", "mar", "pedazos", "nadie", "arreglos", "volar", "otro", "cayo", "alberca", "gigante", "agua", "miles", "crac", "grieta", "esquina", "globo", "fuerza", "piedra", "curva", "resbala", "amontona", "punto", "metal", "cansa", "rompe", "redonda"}
markup, tw = [], []
for i, w in enumerate(WORDS):
    s = max(0.0, w["start"] - 0.03); e = (WORDS[i + 1]["start"] - 0.03) if i + 1 < len(WORDS) else TOTAL - 0.3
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
CUTS = [at("este"), at("mas"), at("ventanas"), at("partir") + 0.25, at("se", 7.5), at("volaba"), at("tenia"), at("como", 13), at("todos"), at("hasta"), at("un", 18.3), at("nadie"), at("le"), at("y", 23.3), at("semanas"), at("otro"),
        at("entonces"), at("inflaban"), at("como", 33.4), at("hasta", 35.3), at("justo"), at("mira"), at("la", 41.2), at("esa"), at("como", 44.9), at("en", 46.6), at("pero"), at("vuelo"), at("hasta", 54.2), at("por", 55.5), at("es", 58.5)]
FX = [(c - 0.1, "whoosh1" if i % 2 else "whoosh2", 0.22) for i, c in enumerate(CUTS)]
FX += [(0.0, "jet", 0.5), (0.25, "pop2", 0.5), (at("mas") - 0.1, "jet", 0.55), (at("mas"), "pop1", 0.45), (at("partir"), "crac", 0.5), (at("partir") + 0.3, "retumbo", 0.5), (at("comet"), "ding", 0.5),
       (at("doble") + 0.6, "pop2", 0.5), (at("cuadradas") - 0.1, "pop1", 0.5), (at("casa") - 0.15, "pop2", 0.45), (at("todos"), "aplauso", 0.25), (at("mar"), "viento", 0.35), (at("rompio") - 0.02, "boom", 0.6), (at("rompio"), "vidrio", 0.35),
       (at("pedazos") + 0.2, "agua", 0.5), (at("nadie") + 0.2, "pop1", 0.4), (at("nadie") + 0.5, "pop1", 0.4), (at("nadie") + 0.8, "pop1", 0.4), (at("arreglos"), "key", 0.5), (at("arreglos") + 0.2, "ding", 0.45), (at("y", 23.3), "jet", 0.5),
       (at("semanas"), "tictac", 0.35), (at("otro"), "whoosh2", 0.4), (at("cayo") - 0.05, "golpe", 0.7), (at("alberca") - 0.1, "agua", 0.45), (at("inflaban"), "inflar", 0.45), (at("una", 32.2), "burbujas", 0.4), (at("como", 33.4), "tic", 0.4),
       (at("hasta", 35.3), "heartbeat", 0.5), (at("crac") - 0.03, "crac", 0.9), (at("crac"), "golpe", 0.5), (at("esquina") - 0.1, "pop2", 0.5), (at("mira"), "pop1", 0.45), (at("infla", 41), "inflar", 0.45), (at("globo") - 0.2, "boing", 0.4),
       (at("agua", 45), "agua", 0.3), (at("resbala") - 0.1, "ding", 0.45), (at("amontona") - 0.1, "alarma", 0.2), (at("cansa"), "zumbido", 0.3), (at("rompe"), "crac", 0.8), (at("rompe") + 0.05, "boom", 0.4), (at("redonda"), "ding", 0.6)]
FX = sorted(f for f in FX if 0 <= f[0] < TOTAL - 0.1)
lanes, lines = {}, []
for n, (t, s, v) in enumerate(FX):
    ln = 5
    while lanes.get(ln, -1) > t: ln += 1
    d = min(LEN[s], TOTAL - t); lanes[ln] = t + d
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
      <audio id="musica" src="assets/musica.mp3" data-start="0" data-duration="{TOTAL}" data-track-index="30" data-volume="0.13"></audio>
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
