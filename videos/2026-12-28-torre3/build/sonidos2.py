"""Efectos nuevos de La Torre 2: maullidos (3 tonos), vapor, golpe grave (puerta negra), conteo (tic rápido)."""
import pathlib, wave, numpy as np
SR = 44100
OUT = pathlib.Path(__file__).resolve().parent.parent / "assets" / "sfx"
rng = np.random.default_rng(3)
def save(name, x):
    x = x / (np.abs(x).max() + 1e-9) * 0.9
    with wave.open(str(OUT / f"{name}.wav"), "w") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x * 32767).astype(np.int16).tobytes())
T = lambda d: np.arange(int(d * SR)) / SR
def bp(x, fc, q, sr=SR):  # biquad pasa-banda variable (fc por muestra)
    y = np.zeros_like(x); x1 = x2 = y1 = y2 = 0.0
    for i in range(len(x)):
        w0 = 2 * np.pi * fc[i] / sr; al = np.sin(w0) / (2 * q); b0 = al; a0 = 1 + al; a1 = -2 * np.cos(w0); a2 = 1 - al
        v = (b0 * x[i] - b0 * x2 - a1 * y1 - a2 * y2) / a0; x2, x1 = x1, x[i]; y2, y1 = y1, v; y[i] = v
    return y
def miau(f0, d, name):
    t = T(d); u = t / d
    f = f0 * (0.85 + 0.55 * np.sin(np.pi * np.minimum(u * 1.25, 1)) - 0.15 * u)
    ph = 2 * np.pi * np.cumsum(f) / SR
    src = sum(np.sin(k * ph) / k ** 1.1 for k in range(1, 14))
    form = 700 + 1700 * np.sin(np.pi * np.clip(u * 1.4 - 0.05, 0, 1)) ** 0.8   # "m" cerrada -> "iau" abierta
    y = bp(src, form, 2.2) * 1.6 + bp(src, form * 2.3, 4) * 0.5
    env = np.minimum(u / 0.12, 1) * np.minimum((1 - u) / 0.3, 1) ** 1.5
    save(name, y * env)
miau(520, 0.62, "miau1"); miau(650, 0.5, "miau2"); miau(430, 0.75, "miau3")
# vapor (siseo suave)
t = T(1.8); n = rng.standard_normal(len(t)); hp = n - np.convolve(n, np.ones(6) / 6, "same")
save("vapor", hp * np.minimum(t / 0.3, 1) * np.minimum((t[-1] - t) / 0.6, 1) * 0.6)
# golpe grave (puerta negra)
t = T(2.2); save("golpe", (np.sin(2 * np.pi * (48 + 30 * np.exp(-t * 6)) * t) * np.exp(-t / 0.6) + 0.3 * rng.standard_normal(len(t)) * np.exp(-t / 0.05)))
# tic de contador
t = T(0.05); save("tic", np.sin(2 * np.pi * 2200 * t) * np.exp(-t / 0.008))
print("ok")
