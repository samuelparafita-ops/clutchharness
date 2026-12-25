# python audio.py · une voz/r1..r7 (wav + json de tiempos), pone música y efectos hechos con código, y escribe audio.wav y tiempos.js
import json,sys,os,numpy as np,soundfile as sf,librosa
SR=48000;rng=np.random.default_rng(3)
TXT=[('r1','Así se rompió Ronaldo Nazario. Tenía el visto bueno de su cirujano, y duró 6 minutos',.28),
('r2','Roma, abril de 2000. Vuelve después de casi 5 meses. Recibe, encara y la rodilla cede. Tendón rotuliano, roto del todo',.40),
('r3','La segunda vez, no tuvieron prisa. 17 meses. Y después ganó un Mundial',.42),
('r4','Tu paciente también te pregunta: ¿cuándo vuelvo? Y los meses, solos, no responden. Los criterios, sí',.30),
('r5','Por eso hemos creado Clutch.',.10),
('r6','Cada fase tiene los suyos, y los marcas tú. Si falta uno, lo ves antes de que salga al campo y no en el minuto 6',.32),
('r7','¿Eres fisio o entrenador? Síguenos y comenta VUELTA. Te damos gratis la herramienta para saber si está listo para volver',.8)]
def limpia(y): # voz: quita graves, algo de presencia, compresión suave y un poco de sala
    from scipy.signal import butter,sosfilt,fftconvolve
    y=sosfilt(butter(2,75,'hp',fs=SR,output='sos'),y);y=y+.22*sosfilt(butter(2,[2500,5200],'bp',fs=SR,output='sos'),y);y=y-.18*sosfilt(butter(2,[220,420],'bp',fs=SR,output='sos'),y)
    y/=np.abs(y).max()+1e-9;e=np.sqrt(sosfilt(butter(1,12,fs=SR,output='sos'),y*y).clip(1e-9));g=np.minimum(1,(.16/e.clip(1e-4))**.35);y=y*g
    n=int(.16*SR);ir=rng.normal(size=n)*np.exp(-np.arange(n)/SR*34);ir=sosfilt(butter(1,[300,5000],'bp',fs=SR,output='sos'),ir);ir/=np.sqrt((ir**2).sum());y=y+.045*fftconvolve(y,ir)[:len(y)]
    return y/np.abs(y).max()*.82
TEMPO=1.13
PAUSA={'r2':('Tendón',.60),'r3':('Y',.40)} # silencio de más antes de esa palabra: deja ver la caída y contar los 17 meses
MUS=.36 # volumen de la música: baja, siempre por debajo de la voz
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
    # música: dos pistas de intriga y previa de partido a 120 ppm en do menor (ver musica/). «intriga» sube y golpea en el segundo 32; cada subida acaba justo en su momento del guion
    from scipy.signal import butter,sosfiltfilt
    pista={k:sf.read(f'musica/{k}.wav')[0].mean(1) for k in ('intriga','reloj')}
    for k in pista: # nivel medido sin subgraves, que es lo que se oye en un móvil; las partes calladas suben un poco para que la intriga se note
        q=pista[k];o=sosfiltfilt(butter(2,150,'hp',fs=SR,output='sos'),q);q=.45*q+.55*o;e=np.sqrt(np.convolve(o*o,np.ones(SR)/SR,'same')).clip(1e-6);r=np.sqrt((o[32*SR:47*SR] if k=='intriga' else o[17*SR:31*SR]).var());pista[k]=q/r*.112*np.clip(r/e,.5,8)**.5
    def tramo(a,z,k,seg,corte=None,v=1.): # seg = segundo de la pista (compases de 2 s)
        i0=int((seg+.0)*SR);m=int((z-a+.06)*SR);y=pista[k][i0:i0+m].copy()
        if corte: y=sosfiltfilt(butter(2,corte,'lp',fs=SR,output='sos'),y)*1.25
        f=int(.03*SR);y[:f]*=np.linspace(0,1,f);y[-f:]*=np.linspace(1,0,f);add(mus,a,y*v)
    rom=at('r1','rompió');ten=at('r1','Tenía')-.12;y1=at('r1','y')-.1;seis=at('r1','6');ced=at('r2','cede');ted=at('r2','Tendón')-.14;rot=at('r2','roto');die=at('r3','17')-.15;y3=at('r3','Y')-.12;mun=at('r3','Mundial')-.12;cri=at('r4','criterios')-.25;giro=at('r5','Clutch')-.05
    sub=lambda a,z,v=1.:(a,z,'intriga',32-(z-a),None,v) # subida que desemboca en el golpe
    for a,z,k,seg,c,v in [sub(0,rom),(rom,ten,'intriga',32,None,.95),(ten,A('r2')-.12,'intriga',40,None,.95),sub(A('r2')-.12,ced),(ced,ted,'reloj',0,None,1.),(ted,A('r3')-.12,'intriga',32,None,1.),
        (A('r3')-.12,die,'reloj',18,None,.9),sub(die,mun),(mun,A('r4')-.12,'intriga',32,None,1.05),(A('r4')-.12,cri,'reloj',0,None,1.),sub(cri,giro),(giro,D,'intriga',32,None,1)]: tramo(a,z,k,seg,c,v)
    def late(a,z,v=.22):
        while a<z: add(fx,a,golpe(v));add(fx,a+.24,golpe(v*.6));a+=.9
    def publico(d,v):
        from scipy.signal import sosfilt
        u=np.arange(int(d*SR))/SR;x=sosfilt(butter(2,[350,1900],'bp',fs=SR,output='sos'),rng.normal(size=len(u)));return v*x*np.minimum(u/.22,1)*np.exp(-np.maximum(0,u-.7)*1.7)*(1+.25*np.sin(2*np.pi*5.3*u))
    base=sosfiltfilt(butter(2,[250,1400],'bp',fs=SR,output='sos'),rng.normal(size=n));fx+=base*.045*np.where((T<ted)|((T>A('r3')-.12)&(T<A('r4')-.12)),1,0)
    add(fx,0,soplo(rom,.14));add(fx,rom,golpe(.8));add(fx,rom,soplo(.35,.22,False));add(fx,at('r1','visto')-.08,golpe(.5))
    [add(fx,x,piano(1568,.03)) for x in np.arange(y1+.1,seis+.1,.12)];add(fx,seis+.12,golpe(.6));add(fx,A('r2')-.12,golpe(.35))
    v0=at('r2','Vuelve')-.12;[add(fx,v0+.1+i*.2,golpe(.22)) for i in range(6)]
    add(fx,ced-.45,soplo(.45,.16));add(fx,ced,golpe(.9));add(fx,ced,soplo(.10,.45,False));add(fx,ced+.12,publico(1.6,.16));late(ced+.6,ted-.2);add(fx,ted,golpe(.4));add(fx,rot,golpe(.8));add(fx,rot,soplo(.12,.3,False))
    [add(fx,die+i*(y3-die-.35)/17,piano(1174,.03)) for i in range(17)];add(fx,mun,golpe(.7));add(fx,mun,publico(2.6,.26));add(fx,at('r4','cuándo')-.1,piano(1046,.08));add(fx,at('r4','no'),golpe(.4));[add(fx,cri+i*.14,piano(1174+i*146,.06)) for i in range(3)]
    add(fx,max(0,giro-.7),soplo(.7,.13));add(fx,giro,golpe(.4));add(fx,at('r6','marcas'),piano(1046,.08));add(fx,at('r6','falta')-.05,golpe(.5));add(fx,at('r6','ves')-.1,golpe(.35));add(fx,at('r7','Síguenos')+.38,piano(1318,.08));add(fx,at('r7','VUELTA')-.05,golpe(.5));add(fx,at('r7','VUELTA')+.8,piano(1760,.08))
    env=np.convolve(np.abs(voz),np.ones(4800)/4800,'same');duck=1-.35*np.minimum(env/.05,1);duck=np.convolve(duck,np.ones(9600)/9600,'same')
    mus*=duck*np.minimum(1,(D-T)/1.0).clip(0,1)
    mus=sosfiltfilt(butter(1,9000,'lp',fs=SR,output='sos'),mus);mus=.45*np.tanh(mus/.45) # palmadas y golpes no pisan la voz
    sf.write('audio.wav',np.tanh((voz*1.0+mus*MUS+fx*.6)*1.05)*.93,SR);sf.write('voz_sola.wav',voz,SR);sf.write('musica_sola.wav',mus*MUS,SR)
main()
