# python3 audio.py <0|1> · monta voz/*.wav + efectos de mensaje en a_N.wav y escribe tiempos_N.js para reel.html
import sys,json,numpy as np,soundfile as sf,librosa
n=int(sys.argv[1]);SR=48000
L=[(['Del 0 al 10, ¿cuánto te duele?','Bueno','Un número','Molesta','Del 0 al 10','Depende','¿De qué?','Y te manda un audio de 4 minutos y medio'],'En Clutch, tu paciente abre su enlace y marca un número',1.7),
   (['¿Qué tal los ejercicios?','Genial','¿Los has hecho todos?','Casi todos','¿Cuántos días?','Uno','¿Uno?','Bueno, los miré'],'En Clutch lo ves antes de preguntar',1.6)][n]
def seg(k):
    y,sr=sf.read(f'voz/{k}.wav');y=librosa.resample(y,orig_sr=sr,target_sr=SR);r=librosa.feature.rms(y=y,frame_length=1024,hop_length=240)[0]
    v=np.where(r>r.max()*.06)[0];a=max(0,v[0]*240/SR-.04);b=min(len(y)/SR,v[-1]*240/SR+.12)
    w=json.load(open(f'voz/{k}.json'));return y[int(a*SR):int(b*SR)],b-a,[max(0,x[1]-a) for x in w]
def pal(txt,ts): 
    w=txt.split();assert len(w)==len(ts),(w,len(ts));return list(zip(w,ts))
W=[];V=[];t=.1
y,d,ts=seg(f'{n}chat');P=pal(' '.join(L[0]),ts);V.append((t,y));W+=[(w,t+s) for w,s in P];m=[];i=0
for j,l in enumerate(L[0]): m.append(-1 if j==0 else round(t+P[i][1]-.06,2));i+=len(l.split())
app=round(t+d+.55,2);W.append(('',app-.25))
y,d,ts=seg(f'{n}app');V.append((app+.15,y));W+=[(w,app+.15+s) for w,s in pal(L[1],ts)];end=round(app+.15+d+L[2],2);W.append(('',app+.15+d+.3))
y,d,ts=seg('fin');V.append((end+.2,y));W+=[(w,end+.2+s) for w,s in pal('Escribe ACCESO y te damos 15 días de prueba gratis',ts)];D=round(end+.2+d+.7,2)
json_=dict(m=m,app=app,end=end,D=D,w=[[w.strip('.,'),round(s,2)] for w,s in W]);open(f'tiempos_{n}.js','w').write('window.TI='+json.dumps(json_,ensure_ascii=False))
a=np.zeros(int(D*SR));fx=np.zeros_like(a)
def add(b,t,x): i=int(t*SR);x=x[:len(b)-i];b[i:i+len(x)]+=x
for t,y in V: add(a,t,y/np.abs(y).max()*.8)
def pop(f,d=.11,v=.13): t=np.arange(int(d*SR))/SR;return v*np.sin(2*np.pi*(f*t+f*1.6*t*t))*np.exp(-t*38)*np.minimum(t*400,1)
def whoosh(d=.45): t=np.arange(int(d*SR))/SR;x=np.convolve(np.random.default_rng(1).normal(size=len(t)),np.ones(24)/24,'same');return .3*x*np.sin(np.pi*t/d)**2
def ding(f,v=.07): t=np.arange(int(1.1*SR))/SR;return v*np.sin(2*np.pi*f*t)*np.exp(-t*5)*np.minimum(t*300,1)
for i,t in enumerate(m[1:],1): add(fx,t-.03,pop(420 if i%2 else 620))
add(fx,app-.2,whoosh());add(fx,app+1.3,pop(900,.06));add(fx,end-.2,whoosh());add(fx,end+.05,ding(523));add(fx,end+.2,ding(784))
sf.write(f'a_{n}.wav',np.clip(a+fx,-1,1),SR);print(json_)
