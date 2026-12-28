# Arma la plática intercalando las líneas de Lalo (Adam) y Don Chuy (Antonio)
# usando los tiempos de palabra que devolvió ElevenLabs. No gasta créditos.
import json, subprocess
C = [(0,1.6),(2.16,7.04),(7.44,13.28),(13.76,20.24),(20.72,24.12),(24.32,28.88),(29.04,39.52),(39.573,44.16),(44.24,48.72)]
L = [(0,2.32),(2.64,5.04),(5.28,6.08),(6.32,7.88),(8.08,8.64),(9.04,10.0),(10.4,12.08),(12.24,13.76),(13.787,15.44)]
DUR = {"chuy":48.666,"lalo":15.386}
def cuts(lines, dur):
    out=[]
    for i,(a,b) in enumerate(lines):
        prev = lines[i-1][1] if i else 0
        nxt = lines[i+1][0] if i+1<len(lines) else dur
        out.append((max(0,(a+prev)/2 if i else 0, a-0.12), min(nxt-0.01, b+0.18)))
    return out
cc, lc = cuts(C,DUR["chuy"]), cuts(L,DUR["lalo"])
order=[]
for i in range(9):
    order.append(("lalo",i)); order.append(("chuy",i))
gap = {("chuy",0):0.75}
SPEED = 1.1   # tras "Tranquilo... mira" el gato cae: pum
t=0.15; parts=[]; plan=[]
for who,i in order:
    a,b = (lc if who=="lalo" else cc)[i]
    parts.append((who,a,b,t)); plan.append({"who":who,"line":i,"start":round(t/SPEED,3),"end":round((t+b-a)/SPEED,3),"src":[a,b]})
    t += (b-a) + gap.get((who,i),0.12)
total=t+0.4
inputs=[]; filt=[]
for k,(who,a,b,st) in enumerate(parts):
    inputs += ["-i", f"build/{who}-crudo.mp3"]
    filt.append(f"[{k}:a]atrim={a}:{b},asetpts=PTS-STARTPTS,afade=t=in:d=0.02,afade=t=out:st={b-a-0.04}:d=0.04,adelay={int(st*1000)}|{int(st*1000)}[s{k}]")
filt.append("".join(f"[s{k}]" for k in range(len(parts)))+f"amix=inputs={len(parts)}:normalize=0,apad=whole_dur={total},atempo={SPEED},loudnorm=I=-16:TP=-1.5:LRA=11[o]")
subprocess.run(["ffmpeg","-nostdin","-v","error","-y",*inputs,"-filter_complex",";".join(filt),"-map","[o]","-ar","44100","-ac","2","assets/voz.mp3"],check=True)
json.dump({"speed":SPEED,"total":round(total/SPEED,2),"lines":plan},open("build/lineas.json","w"),indent=1)
print("total",round(total/SPEED,2))
