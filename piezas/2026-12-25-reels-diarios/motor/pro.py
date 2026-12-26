# python3 motor/pro.py [fecha…] · aplica guiones/pro-dic-ene.txt y las llamadas para profesionales (LLAMADA) a los reels ya dibujados, y borra la voz de las frases que cambian
import json,re,os,sys,glob
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FIN='Si eres *fisio*, *preparador* o *readaptador*, síguenos.'
LLAMADA={'VUELTA':'los *criterios* para decidir cuándo *vuelve*!','DOLOR':'la herramienta para *seguir el dolor* de tus pacientes!','ACCESO':'*treinta días* gratis, para probarlo *con tus pacientes*!','SESION':'la herramienta para *montar sesiones*!','ASIMETRIA':'la calculadora de *asimetría*!','FUERZA':'la calculadora de *cargas*!','PAPELEO':'la calculadora de *horas de papeleo*!','INFORME':'la *plantilla de informe*!','CASA':'la calculadora de *adherencia*!','AVISO':'la herramienta para ver *qué pacientes se te van*!','PERFIL':'el *cuadrante* de fuerza y velocidad!'}
def cta(p): return FIN+(' Cada día, *una historia* para los que trabajamos con deportistas.' if p=='SIGUENOS' else f' Y comenta *{p}*: ¡te damos '+('' if p=='ACCESO' else 'gratis ')+LLAMADA[p])
def voz(s,cta=0):
    s=re.sub(r'\[([^~\]]*)~[^\]]*\]',r'\1',s).replace('*','');return re.sub(r'\b[A-Z]{4,}\b',lambda m:m[0].lower(),s) if cta else s
def sub(s,n=21): # parte la frase en trozos cortos, respetando puntuación y palabras clave
    s=re.sub(r'\[[^~\]]*~([^\]]*)\]',r'\1',s).replace('...','').replace('¡','').replace('!','.')
    out=[];a=[]
    for w in s.split():
        L=len(' '.join(a+[w]).replace('*',''))
        if a and (L>n or re.search(r'[.,:?]\*?$',a[-1]) and len(' '.join(a))>7): out.append(a);a=[]
        a.append(w)
    out.append(a);r=[];ab=0
    for a in out: # una clave partida en dos líneas se cierra y se vuelve a abrir
        t=('*' if ab else '')+' '.join(a);ab=t.count('*')%2;r.append(re.sub(r'([.,:?]?)$',r'*\1',t,count=1) if ab else t)
    return '|'.join(r)
def lee(f):
    D={};d=None
    for l in open(f):
        l=l.strip()
        if l[:1]=='@': d=D.setdefault(l[1:],({},{}))
        elif re.match(r'r\d+: ',l): k,v=l.split(': ',1);d[0][k]=v
        elif re.match(r'r\d+> ',l): k,v=l.split('> ',1);d[1].setdefault(k,[]).append(v.split('='))
    return D
if __name__=='__main__':
    D=lee(R+'/guiones/pro-dic-ene.txt')
    for f,(T,C) in D.items():
        if sys.argv[1:] and f not in sys.argv[1:]: continue
        d=glob.glob(f'{R}/reels/{f}*')[0];G=json.load(open(d+'/guion.json'));e=open(d+'/escenas.js').read();u=G['frases'][-1]['k'];pend=[]
        for k,L in C.items():
            for a,b in L:
                e=e.replace(f"at('{k}','{a}'",f"at('{k}','{b}'")
                for x in G['efectos']:
                    if x[1]==k and x[2]==a: x[2]=b
        for x in G['efectos']:
            if x[1]==u and x[2]=='entrenador': x[2]='preparador'
        for q in G['frases']:
            s=cta(G['palabra']) if q['k']==u else T.get(q['k'])
            if s and (voz(s,q['k']==u),sub(s))!=(q['voz'],q['sub']):
                q['voz'],q['sub']=voz(s,q['k']==u),sub(s);pend.append(q['k'])
                for x in ('wav','json','oido'):
                    if os.path.exists(f"{d}/voz/{q['k']}.{x}"): os.remove(f"{d}/voz/{q['k']}.{x}")
        W={q['k']:[re.sub(r'[.,:¿?¡!*]','',w).lower() for w in q['sub'].replace('|',' ').split()] for q in G['frases']}
        falta=[(k,p) for k,p in re.findall(r"at\('(r\d+)','([^']*)'",e) if p.lower() not in W[k]]
        G['efectos']=[x for x in G['efectos'] if not x[2] or any(x[2].lower() in w for w in W[x[1]]) or print('  sin efecto',f,x[1],x[2])]
        json.dump(G,open(d+'/guion.json','w'),ensure_ascii=False,indent=1);open(d+'/escenas.js','w').write(e)
        for x in ('fin','voz/hecho','ok'):
            if pend and os.path.exists(f'{d}/{x}'): os.remove(f'{d}/{x}')
        print(f,pend,'FALTA '+str(falta) if falta else '')
        for q in G['frases']:
            if q['k'] in pend: print('   ',q['k'],q['sub'])
