# python3 motor/pro.py [fecha…] · aplica guiones/variado-dic-ene.txt (frases, frase de Clutch y cierre) a los reels ya dibujados, y borra la voz si algo cambia
import json,re,os,sys,glob
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
# «perfil» va de vez en cuando, cada 4 o 5 días (Fabián, 26-12). Cierres: ninguno se repite dos días seguidos. Orden obligado por el dibujo: síguenos, comenta, PALABRA, te
CIERRE={'perfil':'Si eres *fisio*, *preparador* o *readaptador*, síguenos. Y','mañana':'*Síguenos*, que mañana hay otra historia como esta. Y','compártelo':'*Síguenos*, y mándaselo a ese compañero que tiene que verlo. Y','ficha':'¿Llevas a alguien así? *Síguenos*, y','duda':'Si decidir así es tu día a día, *síguenos*. Y','equipo':'*Síguenos* si trabajas con deportistas. Y','orilla':'Si acompañas a alguien en su recuperación, *síguenos*. Y','escalón':'*Síguenos* si recuperas lesiones, y','taller':'Si entrenas o recuperas a gente, *síguenos*. Y','cuentas':'Si las cargas las controlas tú, *síguenos*. Y','receta':'Si programas para otros, *síguenos*. Y','prueba':'Si eres de los que miden, *síguenos*. Y','elige':'¿Fisio, preparador, readaptador? *Síguenos*, y','papeles':'Si tu mesa está así un lunes, *síguenos*. Y','libreta':'¿Tú también lo apuntas todo? *Síguenos*, y','mentira':'Si oyes ese estoy bien cada semana, *síguenos*. Y','tiempo':'Si a ti también se pasa volando la hora, *síguenos*. Y','alarma':'*Síguenos* si das altas, y','sillas':'Si tienes consulta, *síguenos*. Y','secreto':'*Síguenos*, y no lo guardes en secreto. Y','casa':'*Síguenos* si mandas ejercicios para casa. Y'}
CADA=['*Síguenos*. Cada día, *una historia* para los que trabajamos con deportistas.','¿Te ha gustado? *Síguenos*. Cada día contamos *una distinta*.','*Síguenos* si trabajas con lesiones. Cada día, *una historia* que puedes usar en consulta.','Si tú también buscas lo que funciona, *síguenos*. Cada día, *una historia* nueva.']
LLAMADA={'VUELTA':'los *criterios* para decidir cuándo *vuelve*!','DOLOR':'la herramienta para *seguir el dolor* de tus pacientes!','ACCESO':'*treinta días* gratis, para probarlo *con tus pacientes*!','SESION':'la herramienta para *montar sesiones*!','ASIMETRIA':'la calculadora de *asimetría*!','FUERZA':'la calculadora de *cargas*!','PAPELEO':'la calculadora de *horas de papeleo*!','INFORME':'la *plantilla de informe*!','CASA':'la calculadora de *adherencia*!','AVISO':'la herramienta para ver *qué pacientes se te van*!','PERFIL':'el *cuadrante* de fuerza y velocidad!'}
def cta(p,c,f): return CADA[int(f[-2:])%4] if p=='SIGUENOS' else f'{CIERRE[c]} comenta *{p}*: te damos '+('' if p=='ACCESO' else 'gratis ')+LLAMADA[p].replace('!','.')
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
        if l[:1]=='@': c=[x.strip() for x in l[1:].split('|')];d=D.setdefault(c[0],({},{},c[1:]))
        elif re.match(r'r\d+: ',l): k,v=l.split(': ',1);d[0][k]=v
        elif re.match(r'r\d+> ',l): k,v=l.split('> ',1);d[1].setdefault(k,[]).append(v.split('='))
    return D
if __name__=='__main__':
    D=lee(R+'/guiones/variado-dic-ene.txt')
    CL=json.load(open(R+'/frases-clutch.json'))
    for f,(T,C,E) in D.items():
        if sys.argv[1:] and f not in sys.argv[1:]: continue
        d=glob.glob(f'{R}/reels/{f}*')[0];G=json.load(open(d+'/guion.json'));e=open(d+'/escenas.js').read();u=G['frases'][-1]['k'];pend=[]
        for k,L in C.items():
            for a,b in L:
                e=e.replace(f"at('{k}','{a}'",f"at('{k}','{b}'")
                for x in G['efectos']:
                    if x[1]==k and x[2]==a: x[2]=b
        G['gancho'],G['entrada'],G['cierre']=E[:3];CL['dias'][f]=E[3]
        for q in G['frases']:
            s=cta(G['palabra'],E[2],f) if q['k']==u else T.get(q['k'])
            if q['voz'].startswith('CLUTCH'): # la frase de Clutch de ese día
                v='CLUTCH:'+E[3];b=CL['frases'][E[3]]['sub']
                if (v,b)!=(q['voz'],q['sub']): q['voz'],q['sub']=v,b;pend.append(q['k'])
                continue
            if s and (voz(s,q['k']==u),sub(s))!=(q['voz'],q['sub']):
                q['voz'],q['sub']=voz(s,q['k']==u),sub(s);pend.append(q['k'])
        W={q['k']:[re.sub(r'[.,:¿?¡!*]','',w).lower() for w in q['sub'].replace('|',' ').split()] for q in G['frases']}
        falta=[(k,p) for k,p in re.findall(r"at\('(r\d+)','([^']*)'",e) if p.lower() not in W[k]]
        for x in G['efectos']:
            if x[2]=='Imagínate' and 'imagínate' not in W[x[1]]: x[2]='' # la entrada a Clutch ya no siempre empieza así
            if x[1]==u and x[2] in ('fisio','entrenador','preparador') and x[2] not in W[u]: x[2]='síguenos'
        G['efectos']=[x for x in G['efectos'] if not x[2] or any(x[2].lower() in w for w in W[x[1]]) or print('  sin efecto',f,x[1],x[2])]
        json.dump(G,open(d+'/guion.json','w'),ensure_ascii=False,indent=1);open(d+'/escenas.js','w').write(e)
        if pend: # la historia se graba seguida: si cambia una frase, se graba entera
            for x in glob.glob(d+'/voz/r*'): os.remove(x)
        for x in ('fin','voz/hecho','ok'):
            if pend and os.path.exists(f'{d}/{x}'): os.remove(f'{d}/{x}')
        print(f,pend,'FALTA '+str(falta) if falta else '')
        for q in G['frases']:
            if q['k'] in pend: print('   ',q['k'],q['sub'])
    json.dump(CL,open(R+'/frases-clutch.json','w'),ensure_ascii=False,indent=1)
