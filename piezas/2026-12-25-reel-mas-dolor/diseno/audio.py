# python audio.py · une voz/r1..r7 (wav + json de tiempos), pone música y efectos hechos con código, y escribe audio.wav y tiempos.js
import json,sys,os,numpy as np,soundfile as sf,librosa
SR=48000;rng=np.random.default_rng(3)
TXT=[('r1','¿Por qué casi siete de cada diez personas eligieron pasar más dolor?',.34),
('r2','En 1993, les hicieron meter la mano en agua helada. Una vez, un minuto.',.22),
('r3','Y otra vez, ese mismo minuto y 30 segundos más. Con el agua, un grado menos fría.',.40),
('r4','¿Cuál quisieron repetir? La larga. Más dolor, pero mejor final.',.42),
('r5','Porque tu memoria no suma el dolor. Se queda con el peor momento y con el último.',.42),
('r6','Así que, cuando tu paciente te dice que esta semana, un 7, ese 7 no es su semana. Es lo que recuerda de ella.',.45),
('r7','Imagínate que lo marca después de cada sesión, desde un enlace. Ves cómo evoluciona. Y si pasa de 4, te salta un aviso.',.40),
('r8','Por eso hemos creado Clutch.',.42),
('r9','¿Eres fisio o entrenador? Síguenos y comenta DOLOR. Te damos gratis la herramienta para ver su evolución.',.9)]
def limpia(y): # voz: quita graves, algo de presencia, compresión suave y un poco de sala
    from scipy.signal import butter,sosfilt,fftconvolve
    y=sosfilt(butter(2,75,'hp',fs=SR,output='sos'),y);y=y+.22*sosfilt(butter(2,[2500,5200],'bp',fs=SR,output='sos'),y);y=y-.18*sosfilt(butter(2,[220,420],'bp',fs=SR,output='sos'),y)
    y/=np.abs(y).max()+1e-9;e=np.sqrt(sosfilt(butter(1,12,fs=SR,output='sos'),y*y).clip(1e-9));g=np.minimum(1,(.16/e.clip(1e-4))**.35);y=y*g
    n=int(.16*SR);ir=rng.normal(size=n)*np.exp(-np.arange(n)/SR*34);ir=sosfilt(butter(1,[300,5000],'bp',fs=SR,output='sos'),ir);ir/=np.sqrt((ir**2).sum());y=y+.045*fftconvolve(y,ir)[:len(y)]
    return y/np.abs(y).max()*.82
TEMPO=1.10
PAUSA={}
MUS=.17 # volumen de la música: baja, siempre por debajo de la voz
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
    from scipy.signal import butter,sosfiltfilt
    if os.path.exists('musica/dolor.wav'): # música propia (generar-musica.py), nivelada para que no suba ni baje de golpe
        q=sf.read('musica/dolor.wav')[0].mean(1)[:n];q=np.pad(q,(0,max(0,n-len(q))));o=sosfiltfilt(butter(2,150,'hp',fs=SR,output='sos'),q);q=.5*q+.5*o;e=np.sqrt(np.convolve(o*o,np.ones(SR)/SR,'same')).clip(1e-6);mus+=q/np.sqrt(o.var())*.112*np.clip(np.sqrt(o.var())/e,.5,2.5)**.6;b,a,c=A('r6')-.18,A('r7')-.18,A('r7')-.55;os_=sosfiltfilt(butter(2,700,'lp',fs=SR,output='sos'),mus)*1.15;m=np.clip((T-b)/.3,0,1)*(T<a);mus=mus*(1-m)+os_*m;mus*=1-np.clip((T-c)/.12,0,1)*(T<a) # apagada en la consulta, silencio justo antes de «Imagínate» y se abre
    def agua(d,v): # chapuzón: ruido que cae de tono y burbujas
        u=np.arange(int(d*SR))/SR;x=sosfiltfilt(butter(2,[250,4200],'bp',fs=SR,output='sos'),rng.normal(size=len(u)))*np.exp(-u*6)
        for i in range(26): t0=rng.uniform(.05,d*.8);f=rng.uniform(350,1100);w=u-t0;x+=.5*np.where(w>0,np.sin(2*np.pi*(f*w+f*1.6*w*w))*np.exp(-w.clip(0)*30),0)
        return v*x*np.minimum(u*200,1)
    def tic(v=.1): u=np.arange(int(.05*SR))/SR;return v*(np.sin(2*np.pi*2100*u)*np.exp(-u*140)+.5*np.sin(2*np.pi*900*u)*np.exp(-u*90))
    def hielo(v=.05): u=np.arange(int(.35*SR))/SR;f=rng.uniform(1800,3200);return v*sum(np.sin(2*np.pi*f*k*u)*np.exp(-u*(14+6*k)) for k in (1,1.52,2.31))
    def pop(f=520,v=.12): u=np.arange(int(.12*SR))/SR;return v*np.sin(2*np.pi*(f*u+f*2*u*u))*np.exp(-u*32)*np.minimum(u*500,1)
    S=at('r1','siete');add(fx,0,golpe(.5));add(fx,.02,agua(1.1,.5));[add(fx,.5+i*.7,hielo()) for i in range(3)];add(fx,S-.5,soplo(.6,.12))
    [add(fx,S+.05+i*.09,pop(420+45*i,.13)) for i in range(7)];add(fx,at('r1','dolor')-.3,golpe(.55))
    add(fx,A('r2')-.16,golpe(.45));y=at('r2','Una')-.1;add(fx,y,soplo(.12,.1,False));add(fx,y,agua(.8,.28));[add(fx,y+.1+i*.14,tic()) for i in range(9)]
    y=A('r3')-.12;add(fx,y,golpe(.35));add(fx,y,agua(.8,.25));[add(fx,y+.25+i*.14,tic()) for i in range(8)];x=at('r3','30')-.1;add(fx,x,golpe(.4));[add(fx,x+i*.16,tic(.13)) for i in range(8)];add(fx,at('r3','menos')-.2,piano(784,.06))
    x=at('r4','larga')-.12;add(fx,x-.35,soplo(.4,.1));add(fx,x,golpe(.5));add(fx,x,piano(1046,.08));add(fx,at('r4','mejor')-.1,piano(1318,.07))
    y=A('r5')-.18;add(fx,y,golpe(.4));[add(fx,y+.12+i*.075,pop(230+22*i,.07)) for i in range(14)];x=at('r5','queda')-.12;add(fx,x,soplo(.5,.14,False));add(fx,at('r5','peor')-.1,golpe(.6));add(fx,at('r5','último')-.1,golpe(.5));add(fx,at('r5','último')-.1,piano(523,.07))
    add(fx,A('r6')-.18,soplo(.14,.08,False));add(fx,at('r6','7')-.12,pop(330,.2));add(fx,at('r6','7')-.12,golpe(.4));y=at('r6','ese')-.1;add(fx,y,golpe(.45));[add(fx,y+.35+i*.09,pop(360+35*i,.09)) for i in range(7)];add(fx,at('r6','Es')-.05,soplo(.7,.12,False))
    add(fx,A('r7')-.5,soplo(.4,.1));add(fx,A('r7')-.18,piano(659,.08));y=at('r7','marca')-.1;add(fx,y,soplo(.14,.1,False));add(fx,y+.75,tic(.25));add(fx,y+.75,pop(700,.14));add(fx,at('r7','Ves')-.1,piano(784,.08));add(fx,at('r7','si')-.12,soplo(.14,.1,False));x=at('r7','aviso')-.1;[add(fx,x+i*.13,piano([1046,1318][i],.13)) for i in range(2)];add(fx,x,golpe(.45))
    add(fx,A('r8')-.6,soplo(.5,.12));add(fx,A('r8')-.12,golpe(.6));[add(fx,A('r8')+i*.09,piano([523,659,784,1046][i],.05)) for i in range(4)]
    add(fx,at('r9','Síguenos')-.1,pop(440,.14));add(fx,at('r9','Síguenos')+.32,tic(.2));x=at('r9','DOLOR')-.05;[add(fx,x+i*.07,tic(.12)) for i in range(5)];add(fx,x+.45,piano(1318,.09));add(fx,at('r9','Te')-.05,soplo(.4,.1))
    env=np.convolve(np.abs(voz),np.ones(4800)/4800,'same');duck=1-.35*np.minimum(env/.05,1);duck=np.convolve(duck,np.ones(9600)/9600,'same')
    mus*=duck*np.minimum(1,(D-T)/1.0).clip(0,1)
    mus=sosfiltfilt(butter(1,9000,'lp',fs=SR,output='sos'),mus);mus=.45*np.tanh(mus/.45) # palmadas y golpes no pisan la voz
    sf.write('audio.wav',np.tanh((voz*1.0+mus*MUS+fx*.6)*1.05)*.93,SR);sf.write('voz_sola.wav',voz,SR);sf.write('musica_sola.wav',mus*MUS,SR)
main()
