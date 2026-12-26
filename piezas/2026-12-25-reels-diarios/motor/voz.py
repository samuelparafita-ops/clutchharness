import os,torch,copy,sys,re,unicodedata,json,difflib,numpy as np,soundfile as sf,librosa
from qwen_tts import Qwen3TTSModel
from faster_whisper import WhisperModel
from transformers import Wav2Vec2ForCTC
B='/tmp/tts/';torch.set_num_threads(4)
m=Qwen3TTSModel.from_pretrained(B+'qb',device_map='cpu',dtype=torch.bfloat16)
W=WhisperModel(B+'fw',device='cpu',compute_type='int8')
F=Wav2Vec2ForCTC.from_pretrained(B+'ph').eval();V={v:k for k,v in json.load(open(B+'ph/vocab.json')).items()}
T0=open(B+'say.txt').read().strip()
N={'0':'cero','2':'dos','10':'diez','15':'quince','4':'cuatro','62':'sesentaydos','clutch':'clach','clash':'clach','lamine':'lamin','barca':'barsa'}
PISTA='Clutch. '+json.load(open('guion.json')).get('nombres','')
def n(s):
    s=unicodedata.normalize('NFD',s.lower());s=''.join(c for c in s if unicodedata.category(c)!='Mn').replace('sesenta y dos','62')
    return [N.get(w,w) for w in re.findall(r'\w+',s)]
def fon(y):
    y=(y-y.mean())/y.std()
    with torch.no_grad(): i=F(torch.tensor(y)[None]).logits[0].argmax(-1).tolist()
    return ''.join(V[a] for k,a in enumerate(i) if (k==0 or i[k-1]!=a) and not V[a].startswith('<'))
spk=m.create_voice_clone_prompt(ref_audio=B+'muestra-timbre.wav',ref_text=T0)[0].ref_spk_embedding
def prompt(f,t):
    p=copy.copy(m.create_voice_clone_prompt(ref_audio=f,ref_text=t)[0]);p.ref_spk_embedding=spk;return p
def take(k,txt,z,p,seeds):
    best=None
    for s in seeds:
        torch.manual_seed(s);w,sr=m.generate_voice_clone(text=txt,language='Spanish',voice_clone_prompt=[p],max_new_tokens=260)
        y=librosa.resample(w[0],orig_sr=sr,target_sr=16000);g,_=W.transcribe(y,language='es',word_timestamps=True,initial_prompt=PISTA)
        ws=[(x.word.strip(),round(x.start,2),round(x.end,2)) for q in g for x in q.words]
        r=difflib.SequenceMatcher(None,n(' '.join(x[0] for x in ws)),n(txt)).ratio();f=fon(y);nz=f.count('θ')+f.count('f');c=min(1,nz/z) if z else 1
        p0,v,_=librosa.pyin(y,fmin=65,fmax=280,sr=16000);p1=p0[v];sd=float(12*np.std(np.log2(p1)));d=len(y)/16000
        sc=(r>.92)*5+r+3*c+min(sd,6)*.25
        print(k,s,'r%.2f z%d/%d sd%.1f hz%d %.1fs sc%.2f'%(r,nz,z,sd,np.median(p1),d,sc),' '.join(x[0] for x in ws),'|',f,flush=True)
        sf.write(f'{B}n/{k}_{s}.wav',w[0],sr);json.dump(ws,open(f'{B}n/{k}_{s}.json','w'),ensure_ascii=False)
        if best is None or sc>best[0]: best=(sc,s)
        if r>.97 and c==1 and sd>=4.3: break # toma buena: no hace falta otra semilla
    import shutil
    for e in ('wav','json'): shutil.copy(f'{B}n/{k}_{best[1]}.{e}',f'{B}n/{k}.{e}')
    return best

# Uso: desde la carpeta del reel, /tmp/tts/q/bin/python ../../motor/voz.py [frases] [semillas] · lee guion.json y deja la mejor toma en voz/
from num2words import num2words
n0=n
def n(s): # números en letra, para comparar lo dicho con lo escrito
    s=re.sub(r'(\d)\.(\d{3})',r'\1\2',s);return n0(re.sub(r'\d+',lambda q:num2words(int(q[0]),lang='es'),s))
N.clear();N.update({'clutch':'clach','clash':'clach'})
# ---- toma seguida (26-12, Fabián: mejorar la entonación): la historia se graba en trozos de varias frases, no frase a frase. Así cada una arranca donde acaba la anterior y las pausas son las de quien cuenta algo
PREG=r'(qué|quién|cuál|cuánt|cómo|dónde|cuándo|por qué|con qué)'
REF=('muestra-viva.wav','Era dos de diciembre. Camp Nou. El Barsa llevaba cuatro partidos en diez días. Lamín marcó... y poco después se llevó la mano al muslo, y se sentó en el césped.')
def trozos(FR,mx=250):
    out=[];a=[]
    for i,f in enumerate(FR):
        fin=f['voz'].startswith('CLUTCH')
        if a and (fin or i==len(FR)-1 or sum(len(x['voz']) for x in a)+len(f['voz'])>mx): out.append(a);a=[]
        if not fin: a.append(f)
    return out+([a] if a else [])
def entona(y,ws,txt): # nota de entonación: frases que no son planas, afirmaciones que cierran abajo, preguntas de sí o no que suben, y ritmo ni atropellado ni lento
    f0,v,_=librosa.pyin(y,fmin=65,fmax=320,sr=16000,frame_length=1024,hop_length=160);t=np.arange(len(f0))*.01;S=re.findall(r'[^.?!:]+[.?!:]+',txt);nota=0;det=[];i=0
    for s_ in S:
        L=len(n(s_));q=ws[i:i+L];i+=L
        if not q: break
        m=v&(t>=q[0][1])&(t<=q[-1][2]+.05);p=12*np.log2(f0[m]/100)
        if len(p)<15: continue
        tt=t[m];c=p[tt>tt[-1]-.3];fin=float(np.median(c[-6:])-np.median(p));sd=float(p.std());r=L/max(.2,q[-1][2]-q[0][1]);u=1.
        if L>3 and sd<2.6: u-=.6
        if s_.strip().endswith('?') and not re.search('¿'+PREG,s_.lower()): u+=.3 if fin>1 else -.6
        elif s_.strip().endswith(':'): pass # detrás viene lo que anuncia: puede quedar arriba
        elif fin>1.5: u-=.7 # afirmación que se queda en el aire
        if L>4 and not 2.2<r<4.9: u-=.4
        nota+=u*L;det.append('%+.0f/%.1f/%.1f'%(fin,sd,r))
    return nota/max(1,sum(len(n(x)) for x in S)),' '.join(det)
def relato(TR,p,seeds,PZ):
    txt=' '.join(f['voz'] for f in TR);z=len(re.findall(r'z|c(?=[eiéí])',txt.lower()));best=None
    for s in seeds:
        torch.manual_seed(s);w,sr=m.generate_voice_clone(text=txt,language='Spanish',voice_clone_prompt=[p],max_new_tokens=int(len(txt)*1.15)+60);y=librosa.resample(w[0],orig_sr=sr,target_sr=16000)
        g,_=W.transcribe(y,language='es',word_timestamps=True,initial_prompt=PISTA);ws=[(x.word.strip(),x.start,x.end) for q in g for x in q.words]
        r=difflib.SequenceMatcher(None,n(' '.join(x[0] for x in ws)),n(txt)).ratio();fo=fon(y);c=min(1,(fo.count('θ')+fo.count('f'))/z) if z else 1;e,det=entona(y,ws,txt);sc=5*(r>.93)+r+2*c+3*e
        print(TR[0]['k'],s,'r%.2f z%.2f ent%.2f %.1fs sc%.2f [%s]'%(r,c,e,len(y)/16000,sc,det),' '.join(x[0] for x in ws),'|',fo,flush=True)
        if best is None or sc>best[0]: best=(sc,w[0],sr,ws,s,y)
        if r>.96 and c>=.9 and e>.8 or s!=seeds[0] and best[0]>5+.95+1.8+1.9: break # buena toma, o dos tomas y la mejor es aceptable
    sc,w,sr,ws,s,y=best;C=''.join(''.join(n(x[0])) for x in ws);A=[];q=0 # corta donde acaba cada frase del guion
    for x in ws: A.append(q);q+=len(''.join(n(x[0])))
    B_=''.join(''.join(n(f['voz'])) for f in TR);M=difflib.SequenceMatcher(None,B_,C,autojunk=False).get_matching_blocks();pos=0;ini=0
    for j,f in enumerate(TR):
        pos+=len(''.join(n(f['voz'])))
        if j<len(TR)-1:
            b=next((b.b+pos-b.a for b in M if b.a<=pos<b.a+b.size),None)
            if b is None: b=min((abs(pos-(b.a+b.size)),b.b+b.size) for b in M if b.size)[1]
            h=min(range(1,len(ws)),key=lambda i:abs(A[i]-b));a,z_=ws[h-1][2]-.12,ws[h][1]+.12
            e=librosa.feature.rms(y=y,frame_length=640,hop_length=80)[0];u=slice(int(max(0,a)*200),int(z_*200)+1);cort=(u.start+int(np.argmin(np.convolve(e[u],np.ones(5)/5,'same'))))/200 if u.stop-u.start>3 else ws[h][1]
            q=e<e.max()*.05;i0=i1=int(cort*200)
            while i0>0 and q[i0]: i0-=1
            while i1<len(q)-1 and q[i1]: i1+=1
            PZ[f['k']]=round(float(np.clip((i1-i0)/200,.3,.8)),2)
        else: h=len(ws);cort=len(w)/sr;PZ[f['k']]=.5
        k=f['k'];t0=ini if j else 0;W_=[(x[0],round(max(0,x[1]-t0),2),round(x[2]-t0,2)) for x in ws[(0 if not j else h0):h]];sf.write(f'voz/{k}.wav',w[int(t0*sr):int(cort*sr)],sr);json.dump(W_,open(f'voz/{k}.json','w'),ensure_ascii=False)
        if os.path.exists(f'voz/{k}.oido'): os.remove(f'voz/{k}.oido') # lo de la toma anterior ya no vale
        ini=cort;h0=h
    print('mejor',[f['k'] for f in TR],s,'%.2f'%sc,{f['k']:PZ[f['k']] for f in TR},flush=True)
if __name__=='__main__' and sys.argv[1:2]==['relato']: # voz.py relato [semillas] [frase inicial del trozo, para repetir solo ese]
    import os,shutil
    GU=json.load(open('guion.json'));os.makedirs('voz',exist_ok=True);p=prompt(B+REF[0],REF[1]);S=tuple(map(int,(sys.argv[2] if len(sys.argv)>2 else '1,2,3').split(',')));PZ=json.load(open('voz/pausas.json')) if os.path.exists('voz/pausas.json') else {}
    for f in GU['frases']:
        if f['voz'].startswith('CLUTCH'):
            i=(f['voz'].split(':')+['0'])[1];o='/mnt/project-files/reels/_metodo/voz-referencia/'+('por-eso-hemos-creado-clutch' if i=='0' else 'clutch-'+i)
            for e in ('wav','json'): shutil.copy(f'{o}.{e}',f"voz/{f['k']}.{e}")
            PZ[f['k']]=.5
    for TR in trozos(GU['frases']):
        if sys.argv[3:] and TR[0]['k'] not in sys.argv[3:]: continue
        if not sys.argv[3:] and all(os.path.exists(f"voz/{f['k']}.wav") and f['k'] in PZ for f in TR): continue
        for f in TR:
            if os.path.exists(f"voz/{f['k']}.oido"): os.remove(f"voz/{f['k']}.oido")
        relato(TR,p,S,PZ);json.dump(PZ,open('voz/pausas.json','w'))
elif __name__=='__main__':
    import os,shutil,glob
    GU=json.load(open('guion.json'));os.makedirs('voz',exist_ok=True);p=prompt(B+'muestra-viva.wav','Era dos de diciembre. Camp Nou. El Barsa llevaba cuatro partidos en diez días. Lamín marcó... y poco después se llevó la mano al muslo, y se sentó en el césped.')
    q=sys.argv[1].split(',') if len(sys.argv)>1 and sys.argv[1]!='todas' else [f['k'] for f in GU['frases']];S=tuple(map(int,(sys.argv[2] if len(sys.argv)>2 else '1,2').split(',')))
    for f in GU['frases']:
        k=f['k']
        if k not in q: continue
        if len(sys.argv)>1 and sys.argv[1]=='todas' and os.path.exists(f'voz/{k}.wav'): continue # ya está; pro.py borra las que cambian
        if f['voz'].startswith('CLUTCH'): # frase de Clutch ya grabada: CLUTCH (la original) o CLUTCH:n, de frases-clutch.json
            i=(f['voz'].split(':')+['0'])[1];o='/mnt/project-files/reels/_metodo/voz-referencia/'+('por-eso-hemos-creado-clutch' if i=='0' else 'clutch-'+i)
            assert os.path.exists(o+'.wav'),f'falta grabar la frase {i} de frases-clutch.json en {o}.wav'
            for e in ('wav','json'): shutil.copy(f'{o}.{e}',f'voz/{k}.{e}')
            continue
        ya=[d for d in sorted(glob.glob('../*/')) if os.path.exists(d+'voz/hecho')]
        ya=[(d,x['k']) for d in ya for x in json.load(open(d+'guion.json'))['frases'] if x['voz']==f['voz']] # misma frase ya grabada en otro reel (el cierre): se reaprovecha
        if ya and len(sys.argv)<4:
            d,kk=ya[-1];o=f'{d}voz/{kk}.oido';shutil.copy(f'{d}voz/{kk}.wav',f'voz/{k}.wav');shutil.copy(o if os.path.exists(o) else f'{d}voz/{kk}.json',f'voz/{k}.json');print('copiada',k,'de',d,flush=True);continue
        z=len(re.findall(r'z|c(?=[eiéí])',f['voz'].lower()));print('mejor',k,take(k,f['voz'],z,p,S),flush=True)
        for e in ('wav','json'): shutil.copy(f'{B}n/{k}.{e}',f'voz/{k}.{e}')
