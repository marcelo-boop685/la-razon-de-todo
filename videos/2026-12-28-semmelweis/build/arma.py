"""Arma el video de Semmelweis: s1 (canvas), subs (1 palabra, estilo Rick), index.html con voz, música y efectos."""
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
CLAVE = {"1846", "hospital", "nadie", "bebe", "parteras", "bien", "doctores", "diez", "suplicaban", "semmelweis", "bisturi", "cadaver", "muere", "fiebre", "ve", "cadaveres", "directo", "manos", "simple", "lavense", "cloro", "cien", "ofenden", "matamos", "burlan", "sacan", "manicomio", "infectada", "germenes", "bichos", "chiquitos", "notes", "hoy", "todos", "lavan"}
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
CUTS = [at("este"), at("nadie"), at("en", 5.6), at("en", 8.1), at("casi"), at("pero"), at("moria"), at("las", 14.8), at("un", 17.3), at("no", 19), at("hasta"), at("corta") + 0.45, at("y", 23.8), at("y", 26.5),
        at("los", 27.8), at("sin", 30.6), at("les"), at("lavense"), at("las", 35.5), at("pero", 38), at("insinuas"), at("se", 42.4), at("lo", 43.5), at("y", 44.7), at("donde", 47), at("lo", 49.4), at("bichos"), at("viajan"), at("por", 55.3), at("todos", 57)]
FX = [(c - 0.1, "whoosh1" if i % 2 else "whoosh2", 0.22) for i, c in enumerate(CUTS)]
FX += [(0.0, "viento", 0.35), (0.25, "pop2", 0.5), (at("este") + 0.1, "pop1", 0.4), (at("nadie") + 0.6, "golpe", 0.45), (at("en", 5.6) + 0.2, "pop1", 0.4), (at("en", 5.6) + 0.6, "pop1", 0.4),
       (at("parteras"), "ding", 0.4), (at("bien") - 0.1, "aplauso", 0.25), (at("pero") + 0.4, "retumbo", 0.45), (at("diez") - 0.6, "golpe", 0.6), (at("suplicaban"), "gemido", 0.3), (at("semmelweis"), "ding", 0.5),
       (at("no", 19), "tic", 0.35), (at("corta"), "crac", 0.55), (at("corta") + 0.5, "pop2", 0.4), (at("fiebre"), "heartbeat", 0.5), (at("ve", 27), "ding", 0.6), (at("directo"), "pasos", 0.4),
       (at("sin", 30.6), "glup", 0.4), (at("lavense"), "agua", 0.5), (at("lavense") + 0.3, "burbujas", 0.4), (at("cien"), "ding", 0.55), (at("ofenden"), "golpe", 0.5), (at("matamos") - 0.3, "boom", 0.45),
       (at("burlan"), "risa", 0.4), (at("sacan"), "portazo", 0.6), (at("manicomio"), "retumbo2", 0.45), (at("herida"), "heartbeat", 0.45), (at("germenes"), "boing", 0.4), (at("bichos"), "pop1", 0.4), (at("bichos") + 0.3, "pop2", 0.4),
       (at("viajan"), "whoosh1", 0.3), (at("hoy"), "ding", 0.45), (at("lavan"), "agua", 0.5), (at("lavan") + 0.2, "burbujas", 0.4), (at("manos", 59), "ding", 0.6)]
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
