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

# Uso: python generar-voz.py g1,g2 1,2,3,4 (frases y semillas). El acento y el tono salen de muestra-viva.wav y el timbre de muestra-timbre.wav (reels de chat).
# «Lamine» se escribe «Lamín» para que lo diga bien. «Clutch» va a la inglesa (kləCH): con «Clach» sale mal, así que «Por eso hemos creado Clutch!» se grabó suelto con language='Auto', semilla 1, y se unió a g7; take(nombre, texto, nº de c/z, prompt, semillas) guarda la mejor toma.
if __name__=='__main__':
    import sys
    G2='Era dos de diciembre. Camp Nou. El Barsa llevaba cuatro partidos en diez días. Lamín marcó... y poco después se llevó la mano al muslo, y se sentó en el césped.'
    p=prompt(B+'muestra-viva.wav',G2)
    S={'g1':('Así se rompió Lamín Yamal. ¡Y esa noche, su entrenador dijo que no era una lesión!',0),
    'g2':(G2,3),
    'g3':('Minuto sesenta y dos. Pidió el cambio. Y al acabar, su entrenador dijo: ¡está cansado, no es una lesión!',0),
    'g4':('Al día siguiente llegaron las pruebas. Bíceps femoral. ¡Fuera hasta enero!',3),
    'g6':('Ahora piensa en tu paciente. Es jueves, y entrena solo. Nota un pinchazo... y se dice lo mismo: estoy cansado. No te avisa. Y tú te enteras el lunes, ¡cuando ya no puede ni correr!',2),
    'g7':('Por eso hemos creado Clach. Después de cada sesión, tu paciente marca su dolor desde un enlace. ¡Y si pasa de cuatro, te salta un aviso!',2),
    'g8':('No es magia. Pero te enteras el jueves... ¡y no el lunes!',0),
    'g9':('Escribe acceso, ¡y te damos treinta días de prueba gratis!',1)}
    for k in sys.argv[1].split(','): print('mejor',k,take(k,*S[k],p,tuple(map(int,sys.argv[2].split(',')))),flush=True)
