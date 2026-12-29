"""compositions/subs.html: subtítulos de 2-4 palabras en la franja Y 1180-1330, blancos con borde; palabra clave en #FFD43B."""
import json, pathlib, html, re, unicodedata

ROOT = pathlib.Path(__file__).resolve().parent.parent
words = json.loads((ROOT / "assets" / "words.json").read_text())
END = json.loads((ROOT / "build" / "total.json").read_text())
LOOP0 = json.loads((ROOT / "build" / "loop0.json").read_text())  # en el loop no hay subtítulos
groups, cur = [], []
for w in words:
    cur.append(w)
    n = sum(len(x["text"]) + 1 for x in cur)
    if w["brk"] or len(cur) == 4 or n >= 16 or (len(cur) >= 2 and n >= 12):
        groups.append(cur); cur = []
if cur:
    groups.append(cur)
for i in range(1, len(groups)):  # sin bloques de 1 palabra
    if len(groups[i]) == 1 and len(groups[i - 1]) >= 2:
        if len(groups[i - 1]) >= 3: groups[i].insert(0, groups[i - 1].pop())
        else: groups[i - 1] += groups[i]; groups[i] = []
groups = [g for g in groups if g]
CLAVE = ["cuarto", "olvidaste", "cabeza", "cerebro", "pestana", "puerta", "corte", "escena", "capitulo", "archivo", "nuevo", "parado", "nada", "regresar", "arregla", "experimento", "recuerdo", "recordar", "antes", "cruzar"]
def limpio(x):
    x = unicodedata.normalize("NFD", x.lower()); return re.sub(r"[^a-z0-9]", "", "".join(ch for ch in x if unicodedata.category(ch) != "Mn"))
def pinta(t):
    k = limpio(t)
    if any(k == c or (len(c) > 3 and k.startswith(c)) for c in CLAVE): return f'<b>{html.escape(t)}</b>'
    return html.escape(t)
markup, tw = [], []
for gi, g in enumerate(groups):
    start = max(0.0, g[0]["start"] - 0.03)
    end = groups[gi + 1][0]["start"] - 0.03 if gi + 1 < len(groups) else min(END, g[-1]["end"] + 0.6)
    end = min(end, g[-1]["end"] + 0.7, LOOP0 - 0.02)
    raw = " ".join(x["text"] for x in g).replace('"', ''); parts = raw.split(); out, hit = [], False
    for x in parts:
        y = pinta(x)
        if y.startswith("<b>"):
            if hit: y = html.escape(x)
            hit = True
        out.append(y)
    txt = " ".join(out)
    markup.append(f'    <div id="sg{gi}" class="clip grp" data-layout-allow-safe-zone data-start="{start:.3f}" data-duration="{max(0.08, end - start):.3f}" data-track-index="0"><span id="st{gi}"{' style="font-size:64px"' if len(raw) >= 15 else ''}>{txt}</span></div>')
    tw.append(f'tl.fromTo("#st{gi}", {{scale: 0.82}}, {{scale: 1, duration: 0.1, ease: "back.out(3)"}}, {start:.3f});')
doc = f"""<template>
  <style>
    #root {{ position: absolute; inset: 0; pointer-events: none; }}
    #root .grp {{ position: absolute; left: 90px; top: 1180px; width: 900px; height: 150px; display: flex; align-items: center; justify-content: center; }}
    #root .grp span {{ display: inline-block; font-family: "Nunito", sans-serif; font-weight: 900; font-size: 74px; color: #fff; white-space: nowrap;
      -webkit-text-stroke: 13px #1a1210; paint-order: stroke fill; letter-spacing: 0; text-shadow: 0 5px 0 rgba(20,10,5,0.55), 0 8px 18px rgba(0,0,0,0.35); }}
    #root .grp b {{ color: #ffd43b; font-weight: 900; }}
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
"""
(ROOT / "compositions" / "subs.html").write_text(doc)
print(len(groups), "grupos")
