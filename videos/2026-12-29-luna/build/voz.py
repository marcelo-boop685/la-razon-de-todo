# Plática Luna (~45 s): intercala Lalo (Adam) y Don Chuy (Antonio). Escribe assets/voz.mp3 y assets/words.json
import json, subprocess, pathlib
R = pathlib.Path(__file__).resolve().parent.parent
LALO = [("Esta",0.08,0.32),("bandera",0.4,0.8),("se",0.88,0.96),("mueve...",1.04,2),("y",2.04,2.08),("en",2.16,2.24),("la",2.28,2.32),("Luna",2.4,2.64),("no",2.72,2.8),("hay",2.88,2.96),("aire.",3.04,3.64),
("Que",3.92,4),("lo",4.04,4.08),("grabaron",4.2,4.48),("en",4.56,4.64),("un",4.68,4.72),("estudio.",4.8,5.3),
("Y",5.8,5.84),("en",5.88,5.92),("las",6,6.08),("fotos...",6.16,6.96),("no",7,7.04),("sale",7.2,7.44),("ni",7.52,7.68),("una",7.8,7.92),("estrella.",8,8.48),
("No.",8.96,9.2),("Ajá...",9.68,10.2),("¿y",10.587,10.64),("si",10.72,10.8),("todo",10.88,11.04),("eso",11.12,11.28),("lo",11.32,11.36),("inventaron?",11.4,12),
("Pero",12.467,12.64),("se",12.72,12.8),("mueve.",12.88,13.4)]
CHUY = [("¿Y?",0,0.32),("A",0.72,0.8),("ver,",0.88,1.2),("tú",1.28,1.36),("que",1.4,1.44),("estás",1.52,1.68),("viendo:",1.72,2.2),("A,",2.56,2.72),("es",2.96,3.12),("falso.",3.2,3.6),("B,",4,4.24),("es",4.48,4.64),("real.",4.8,5.04),("Comenta.",5.36,5.8),
("Porque",6.16,6.4),("allá",6.48,6.72),("había",6.8,7.04),("un",7.12,7.2),("solazo.",7.28,8),("La",8.32,8.4),("cámara",8.48,8.72),("se",8.76,8.8),("ajustó",8.88,9.2),("a",9.24,9.28),("la",9.32,9.36),("luz",9.4,9.52),("fuerte",9.6,9.92),("y",10,10.08),("las",10.16,10.24),("estrellas",10.32,10.8),("no",10.88,10.96),("alcanzaron",11.04,11.52),("a",11.547,11.573),("salir.",11.6,12),
("Tómale",12.4,12.72),("foto",12.84,12.96),("al",13,13.04),("foco",13.12,13.28),("del",13.36,13.44),("puesto...",13.52,14.4),("¿ves",14.68,14.88),("estrellas?",14.96,15.5),
("Y",15.92,16),("la",16.04,16.08),("bandera",16.16,16.48),("traía",16.56,16.8),("un",16.88,16.96),("palo",17,17.2),("arriba",17.24,17.52),("para",17.6,17.76),("que",17.8,17.84),("no",17.92,17.96),("se",18,18.08),("colgara.",18.16,18.6),("La",18.96,19.04),("movieron",19.12,19.44),("al",19.52,19.6),("clavarla...",19.64,20.2),("y",20.6,20.64),("sin",20.72,20.88),("aire,",20.96,21.3),("nada",21.52,21.76),("la",21.84,21.92),("frena.",21.96,22.32),
("Entonces",22.72,23.2),("explícame",23.28,23.84),("esto.",24,24.2),("En",24.56,24.64),("2021,",24.68,25.6),("una",25.68,25.76),("nave",25.84,26),("de",26.08,26.16),("la",26.2,26.24),("India",26.32,26.64),("fotografió",26.68,27.2),("la",27.24,27.28),("Luna...",27.36,27.7),("y",28.12,28.16),("ahí",28.24,28.48),("está",28.6,28.8),("la",28.84,28.88),("base",28.96,29.2),("del",29.28,29.36),("Apolo",29.44,29.76),("11.",29.92,30.2),("Justo",30.64,30.88),("donde",30.96,31.12),("la",31.16,31.2),("dejaron.",31.28,31.7)]
SRC = {"lalo": LALO, "chuy": CHUY}
SEG = [  # (quién, inicio, fin en su audio crudo, pausa después)
 ("lalo",0.00,3.70,0.10),   # Esta bandera se mueve... y en la Luna no hay aire.
 ("chuy",0.00,0.50,0.12),   # ¿Y?
 ("lalo",3.85,5.55,0.10),   # Que lo grabaron en un estudio.
 ("chuy",0.62,6.00,0.12),   # A ver, tú que estás viendo: A falso, B real. Comenta.
 ("lalo",5.62,8.70,0.10),   # Y en las fotos... no sale ni una estrella.
 ("chuy",6.05,15.72,0.05),  # solazo ... ¿ves estrellas?
 ("lalo",8.82,9.42,0.20),   # ...No.
 ("chuy",15.80,22.45,0.10), # palo arriba ... nada la frena.
 ("lalo",9.50,12.20,0.12),  # ¿y si todo eso lo inventaron?
 ("chuy",22.50,31.84,0.55), # India ... Justo donde la dejaron.
 ("lalo",12.30,13.52,0.0),  # ...Pero se mueve.
]
t = 0.10; ins = []; f = []; plan = []; words = []
for k, (w, a, b, g) in enumerate(SEG):
    ins += ["-i", str(R / "build" / f"{w}-crudo.mp3")]
    d = b - a
    f.append(f"[{k}:a]atrim={a}:{b},asetpts=PTS-STARTPTS,afade=t=in:d=0.015,afade=t=out:st={d-0.03:.3f}:d=0.03,adelay={int(t*1000)}|{int(t*1000)}[s{k}]")
    seg_words = [x for x in SRC[w] if x[1] >= a - 0.02 and x[1] < b]
    for i, (txt, s, e) in enumerate(seg_words):
        words.append({"who": w, "text": txt, "start": round(t + s - a, 3), "end": round(t + min(e, b) - a, 3),
                      "brk": i == len(seg_words) - 1 or txt[-1] in ".?!:,"})
    plan.append({"who": w, "src": [a, b], "start": round(t, 3), "end": round(t + d, 3)}); t += d + g
total = round(t + 0.25, 2)
f.append("".join(f"[s{k}]" for k in range(len(SEG))) + f"amix=inputs={len(SEG)}:normalize=0,apad=whole_dur={total},loudnorm=I=-16:TP=-1.5:LRA=11[o]")
subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-y", *ins, "-filter_complex", ";".join(f), "-map", "[o]", "-ar", "44100", "-ac", "2", str(R / "assets" / "voz.mp3")], check=True)
json.dump(words, open(R / "assets" / "words.json", "w"), ensure_ascii=False, indent=0)
json.dump({"total": total, "segs": plan}, open(R / "build" / "lineas.json", "w"), indent=1)
print("total", total, "palabras", len(words))
for p in plan: print(p)
