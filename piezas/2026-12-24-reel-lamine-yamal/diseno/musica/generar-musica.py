# Las dos pistas instrumentales con ACE-Step 1.5 turbo (licencia MIT, en local, 0 créditos): pip install diffusers transformers
import torch,soundfile as sf
from diffusers import AceStepPipeline
p=AceStepPipeline.from_pretrained('Runware/acestep-v15-turbo-diffusers',torch_dtype=torch.bfloat16)
T='Dark cinematic sports trailer instrumental, mystery and intrigue, ticking clock, deep sub bass pulses, low staccato cellos and strings ostinato, stadium stomps and claps, big taiko war drums, tense, pre-match anticipation, epic, clean mix, no vocals'
for nombre,semilla in [('intriga',2),('reloj',1)]:
    a=p(prompt=T,lyrics='[Instrumental]',audio_duration=60.,num_inference_steps=8,bpm=120,keyscale='C minor',timesignature='4',generator=torch.Generator().manual_seed(semilla)).audios
    sf.write(f'{nombre}.wav',a[0].float().numpy().T,48000)
