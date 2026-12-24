# Dos pistas instrumentales con ACE-Step 1.5 turbo (licencia MIT, en local, 0 créditos): pip install diffusers transformers
import torch,soundfile as sf
from diffusers import AceStepPipeline
p=AceStepPipeline.from_pretrained('Runware/acestep-v15-turbo-diffusers',torch_dtype=torch.bfloat16)
for nombre,tono,txt in [('tension','D minor','Modern sports documentary trailer instrumental, tense and driving, pulsing synth bass ostinato, tight punchy drums, crisp claps and hi-hats, muted plucked strings, short staccato riffs, suspense, minimal, clean mix, no vocals'),
    ('clutch','F major','Upbeat modern app commercial instrumental, bright plucks, warm bass, punchy kick and claps, energetic, optimistic, hopeful, clean minimal tech advert, catchy, no vocals')]:
    a=p(prompt=txt,lyrics='[Instrumental]',audio_duration=60.,num_inference_steps=8,bpm=120,keyscale=tono,timesignature='4',generator=torch.Generator().manual_seed(2)).audios
    sf.write(f'{nombre}.wav',a[0].float().numpy().T,48000)
