# Graba las frases de Clutch de frases-clutch.json en _metodo/voz-referencia/clutch-N.wav y .json
# Uso, desde una carpeta de reel: /tmp/tts/q/bin/python ../../motor/frases.py 1,2,3 [semillas]
import sys,json,re,os,shutil,difflib,torch,librosa,numpy as np,soundfile as sf
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import voz as v
FR=json.load(open('../../frases-clutch.json',encoding='utf-8'))['frases'];O='/mnt/project-files/reels/_metodo/voz-referencia/'
q=sys.argv[1].split(',');S=[int(x) for x in (sys.argv[2] if len(sys.argv)>2 else '1,2,3,4,5').split(',')]
p=v.prompt(v.B+'muestra-viva.wav','Era dos de diciembre. Camp Nou. El Barsa llevaba cuatro partidos en diez días. Lamín marcó... y poco después se llevó la mano al muslo, y se sentó en el césped.')
for i in q:
    t=FR[i]['voz'];txt=re.sub(r'Clutch\.','Clutch!',t);best=None
    for s in S:
        torch.manual_seed(s);w,sr=v.m.generate_voice_clone(text=txt,language='Auto',voice_clone_prompt=[p],max_new_tokens=160)
        y=librosa.resample(w[0],orig_sr=sr,target_sr=16000);g,_=v.W.transcribe(y,language='es',word_timestamps=True,initial_prompt='Clutch.')
        ws=[(x.word.strip(),round(x.start,2),round(x.end,2)) for a in g for x in a.words]
        r=difflib.SequenceMatcher(None,v.n(' '.join(x[0] for x in ws)),v.n(t)).ratio();f=v.fon(y);c=bool(re.search(r'k[lɫ][ʌɐaəɑ]ː?t?ʃ',f)) and 'tʃ' in f
        d=len(y)/16000;sc=3*r+2*c-(d>1.6+.075*len(t))
        print(i,s,'r%.2f clatch:%s %.1fs'%(r,c,d),' '.join(x[0] for x in ws),'|',f,flush=True)
        if best is None or sc>best[0]: best=(sc,s,w[0],sr,ws)
        if r>.97 and c and d<=1.6+.075*len(t): break
    sf.write(f'{O}clutch-{i}.wav',best[2],best[3]);json.dump(best[4],open(f'{O}clutch-{i}.json','w'),ensure_ascii=False);print('mejor',i,'semilla',best[1],flush=True)
