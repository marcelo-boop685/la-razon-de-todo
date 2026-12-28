"""Quita la parte científica (frases 9 y 10 y 'Pero Nico no sabe nada de eso.') del audio ya grabado,
sin pedir voz nueva. Lee build/orig/* y escribe assets/voz.mp3, build/frases.json, assets/words.json."""
import json, pathlib, subprocess
ROOT = pathlib.Path(__file__).resolve().parent.parent; O = ROOT / "build" / "orig"
A_END, B_START, GAP = 49.25, 68.78, 0.22
SHIFT = B_START - (A_END + GAP)
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(O / "voz.mp3"), "-filter_complex",
  f"[0:a]atrim=0:{A_END},asetpts=N/SR/TB,afade=t=out:st={A_END-0.03}:d=0.03[a];aevalsrc=0:d={GAP}:s=24000[s];"
  f"[0:a]atrim={B_START},asetpts=N/SR/TB,afade=t=in:d=0.03[b];[s]aformat=sample_rates=24000:channel_layouts=mono[s2];"
  f"[a]aresample=24000,aformat=channel_layouts=mono[a2];[b]aresample=24000,aformat=channel_layouts=mono[b2];[a2][s2][b2]concat=n=3:v=0:a=1[o]",
  "-map", "[o]", "-b:a", "192k", str(ROOT / "assets" / "voz.mp3")], check=True)
F = json.loads((O / "frases.json").read_text())
NF = F[:8] + [[round(68.829 - SHIFT, 3), round(F[10][1] - SHIFT, 3), "Él solo quiere salir del piso uno."]] + [[round(a - SHIFT, 3), round(b - SHIFT, 3), t] for a, b, t in F[11:]]
(ROOT / "build" / "frases.json").write_text(json.dumps(NF, ensure_ascii=False, indent=1))
W = json.loads((O / "words.json").read_text()); NW = []
for x in W:
    if x["start"] < A_END - 0.05: NW.append(dict(x))
    elif x["start"] >= B_START: y = dict(x); y["start"] = round(x["start"] - SHIFT, 3); y["end"] = round(x["end"] - SHIFT, 3); NW.append(y)
for i, x in enumerate(NW): x["id"] = f"w{i}"
(ROOT / "assets" / "words.json").write_text(json.dumps(NW, ensure_ascii=False))
g = (O / "guion.txt").read_text().splitlines(); g = g[:8] + ["Él solo quiere salir del piso uno."] + g[11:]
(ROOT / "build" / "guion.txt").write_text("\n".join(g) + "\n")
print("shift", round(SHIFT, 3), "frases", len(NF), "palabras", len(NW), "fin voz", NF[-1][1])
