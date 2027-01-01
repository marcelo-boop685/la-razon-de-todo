# Mezcla de sonido de la prueba (sin voz). Ruido y zumbidos hechos con numpy + efectos propios de la carpeta sfx.
import numpy as np, subprocess, wave, os
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'); S=R+'/../2026-12-31-mineros/assets/sfx/'
sr=48000; D=11; N=sr*D; t=np.arange(N)/sr; rng=np.random.default_rng(4)
def band(x,lo,hi):
    X=np.fft.rfft(x); f=np.fft.rfftfreq(len(x),1/sr); g=1/(1+(f/hi)**4)*(1-1/(1+(f/max(lo,1))**4)); return np.fft.irfft(X*g,len(x))
def ns(lo,hi): y=band(rng.standard_normal(N),lo,hi); return y/np.abs(y).max()
def env(p): return np.interp(t,[a for a,_ in p],[b for _,b in p])
def sf(n):
    r=subprocess.run(['ffmpeg','-v','error','-i',S+n+'.wav','-f','f32le','-ac','2','-ar',str(sr),'-'],capture_output=True,check=True).stdout; y=np.frombuffer(r,np.float32).reshape(-1,2).T; return y/max(1e-6,np.abs(y).max())
out=np.zeros((2,N))
def put(n,at,v,dur=None,rate=1.0,pan=0):
    y=sf(n); 
    if rate!=1: i=np.arange(0,y.shape[1]-1,rate); y=np.stack([np.interp(i,np.arange(y.shape[1]),c) for c in y])
    if dur: y=y[:,:int(dur*sr)].copy(); k=min(y.shape[1],int(.15*sr)); y[:,-k:]*=np.linspace(1,0,k)
    a=int(at*sr); y=y[:,:N-a]; out[0,a:a+y.shape[1]]+=y[0]*v*(1-max(0,pan)); out[1,a:a+y.shape[1]]+=y[1]*v*(1+min(0,pan))
B=4.55; Z=10.45
hum=(ns(40,260)*.5+.18*np.sin(2*np.pi*87*t)+.1*np.sin(2*np.pi*131*t+np.sin(t)))*env([(0,0),(.2,.5),(B-.02,.62),(B+.05,0),(D,0)])
out+=hum
# vibracion de la cabina
rat=ns(900,4200)*(np.maximum(0,np.sin(2*np.pi*23*t))**6)*env([(0,0),(3.3,0),(3.6,.55),(B-.02,.9),(B+.02,0),(D,0)]); out+=rat*.5
# viento: dos canales distintos para que envuelva
for c in range(2):
    g=.75+.25*np.sin(2*np.pi*(.9+.2*c)*t+c)*np.sin(2*np.pi*.37*t)
    w=ns(150,900)*.8+ns(900,3800)*.45*env([(0,0),(B,0),(6.1,.6),(8,.7),(Z,1.3),(D,1.3)])
    out[c]+=w*g*env([(0,0),(B-.01,0),(B+.1,.75),(5.6,.6),(6.1,.85),(8.2,.75),(Z-.01,1.15),(Z,0),(D,0)])
f0=np.interp(t,[0,6.1,Z,D],[300,300,920,920]); whis=np.sin(2*np.pi*np.cumsum(f0*(1+.012*np.sin(2*np.pi*3.1*t)))/sr); out+=whis*env([(0,0),(6.1,0),(8,.03),(Z-.01,.1),(Z,0),(D,0)])
put('thunder',.6,.5); put('thunder',2.5,.8); put('thunder',3.55,.45,rate=1.2,pan=-.4); put('ding',3.62,.16)
put('v_metal',3.95,.3,dur=.6,rate=.7)
put('impacto',B,1.0); put('boom',B,.9); put('lamina',B+.03,.7,rate=.75); put('v_metal',B+.1,.55,rate=.6); put('vidrio',B+.08,.35)
put('thunder',5.25,.55,pan=.4); put('v_subdrop',6.02,.9); put('boom',6.05,.6); put('thunder',6.95,.5,pan=-.5); put('thunder',8.3,.35)
for i,a in enumerate([8.35,8.95,9.45,9.85,10.17]): put('v_corazon',a,.75+.06*i,dur=.28)
out[:,int(Z*sr):]=0; k=int(.004*sr); out[:,int(Z*sr)-k:int(Z*sr)]*=np.linspace(1,0,k)
out=np.tanh(out*.95)*.89
w=wave.open(R+'/assets/sonido.wav','wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(sr); w.writeframes((out.T*32767).astype('<i2').tobytes()); w.close()
for a in range(0,11): print(a, round(20*np.log10(np.sqrt((out[:,a*sr:(a+1)*sr]**2).mean())+1e-9),1), end=' | ')
