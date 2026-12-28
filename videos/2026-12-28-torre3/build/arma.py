"""Arma La Torre parte 3: s1 (mundo 3D), ov (gancho, píldoras, cierre), index.html con audio."""
import json, pathlib, re, unicodedata, subprocess

ROOT = pathlib.Path(__file__).resolve().parent.parent
F = json.loads((ROOT / "build" / "frases.json").read_text())
WORDS = json.loads((ROOT / "assets" / "words.json").read_text())
S = [f[0] for f in F]
TOTAL = round(F[-1][1] + 1.6, 1)
(ROOT / "build" / "total.json").write_text(json.dumps(TOTAL))


def clean(x):
    x = unicodedata.normalize("NFD", x.lower())
    return re.sub(r"[^a-z0-9]", "", "".join(c for c in x if unicodedata.category(c) != "Mn"))


KEYS = [("abrio", 0), ("detras", 0), ("solo", 0), ("viejo", 0), ("boton", 0),
        ("torre", 1), ("depende", 1), ("empezo", 1), ("rata", 1),
        ("ustedes", 2), ("nueve", 2), ("hoy", 2), ("cuatrocientos", 2),
        ("apreto", 3), ("elevador", 3), ("bajo", 3), ("bajo", 3, 1, "bajo3b"), ("siguio", 3), ("mas", 3),
        ("rata", 4), ("aqui", 4), ("nadie", 4),
        ("puertas", 5), ("sotano", 5), ("cientos", 5), ("todos", 5), ("apagado", 5),
        ("son", 6), ("susurro", 6), ("torre", 6), ("piso", 6), ("hasta", 6),
        ("pared", 7), ("foto", 7), ("era", 7), ("joven", 7), ("apagado", 7), ("mismo", 7),
        ("regla", 8), ("cuenta", 8), ("tiktok", 8), ("instagram", 8), ("youtube", 8), ("sube", 8),
        ("proximo", 9), ("descubre", 9), ("salir", 9)]
W = {}
for kk in KEYS:
    k, i = kk[0], kk[1]; nth = kk[2] if len(kk) > 2 else 0; name = kk[3] if len(kk) > 3 else f"{k}{i}"
    a, b = F[i][0] - 0.05, F[i][1] + 0.05
    hit = [x for x in WORDS if a <= x["start"] <= b and clean(x["text"]).startswith(k)]
    if len(hit) > nth:
        W[name] = round(hit[nth]["start"], 3)
    else:
        print("¡sin palabra!", k, i)
w = lambda k, d=None: W.get(k, d)

# ---------- s1: mundo 3D ----------
js = (ROOT / "build" / "dibujo.js").read_text().replace("__TIMES__", json.dumps({"f": [[a, b] for a, b, _ in F], "total": TOTAL, "w": W}))
(ROOT / "compositions" / "s1.html").write_text(f"""<template>
  <style>#root{{position:absolute;inset:0;background:#000}}#cv{{position:absolute;left:0;top:0;width:1080px;height:1920px}}</style>
  <div id="root" data-composition-id="s1" data-width="1080" data-height="1920" data-duration="{TOTAL}">
    <canvas id="cv" width="1080" height="1920"></canvas>
    <div style="position:absolute;left:0;top:0;opacity:0.01;font-family:Nunito;font-weight:900;font-size:20px">Nunito ÁÉÍÓÚ 0123</div>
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

# ---------- ov ----------
FC0, FC1 = w("regla8") - 0.1, w("sube8") - 0.15
SIG = w("cuenta8") - 0.1
CH = [(w("tiktok8"), "TikTok", "#111", "#fff"), (w("instagram8"), "Instagram", "#d62976", "#fff"), (w("youtube8"), "YouTube", "#ff0000", "#fff")]
chips = "".join(f'<span id="ch{i}" class="ch" style="background:{bg};color:{fg}">{t}</span>' for i, (_, t, bg, fg) in enumerate(CH))
ov = f"""<template>
  <style>
    #root {{ position: absolute; inset: 0; pointer-events: none; font-family: "Inter", sans-serif; }}
    #root #bino {{ position: absolute; inset: 0; }}
    #root #card {{ position: absolute; left: 80px; top: 560px; width: 920px; height: 250px; border-radius: 40px; background: #fff;
      box-shadow: 0 20px 60px rgba(0,0,0,0.55); display: flex; align-items: center; gap: 30px; padding: 0 40px; }}
    #root #av {{ width: 140px; height: 140px; border-radius: 50%; background: #f2a516; color: #fff; font-weight: 900; font-size: 74px;
      display: flex; align-items: center; justify-content: center; flex: none; }}
    #root #nm {{ flex: 1; font-weight: 900; font-size: 40px; white-space: nowrap; color: #111; line-height: 1.1; }}
    #root #nm small {{ display: block; font-weight: 600; font-size: 28px; color: #6b7280; margin-top: 6px; }}
    #root #btn {{ position: absolute; right: 40px; top: 75px; width: 230px; height: 100px; border-radius: 26px; background: #fe2c55; color: #fff;
      font-weight: 900; font-size: 42px; display: flex; align-items: center; justify-content: center; }}
    #root #btn2 {{ position: absolute; right: 40px; top: 75px; width: 230px; height: 100px; border-radius: 26px; background: #e5e7eb; color: #374151;
      font-weight: 900; font-size: 34px; display: flex; align-items: center; justify-content: center; opacity: 0; }}
    #root #tap {{ position: absolute; left: 760px; top: 860px; width: 90px; height: 90px; border-radius: 50%; background: rgba(255,255,255,0.9);
      border: 6px solid #111; box-shadow: 0 8px 20px rgba(0,0,0,0.5); }}
    #root #mas {{ position: absolute; left: 540px; top: 420px; width: 400px; height: 120px; display: flex; justify-content: center; align-items: center; }}
    #root #mas span {{ font-weight: 900; font-size: 92px; color: #4ade80; text-shadow: 0 6px 0 #0a3a1a, 0 10px 30px rgba(0,0,0,0.6); white-space: nowrap; }}
    #root #chips {{ position: absolute; left: 90px; top: 860px; width: 900px; height: 110px; display: flex; gap: 22px; justify-content: center; align-items: center; }}
    #root .ch {{ padding: 18px 30px; border-radius: 40px; font-weight: 900; font-size: 40px; box-shadow: 0 8px 24px rgba(0,0,0,0.5); border: 4px solid #fff; }}
    #root #fl {{ position: absolute; inset: 0; background: #fff; opacity: 0; }}
  </style>
  <div id="root" data-composition-id="ov" data-width="1080" data-height="1920" data-layout-allow-overlap>
    <div id="flw" class="clip" data-start="0" data-duration="{TOTAL}" data-track-index="6" data-layout-ignore><div id="fl"></div></div>
    <div id="cardw" class="clip" data-start="{FC0:.2f}" data-duration="{FC1 - FC0:.2f}" data-track-index="2">
      <div id="card"><div id="av">R</div><div id="nm">La Razón de Todo<small>1 seguidor = 1 piso</small></div>
        <div id="btn">Seguir</div><div id="btn2">Siguiendo</div></div>
      <div id="tap"></div>
      <div id="mas"><span id="mast">+1 PISO</span></div>
      <div id="chips">{chips}</div>
    </div>
  </div>
  <script>
    window.__timelines = window.__timelines || {{}};
    const tl = gsap.timeline({{ paused: true }});
    tl.fromTo("#card", {{y: 80, scale: 0.85, opacity: 0}}, {{y: 0, scale: 1, opacity: 1, duration: 0.35, ease: "back.out(1.8)"}}, {FC0:.2f});
    tl.fromTo("#tap", {{x: 260, y: 360, opacity: 0}}, {{x: 0, y: 0, opacity: 1, duration: 0.45, ease: "power2.out"}}, {SIG - 0.7:.2f});
    tl.to("#tap", {{y: -190, x: -40, duration: 0.25, ease: "power2.in"}}, {SIG - 0.25:.2f});
    tl.to("#tap", {{scale: 0.7, duration: 0.08, yoyo: true, repeat: 1}}, {SIG:.2f});
    tl.to("#btn", {{scale: 0.9, duration: 0.08, yoyo: true, repeat: 1}}, {SIG:.2f});
    tl.set("#btn", {{opacity: 0}}, {SIG + 0.16:.2f}); tl.set("#btn2", {{opacity: 1}}, {SIG + 0.16:.2f});
    tl.to("#tap", {{opacity: 0, duration: 0.2}}, {SIG + 0.35:.2f});
    tl.fromTo("#mast", {{scale: 0.3, opacity: 0, y: 40}}, {{scale: 1, opacity: 1, y: 0, duration: 0.35, ease: "back.out(2.4)"}}, {SIG + 0.18:.2f});
    tl.to("#mast", {{y: -30, opacity: 0, duration: 0.4}}, {SIG + 1.1:.2f});
    {"".join(f'tl.fromTo("#ch{i}", {{scale: 0.3, opacity: 0}}, {{scale: 1, opacity: 1, duration: 0.25, ease: "back.out(2.6)"}}, {t:.2f});' for i, (t, _, _, _) in enumerate(CH))}
    tl.fromTo("#fl", {{opacity: 0}}, {{opacity: 0.55, duration: 0.04}}, {w("nueve2") + 0.1:.2f}); tl.to("#fl", {{opacity: 0, duration: 0.3}}, {w("nueve2") + 0.15:.2f}); tl.to("#fl", {{opacity: 0.55, duration: 0.04}}, {w("cuatrocientos2") + 0.1:.2f}); tl.to("#fl", {{opacity: 0, duration: 0.3}}, {w("cuatrocientos2") + 0.15:.2f});
    tl.to("#fl", {{opacity: 0.45, duration: 0.04}}, {w("sube8") + 0.4:.2f}); tl.to("#fl", {{opacity: 0, duration: 0.3}}, {w("sube8") + 0.45:.2f});
    window.__timelines["ov"] = tl;
  </script>
</template>
"""
(ROOT / "compositions" / "ov.html").write_text(ov)

# ---------- audio (sin música: muchos efectos) ----------
SH = [w("detras0") - 0.1, w("boton0") - 0.5, w("torre1") - 0.15, w("empezo1") - 0.2, w("ustedes2") - 0.15, w("apreto3") - 0.1, w("elevador3") - 0.1, w("rata4") - 0.1,
      w("puertas5") - 0.1, w("cientos5") - 0.15, w("todos5") - 0.1, w("son6") - 0.1, w("torre6") - 0.1, w("hasta6") - 0.05, w("pared7") - 0.3, w("era7") - 0.1, w("apagado7") - 0.1, w("regla8") - 0.15, w("proximo9") - 0.1]
LEN = {p.stem: round(float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(p)], capture_output=True, text=True).stdout), 2)
       for p in (ROOT / "assets" / "sfx").glob("*.wav")}
WH = ["v_whsoft", "v_whcine", "v_whsand", "v_whblade"]
FX = [(c - 0.08, WH[i % 4], 0.45) for i, c in enumerate(SH) if c > 0.5]
FX += [(0.0, "v_subdrop", 0.8), (0.05, "v_puerta", 0.7), (0.4, "v_viento", 0.35), (w("detras0") - 0.1, "v_braam", 0.55), (w("detras0") + 0.3, "v_gota", 0.5),
       (w("viejo0") - 0.1, "v_metal", 0.35), (w("viejo0"), "zumbido", 0.3), (w("boton0") - 0.1, "v_alerta", 0.5), (w("boton0") + 0.2, "v_beep", 0.5),
       (w("depende1") - 0.2, "v_pop", 0.6), (w("empezo1") - 0.1, "v_gota", 0.5), (w("rata1"), "chillido", 0.5), (w("rata1") + 0.1, "v_pin", 0.6),
       (w("ustedes2") - 0.05, "v_riser", 0.5), (w("nueve2") + 0.1, "v_sello", 0.8), (w("nueve2") + 0.1, "ding", 0.5), (w("hoy2") - 0.1, "v_pop", 0.6), (w("hoy2"), "v_riser", 0.5),
       (w("cuatrocientos2") + 0.1, "v_brillo", 0.8), (w("cuatrocientos2") + 0.1, "aplauso", 0.35), (w("cuatrocientos2") + 0.15, "v_sello", 0.8),
       (w("apreto3") + 0.35, "click", 0.9), (w("apreto3") + 0.4, "v_beep", 0.5), (w("elevador3") - 0.05, "v_metal", 0.6), (w("elevador3"), "retumbo", 0.5),
       (w("bajo3"), "v_golpe", 0.5), (w("bajo3b"), "v_golpe", 0.6), (w("siguio3"), "v_maquina", 0.5), (w("mas3") - 0.1, "v_subdrop", 0.9), (w("mas3"), "v_corazon", 0.55),
       (w("rata4"), "chillido", 0.45), (w("rata4") + 0.3, "v_corazon", 0.5), (w("aqui4") - 0.1, "glitch", 0.45), (w("nadie4") - 0.1, "v_alerta", 0.45),
       (w("puertas5") - 0.05, "v_puerta2", 0.7), (w("sotano5") - 0.1, "v_boomtail", 0.8), (w("sotano5"), "v_murmullo", 0.45), (w("cientos5"), "v_whcine", 0.5),
       (w("todos5"), "v_viento", 0.3), (w("apagado5") - 0.1, "v_beep", 0.6), (w("apagado5") + 0.1, "v_alerta", 0.4),
       (w("son6"), "v_murmullo", 0.3), (w("susurro6") - 0.2, "siseo", 0.45), (w("torre6") - 0.1, "v_pagina", 0.5), (w("piso6") - 0.1, "v_pasos", 0.6), (w("hasta6"), "v_boomtail", 0.7),
       (w("pared7") - 0.3, "v_gota", 0.45), (w("foto7") - 0.1, "v_pagina", 0.6), (w("era7"), "v_braam", 0.7), (w("era7") + 0.1, "v_sello", 0.6), (w("joven7") - 0.1, "v_pop", 0.5),
       (w("apagado7"), "v_corazon", 0.6), (w("mismo7") - 0.05, "v_golpe", 0.8), (w("mismo7"), "v_riser", 0.4),
       (w("regla8") - 0.1, "v_pop", 0.5), (w("cuenta8") - 0.1, "click", 0.9), (w("cuenta8") + 0.08, "key", 0.6)]
FX += [(w(k), "v_pin", 0.5) for k in ("tiktok8", "instagram8", "youtube8")]
FX += [(w("sube8") + 0.4, "v_brillo", 0.8), (w("sube8") + 0.4, "ding", 0.5), (w("proximo9") - 0.1, "v_tictac", 0.5), (w("descubre9") - 0.1, "v_riser", 0.5), (w("salir9") + 0.3, "v_braam", 0.6), (TOTAL - 1.2, "v_sello", 0.6)]
FX = [f for f in FX if f[0] is not None and 0 <= f[0] < TOTAL - 0.1]
FX.sort()
lanes, lines = {}, []
for n, (t, s, v) in enumerate(FX):
    d = LEN[s]
    ln = 5
    while lanes.get(ln, -1) > t: ln += 1
    lanes[ln] = t + d
    d = min(d, TOTAL - t)
    lines.append(f'      <audio id="fx{n:02d}" src="assets/sfx/{s}.wav" data-start="{t:.2f}" data-duration="{d:.2f}" data-track-index="{ln}" data-volume="{v}"></audio>')

idx = f"""<!doctype html>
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
      <div id="ov" data-composition-id="ov" data-composition-src="compositions/ov.html" data-start="0" data-duration="{TOTAL}" data-track-index="2" data-track-kind="graphics" data-width="1080" data-height="1920" style="z-index:5"></div>
      <div id="subs" data-composition-id="subs" data-composition-src="compositions/subs.html" data-start="0" data-duration="{TOTAL}" data-track-index="3" data-track-kind="captions" data-width="1080" data-height="1920" style="z-index:10"></div>

      <audio id="voz" src="assets/voz.mp3" data-start="0" data-duration="{F[-1][1] + 0.05:.2f}" data-track-index="4" data-volume="1"></audio>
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
"""
(ROOT / "index.html").write_text(idx)
print("ok TOTAL", TOTAL, len(FX), "efectos, carriles hasta", max(lanes), "| palabras clave:", len(W))
