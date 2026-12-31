"""Arma el video del 31 de diciembre (uvas): s1 (canvas), subs (1 palabra, estilo Rick), index.html con voz, música y efectos."""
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
CLAVE = set("noche millones rarisimo 12 uvas campanada deseo atragantan mesa quien inventó invento 1909 espana sobraron suerte periodicos 1882 raro madrid plaza campanadas burlarse ricos champan deseos broma 140".split())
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
CUTS = [at("millones"), at("algo", 2.5), at("y", 4.1), at("a", 5.9), at("se", 7.1), at("una", 9.3), at("unos"), at("otros"), at("y", 13.8), at("pero"), at("mucha"), at("cuando"), at("y", 22.4), at("pero", 24.6), at("que", 27), at("madrid"), at("comer", 31), at("para", 32.7), at("ricos"), at("o", 35.6), at("esta", 36.4), at("con", 38.8)]
FX = [(c - 0.1, "whoosh1" if i % 2 else "whoosh2", 0.2) for i, c in enumerate(CUTS)]
ALAS = at("a", 5.9); SEV = at("se", 7.1); UNA = at("una", 9.3); CAMPS = at("campanadas")
FX += [(0.0, "v_subdrop", 0.4), (0.0, "dron2", 0.3), (0.05, "latido", 0.55), (0.0, "tictac", 0.45), (at("millones") - 0.04, "boom", 0.3), (at("algo", 2.5) + 0.25, "inflar", 0.5), (at("por", 5.3) - 0.04, "v_subdrop", 0.35), (ALAS - 2.2, "riser2", 0.25),
       (at("punto") - 0.02, "campana", 0.6), (at("punto") - 0.02, "impacto", 0.3)]
FX += [(SEV + i * (UNA - SEV) / 13, "pop1" if i % 2 else "pop2", 0.3) for i in range(12)]
FX += [(UNA + i * 0.48, "campana", 0.45) for i in range(4)]
FX += [(at("deseo") - 0.05, "magia", 0.45), (at("atragantan") - 0.02, "golpe", 0.4), (at("atragantan") + 0.35, "golpe", 0.35), (at("atragantan") + 0.7, "golpe", 0.3), (at("mesa") - 0.2, "pop2", 0.45),
       (at("quien") - 0.05, "v_subdrop", 0.4), (at("quien") - 0.05, "dron2", 0.25), (at("1909") - 0.05, "revela", 0.5), (at("sobraron") - 0.02, "boing", 0.35)]
FX += [(at("sobraron") + 0.1 + i * 0.12, "v_pop", 0.22) for i in range(10)]
FX += [(at("suerte") - 0.05, "ding", 0.5), (at("pero", 24.6) - 0.02, "v_whcine", 0.4), (at("pero", 24.6) + 0.3, "papel", 0.5), (at("1882") - 0.04, "impacto", 0.45), (at("raro") - 0.05, "magia", 0.35),
       (at("madrid") - 0.04, "v_murmullo", 0.35), (at("madrid") + 0.3, "campana", 0.25)]
FX += [(CAMPS + i * 0.4, "campana", 0.4) for i in range(3)]
FX += [(at("burlarse") - 0.05, "risa", 0.45), (at("ricos") - 0.05, "pop1", 0.35), (at("champan") - 0.03, "vidrio", 0.25), (at("o", 35.6) - 0.05, "v_subdrop", 0.3), (at("12", 37.5) - 0.05, "brillo2", 0.4),
       (at("broma") - 0.05, "risa", 0.3), (at("140") - 0.05, "revela", 0.55), (at("140") + 0.05, "boom", 0.25), (at("140") + 0.3, "aplauso", 0.35)]
CAP = {"dron2": ALAS + 0.2, "latido": ALAS, "tictac": ALAS, "v_murmullo": at("para", 32.7)}
AUS0 = ALAS - 0.1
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
