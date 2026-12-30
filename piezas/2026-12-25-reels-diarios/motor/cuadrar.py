# Desde la carpeta de un reel: reparte los tiempos que oyó Whisper entre las palabras del guion (así «52» son «cincuenta y dos») y rellena los efectos si faltan.
import json,glob,os,re,sys,unicodedata,difflib,bisect
sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__))))
from num2words import num2words
def n(s):
    s=re.sub(r'(\d)\.(\d{3})',r'\1\2',s);s=re.sub(r'\d+',lambda q:num2words(int(q[0]),lang='es'),s);s=unicodedata.normalize('NFD',s.lower());return re.sub(r'[^a-z0-9]','',''.join(c for c in s if unicodedata.category(c)!='Mn'))
G=json.load(open('guion.json'))
for f in G['frases']:
    k=f['k']
    if f['voz']=='CLUTCH': continue
    raw=f'voz/{k}.oido'
    if not os.path.exists(raw): os.rename(f'voz/{k}.json',raw)
    W=json.load(open(raw));E=f['sub'].replace('*','').replace('|',' ').split();a='';ti=[]
    for w,i,j in W:
        c=n(w)
        for q in range(len(c)): ti.append(i+(j-i)*q/max(1,len(c)))
        a+=c
    fin=W[-1][2];ti.append(fin);b=''.join(n(e) for e in E);M=[(x.a,x.b,x.size) for x in difflib.SequenceMatcher(None,a,b,autojunk=False).get_matching_blocks()];X=[0];Y=[0]
    for x,y,s in M:
        if s and y>=Y[-1] and (s>1 or len(M)<4):
            for u,v in ((x,y),(x+s-1,y+s-1)):
                if v>Y[-1]: X.append(u);Y.append(v)
    if len(b)>Y[-1]: X.append(len(a));Y.append(len(b))
    def t(p):
        i=max(1,min(len(Y)-1,bisect.bisect_left(Y,p)));z=X[i-1]+(X[i]-X[i-1])*(p-Y[i-1])/max(1,Y[i]-Y[i-1]);return ti[min(len(ti)-1,int(round(z)))]
    R=[];p=0
    for e in E: c=len(n(e));R.append([e,round(t(p),2),0]);p+=c
    for i,r in enumerate(R): r[2]=round(min(fin,R[i+1][1] if i+1<len(R) else fin),2)
    json.dump(R,open(f'voz/{k}.json','w'),ensure_ascii=False);r=difflib.SequenceMatcher(None,a,b).ratio();print(k,'%.2f'%r,'' if r>.95 else 'REVISAR: '+' '.join(w[0] for w in W))
if not G['efectos']:
    from nueva import efectos;G['efectos']=efectos(G['frases'],[],G['silencio']);json.dump(G,open('guion.json','w'),ensure_ascii=False,indent=1)
