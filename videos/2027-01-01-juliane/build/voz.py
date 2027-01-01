# Monta la voz: mete silencios de suspenso y saca los tiempos de cada palabra.
import json,re,subprocess,os
import numpy as np, wave
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'); sr=48000
INS=[(4.72,0.5),(11.3,0.4)]           # (segundo en la voz original, silencio extra)
raw=subprocess.run(['ffmpeg','-v','error','-i',R+'/build/voz-antonio.mp3','-af','loudnorm=I=-16:TP=-1.5:LRA=14','-f','f32le','-ac','1','-ar',str(sr),'-'],capture_output=True,check=True).stdout
x=np.frombuffer(raw,np.float32); o=[];p=0
for a,d in INS: i=int(a*sr); o+=[x[p:i],np.zeros(int(d*sr),np.float32)]; p=i
o.append(x[p:]); y=np.concatenate(o)
t=np.arange(len(y))/sr   # sube los susurros para que se oigan en el celular
def sube(a,b,db):
    global y; g=10**(db*np.clip(np.minimum(t-a+.1,b+.1-t)/.1,0,1)/20); y=y*g
sube(3.6,4.8,4); sube(13.5,16.5,6.5); sube(46.5,49.3,3)
w=wave.open(R+'/build/voz.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes((np.clip(y,-1,1)*32767).astype('<i2').tobytes()); w.close()
subprocess.run(['ffmpeg','-y','-v','error','-i',R+'/build/voz.wav','-b:a','192k',R+'/assets/voz.mp3'],check=True); os.remove(R+'/build/voz.wav')
log=subprocess.run(['ffmpeg','-i',R+'/build/voz-antonio.mp3','-af','silencedetect=n=-38dB:d=0.25','-f','null','-'],capture_output=True,text=True).stderr
S=list(zip([float(v) for v in re.findall(r'silence_start: ([\d.]+)',log)],[float(v) for v in re.findall(r'silence_end: ([\d.]+)',log)]))
mv=lambda t: t+sum(d for a,d in INS if t>a)
W=[]
for l in open(R+'/build/words_src.txt'):
    *t,a,b=l.split(); a,b=float(a),float(b)
    for s,e in S:
        if s-0.02<=a<e: a=e
        if s<b and a<s: b=min(b,s+0.05)
    W.append({'t':' '.join(t),'s':round(mv(a),3),'e':round(mv(max(b,a+.08)),3)})
json.dump(W,open(R+'/assets/words.json','w'),ensure_ascii=False,indent=0); print(len(y)/sr); print(' '.join(f"{w['t']}@{w['s']}" for w in W))
