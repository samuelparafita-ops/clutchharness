import torch,time,sys,re,unicodedata,json,numpy as np,soundfile as sf,librosa
from qwen_tts import Qwen3TTSModel
from faster_whisper import WhisperModel
torch.set_num_threads(4)
m=Qwen3TTSModel.from_pretrained('/tmp/tts/qb',device_map='cpu',dtype=torch.bfloat16)
W=WhisperModel('/tmp/tts/fw',device='cpu',compute_type='int8')
ref=open('/tmp/tts/say.txt').read().strip()
pr=m.create_voice_clone_prompt(ref_audio='/tmp/tts/out/qwen-a.wav',ref_text=ref)
T={'0chat':'Del cero al diez, ¿cuánto te duele? Bueno. Un número. Molesta. Del cero al diez. Depende. ¿De qué? Y te manda un audio de cuatro minutos y medio.',
'0app':'En Clach, tu paciente abre su enlace y marca un número.',
'1chat':'¿Qué tal los ejercicios? Genial. ¿Los has hecho todos? Casi todos. ¿Cuántos días? Uno. ¿Uno? Bueno, los miré.',
'1app':'En Clach lo ves antes de preguntar.',
'fin':'Escribe acceso y te damos quince días de prueba gratis.'}
N={'0':'cero','10':'diez','15':'quince','4':'cuatro','clutch':'clach','clash':'clach'}
def n(s):
    s=unicodedata.normalize('NFD',s.lower());s=''.join(c for c in s if unicodedata.category(c)!='Mn')
    return [N.get(w,w) for w in re.findall(r'\w+',s)]
for k in sys.argv[1:]:
    t=time.time();best=None
    for seed in (1,2,3):
        torch.manual_seed(seed);w,sr=m.generate_voice_clone(text=T[k],language='Spanish',voice_clone_prompt=pr,max_new_tokens=300)
        y=librosa.resample(w[0],orig_sr=sr,target_sr=16000);s,_=W.transcribe(y,language='es',word_timestamps=True,initial_prompt='Clutch.')
        ws=[(x.word.strip(),round(x.start,2),round(x.end,2)) for g in s for x in g.words]
        h=n(' '.join(x[0] for x in ws));e=n(T[k]);import difflib;r=difflib.SequenceMatcher(None,h,e).ratio()
        if best is None or r>best[0]: best=(r,ws,seed);sf.write(f'/tmp/tts/seg/{k}.wav',w[0],sr);json.dump(ws,open(f'/tmp/tts/seg/{k}.json','w'),ensure_ascii=False)
        if r>.93: break
    print(k,best[0],best[2],round(len(sf.read(f'/tmp/tts/seg/{k}.wav')[0])/sr,1),round(time.time()-t),best[1],flush=True)
