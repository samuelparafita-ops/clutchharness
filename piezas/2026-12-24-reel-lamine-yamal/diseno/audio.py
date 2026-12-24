# python audio.py · une voz/g1..g9 (wav + json de tiempos), pone música y efectos hechos con código, y escribe audio.wav y tiempos.js
import json,sys,os,numpy as np,soundfile as sf,librosa
SR=48000;rng=np.random.default_rng(3)
TXT=[('g1','Así se rompió Lamine Yamal. Y esa noche, su entrenador dijo que no era una lesión',.35),
('g2','Era 2 de diciembre. Camp Nou. El Barça llevaba 4 partidos en 10 días. Lamine marcó y poco después se llevó la mano al muslo, y se sentó en el césped',.3),
('g3','Minuto 62. Pidió el cambio. Y al acabar, su entrenador dijo: Está cansado, no es una lesión',.35),
('g4','Al día siguiente llegaron las pruebas. Bíceps femoral. Fuera hasta enero',.6),
('g6','Ahora piensa en tu paciente. Es jueves, y entrena solo. Nota un pinchazo y se dice lo mismo: estoy cansado. No te avisa. Y tú te enteras el lunes, cuando ya no puede ni correr',.45),
('g7','Por eso hemos creado Clutch. Después de cada sesión, tu paciente marca su dolor desde un enlace. Y si pasa de 4, te salta un aviso',.35),
('g8','No es magia. Pero te enteras el jueves y no el lunes',.4),
('g9','Escribe ACCESO, y te damos 30 días de prueba gratis',.9)]
def limpia(y): # voz: quita graves, algo de presencia, compresión suave y un poco de sala
    from scipy.signal import butter,sosfilt,fftconvolve
    y=sosfilt(butter(2,75,'hp',fs=SR,output='sos'),y);y=y+.22*sosfilt(butter(2,[2500,5200],'bp',fs=SR,output='sos'),y);y=y-.18*sosfilt(butter(2,[220,420],'bp',fs=SR,output='sos'),y)
    y/=np.abs(y).max()+1e-9;e=np.sqrt(sosfilt(butter(1,12,fs=SR,output='sos'),y*y).clip(1e-9));g=np.minimum(1,(.16/e.clip(1e-4))**.35);y=y*g
    n=int(.16*SR);ir=rng.normal(size=n)*np.exp(-np.arange(n)/SR*34);ir=sosfilt(butter(1,[300,5000],'bp',fs=SR,output='sos'),ir);ir/=np.sqrt((ir**2).sum());y=y+.045*fftconvolve(y,ir)[:len(y)]
    return y/np.abs(y).max()*.82
TEMPO=1.08
def ritmo(y,ts,mx=.30): # acorta los silencios de más de «mx» segundos y acelera un poco, moviendo los tiempos de las palabras
    import subprocess
    h=240;r=librosa.feature.rms(y=y,frame_length=960,hop_length=h)[0];q=r<r.max()*.045;cut=[];i=0
    while i<len(q):
        j=i
        while j<len(q) and q[j]: j+=1
        if (j-i)*h/SR>mx: m=(i+j)*h//2;e=int(((j-i)*h-mx*SR)/2);cut.append((m-e,m+e))
        i=max(j,i+1)
    out=[];p=0
    for a,b in cut: out.append(y[p:a]);p=b
    out.append(y[p:]);f=int(.006*SR)
    for x in out: x[:f]=x[:f]*np.linspace(0,1,f);x[-f:]=x[-f:]*np.linspace(1,0,f)
    ts=[(t-sum(max(0,min(t*SR,b)-a) for a,b in cut)/SR)/TEMPO for t in ts]
    sf.write('/tmp/r.wav',np.concatenate(out),SR);subprocess.run(['ffmpeg','-y','-loglevel','error','-i','/tmp/r.wav','-af',f'atempo={TEMPO}','/tmp/r2.wav'],check=True);return sf.read('/tmp/r2.wav')[0],ts
def main():
    t=.12;V=[];W=[];G={}
    for k,x,gap in TXT:
        w=x.split()
        if os.path.exists(f'voz/{k}.wav'):
            y,sr=sf.read(f'voz/{k}.wav');y=librosa.resample(y,orig_sr=sr,target_sr=SR);r=librosa.feature.rms(y=y,frame_length=1024,hop_length=240)[0];v=np.where(r>r.max()*.05)[0]
            a=max(0,v[0]*240/SR-.04);b=min(len(y)/SR,v[-1]*240/SR+.15);y=y[int(a*SR):int(b*SR)];ts=[max(0,z[1]-a) for z in json.load(open(f'voz/{k}.json'))];assert len(ts)==len(w),(k,len(ts),len(w))
            y,ts=ritmo(y,ts);f=int(.02*SR);y[:f]*=np.linspace(0,1,f);y[-f:]*=np.linspace(1,0,f);V.append((t,limpia(y)))
        else: ts=[i*.36 for i in range(len(w))];y=np.zeros(int(len(w)*.36*SR))
        d=len(y)/SR;G[k]=[round(t,3),round(d,3)];W+=[[q.strip('.,:'),round(t+s,3)] for q,s in zip(w,ts)];W.append(['',round(t+d+.12,3)]);t+=d+gap
    D=round(t,2);open('tiempos.js','w').write('window.TI='+json.dumps(dict(g=G,w=W,D=D),ensure_ascii=False));print(D,G)
    n=int(D*SR);T=np.arange(n)/SR;voz=np.zeros(n);mus=np.zeros(n);fx=np.zeros(n)
    def add(b,t,x): i=max(0,int(t*SR));x=x[:len(b)-i];b[i:i+len(x)]+=x
    for a,y in V: add(voz,a,y)
    at=lambda k,p:next(z[1] for z in W if G[k][0]-.05<=z[1] and p in z[0])
    def nota(f,d,v,at_=1.2,re=1.6,arm=(1,.5,.25,.12)):
        u=np.arange(int(d*SR))/SR;e=np.minimum(u/at_,1)*np.minimum((d-u)/re,1).clip(0,1);return v*e*sum(a*np.sin(2*np.pi*f*(i+1)*u*(1+.0006*s)+s) for i,a in enumerate(arm) for s in (-1,1))/2
    def piano(f,v=.1): u=np.arange(int(2.6*SR))/SR;return v*np.minimum(u*300,1)*sum(a*np.sin(2*np.pi*f*k*u)*np.exp(-u*(1.6+k*.8)) for k,a in ((1,1),(2,.45),(3,.2),(4,.1)))
    def golpe(v=.5): u=np.arange(int(1.4*SR))/SR;return v*np.sin(2*np.pi*(42*u+38*(1-np.exp(-u*14))/14*1.6))*np.exp(-u*3.4)*np.minimum(u*400,1)
    def soplo(d,v,sube=True):
        from scipy.signal import butter,sosfilt
        u=np.arange(int(d*SR))/SR;x=sosfilt(butter(2,[300,3500],'bp',fs=SR,output='sos'),rng.normal(size=len(u)));return v*x*((u/d)**2.4 if sube else np.exp(-u*7)*np.minimum(u*80,1))
    A=lambda k:G[k][0]
    # tensión en re menor hasta la app; con Clutch se abre a fa mayor
    giro=A('g7')-.12;cor=[(73.42,146.83,174.61),(58.27,146.83,174.61),(65.41,130.81,196.0),(73.42,146.83,220.0)];x=0;i=0
    while x<giro: [add(mus,x,nota(f,min(5.4,giro-x+1.2),.05 if j else .08)) for j,f in enumerate(cor[i%4])];x+=4.2;i+=1
    x=giro;i=0;cor2=[(87.31,174.61,220.0,261.63),(65.41,164.81,196.0,261.63),(73.42,174.61,220.0,293.66),(58.27,174.61,233.08,293.66)]
    while x<D: [add(mus,x,nota(f,min(4.4,D-x+.01),.045 if j else .07,at_=.35)) for j,f in enumerate(cor2[i%4])];x+=3.2;i+=1
    mel=[293.66,349.23,440,349.23,261.63,349.23,293.66,220];x=A('g2');i=0
    while x<giro-1: add(mus,x,piano(mel[i%8],.055));x+=1.05;i+=1
    mel2=[349.23,440,523.25,440,392,523.25,349.23,440];x=giro;i=0
    while x<D-1.5: add(mus,x,piano(mel2[i%8],.07));x+=.8;i+=1
    rom=at('g1','rompió');add(fx,max(0,rom-.6),soplo(.6,.16));add(fx,rom,golpe(.75));add(fx,rom,soplo(.35,.2,False))
    x=rom+1.0
    while x<A('g2')-.2: add(fx,x,golpe(.2));add(fx,x+.24,golpe(.13));x+=.95
    ma=at('g2','mano')-.35;add(fx,ma,golpe(.5));add(fx,A('g3')-.12,golpe(.35));add(fx,at('g4','Bíceps')-.1,golpe(.5));add(fx,at('g4','Fuera')-.1,golpe(.45))
    add(fx,at('g6','jueves')-.1,golpe(.3));add(fx,at('g6','pinchazo')-.1,golpe(.5));add(fx,at('g6','lunes')-.15,golpe(.6));add(fx,max(0,giro-.7),soplo(.7,.13))
    m=at('g7','marca')+.35;add(fx,m,piano(1046,.09));add(fx,at('g7','pasa')+.1,piano(1318,.1));add(fx,at('g7','pasa')+.22,piano(1760,.08));add(fx,at('g8','jueves')-.1,golpe(.4))
    env=np.convolve(np.abs(voz),np.ones(4800)/4800,'same');duck=1-.55*np.minimum(env/.05,1);duck=np.convolve(duck,np.ones(9600)/9600,'same')
    mus*=duck*np.minimum(1,(D-T)/1.0).clip(0,1);mus*=np.where((T>rom-.05)&(T<rom+.8),.25,1)
    sf.write('audio.wav',np.tanh((voz*1.0+mus*.75+fx*.6)*1.05)*.93,SR);sf.write('voz_sola.wav',voz,SR)
main()
