# python audio.py · une voz/r1..r7 (wav + json de tiempos), pone música y efectos hechos con código, y escribe audio.wav y tiempos.js
import json,sys,os,numpy as np,soundfile as sf,librosa
SR=48000;rng=np.random.default_rng(3)
TXT=[('r1','A este hombre no lo conoces. Pero detrás del Mundial de Ronaldo Nazario está él. Nilton Petrone, su fisio',.34),
('r2','Rodilla rota por segunda vez. Los médicos dudan. Y Ronaldo, de noche, le pide: dime que volveré a jugar',.45),
('r3','9 horas al día. Primero, doblar la rodilla. Luego, andar. Después, fuerza. Y por fin correr',.45),
('r4','Dos goles en la final. Todos recuerdan los goles. Nadie recuerda las fases',.45),
('r5','Por eso hemos creado Clutch.',.10),
('r6','Cada fase, con sus criterios. Lo que ya cumple y lo que le falta. Para que tu trabajo se vea',.34),
('r7','¿Tú también estás detrás? Síguenos y comenta VUELTA. Te damos gratis la herramienta para saber si está listo para volver',.8)]
def limpia(y): # voz: quita graves, algo de presencia, compresión suave y un poco de sala
    from scipy.signal import butter,sosfilt,fftconvolve
    y=sosfilt(butter(2,75,'hp',fs=SR,output='sos'),y);y=y+.22*sosfilt(butter(2,[2500,5200],'bp',fs=SR,output='sos'),y);y=y-.18*sosfilt(butter(2,[220,420],'bp',fs=SR,output='sos'),y)
    y/=np.abs(y).max()+1e-9;e=np.sqrt(sosfilt(butter(1,12,fs=SR,output='sos'),y*y).clip(1e-9));g=np.minimum(1,(.16/e.clip(1e-4))**.35);y=y*g
    n=int(.16*SR);ir=rng.normal(size=n)*np.exp(-np.arange(n)/SR*34);ir=sosfilt(butter(1,[300,5000],'bp',fs=SR,output='sos'),ir);ir/=np.sqrt((ir**2).sum());y=y+.045*fftconvolve(y,ir)[:len(y)]
    return y/np.abs(y).max()*.82
TEMPO=1.10
PAUSA={'r3':('Y',.15)} # silencio de más antes de esa palabra: deja ver la caída y contar los 17 meses
# (desde, hasta, segundo de la pista, volumen, filtro): piano solo al principio, sube con las fases, se abre en «correr», se apaga con las plantas y vuelve con Clutch
TRAMOS=lambda k:[(0,k['pri'],.0,1,None),(k['pri'],k['por'],28-(k['por']-k['pri']),.95,None),(k['por'],k['nad'],28,1.05,None),(k['nad'],k['giro'],2.0,.9,None),(k['giro'],k['D'],28,1,None)]
MUS=.26 # volumen de la música: baja, siempre por debajo de la voz
def ritmo(y,ts,mx=.22): # acorta los silencios de más de «mx» segundos y acelera un poco, moviendo los tiempos de las palabras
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
            y,ts=ritmo(y,ts)
            if k in PAUSA: # se abre en el punto más callado justo antes de la palabra
                i=w.index(PAUSA[k][0]);s=np.arange(ts[i]-.30,ts[i]+.02,.01);c=int(SR*min(s,key=lambda q:np.abs(y[int(q*SR)-240:int(q*SR)+240]).mean()));y=np.concatenate([y[:c],np.zeros(int(PAUSA[k][1]*SR)),y[c:]]);ts=[q+PAUSA[k][1]*(j>=i) for j,q in enumerate(ts)]
            f=int(.02*SR);y[:f]*=np.linspace(0,1,f);y[-f:]*=np.linspace(1,0,f);V.append((t,limpia(y)))
        else: ts=[i*.36 for i in range(len(w))];y=np.zeros(int(len(w)*.36*SR))
        d=len(y)/SR;G[k]=[round(t,3),round(d,3)];W+=[[q.strip('.,:¿?'),round(t+s,3)] for q,s in zip(w,ts)];W.append(['',round(t+d+.12,3)]);t+=d+gap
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
    # música propia de este reel (musica/fisio.wav, es la semilla 3 de generar-musica.py): empieza íntima, sube con cada fase y se abre con «correr»
    from scipy.signal import butter,sosfiltfilt
    q=sf.read('musica/fisio.wav')[0].mean(1);o=sosfiltfilt(butter(2,150,'hp',fs=SR,output='sos'),q);q=.5*q+.5*o;e=np.sqrt(np.convolve(o*o,np.ones(SR)/SR,'same')).clip(1e-6);q=q/np.sqrt(o.var())*.112*np.clip(np.sqrt(o.var())/e,.5,3)**.6
    def tramo(a,z,seg,v=1.,corte=None):
        i0=int(seg*SR);y=q[i0:i0+int((z-a+.06)*SR)].copy()
        if corte: y=sosfiltfilt(butter(2,corte,'lp',fs=SR,output='sos'),y)*1.2
        f=int(.05*SR);y[:f]*=np.linspace(0,1,f);y[-f:]*=np.linspace(1,0,f);add(mus,a,y*v)
    per=at('r1','Pero')-.12;nil=at('r1','Nilton')-.12;dim=at('r2','dime')-.1;pri=at('r3','Primero')-.1;lue=at('r3','Luego')-.1;des=at('r3','Después')-.1;por=at('r3','fin')-.2;tod=at('r4','Todos');nad=at('r4','Nadie')-.1;giro=at('r5','Clutch')-.05
    for a,z,seg,v,c in TRAMOS(dict(A=A,per=per,nil=nil,dim=dim,pri=pri,lue=lue,des=des,por=por,nad=nad,giro=giro,D=D)): tramo(a,z,seg,v,c)
    def publico(d,v):
        u=np.arange(int(d*SR))/SR;x=sosfiltfilt(butter(2,[350,1900],'bp',fs=SR,output='sos'),rng.normal(size=len(u)));return v*x*np.minimum(u/.22,1)*np.exp(-np.maximum(0,u-.7)*1.5)*(1+.25*np.sin(2*np.pi*5.3*u))
    def clic(v=.12): u=np.arange(int(.09*SR))/SR;return v*(np.sin(2*np.pi*170*u)*np.exp(-u*60)+rng.normal(size=len(u))*np.exp(-u*300)*.7) # interruptor
    def pitido(v=.03): u=np.arange(int(.14*SR))/SR;return v*np.sin(2*np.pi*980*u)*np.minimum(u*300,1)*np.minimum((.14-u)*60,1).clip(0,1) # monitor de hospital
    tvb=sosfiltfilt(butter(2,[400,1600],'bp',fs=SR,output='sos'),rng.normal(size=n));fx+=tvb*.05*np.where((T<A('r2')-.16)|((T>A('r4')-.18)&(T<nad)),1,0) # público en la tele
    add(fx,0,golpe(.5));add(fx,per,golpe(.4));add(fx,at('r1','Ronaldo')-.2,publico(1.8,.12));add(fx,nil,clic(.5));add(fx,nil,golpe(.5))
    [add(fx,A('r2')+.1+i*.92,pitido()) for i in range(int((A('r3')-.3-A('r2'))/.92))];add(fx,A('r2')-.12,golpe(.6));add(fx,at('r2','dudan')-.1,golpe(.45));add(fx,at('r2','Y')-.12,soplo(.12,.12,False))
    for i,x in enumerate((pri,lue,des,por)): add(fx,x-.42,soplo(.5,.13));add(fx,x+.05,golpe(.45+.1*i));add(fx,x+.08,piano([523,622,784,1046][i],.07))
    add(fx,A('r4')-.18,publico(3.0,.30));add(fx,A('r4')-.15,golpe(.6));[add(fx,nad+.2+i*.24,clic(.6)) for i in range(4)]
    add(fx,max(0,giro-.6),soplo(.6,.12));add(fx,giro,golpe(.5));[add(fx,giro+.05+i*.1,piano([523,622,784,1046][i],.05)) for i in range(4)];add(fx,at('r6','cumple')-.05,piano(1046,.08));add(fx,at('r6','falta')-.05,golpe(.5));add(fx,at('r6','Para')-.1,golpe(.35));add(fx,at('r7','Síguenos'),piano(1318,.08));add(fx,at('r7','VUELTA')-.05,golpe(.5));add(fx,at('r7','VUELTA')+.8,piano(1760,.08))
    env=np.convolve(np.abs(voz),np.ones(4800)/4800,'same');duck=1-.35*np.minimum(env/.05,1);duck=np.convolve(duck,np.ones(9600)/9600,'same')
    mus*=duck*np.minimum(1,(D-T)/1.0).clip(0,1)
    mus=sosfiltfilt(butter(1,9000,'lp',fs=SR,output='sos'),mus);mus=.45*np.tanh(mus/.45) # palmadas y golpes no pisan la voz
    sf.write('audio.wav',np.tanh((voz*1.0+mus*MUS+fx*.6)*1.05)*.93,SR);sf.write('voz_sola.wav',voz,SR);sf.write('musica_sola.wav',mus*MUS,SR)
main()
