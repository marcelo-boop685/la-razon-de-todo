"""Fondo oscuro de suspenso (sin melodía): zumbido grave en La, aire filtrado y pulsos lentos.
Uso: python3 oscura.py SEG salida.mp3"""
import sys, subprocess, numpy as np
SR = 44100; dur = float(sys.argv[1]); out = sys.argv[2]; n = int(dur * SR); t = np.arange(n) / SR
rng = np.random.default_rng(3)
sw = 0.6 + 0.4 * np.sin(2 * np.pi * t / 11.0)
L = sum(a * np.sin(2 * np.pi * f * t + p) for f, a, p in [(55, 0.5, 0), (55.4, 0.35, 1), (82.4, 0.22, 2), (110.2, 0.12, 0.5), (130.8, 0.06 * (0.5 + 0.5 * np.sin(2 * np.pi * t / 17)), 3)]) * sw
R = sum(a * np.sin(2 * np.pi * f * t + p) for f, a, p in [(55, 0.5, 0.3), (54.7, 0.35, 2), (82.1, 0.22, 1), (110, 0.12, 2.5), (131.1, 0.06 * (0.5 + 0.5 * np.sin(2 * np.pi * t / 19)), 1)]) * sw
def air():
    w = rng.standard_normal(n); k = np.ones(400) / 400; w = np.convolve(w, k, "same"); return w / np.abs(w).max() * (0.5 + 0.5 * np.sin(2 * np.pi * t / 7.3 + rng.random() * 6))
L += 0.25 * air(); R += 0.25 * air()
for s0 in np.arange(4.0, dur - 1, 6.0):  # pulso grave tipo latido lejano
    a = int(s0 * SR); tt = np.arange(int(0.5 * SR)) / SR; p = np.sin(2 * np.pi * 48 * tt) * np.exp(-tt * 9) * 0.9
    for off in (0, int(0.28 * SR)):
        e = min(n, a + off + len(p)); L[a + off:e] += p[:e - a - off] * (1 if off == 0 else 0.6); R[a + off:e] += p[:e - a - off] * (1 if off == 0 else 0.6)
fade = np.minimum(1, np.minimum(t / 1.5, (dur - t) / 1.5)).clip(0); L *= fade; R *= fade
x = np.stack([L, R], 1); x = (x / np.abs(x).max() * 0.9 * 32767).astype(np.int16)
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "s16le", "-ar", str(SR), "-ac", "2", "-i", "-", "-af", "loudnorm=I=-24:TP=-3", "-ar", "44100", "-b:a", "192k", out], input=x.tobytes(), check=True)
