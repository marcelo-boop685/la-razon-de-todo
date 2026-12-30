"""Recorta los silencios largos de la voz y mueve los tiempos de las palabras (gratis).
Entrada: build/voz-antonio.mp3 y build/words_src.txt. Salida: assets/voz.mp3 (a -16 LUFS) y assets/words.json.
Uso (desde la carpeta del video): python3 ../../herramientas/apretar.py [silencio_max]   (por defecto 0.24 s)"""
import json, pathlib, re, subprocess, sys
R = pathlib.Path.cwd(); MAX = float(sys.argv[1]) if len(sys.argv) > 1 else 0.24
src = R / "build/voz-antonio.mp3"
log = subprocess.run(["ffmpeg", "-i", str(src), "-af", "silencedetect=n=-38dB:d=0.2", "-f", "null", "-"], capture_output=True, text=True).stderr
A = [float(x) for x in re.findall(r"silence_start: (-?[\d.]+)", log)]; B = [float(x) for x in re.findall(r"silence_end: (-?[\d.]+)", log)]
dur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(src)], capture_output=True, text=True).stdout)
cuts = [(a + MAX * 0.6, b - MAX * 0.4) for a, b in zip(A, B) if b - a > MAX + 0.03]   # tramo que se quita
f = "+".join(f"between(t,{a:.3f},{b:.3f})" for a, b in cuts) or "0"
subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", str(src), "-af", f"asetnsamples=64,aselect='not({f})',asetpts=N/SR/TB,loudnorm=I=-16:TP=-1.5:LRA=11", "-ar", "44100", str(R / "assets/voz.mp3")], check=True)
subprocess.run([sys.executable, str(pathlib.Path(__file__).with_name("palabras.py"))], check=True)
mv = lambda t: round(t - sum(max(0, min(t, b) - a) for a, b in cuts), 3)
p = R / "assets/words.json"; W = json.loads(p.read_text())
for w in W: w["start"], w["end"] = mv(w["start"]), mv(w["end"])
p.write_text(json.dumps(W, ensure_ascii=False, indent=1))
print(f"{dur:.1f} s -> {mv(dur):.1f} s")
