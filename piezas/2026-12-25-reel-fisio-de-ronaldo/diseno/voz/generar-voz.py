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
        y=librosa.resample(w[0],orig_sr=sr,target_sr=16000);g,_=W.transcribe(y,language='es',word_timestamps=True,initial_prompt='Clutch. Lamine Yamal.')
        ws=[(x.word.strip(),round(x.start,2),round(x.end,2)) for q in g for x in q.words]
        r=difflib.SequenceMatcher(None,n(' '.join(x[0] for x in ws)),n(txt)).ratio();f=fon(y);nz=f.count('θ')+f.count('f');c=min(1,nz/z) if z else 1
        p0,v,_=librosa.pyin(y,fmin=65,fmax=280,sr=16000);p1=p0[v];sd=float(12*np.std(np.log2(p1)));d=len(y)/16000
        sc=(r>.92)*5+r+3*c+min(sd,6)*.25
        print(k,s,'r%.2f z%d/%d sd%.1f hz%d %.1fs sc%.2f'%(r,nz,z,sd,np.median(p1),d,sc),' '.join(x[0] for x in ws),'|',f,flush=True)
        sf.write(f'{B}n/{k}_{s}.wav',w[0],sr);json.dump(ws,open(f'{B}n/{k}_{s}.json','w'),ensure_ascii=False)
        if best is None or sc>best[0]: best=(sc,s)
    import shutil
    for e in ('wav','json'): shutil.copy(f'{B}n/{k}_{best[1]}.{e}',f'{B}n/{k}.{e}')
    return best

# Uso: python generar-voz.py r1,r2 1,2 (frases y semillas). El acento y el tono salen de muestra-viva.wav y el timbre de muestra-timbre.wav.
# r5 («Por eso hemos creado Clutch», con «Clutch» a la inglesa) es el principio de g7 del reel de Lamine Yamal.
N.update({'5':'cinco','6':'seis','17':'diecisiete','2000':'dosmil'});n0=n
def n(s): return n0(s.replace('dos mil','2000'))
if __name__=='__main__':
    import sys
    p=prompt(B+'muestra-viva.wav','Era dos de diciembre. Camp Nou. El Barsa llevaba cuatro partidos en diez días. Lamín marcó... y poco después se llevó la mano al muslo, y se sentó en el césped.')
    S={'r1':('A este hombre no lo conoces. Pero detrás del Mundial de Ronaldo Nazario... está él. ¡Nilton Petrone, su fisio!',2),
    'r2':('Rodilla rota por segunda vez. Los médicos dudan. Y Ronaldo, de noche, le pide: ¡dime que volveré a jugar!',2),
    'r3':('Nueve horas al día. Primero, doblar la rodilla. Luego, andar. Después, fuerza. Y por fin... ¡correr!',2),
    'r4':('Dos goles en la final. Todos recuerdan los goles. Nadie recuerda las fases.',1),
    'r6':('Cada fase, con sus criterios. Lo que ya cumple, y lo que le falta. ¡Para que tu trabajo se vea!',1),
    'r7':('¿Tú también estás detrás? Síguenos y comenta vuelta. ¡Te damos gratis la herramienta para saber si está listo para volver!',1)}
    for k in sys.argv[1].split(','): print('mejor',k,take(k,*S[k],p,tuple(map(int,sys.argv[2].split(',')))),flush=True)
