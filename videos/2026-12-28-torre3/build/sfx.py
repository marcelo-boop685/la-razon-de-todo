"""Escribe en index.html los efectos extra: uno por cada texto que aparece en pantalla
(píldoras, insignias, números) y un clic suave por cada grupo de subtítulos."""
import json, pathlib, re

ROOT = pathlib.Path(__file__).resolve().parent.parent
LEN = {"crac": 0.16, "pop1": 0.04, "pop2": 0.04, "thunder": 1.2, "drop1": 0.12, "drop2": 0.11, "click": 0.04, "key": 0.12, "whoosh1": 0.30, "whoosh2": 0.36, "glitch": 0.30}

# (segundo absoluto, sonido, volumen): los escribe build/escenas.py
PILLS = [tuple(x) for x in json.loads((ROOT / "build" / "pills.json").read_text())]

words = json.loads((ROOT / "assets" / "words.json").read_text())
# inicios de grupo: misma regla que build/captions.py
starts, cur = [], []
for w in words:
    if not cur:
        starts.append(max(0.0, w["start"] - 0.06))
    cur.append(w)
    if w["brk"] or len(cur) == 3:
        cur = []

busy = [t for t, _, _ in PILLS]
TICKS = []
for i, t in enumerate(starts):
    if any(abs(t - b) < 0.15 for b in busy):
        continue
    TICKS.append((round(t + 0.02, 3), "click" if i % 2 else "key", 0.22))

lanes = {}  # lane -> fin del último sonido
def lane_for(t, d, first):
    ln = first
    while lanes.get(ln, -1) > t:
        ln += 1
    lanes[ln] = t + d
    return ln

lines = []
n = 0
for t, snd, vol in sorted(PILLS) :
    n += 1
    ln = lane_for(t, LEN[snd], 7)
    lines.append(f'      <audio id="fx-p{n:02d}" src="assets/sfx/{snd}.wav" data-start="{t}" data-duration="{LEN[snd]}" data-track-index="{ln}" data-volume="{vol}"></audio>')
lanes.clear()
for t, snd, vol in TICKS:
    n += 1
    ln = lane_for(t, LEN[snd], 9)
    lines.append(f'      <audio id="fx-t{n:02d}" src="assets/sfx/{snd}.wav" data-start="{t}" data-duration="{LEN[snd]}" data-track-index="{ln}" data-volume="{vol}"></audio>')

idx = ROOT / "index.html"
s = idx.read_text()
block = "      <!-- SFX-AUTO -->\n" + "\n".join(lines) + "\n      <!-- /SFX-AUTO -->"
if "<!-- SFX-AUTO -->" in s:
    s = re.sub(r"      <!-- SFX-AUTO -->.*?<!-- /SFX-AUTO -->", lambda m: block, s, flags=re.S)
else:
    s = s.replace("    </div>\n    <script>", block + "\n    </div>\n    <script>", 1)
idx.write_text(s)
print(len(PILLS), "efectos de objetos,", len(TICKS), "clics de subtítulos")
