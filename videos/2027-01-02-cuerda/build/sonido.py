# Mezcla completa: voz (si ya existe assets/voz.mp3) + ambiente + efectos. Ruido, viento y notas hechos con numpy; golpes y pasos de la carpeta sfx.
import numpy as np, subprocess, wave, os
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'); S=R+'/../2026-12-31-mineros/assets/sfx/'
sr=48000; D=47; N=int(sr*D); t=np.arange(N)/sr; rng=np.random.default_rng(4)
def band(x,lo,hi):
    X=np.fft.rfft(x); f=np.fft.rfftfreq(len(x),1/sr); g=1/(1+(f/hi)**4)*(1-1/(1+(f/max(lo,1))**4)); return np.fft.irfft(X*g,len(x))
def ns(lo,hi): y=band(rng.standard_normal(N),lo,hi); return y/(np.abs(y).max())
def env(*p): return np.interp(t,[a for a,_ in p],[b for _,b in p],left=0,right=0)
C={}
def sf(n):
    if n not in C:
        r=subprocess.run(['ffmpeg','-v','error','-i',S+n+'.wav','-f','f32le','-ac','2','-ar',str(sr),'-'],capture_output=True,check=True).stdout; y=np.frombuffer(r,np.float32).reshape(-1,2).T; C[n]=y/max(1e-6,np.abs(y).max())
    return C[n]
out=np.zeros((2,N)); mus=np.zeros((2,N))
def put(n,at,v,dur=None,rate=1.0,pan=0,fi=0,bus=None):
    y=sf(n)
    if rate!=1: i=np.arange(0,y.shape[1]-1,rate); y=np.stack([np.interp(i,np.arange(y.shape[1]),c) for c in y])
    y=y.copy()
    if dur: y=y[:,:int(dur*sr)]; k=min(y.shape[1],int(.15*sr)); y[:,-k:]*=np.linspace(1,0,k)
    if fi: k=min(y.shape[1],int(fi*sr)); y[:,:k]*=np.linspace(0,1,k)
    a=int(at*sr); y=y[:,:N-a]; b=out if bus is None else bus; b[0,a:a+y.shape[1]]+=y[0]*v*(1-max(0,pan)); b[1,a:a+y.shape[1]]+=y[1]*v*(1+min(0,pan))
def nota(f,a,b,v,at=1.2,re=1.5,br=3,pan=0,vib=.003):
    e=np.clip((t-a)/at,0,1)*np.clip((b+re-t)/re,0,1); i=e>0; tt=t[i]; y=sum(np.sin(2*np.pi*f*h*tt*(1+(h%2)*.0006)+vib*f/5*np.sin(2*np.pi*5*tt)+h)/h**(1.3+br*.25) for h in range(1,7)); y*=e[i]**1.4*v; mus[0,i]+=y*(1-max(0,pan)); mus[1,i]+=y*(1+min(0,pan))
CUE=dict(GRI=2.6,NEG=4.72,OJO=5.15,FUERA=10.4,SUBIR=12.85,VER=14.3,BAJA=16.05,TUN=18.3,VISTA=21.45,ARR=25.2,D1=27.65,D2=28.88,D3=30.08,CAMP=31.5,REW=35.6,ATRAS=36.6,NAV=38.15,CORTE=39.45,CAE2=40.15,SOLO=41.25,AB=42.5) # igual que E en 1-base.js
globals().update(CUE)
# ---------- vientos
caida=env((0,.75),(1.5,.95),(GRI,1.25),(GRI+.15,.75),(NEG-.02,1.15),(NEG,0))
cima=env((VISTA-.5,0),(VISTA+.2,.35),(ARR,.3),(D1,.3),(D2-.02,.3),(D2+.05,1.0),(D3-.02,1.0),(D3+.06,.22),(CAMP,.15),(REW,.15),(REW+.05,0))
tormenta=env((ATRAS-.05,0),(ATRAS+.1,.95),(NAV-.02,.9),(NAV+.03,.3),(CORTE,.22),(CORTE+.1,.5),(CAE2,1.1),(SOLO,.85),(AB-.1,.7),(AB+.2,.25),(47,.2))
for c in range(2):
    g=.75+.25*np.sin(2*np.pi*(.9+.2*c)*t+c)*np.sin(2*np.pi*.37*t); w=ns(150,900)*.9+ns(900,3800)*.38; out[c]+=w*g*(caida+cima*.8+tormenta*.85)
silb=np.interp(t,[0,GRI,NEG],[480,760,300]); out+=np.sin(2*np.pi*np.cumsum(silb*(1+.02*np.sin(2*np.pi*2.3*t)))/sr)*env((0,.02),(GRI,.05),(NEG-.02,.07),(NEG,0))
sb=380+90*np.sin(2*np.pi*.31*t)+40*np.sin(2*np.pi*.83*t); out+=np.sin(2*np.pi*np.cumsum(sb)/sr)*(env((D2,0),(D2+.2,.035),(D3,.03),(D3+.1,0))+env((ATRAS,0),(ATRAS+.3,.035),(AB,.03),(AB+.2,0)))
# ---------- golpe y negro
put('v_corte',.0,.5); put('v_whblade',.05,.5); put('v_whcine',.9,.35); put('impacto',GRI-.03,.45,rate=.8); put('hielo',GRI+.02,.5)
put('impacto',NEG-.02,1.0); put('boom',NEG-.02,.9); put('v_subdrop',NEG,.8); put('hielo',NEG+.02,.6,rate=.7)
k=int(.004*sr); out+=np.sin(2*np.pi*3150*t)*env((NEG+.05,0),(5.2,.03),(6.6,.018),(7.6,0))
# ---------- dentro del hielo: cuarto hueco, gotas, respiracion, corazon
hueco=env((5.1,0),(5.8,.4),(FUERA,.36),(SUBIR,.36),(TUN,.3),(VISTA-.4,.15),(VISTA,0)); out+=(ns(45,190)*.5+ns(300,800)*.06)*hueco
def resp(a,v,d=.95):
    u=(t-a)/d; i=(u>0)&(u<1); y=band(rng.standard_normal(N),700,2600); out[:,i]+=y[i]/2.2*np.sin(np.pi*u[i])**1.5*v
for a,v in [(5.9,.3),(7.3,.34),(9.35,.3),(13.0,.26),(22.3,.24),(24.0,.24),(25.5,.3),(26.6,.3),(30.3,.3),(32.0,.28),(33.9,.26)]: resp(a,v)
for a,v in [(5.5,.7),(6.3,.6),(7.0,.75),(7.7,.7),(14.5,.6),(15.2,.65),(15.8,.7),(30.5,.45),(31.3,.35)]: put('v_corazon',a,v,dur=.45,rate=.92)
for a,p in [(6.5,.5),(8.0,-.5),(10.9,.3),(12.2,-.4),(14.7,.5),(16.9,-.3),(17.9,.4),(19.1,-.5)]: put('v_gota',a,.35,pan=p); put('v_gota',a+.22,.12,pan=-p); put('v_gota',a+.43,.05,pan=p)
put('v_golpe',6.85,.3,rate=.8)
for i,a in enumerate([8.2,8.62,9.0,9.35]): put('v_boomtail',a,.5*.5**i,dur=1.2,pan=.5*(-1)**i*(i>0)) # el grito que rebota
put('hielo',8.4,.25,pan=.4); put('v_whcine',FUERA-.1,.35)
put('v_golpe',13.05,.3); put('v_whsand',13.55,.5); put('papel',13.6,.3,dur=.5,rate=.7); put('hielo',13.75,.3)
put('hielo',14.55,.3); put('v_boomtail',15.7,.18,rate=.7)
for i in range(9): put('v_whsand',14.5+i*.42,.13,dur=.3,rate=.8+.05*(i%3))
put('v_whcine',18.2,.3); put('magia',19.5,.25,dur=2.0); put('v_riser',20.0,.3,dur=1.45); put('v_brillo',VISTA-.05,.35)
# ---------- a rastras: la nieve cruje
for i,a in enumerate(list(np.arange(25.35,27.6,.6))+[27.8,28.4]+[29.0,29.65]+[30.3]): put('v_whsand',a,.34,dur=.5,rate=.75+.06*(i%3),pan=.3*(-1)**i); put('paso',a+.02,.22,rate=.7)
put('v_sello' if False else 'v_golpe',D1,.4); put('v_golpe',D2,.45,rate=.9); put('v_golpe',D3,.5,rate=.8); put('thunder',D2+.1,.3)
# ---------- campamento
put('fijar',31.83,.3); put('v_brillo',32.0,.22)
for i in range(8): a=33.05+i*.3; put('paso',a,.1+.035*i,rate=1.15 if i%2 else 1.0,pan=-.3); put('paso',a+.14,.08+.03*i,rate=.95,pan=.35)
# ---------- regresa el tiempo
put('rebobina',REW,.6,dur=1.0); put('impacto',ATRAS-.02,.5,rate=.9)
for a in (ATRAS+.3,ATRAS+.8,ATRAS+1.2): put('v_whsand',a,.4,dur=.5,rate=.7)
put('gemido',ATRAS+.35,.14,dur=1.1,rate=.6) # la cuerda tensa
put('cuchillo',NAV+.25,.5); 
for i in range(4): put('papel',39.0+i*.11,.3,dur=.1,rate=1.5)
put('click',CORTE-.01,.9); put('v_corte',CORTE-.03,1.0); put('v_subdrop',CORTE+.02,.7); put('v_whblade',CORTE+.05,.6); put('v_whcine',CAE2,.5)
put('swipe',AB-.05,.4); put('v_pop',44.2,.55); put('correcto',44.22,.18); put('v_pop',45.2,.55,rate=.85)
# ---------- musica: notas largas
for f in (55,82.4): nota(f,10.5,17.9,.12,at=1.5,re=1.0,br=5)
for f,p in ((130.8,0),(196,-.3)): nota(f,10.6,12.7,.035,at=.8,pan=p)
for f in (77.8,116.5): nota(f,14.3,17.9,.06,at=1.2,re=.6)
for f,p in ((130.8,0),(196,-.3),(329.6,.3)): nota(f,19.4,21.4,.05,at=1.2,re=.6,pan=p)
for f,p in ((87.3,0),(174.6,-.3),(261.6,.3),(349.2,.1)): nota(f,21.5,25.0,.055,at=.4,re=.8,pan=p)
for f,p in ((73.4,0),(146.8,-.2),(220,.3)): nota(f,25.2,28.8,.05,at=.6,re=.5,pan=p)
for f,p in ((69.3,0),(138.6,-.2),(207.7,.3)): nota(f,28.9,30.0,.055,at=.3,re=.4,pan=p)
for f,p in ((65.4,0),(130.8,.2)): nota(f,30.1,31.4,.05,at=.4,re=.6,pan=p)
for f,p in ((98,0),(196,-.3),(293.7,.3),(392,.1)): nota(f,32.0,33.3,.045,at=.6,re=.8,pan=p)
for f,p in ((65.4,0),(130.8,0),(196,-.3),(329.6,.3),(523.3,.1)): nota(f,33.3,35.4,.052,at=.4,re=.3,pan=p)
for f,p in ((55,0),(110,0),(116.5,.4)): nota(f,36.6,39.4,.07,at=.8,re=.05,br=5,pan=p)
for f,p in ((110,0),(164.8,-.3),(220,.3),(261.6,.1)): nota(f,40.2,42.4,.045,at=.9,re=.5,pan=p)
for f,p in ((87.3,0),(174.6,-.3),(261.6,.3)): nota(f,42.5,44.1,.05,at=.3,re=.6,pan=p)
for f,p in ((65.4,0),(130.8,0),(196,-.3),(329.6,.3)): nota(f,44.2,45.1,.05,at=.2,re=.5,pan=p)
for f,p in ((55,0),(110,0),(164.8,-.3),(261.6,.2)): nota(f,45.2,46.7,.055,at=.2,re=.3,pan=p)
fb=np.zeros((2,N)) # eco de sala
for d,g in ((.061,.5),(.097,.42),(.149,.34),(.211,.26),(.307,.18),(.433,.12)):
    k=int(d*sr); fb[0,k:]+=mus[1,:-k]*g; fb[1,k:]+=mus[0,:-k]*g
mus=mus+fb*.7
# ---------- voz, y el resto baja cuando habla
V=np.zeros(N)
if os.path.exists(R+'/assets/voz.mp3'):
    v=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',R+'/assets/voz.mp3','-f','f32le','-ac','1','-ar',str(sr),'-'],capture_output=True,check=True).stdout,np.float32); V[:min(N,len(v))]=v[:N]
w=int(.03*sr); e=np.sqrt(np.convolve(V**2,np.ones(w)/w,'same')); hb=np.convolve(np.clip(e/.05,0,1),np.ones(int(.22*sr))/int(.22*sr),'same'); duck=1-.62*np.clip(hb*1.3,0,1)
fon=(np.tanh(out*.8)*.7+np.tanh(mus*.9)*.7)*duck; mz=V*1.25+fon
print('dB por tramo')
for a in range(0,47,2): x=fon[:,int(a*sr):int((a+2)*sr)]; print(a,round(20*np.log10(np.sqrt((x**2).mean())+1e-9),1),end=' | ')
mz[:,-int(.3*sr):]*=np.linspace(1,0,int(.3*sr)); mz=np.tanh(mz*1.05)*.92
w=wave.open(R+'/assets/mezcla.wav','wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(sr); w.writeframes((np.clip(mz,-1,1).T*32767).astype('<i2').tobytes()); w.close()
