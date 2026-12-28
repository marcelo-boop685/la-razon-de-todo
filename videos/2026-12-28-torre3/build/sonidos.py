"""Efectos de La Torre: agua, zumbido, chillido, ding, pasos, viento, burbujas, vibra, hielo, risa."""
import pathlib, wave, numpy as np
SR = 44100
OUT = pathlib.Path(__file__).resolve().parent.parent / "assets" / "sfx"
rng = np.random.default_rng(7)

def save(name, x):
    x = x / (np.abs(x).max() + 1e-9) * 0.9
    with wave.open(str(OUT / f"{name}.wav"), "w") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((x * 32767).astype(np.int16).tobytes())

def lp(x, a):
    y = np.zeros_like(x); s = 0.0
    for i, v in enumerate(x): s += a * (v - s); y[i] = s
    return y
T = lambda d: np.arange(int(d * SR)) / SR
# agua de regadera (ruido brillante)
t = T(2.2); n = rng.standard_normal(len(t)); save("agua", (n - lp(n, 0.25)) * np.minimum(t / 0.1, 1) * np.minimum((t[-1] - t) / 0.2, 1))
# zumbido eléctrico del foco
t = T(1.5); save("zumbido", (np.sign(np.sin(2 * np.pi * 120 * t)) * 0.4 + np.sin(2 * np.pi * 240 * t)) * (0.6 + 0.4 * (np.sin(2 * np.pi * 7 * t) > 0)) * np.minimum((t[-1] - t) / 0.1, 1))
# chillido de rata
t = T(0.35); f = 2600 + 900 * np.sin(2 * np.pi * 18 * t); save("chillido", np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * t / t[-1]) ** 2)
# ding de elevador
t = T(1.6); save("ding", (np.sin(2 * np.pi * 1318 * t) + 0.5 * np.sin(2 * np.pi * 2637 * t)) * np.exp(-t / 0.5) + np.r_[np.zeros(int(0.25 * SR)), (np.sin(2 * np.pi * 1046 * t) * np.exp(-t / 0.5))[:len(t) - int(0.25 * SR)]])
# pasos rápidos en escalera
t = T(2.6); x = np.zeros(len(t))
for k in range(16):
    a = int(k * 0.16 * SR); tt = T(0.06); s = rng.standard_normal(len(tt)) * np.exp(-tt / 0.012) + np.sin(2 * np.pi * 140 * tt) * np.exp(-tt / 0.02)
    x[a:a + len(s)] += s * (0.8 if k % 2 else 1)
save("pasos", lp(x, 0.4))
# viento
t = T(2.4); n = lp(rng.standard_normal(len(t)), 0.03); save("viento", n * (0.5 + 0.5 * np.sin(2 * np.pi * 0.6 * t)) * np.minimum(t / 0.3, 1) * np.minimum((t[-1] - t) / 0.4, 1))
# burbujas (hervir)
t = T(2.0); x = np.zeros(len(t))
for k in range(38):
    a = int(rng.uniform(0, 1.85) * SR); tt = T(0.05); f0 = rng.uniform(500, 1400); s = np.sin(2 * np.pi * (f0 + 6000 * tt) * tt) * np.exp(-tt / 0.012)
    x[a:a + len(s)] += s[:len(x) - a]
save("burbujas", x)
# vibración de celular
t = T(1.0); save("vibra", np.sign(np.sin(2 * np.pi * 170 * t)) * ((t % 0.5) < 0.3) * 0.6)
# hielo que se forma (crujidos)
t = T(1.6); x = np.zeros(len(t))
for k in range(60):
    a = int(rng.uniform(0, 1.5) * SR); tt = T(0.01); s = rng.standard_normal(len(tt)) * np.exp(-tt / 0.002)
    x[a:a + len(s)] += s * rng.uniform(0.3, 1)
save("hielo", x - lp(x, 0.3))
# risa caricaturesca (ja ja ja con tono)
t = T(1.2); f = 300 + 60 * np.sin(2 * np.pi * 2 * t); env = np.clip(np.sin(2 * np.pi * 6 * t), 0, None) ** 2
v = np.sin(2 * np.pi * np.cumsum(f) / SR) + 0.6 * np.sin(4 * np.pi * np.cumsum(f) / SR) + 0.3 * np.sin(6 * np.pi * np.cumsum(f) / SR)
save("risa", v * env * np.exp(-t / 0.9))
print("ok")
