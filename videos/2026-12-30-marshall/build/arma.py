"""Arma el video del 30 de diciembre: s1 (canvas), subs (1 palabra, estilo Rick), index.html con voz, música y efectos."""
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
CLAVE = set("doctor caldo bacterias esposa 1984 barry marshall millones ulceras estomago medicos estres comida acido no alguien creen cerditos falla paciente mismo vaso toma nauseas vomito aliento diez camara estan lados respuesta entierran sacacorchos protege escudo quema calma antibioticos 2005 nobel aviso".split())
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
subprocess.run(["python3", str(ROOT / "build" / "oscura.py"), str(round(TOTAL - (at("australia") - 0.1), 2)), str(ROOT / "assets" / "musica.mp3")], check=True)
LEN = {p.stem: round(float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(p)], capture_output=True, text=True).stdout), 2) for p in (ROOT / "assets" / "sfx").glob("*.wav")}
CUTS = [at("caldo"), at("y", 3.7), at("por", 5.5), at("australia"), at("se", 9), at("millones"), at("heridas"), at("y", 13.8), at("es", 16.2), at("es", 17.1), at("es", 18.1), at("barry", 19), at("que", 20.2), at("y", 21.9), at("intenta"), at("y", 24.5), at("no", 25.2), at("solo"), at("el", 28.6), at("asi", 29.4), at("y", 30.7), at("tercer"), at("luego"), at("y", 34.7), at("dia", 36.2), at("le", 37), at("y", 38.8), at("bacterias", 39.5), at("esta", 41.7), at("se", 43.2), at("en", 44.7), at("y", 46.4), at("tu", 47.5), at("por", 49), at("se", 51.5), at("en", 53.1), at("y", 55.6)]
FX = [(c - 0.1, "whoosh1" if i % 2 else "whoosh2", 0.2) for i, c in enumerate(CUTS)]
FX += [(at("caldo") - 0.04, "burbujas", 0.45),
       (at("y", 3.7) - 0.04, "ding", 0.35),
       (at("algo", 5.9) - 0.04, "pop2", 0.4),
       (at("australia") - 0.04, "pop1", 0.45),
       (at("barry", 9.5) - 0.04, "pop2", 0.45),
       (at("ulceras") - 0.04, "gemido", 0.3),
       (at("heridas") - 0.04, "heartbeat", 0.55),
       (at("estres") - 0.04, "alarma", 0.18),
       (at("comida") - 0.04, "vapor", 0.3),
       (at("acido", 18) - 0.04, "burbujas", 0.5),
       (at("no", 19.8) - 0.04, "golpe", 0.5),
       (at("alguien") - 0.04, "heartbeat", 0.55),
       (at("creen") - 0.04, "risa", 0.45),
       (at("cerditos") - 0.04, "v_golpe", 0.45),
       (at("falla") - 0.04, "golpe", 0.5),
       (at("paciente", 26) - 0.04, "alarma", 0.2),
       (at("mismo", 28.8) - 0.04, "boom", 0.5),
       (at("agarra") - 0.04, "vidrio", 0.15),
       (at("toma", 31) - 0.04, "glup", 0.8),
       (at("nauseas") - 0.04, "gemido", 0.4),
       (at("vomito") - 0.04, "agua", 0.4),
       (at("aliento") - 0.04, "siseo", 0.45),
       (at("horrible") - 0.04, "v_golpe", 0.35),
       (at("diez") - 0.04, "ding", 0.5),
       (at("camara") - 0.04, "tic", 0.4),
       (at("estan", 39) - 0.04, "boom", 0.55),
       (at("bacterias", 39.5) - 0.04, "chillido", 0.25),
       (at("respuesta") - 0.04, "ding", 0.6),
       (at("sacacorchos") - 0.04, "vibra", 0.4),
       (at("capa") - 0.04, "pop1", 0.45),
       (at("escudo") - 0.04, "crac", 0.6),
       (at("acido", 47.9) - 0.04, "vapor", 0.5),
       (at("quema") - 0.04, "siseo", 0.5),
       (at("calma") - 0.04, "golpe", 0.4),
       (at("antibioticos") - 0.04, "ding", 0.55),
       (at("gano") - 0.04, "aplauso", 0.5),
       (at("nobel") - 0.04, "ding", 0.5),
       (at("si", 56.6) - 0.04, "pop2", 0.5)]
# suspenso del gancho (sin música hasta "Australia"): zumbido, latidos, golpe y subida
AUS0 = at("australia") - 0.1
FX += [(0.0, "v_subdrop", 0.4), (0.0, "dron2", 0.32), (0.05, "latido", 0.6), (3.6, "latido2", 0.65), (at("por", 5.5) - 0.04, "v_subdrop", 0.35), (AUS0 - 2.75, "riser2", 0.28)]
CAP = {"dron2": AUS0 + 0.25, "latido": AUS0, "latido2": AUS0}
FX = sorted(f for f in FX if 0 <= f[0] < TOTAL - 0.1)
lanes, lines = {}, []
for n, (t, s, v) in enumerate(FX):
    ln = 5
    while lanes.get(ln, -1) > t: ln += 1
    d = min(LEN[s], TOTAL - t, CAP.get(s, 1e9) - t); lanes[ln] = t + d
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
      <audio id="musica" src="assets/musica.mp3" data-start="{AUS0:.2f}" data-duration="{TOTAL - AUS0:.2f}" data-track-index="30" data-volume="0.5"></audio>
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
