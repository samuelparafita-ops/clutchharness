import torch,copy,sys,re,unicodedata,json,difflib,numpy as np,soundfile as sf,librosa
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
if __name__=='__main__':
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
