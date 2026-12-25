# python generar-voz.py 0chat 0app 1chat 1app fin · graba las frases con la voz «cercana» en castellano de España
# Timbre: muestra-timbre.wav. Acento: muestra.wav. Un modelo de fonemas comprueba que cada c/z suene interdental (θ) y no como s.
import torch,copy,sys,re,unicodedata,json,difflib,soundfile as sf,librosa
from qwen_tts import Qwen3TTSModel
from faster_whisper import WhisperModel
from transformers import Wav2Vec2ForCTC
B='/tmp/tts/'
torch.set_num_threads(4)
m=Qwen3TTSModel.from_pretrained(B+'qb',device_map='cpu',dtype=torch.bfloat16)
W=WhisperModel(B+'fw',device='cpu',compute_type='int8')
F=Wav2Vec2ForCTC.from_pretrained(B+'ph').eval();V={v:k for k,v in json.load(open(B+'ph/vocab.json')).items()}
REF='Del cero al diez, ¿cuánto te duele? Bueno. Un número. Molesta. Del cero al diez. Depende. ¿De qué? En Clach, tu paciente abre su enlace y marca un número.'
pr=copy.copy(m.create_voice_clone_prompt(ref_audio=B+'muestra.wav',ref_text=REF)[0])
pr.ref_spk_embedding=m.create_voice_clone_prompt(ref_audio=B+'muestra-timbre.wav',ref_text=REF)[0].ref_spk_embedding
# frase y cuántas c/z interdentales lleva
T={'0chat':('Del cero al diez, ¿cuánto te duele? Bueno. Un número. Molesta. Del cero al diez. Depende. ¿De qué? Y te manda un audio de cuatro minutos y medio.',4),
'0app':('En Clach, tu paciente abre su enlace y marca un número.',2),
'1chat':('¿Qué tal los ejercicios? Genial. ¿Los has hecho todos? Casi todos. ¿Cuántos días? Uno. ¿Uno? Bueno, los miré.',2),
'1app':('En Clach lo ves antes de preguntar.',0),
'fin':('Escribe acceso y te damos quince días de prueba gratis.',2)}
N={'0':'cero','10':'diez','15':'quince','4':'cuatro','clutch':'clach','clash':'clach'}
def n(s):
    s=unicodedata.normalize('NFD',s.lower());s=''.join(c for c in s if unicodedata.category(c)!='Mn')
    return [N.get(w,w) for w in re.findall(r'\w+',s)]
def fonemas(y):
    y=(y-y.mean())/y.std()
    with torch.no_grad(): i=F(torch.tensor(y)[None]).logits[0].argmax(-1).tolist()
    return ''.join(V[a] for k,a in enumerate(i) if (k==0 or i[k-1]!=a) and not V[a].startswith('<'))
for k in sys.argv[1:]:
    txt,z=T[k];best=None
    for seed in range(1,7):
        torch.manual_seed(seed);w,sr=m.generate_voice_clone(text=txt,language='Spanish',voice_clone_prompt=[pr],max_new_tokens=220)
        y=librosa.resample(w[0],orig_sr=sr,target_sr=16000);s,_=W.transcribe(y,language='es',word_timestamps=True,initial_prompt='Clutch.')
        ws=[(x.word.strip(),round(x.start,2),round(x.end,2)) for g in s for x in g.words]
        r=difflib.SequenceMatcher(None,n(' '.join(x[0] for x in ws)),n(txt)).ratio();f=fonemas(y)
        c=min(1,(f.count('θ')+f.count('f'))/z) if z else 1  # ninguna frase lleva f: si sale, es una θ
        print(k,seed,round(r,2),c,round(len(y)/16000,1),f,flush=True)
        if best is None or r+c>best: best=r+c;sf.write(f'{B}seg2/{k}.wav',w[0],sr);json.dump(ws,open(f'{B}seg2/{k}.json','w'),ensure_ascii=False)
        if r>.93 and c==1: break
