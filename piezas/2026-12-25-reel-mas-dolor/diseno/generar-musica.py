# python generar-musica.py semillas · música del reel con ACE-Step 1.5 (MIT), en este ordenador y sin coste. Escribe musica/dolor_<semilla>.wav
import torch,soundfile as sf,sys,time
from diffusers import AceStepPipeline
torch.set_num_threads(4)
p=AceStepPipeline.from_pretrained('/tmp/tts/ace',torch_dtype=torch.bfloat16)
T="Intriguing documentary science explainer instrumental, curious plucked synth and muted piano ostinato, ticking percussion, deep warm sub bass pulse, subtle glassy textures, tension building, then optimistic modern electronic groove opens up, clean minimal mix, no vocals"
for s in map(int,sys.argv[1].split(',')):
    t=time.time();a=p(prompt=T,lyrics="[Intro - ticking plucks]\n[Build up]\n[Climax]\n[Outro]",audio_duration=54.,num_inference_steps=8,bpm=104,keyscale='D minor',timesignature='4',generator=torch.Generator().manual_seed(s)).audios
    sf.write(f'musica/dolor_{s}.wav',a[0].float().cpu().numpy().T,48000);print(s,time.time()-t,flush=True)
