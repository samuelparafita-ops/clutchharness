# desde la carpeta del reel: /tmp/tts/mvx/bin/python ../../motor/musica.py semillas · música de guion.json con ACE-Step 1.5 (MIT), sin coste. Escribe musica_<semilla>.wav
import torch,soundfile as sf,sys,time,json
from diffusers import AceStepPipeline
torch.set_num_threads(4);M=json.load(open('guion.json'))['musica']
p=AceStepPipeline.from_pretrained('/tmp/tts/ace',torch_dtype=torch.bfloat16)
for s in map(int,sys.argv[1].split(',')):
    t=time.time();a=p(prompt=M['estilo'],lyrics=M['partes'],audio_duration=float(M.get('segundos',54)),num_inference_steps=8,bpm=M['bpm'],keyscale=M['tono'],timesignature='4',generator=torch.Generator().manual_seed(s)).audios
    sf.write(f'musica_{s}.wav',a[0].float().cpu().numpy().T,48000);print(s,time.time()-t,flush=True)
