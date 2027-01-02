"""Corta el audio crudo de Orus en los pedazos entre signos de puntuación, usando sus pausas (sin internet).
Salida: build/pedazos.json [[frase, ini, fin, texto]] medido sobre el crudo."""
import json, re, subprocess, pathlib, numpy as np
R=pathlib.Path(__file__).resolve().parent.parent; SR=24000
x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',str(R/'build/Orus-crudo.mp3'),'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout,np.float32)
hop=240; n=len(x)//hop; env=np.sqrt((x[:n*hop].reshape(n,hop)**2).mean(1)); env=np.convolve(env,np.ones(3)/3,'same'); q=env<env.max()*10**(-36/20)
# tramos con voz
V=[];i=0
while i<n:
    if not q[i]:
        j=i
        while j<n and not q[j]: j+=1
        V.append([i*.01,j*.01]); i=j
    else: i+=1
V=[v for v in V if v[1]-v[0]>.04 and v[0]>7.2] # antes de 7.2 s Orus lee la instruccion de estilo
T=[V[0]]
for v in V[1:]:
    if v[0]-T[-1][1]<.07: T[-1][1]=v[1]
    else: T.append(v)
L=[l.strip() for l in open(R/'build/guion.txt') if l.strip()]+["¡Nos vemos en el siguiente!"]
P=[]
for k,l in enumerate(L):
    for m in re.findall(r'[^,.:?!]+[,.:?!"]*',l):
        if re.search(r'\w',m): P.append((k,m.strip()))
def peso(s):
    c=re.sub(r'[^\wáéíóúñü]','',s.lower()); return len(c)+1.2*len(s.split())
w=[peso(p[1]) for p in P]; G=[T[i+1][0]-T[i][1] for i in range(len(T)-1)]
vt=sum(b-a for a,b in T); rate=vt/sum(w); print(len(T),'tramos',len(P),'pedazos',round(rate*1000),'ms/letra')
# DP: cada pedazo toma 1..8 tramos seguidos; o varios pedazos comparten un tramo (1..4)
INF=1e9; m=len(P); N=len(T); D=np.full((m+1,N+1),INF); B={}; D[0,0]=0
for i in range(m+1):
    for j in range(N+1):
        if D[i,j]>=INF: continue
        for a in range(1,6):
            for b in range(1,9):
                if (a>1 and b>2) or i+a>m or j+b>N: continue
                d=T[j+b-1][1]-T[j][0]; e=sum(w[i:i+a])*rate*1.02; c=((d-e)/(.25+.16*e))**2+(a-1)*.5
                for g in range(j,j+b-1): c+=max(0,G[g]-.12)*9
                if j+b<N:
                    fin=P[i+a-1][1][-1]; c+=(0 if G[j+b-1]>(.25 if fin in '.?!"' else .08) else .8)
                if D[i,j]+c<D[i+a,j+b]: D[i+a,j+b]=D[i,j]+c; B[i+a,j+b]=(a,b)
i,j=m,N
if D[m,N]>=INF: j=int(np.argmin(D[m])); print('sobran tramos',N-j)
out=[]; print('costo',round(float(D[m,j]),1))
while i:
    a,b=B[i,j]; s,e=T[j-b][0],T[j-1][1]; W=w[i-a:i]; c=s; r=[]
    for q_ in range(a): d=(e-s)*W[q_]/sum(W); r.append([P[i-a+q_][0],round(c,2),round(c+d,2),P[i-a+q_][1]]); c+=d
    out=r+out; i-=a; j-=b
json.dump(out,open(R/'build/pedazos.json','w'),ensure_ascii=False,indent=0)
for o in out: print(*o, '|',round((o[2]-o[1])/peso(o[3])/rate,2))
