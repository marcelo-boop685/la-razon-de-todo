"""Arma 8 clips de 15 s con la misma voz (primeros 15 s del video de Semmelweis), uno por estilo.
Uso: python3 arma.py [estilo]   (sin argumento arma los 8)"""
import json, pathlib, re, unicodedata, subprocess, html, shutil, sys
HERE = pathlib.Path(__file__).resolve().parent
SRC = HERE.parent / "2026-12-28-semmelweis"
REPO = HERE.parent.parent
TOTAL = 15.0
STYLES = {"1-cinetica": ("tech", "none"), "2-pizarron": ("story", "rick"), "3-papel": ("story", "box"), "4-siluetas": ("story", "serif"),
          "5-comic": ("tech", "comic"), "6-infografia": ("tech", "box"), "7-archivo": ("story", "serif"), "8-isometrico": ("tech", "rick"),
          "9-cuaderno": ("story", "rick"), "10-pixel": ("tech", "pixel"), "11-plano": ("tech", "mono"), "12-neon": ("tech", "neon")}
def norm(x):
    x = unicodedata.normalize("NFD", x.lower()); return re.sub(r"[^a-z0-9]", "", "".join(c for c in x if unicodedata.category(c) != "Mn"))
WORDS = [w for w in json.loads((SRC / "assets" / "words.json").read_text()) if w["start"] < 14.88]
WN = [[norm(w["text"]), w["start"]] for w in WORDS]
def at(p, after=0):
    for k, s in WN:
        if s >= after - 0.01 and k.startswith(p): return s
    raise SystemExit("sin palabra " + p)
COM = HERE / "comun_assets"; COM.mkdir(exist_ok=True)
if not (COM / "voz15.mp3").exists():
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", str(SRC / "assets" / "voz.mp3"), "-t", "14.95", "-af", "afade=t=out:st=14.8:d=0.15", str(COM / "voz15.mp3")], check=True)
    subprocess.run(["python3", str(SRC / "build" / "musica.py"), str(TOTAL), str(COM / "story.mp3")], check=True)
    subprocess.run(["python3", str(REPO / "herramientas" / "musica_tech.py"), str(TOTAL), str(COM / "tech.mp3")], check=True)
base = (REPO / "plantilla-rick" / "build" / "dibujo-base.js").read_text().replace('const cv = document.getElementById("cv"); const c = cv.getContext("2d");', 'const cv = document.getElementById("cv"); let c = cv.getContext("2d");')
assert "let c =" in base
comun = (HERE / "comun.js").read_text()
CUTS = [at("este"), at("nadie"), at("en", 5.6), at("en", 8.1), at("casi"), at("pero"), at("moria")]
FX = [(c - 0.1, "whoosh1" if i % 2 else "whoosh2", 0.25) for i, c in enumerate(CUTS)]
FX += [(0.2, "pop2", 0.5), (at("hospital"), "pop1", 0.45), (at("bebe"), "pop2", 0.4), (at("dos"), "pop1", 0.45), (at("parteras"), "ding", 0.4), (at("bien"), "ding", 0.45),
       (at("doctores"), "retumbo", 0.5), (at("diez") - 0.05, "golpe", 0.6)]
SUBCSS = {
 "pixel": "font-family:'Courier New',monospace;font-weight:900;font-size:66px;color:#fff;text-transform:uppercase;text-shadow:6px 6px 0 #000,-3px 0 0 #000,3px 0 0 #000,0 -3px 0 #000,0 3px 0 #000;",
 "mono": "font-family:'Courier New',monospace;font-weight:700;font-size:56px;color:#eaf4ff;border:3px solid #eaf4ff;padding:4px 26px 8px;text-transform:uppercase;",
 "neon": "font-family:'Nunito',sans-serif;font-weight:900;font-size:76px;color:#fff;text-shadow:0 0 10px #ff3fa4,0 0 26px #ff3fa4,0 0 50px #ff3fa4;",
 "rick": "font-family:'Nunito',sans-serif;font-weight:900;font-size:78px;color:#fff;-webkit-text-stroke:14px #111;paint-order:stroke fill;text-shadow:0 6px 14px rgba(0,0,0,.45);",
 "box": "font-family:'Nunito',sans-serif;font-weight:800;font-size:64px;color:#141414;background:#fff;padding:6px 30px 12px;border-radius:24px;box-shadow:0 8px 0 rgba(0,0,0,.25);",
 "serif": "font-family:Georgia,'DejaVu Serif',serif;font-weight:700;font-size:58px;color:#f3ead2;text-shadow:0 3px 10px rgba(0,0,0,.8);letter-spacing:1px;",
 "comic": "font-family:'Nunito',sans-serif;font-weight:900;font-style:italic;font-size:62px;color:#111;background:#ffd43b;border:6px solid #111;padding:2px 26px 8px;text-transform:uppercase;transform:rotate(-2deg);box-shadow:8px 8px 0 #111;",
}
SUBPOS = {"3-papel": 1580, "6-infografia": 1660, "5-comic": 1660, "8-isometrico": 1560, "9-cuaderno": 1560, "10-pixel": 1640, "11-plano": 200, "12-neon": 1680}
SUBTOP = {"pixel": 1300, "mono": 1300, "neon": 1300, "rick": 1290, "box": 1300, "serif": 1715, "comic": 1300}
def build(name):
    music, subs = STYLES[name]; D = HERE / name
    for sub in ["assets/sfx", "assets/vendor", "compositions"]: (D / sub).mkdir(parents=True, exist_ok=True)
    shutil.copy(SRC / "assets" / "vendor" / "gsap.min.js", D / "assets" / "vendor")
    shutil.copy(COM / "voz15.mp3", D / "assets" / "voz.mp3"); shutil.copy(COM / (music + ".mp3"), D / "assets" / "musica.mp3")
    for _, s, _ in FX: shutil.copy(SRC / "assets" / "sfx" / (s + ".wav"), D / "assets" / "sfx")
    (D / "package.json").write_text(json.dumps({"name": "estilo-" + name, "private": True, "type": "module"}, indent=1))
    (D / "meta.json").write_text(json.dumps({"id": "estilo-" + name, "name": "estilo-" + name, "createdAt": "2026-12-28T03:00:00.000Z"}, indent=1))
    js = (base + comun + (HERE / (name + ".js")).read_text()).replace("__TIMES__", json.dumps({"w": WN, "total": TOTAL})).replace("__RAW__", json.dumps([w["text"] for w in WORDS], ensure_ascii=False)) + "\n})();\n"
    (D / "compositions" / "s1.html").write_text(f"""<template>
  <style>#root{{position:absolute;inset:0;background:#000}}#cv{{position:absolute;left:0;top:0;width:1080px;height:1920px}}</style>
  <div id="root" data-composition-id="s1" data-width="1080" data-height="1920" data-duration="{TOTAL}">
    <canvas id="cv" width="1080" height="1920"></canvas>
    <div style="position:absolute;left:0;top:0;opacity:0.01;font-family:Nunito;font-weight:900;font-size:20px">Nunito ÁÉÍÓÚ 0123 ✓✗ <i>italic</i></div>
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
    subhost = ""
    if subs != "none":
        markup, tw = [], []
        for i, w in enumerate(WORDS):
            s = max(0.0, w["start"] - 0.03); e = (WORDS[i + 1]["start"] - 0.03) if i + 1 < len(WORDS) else TOTAL - 0.2
            e = min(e, w["end"] + 0.5); t = w["text"].replace('"', "")
            markup.append(f'    <div id="sg{i}" class="clip grp" data-layout-allow-safe-zone data-start="{s:.3f}" data-duration="{max(0.08, e - s):.3f}" data-track-index="0"><span id="st{i}">{html.escape(t)}</span></div>')
            tw.append(f'tl.fromTo("#st{i}", {{scale: 0.8}}, {{scale: 1, duration: 0.08, ease: "back.out(3)"}}, {s:.3f});')
        (D / "compositions" / "subs.html").write_text(f"""<template>
  <style>
    #root {{ position: absolute; inset: 0; pointer-events: none; }}
    #root .grp {{ position: absolute; left: 90px; top: {SUBPOS.get(name, SUBTOP[subs])}px; width: 900px; height: 140px; display: flex; align-items: center; justify-content: center; }}
    #root .grp span {{ display: inline-block; white-space: nowrap; {SUBCSS[subs]} }}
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
        subhost = f'<div id="subs" data-composition-id="subs" data-composition-src="compositions/subs.html" data-start="0" data-duration="{TOTAL}" data-track-index="3" data-track-kind="captions" data-width="1080" data-height="1920" style="z-index:10"></div>'
    LEN = {p.stem: round(float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(p)], capture_output=True, text=True).stdout), 2) for p in (D / "assets" / "sfx").glob("*.wav")}
    lanes, lines = {}, []
    for n, (t, s, v) in enumerate(sorted(f for f in FX if 0 <= f[0] < TOTAL - 0.1)):
        ln = 5
        while lanes.get(ln, -1) > t: ln += 1
        d = min(LEN[s], TOTAL - t); lanes[ln] = t + d
        lines.append(f'      <audio id="fx{n:02d}" src="assets/sfx/{s}.wav" data-start="{t:.2f}" data-duration="{d:.2f}" data-track-index="{ln}" data-volume="{v}"></audio>')
    (D / "index.html").write_text(f"""<!doctype html>
<html lang="es" data-resolution="portrait">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=1080, height=1920" />
    <script src="assets/vendor/gsap.min.js"></script>
    <style>* {{ margin: 0; padding: 0; box-sizing: border-box; }} html, body {{ margin: 0; width: 1080px; height: 1920px; overflow: hidden; background: #000; }}</style>
  </head>
  <body>
    <div id="root" data-composition-id="main" data-start="0" data-duration="{TOTAL}" data-width="1080" data-height="1920">
      <div id="s1" data-composition-id="s1" data-composition-src="compositions/s1.html" data-start="0" data-duration="{TOTAL}" data-track-index="1" data-track-kind="graphics" data-width="1080" data-height="1920"></div>
      {subhost}
      <audio id="musica" src="assets/musica.mp3" data-start="0" data-duration="{TOTAL}" data-track-index="30" data-volume="0.14"></audio>
      <audio id="voz" src="assets/voz.mp3" data-start="0" data-duration="14.95" data-track-index="4" data-volume="1"></audio>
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
    print("ok", name)
for n in (sys.argv[1:] or STYLES): build(n)
