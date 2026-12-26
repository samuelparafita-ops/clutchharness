# desde la carpeta del reel: python ../../motor/audio.py · une voz/*.wav con sus tiempos, pone la música y los efectos de guion.json, y escribe audio.wav y tiempos.js
import json,sys,os,numpy as np,soundfile as sf,librosa
SR=48000;rng=np.random.default_rng(3)
GU=json.load(open('guion.json'));TXT=[(f['k'],f['sub'].replace('*','').replace('|',' '),f['pausa']) for f in GU['frases']]
def limpia(y): # voz: quita graves, algo de presencia, compresión suave y un poco de sala
    from scipy.signal import butter,sosfilt,fftconvolve
    y=sosfilt(butter(2,75,'hp',fs=SR,output='sos'),y);y=y+.22*sosfilt(butter(2,[2500,5200],'bp',fs=SR,output='sos'),y);y=y-.18*sosfilt(butter(2,[220,420],'bp',fs=SR,output='sos'),y)
    y/=np.abs(y).max()+1e-9;e=np.sqrt(sosfilt(butter(1,12,fs=SR,output='sos'),y*y).clip(1e-9));g=np.minimum(1,(.16/e.clip(1e-4))**.35);y=y*g
    n=int(.16*SR);ir=rng.normal(size=n)*np.exp(-np.arange(n)/SR*34);ir=sosfilt(butter(1,[300,5000],'bp',fs=SR,output='sos'),ir);ir/=np.sqrt((ir**2).sum());y=y+.045*fftconvolve(y,ir)[:len(y)]
    return y/np.abs(y).max()*.82
TEMPO=1.05 # 26-12: antes 1.10; con pausas naturales no hace falta correr
PA=json.load(open('voz/pausas.json')) if os.path.exists('voz/pausas.json') else {} # silencio que deja la voz detrás de cada frase, medido en la toma seguida
PAUSA={}
MUS=GU.get('volumen_musica',.17) # volumen de la música: baja, siempre por debajo de la voz
def ritmo(y,ts,mx=.42): # acorta los silencios de más de «mx» segundos y acelera un poco, moviendo los tiempos de las palabras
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
        gap=PA.get(k,gap)
        w=x.split()
        if os.path.exists(f'voz/{k}.json'): w=[z[0] for z in json.load(open(f'voz/{k}.json'))]
        if os.path.exists(f'voz/{k}.wav'):
            y,sr=sf.read(f'voz/{k}.wav');y=librosa.resample(y,orig_sr=sr,target_sr=SR);r=librosa.feature.rms(y=y,frame_length=1024,hop_length=240)[0];v=np.where(r>r.max()*.05)[0]
            a=max(0,v[0]*240/SR-.04);b=min(len(y)/SR,v[-1]*240/SR+.15);y=y[int(a*SR):int(b*SR)];ts=[max(0,z[1]-a) for z in json.load(open(f'voz/{k}.json'))];assert len(ts)==len(w),(k,len(ts),len(w))
            y,ts=ritmo(y,ts)
            if k in PAUSA: # se abre en el punto más callado justo antes de la palabra
                i=w.index(PAUSA[k][0]);s=np.arange(ts[i]-.30,ts[i]+.02,.01);c=int(SR*min(s,key=lambda q:np.abs(y[int(q*SR)-240:int(q*SR)+240]).mean()));y=np.concatenate([y[:c],np.zeros(int(PAUSA[k][1]*SR)),y[c:]]);ts=[q+PAUSA[k][1]*(j>=i) for j,q in enumerate(ts)]
            f=int(.02*SR);y[:f]*=np.linspace(0,1,f);y[-f:]*=np.linspace(1,0,f);V.append((t,limpia(y)))
        else: ts=[i*.36 for i in range(len(w))];y=np.zeros(int(len(w)*.36*SR))
        d=len(y)/SR;G[k]=[round(t,3),round(d,3)];W+=[[q.strip('.,:¿?¡!'),round(t+s,3)] for q,s in zip(w,ts)];W.append(['',round(t+d+.12,3)]);t+=d+gap
    D=round(t,2);open('tiempos.js','w').write('window.TI='+json.dumps(dict(g=G,w=W,D=D),ensure_ascii=False)+';window.GUION='+json.dumps(dict(cap={f['k']:f['sub'] for f in GU['frases']},palabra=GU['palabra'],ultima=GU['frases'][-1]['k'],primera=GU['frases'][0]['k'],rotulo=GU.get('rotulo',False),capturas=GU['capturas'],anchoHerramienta=GU.get('anchoHerramienta',476)),ensure_ascii=False));print(D,G)
    n=int(D*SR);T=np.arange(n)/SR;voz=np.zeros(n);mus=np.zeros(n);fx=np.zeros(n)
    def add(b,t,x): i=max(0,int(t*SR));x=x[:len(b)-i];b[i:i+len(x)]+=x
    for a,y in V: add(voz,a,y)
    at=lambda k,p:next(z[1] for z in W if G[k][0]-.05<=z[1]<=sum(G[k])+.05 and p.lower() in z[0].lower())
    def nota(f,d,v,at_=1.2,re=1.6,arm=(1,.5,.25,.12)):
        u=np.arange(int(d*SR))/SR;e=np.minimum(u/at_,1)*np.minimum((d-u)/re,1).clip(0,1);return v*e*sum(a*np.sin(2*np.pi*f*(i+1)*u*(1+.0006*s)+s) for i,a in enumerate(arm) for s in (-1,1))/2
    def piano(f,v=.1): u=np.arange(int(2.6*SR))/SR;return v*np.minimum(u*300,1)*sum(a*np.sin(2*np.pi*f*k*u)*np.exp(-u*(1.6+k*.8)) for k,a in ((1,1),(2,.45),(3,.2),(4,.1)))
    def golpe(v=.5): u=np.arange(int(1.4*SR))/SR;return v*np.sin(2*np.pi*(42*u+38*(1-np.exp(-u*14))/14*1.6))*np.exp(-u*3.4)*np.minimum(u*400,1)
    def soplo(d,v,sube=True):
        from scipy.signal import butter,sosfilt
        u=np.arange(int(d*SR))/SR;x=sosfilt(butter(2,[300,3500],'bp',fs=SR,output='sos'),rng.normal(size=len(u)));return v*x*((u/d)**2.4 if sube else np.exp(-u*7)*np.minimum(u*80,1))
    A=lambda k:G[k][0]
    from scipy.signal import butter,sosfiltfilt
    if os.path.exists('musica.wav'): # nivelada para que no suba ni baje de golpe; se corta justo antes de la frase «silencio»
        q=sf.read('musica.wav')[0];q=(q.mean(1) if q.ndim>1 else q)[:n];q=np.pad(q,(0,max(0,n-len(q))));o=sosfiltfilt(butter(2,150,'hp',fs=SR,output='sos'),q);q=.5*q+.5*o;e=np.sqrt(np.convolve(o*o,np.ones(SR)/SR,'same')).clip(1e-6);mus+=q/np.sqrt(o.var())*.112*np.clip(np.sqrt(o.var())/e,.5,2.5)**.6
        if GU.get('silencio'): c=A(GU['silencio'])-.18;mus*=1-np.clip((T-c+.37)/.12,0,1)*(T<c)
    def agua(d,v): # chapuzón: ruido que cae de tono y burbujas
        u=np.arange(int(d*SR))/SR;x=sosfiltfilt(butter(2,[250,4200],'bp',fs=SR,output='sos'),rng.normal(size=len(u)))*np.exp(-u*6)
        for i in range(26): t0=rng.uniform(.05,d*.8);f=rng.uniform(350,1100);w=u-t0;x+=.5*np.where(w>0,np.sin(2*np.pi*(f*w+f*1.6*w*w))*np.exp(-w.clip(0)*30),0)
        return v*x*np.minimum(u*200,1)
    def tic(v=.1): u=np.arange(int(.05*SR))/SR;return v*(np.sin(2*np.pi*2100*u)*np.exp(-u*140)+.5*np.sin(2*np.pi*900*u)*np.exp(-u*90))
    def hielo(v=.05): u=np.arange(int(.35*SR))/SR;f=rng.uniform(1800,3200);return v*sum(np.sin(2*np.pi*f*k*u)*np.exp(-u*(14+6*k)) for k in (1,1.52,2.31))
    def pop(f=520,v=.12): u=np.arange(int(.12*SR))/SR;return v*np.sin(2*np.pi*(f*u+f*2*u*u))*np.exp(-u*32)*np.minimum(u*500,1)
    F=dict(golpe=golpe,soplo=soplo,agua=agua,tic=tic,hielo=hielo,pop=pop,piano=piano,nota=nota)
    for x in GU['efectos']: # [efecto, frase, palabra o "", desfase, argumentos, repeticiones, separación]
        f,k,p,o,ar,re_,se=(x+[1,0])[:7] if len(x)<7 else x
        for i in range(re_): add(fx,(at(k,p) if p else A(k))+o+i*se,F[f](*ar))
    env=np.convolve(np.abs(voz),np.ones(4800)/4800,'same');duck=1-.35*np.minimum(env/.05,1);duck=np.convolve(duck,np.ones(9600)/9600,'same')
    mus*=duck*np.minimum(1,(D-T)/1.0).clip(0,1)
    mus=sosfiltfilt(butter(1,9000,'lp',fs=SR,output='sos'),mus);mus=.45*np.tanh(mus/.45) # palmadas y golpes no pisan la voz
    sf.write('audio.wav',np.tanh((voz*1.0+mus*MUS+fx*.6)*1.05)*.93,SR);sf.write('voz_sola.wav',voz,SR);sf.write('musica_sola.wav',mus*MUS,SR)
main()
