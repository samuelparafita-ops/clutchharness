# Tiempos de prueba para ver el dibujo antes de tener la voz. Desde la carpeta del reel: python3 ../../motor/ensayo.py (cuadrar.py los sustituye después)
import json,re
G=json.load(open('guion.json'));t=.12;g={};w=[]
for f in G['frases']:
    a=t
    for x in re.sub(r'[*|]',' ',f['sub']).split():
        q=re.sub(r'[¿?¡!,.:;«»]','',x)
        if not q: continue
        w.append([q,round(t,3)]);t+=.13+.045*len(q)+(.3 if x[-1] in '.?!' else .15 if x[-1] in ',:' else 0)
    g[f['k']]=[round(a,3),round(t-a,3)];t+=f['pausa']
print(g)
s=open('tiempos.js').read() if __import__('os').path.exists('tiempos.js') else ''
open('tiempos.js','w').write('window.TI='+json.dumps({'g':g,'w':w,'D':round(t+.5,2)},ensure_ascii=False)+';window.GUION='+json.dumps({'cap':{f['k']:f['sub'] for f in G['frases']},'palabra':G['palabra'],'ultima':G['frases'][-1]['k'],'primera':G['frases'][0]['k'],'capturas':G['capturas'],'anchoHerramienta':G.get('anchoHerramienta',850)},ensure_ascii=False)+';')
