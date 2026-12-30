# Prepara carpetas de reels a partir de guiones/tanda.txt: guion.json con subtítulos y efectos, y las capturas.
# Uso, desde la carpeta de la pieza: python3 motor/nueva.py [fecha-nombre ...]  · no pisa un guion.json que ya exista salvo con --otra-vez
# Bloque: @carpeta | nombres para la voz | PALABRA | capturas | instrumentos | bpm | tono   · después, una línea por frase, con *lo destacado* · «~ palabra efecto» añade un efecto suelto
import json,os,re,shutil,sys
CAP='/mnt/project-files/reels/_metodo/capturas/'
ST='Intriguing documentary science explainer instrumental, {}, ticking percussion, deep warm sub bass pulse, steady groove from the first second, tension building, then optimistic modern electronic groove opens up with warm strings, clean minimal mix, no vocals'
FIN=dict(ACCESO='¡Te damos *treinta días gratis* para probarlo!',VUELTA='¡Te damos *gratis* la herramienta con los criterios!',INFORME='¡Te damos *gratis* la plantilla!',DOLOR='¡Te damos *gratis* la herramienta para ver su evolución!',SESION='¡Te damos *gratis* la herramienta para montarla!',FUERZA='¡Te damos *gratis* la calculadora para ajustar sus kilos!',ASIMETRIA='¡Te damos *gratis* la calculadora!',PAPELEO='¡Te decimos *gratis* cuántas horas se te van en esto!',AVISO='¡Te damos *gratis* la herramienta!',CASA='¡Te damos *gratis* la herramienta!')
def cta(p): return '*Síguenos* si quieres estar más al tanto de las *actualizaciones* de *la plataforma*.' if p=='SIGUENOS' else f'¿Eres *fisio* o *entrenador*? Síguenos y comenta *{p.lower()}*. '+FIN[p]
def sub(s,p=''):
    # trozos de hasta 20 letras; corta en la puntuación y no parte lo destacado si cabe entero
    s=re.sub(r'\.\.\.','',s).replace('¡','').replace('!','.').replace('«','').replace('»','');s=re.sub(r'\.+','.',re.sub(r'([,.:?])\.',r'\1',s))
    if p: s=s.replace('*'+p.lower()+'*','*'+p+'*')
    t=[];d=False
    for w in s.split():
        a=w.startswith('*') or w[:2] in('¿*',);t.append([w,d]);n=w.count('*')
        if n==1: d=not d
    # unidades: grupo destacado entero (si mide 20 o menos) o palabra suelta
    u=[];i=0
    while i<len(t):
        w=t[i][0]
        if w.count('*')==1:
            j=i+1
            while j<len(t) and '*' not in t[j][0]: j+=1
            g=' '.join(x[0] for x in t[i:j+1]);
            if len(g)<=24: u.append(g)
            else:
                P=[x[0].replace('*','') for x in t[i:j+1]];k=min(range(1,len(P)),key=lambda k:abs(len(' '.join(P[:k]))-len(' '.join(P[k:]))));f=lambda q:(lambda z:'*'+z.rstrip('.,:?')+'*'+z[len(z.rstrip('.,:?')):])(' '.join(q));u+=[f(P[:k]),f(P[k:])]
            i=j+1
        else: u.append(w);i+=1
    L=[];c=''
    corto={'a','de','el','la','los','las','un','una','y','en','que','por','con','su','se','del','al','le','lo','no','o','para','es','tu','sin'}
    for x in u:
        if c and len((c+' '+x).replace('*',''))>(25 if all(z in corto for z in c.split()) else 20):
            q=c.split(' ');r=[]
            while len(q)>1 and q[-1] in corto and len(' '.join([q[-1]]+r+[x]).replace('*',''))<=21: r.insert(0,q.pop())
            L.append(' '.join(q));c=' '.join(r+[x])
        else: c=(c+' '+x).strip()
        if re.search(r'[.,:?]\*?$',c) and len(c)>5: L.append(c);c=''
    if c: L.append(c)
    return '|'.join(L)
def efectos(F,ex,sil):
    # base común: golpe y soplo al cambiar de escena, un acento en cada palabra destacada, notas en la frase de la app
    E=[];T=[523,587,659,784,880,1046]
    for n,f in enumerate(F):
        k=f['k']
        if f['voz']=='CLUTCH': E+=[['soplo',k,'',-.35,[.5,.16]],['golpe',k,'',-.05,[.6]]];continue
        E.append(['golpe',k,'',-.12,[.5 if n==0 else .4]])
        if n: E.append(['soplo',k,'',-.4,[.5,.12]])
        h=[x.split()[0].strip('¿.,:') for x in re.findall(r'\*([^*]+)\*',f['sub'])];vis=set()
        for i,w in enumerate(h):
            if w.lower() in vis or len(w)<3: continue
            vis.add(w.lower())
            if k==sil: E.append(['piano',k,w,-.05,[T[min(i+2,5)],.08]])
            elif i%2==0: E.append(['pop',k,w,-.04,[300+60*((n+i)%5),.13]])
            else: E.append(['golpe',k,w,-.03,[.45]])
    return E+ex
def main():
    A=sys.argv[1:];otra='--otra-vez' in A;A=[a for a in A if a[0]!='-']
    for b in open('guiones/tanda.txt',encoding='utf8').read().split('\n@')[0:]:
        b=b.lstrip('@').strip()
        if not b or b[0]=='#': continue
        L=[x for x in b.split('\n') if x.strip()];d,nom,pal,caps,mus,bpm,tono=[x.strip() for x in L[0].split('|')]
        D=f'reels/{d}/'
        if A and d not in A: continue
        if os.path.exists(D+'guion.json') and not otra: continue
        os.makedirs(D+'shots',exist_ok=True);os.makedirs(D+'voz',exist_ok=True);shutil.copy('motor/reel.html',D);C={}
        for c in caps.split(): k,_,f=c.partition('=');f=(f or k)+'.png';shutil.copy(CAP+f,D+'shots/'+f);C[k]=f
        V=[x for x in L[1:] if x[0]!='~'];ex=[]
        for x in L[1:]:
            if x[0]=='~': e=json.loads(x[1:]);ex.append(e)
        F=[dict(k=f'r{i+1}',voz=re.sub(r'\*','',v),sub=sub(v),pausa=[.35,.4,.4,.42,.45,.5,.45,.45][min(i,7)]) for i,v in enumerate(V)];sil=F[-1]['k'];F[-1]['pausa']=.42
        F.append(dict(k=f'r{len(F)+1}',voz='CLUTCH',sub='Por eso hemos|creado *Clutch*.',pausa=.42));c=cta(pal);F.append(dict(k=f'r{len(F)+1}',voz=c.replace('*',''),sub=sub(c,pal),pausa=.9))
        seg=round(sum(len(f['voz'].split()) for f in F)*.40+12)
        json.dump(dict(nombres=nom,palabra=pal,anchoHerramienta=850,silencio=sil,capturas=C,musica=dict(estilo=ST.format(mus),partes='[Verse - ticking plucks and bass]\n[Build up]\n[Climax]\n[Outro]',bpm=int(bpm),tono=tono,segundos=seg),frases=F,efectos=efectos(F,ex,sil)),open(D+'guion.json','w'),ensure_ascii=False,indent=1);print(d,seg,'s');[print('  ',f['sub']) for f in F]
if __name__=='__main__': main()
