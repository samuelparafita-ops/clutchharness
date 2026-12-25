# python generar-musica.py semillas · música del reel con ACE-Step 1.5 (MIT), en este ordenador y sin coste. Escribe musica/fisio_<semilla>.wav
import torch,soundfile as sf,sys,time
from diffusers import AceStepPipeline
torch.set_num_threads(4)
p=AceStepPipeline.from_pretrained('/tmp/tts/ace',torch_dtype=torch.bfloat16)
T="Emotional sports documentary instrumental, intimate felt piano motif over a soft heartbeat pulse, warm low strings, quiet and mysterious start, then steadily building determination, driving cellos ostinato, cinematic drums enter, uplifting triumphant full orchestra climax with brass, hopeful, inspiring, clean mix, no vocals"
for s in map(int,sys.argv[1].split(',')):
    t=time.time();a=p(prompt=T,lyrics="[Intro - soft piano]\n[Build up]\n[Climax]\n[Outro]",audio_duration=48.,num_inference_steps=8,bpm=100,keyscale='D minor',timesignature='4',generator=torch.Generator().manual_seed(s)).audios
    sf.write(f'musica/fisio_{s}.wav',a[0].float().cpu().numpy().T,48000);print(s,time.time()-t,flush=True)
