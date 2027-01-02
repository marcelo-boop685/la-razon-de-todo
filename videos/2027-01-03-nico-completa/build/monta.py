"""Arma assets/voz.mp3 con pausas naturales y saca words.json (frases y palabras con su segundo) y tiempos.json."""
import json,re,subprocess,pathlib,numpy as np
R=pathlib.Path(__file__).resolve().parent.parent; SR=48000
x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',str(R/'build/Orus-crudo.mp3'),'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout,np.float32)
P=[p for p in json.load(open(R/'build/pedazos.json')) if p[0]<25]
# pausa despues de ciertos pedazos (suspenso); lo demas segun el signo
EX={'uno...':.16,'Bueno...':.3,'y jaló la segunda.':.6,'con su rata.':.75,'Hasta que sonó su celular.':.45,'¿Cómo logró salir?':.5,'ese mismo sótano.':.5,'Era Máximo...':.4,'la abrió.':.4,'Nico lo apretó...':.45,'lo siguió.':.5,'Miró a la gente...':.5,'¿Tú qué harías con Máximo?':.45,'lo sigues.':.5,'A:':.2,'B:':.2,'ratita".':.55,'"Saludos desde las nubes,':0,'dos,':.12,'Piso tres,':.12}
def pausa(s,fin):
    for k,v in EX.items():
        if s.endswith(k): return v
    b=.42 if fin else 0
    if s.endswith('...'): return max(b,.3)
    if s[-1] in '.?!"': return max(b,.3)
    if s.endswith(':'): return .25
    return .14
def peso(w): return len(re.sub(r'[^\wáéíóúñü]','',w.lower()))+1.5
t=.12; out=[np.zeros(int(t*SR),np.float32)]; W=[]; fr=[]
i=0
while i<len(P):
    k,a,b,s=P[i]; j=i
    while j+1<len(P) and P[j+1][1]-P[j][2]<.02: j+=1 # pedazos pegados: se cortan juntos
    b=P[j][2]; a0=max(0,a-.05); b0=b+.07; y=x[int(a0*SR):int(b0*SR)].copy(); n=int(.012*SR); y[:n]*=np.linspace(0,1,n); m=int(.04*SR); y[-m:]*=np.linspace(1,0,m)
    for q in P[i:j+1]:
        ws=q[3].split(); w=[peso(z) for z in ws]; c=q[1]-a0+t
        for z,p_ in zip(ws,w): d=(q[2]-q[1])*p_/sum(w); W.append({'f':q[0],'t':z,'s':round(c,3),'e':round(c+d*.94,3)}); c+=d
    fin=j+1<len(P) and P[j+1][0]!=k; g=max(0,pausa(P[j][3],fin)-.12); out+=[y,np.zeros(int(g*SR),np.float32)]; t+=(len(y)+int(g*SR))/SR; i=j+1
v=np.concatenate(out); D=round(len(v)/SR+1.3,2); v=np.concatenate([v,np.zeros(int(1.2*SR),np.float32)]); v=v/np.abs(v).max()*.9
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-b:a','192k',str(R/'assets/voz.mp3')],input=v.astype(np.float32).tobytes(),check=True)
# cifras en los subtitulos
sw=[('diez mil','10,000'),('cinco mil','5,000'),('cuatrocientos','400'),('tres','3'),('dos','2'),('uno...','1...'),('cien','100')]
Z=[]; i=0
def norm(z): return re.sub(r'[^a-z]','',z.lower())
while i<len(W):
    w=dict(W[i]); n2=norm(W[i+1]['t']) if i+1<len(W) else ''
    suf=lambda z: re.search(r'[,.:?!"]*$',z).group(0); pre=lambda z: re.match(r'["¡¿]*',z).group(0)
    if norm(w['t']) in('diez','cinco') and n2=='mil': w['t']=pre(w['t'])+('10,000' if norm(w['t'])=='diez' else '5,000')+suf(W[i+1]['t']); w['e']=W[i+1]['e']; i+=1
    elif w['f'] in(0,7,19,20) and norm(w['t']) in('tres','dos','uno','cuatrocientos','cien','diez') and not(w['f']==18): w['t']=pre(w['t'])+{'tres':'3','dos':'2','uno':'1','cuatrocientos':'400','cien':'100','diez':'10'}[norm(w['t'])]+suf(w['t'])
    w['t']=w['t'].replace('...','…'); Z.append(w); i+=1
NF=[sum(w['f']==k for w in Z) for k in range(25)]
json.dump({'NF':NF,'W':Z},open(R/'assets/words.json','w'),ensure_ascii=False); json.dump({'D':D,'V':[[0,0],[D,D]]},open(R/'assets/tiempos.json','w'))
print('dura',D); i=0
for k,n in enumerate(NF): print(k,' '.join(f"{w['t']}@{w['s']:.2f}" for w in Z[i:i+n])); i+=n
