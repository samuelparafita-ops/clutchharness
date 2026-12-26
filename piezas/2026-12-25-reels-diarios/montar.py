# python3 montar.py · saca de historias.py y guiones.py el calendario (md y xlsx) y los guiones (md y html para Google Docs)
import sys,html,os
sys.dont_write_bytecode=True
from datetime import date,timedelta
from historias import H,YA,TEMAS,CTA
from guiones import G
SAL=sys.argv[1] if len(sys.argv)>1 else '/home/user/drive/up';os.makedirs(SAL,exist_ok=True)
HECHOS=dict(l.strip().split('|') for l in open('hechos.txt') if l.strip()) if os.path.exists('hechos.txt') else {}
D='lunes martes miércoles jueves viernes sábado domingo'.split();L0=date(2026,12,28)
filas=[]
for f,p,dep,gan,hist,paso,cta,ok,src in H:
    if f in G: gan=G[f]['voz'][0][0].replace('... ',' ').replace('¡','').replace('!','.')
    d=date.fromisoformat(f);s=(d-L0).days//7+1
    est=HECHOS.get(f) or ('Guion escrito' if f in G else 'Historia elegida')
    filas.append((d,D[d.weekday()],max(s,0) or '',TEMAS[s-1] if s>0 else '',p,dep,gan,hist if hist!='guion' else G[f]['titulo'],paso,cta,CTA[cta][0],'Sí' if ok else 'Al hacerlo','Viral de Samu' if d.weekday() in(0,1,4) and s>0 else 'Extra',est,src))
for f,t,cta,est in YA:
    d=date.fromisoformat(f);s=(d-L0).days//7+1
    filas.append((d,D[d.weekday()],s,TEMAS[s-1],'','',t,'','',cta,CTA[cta][0],'Sí','Viral de Samu',est,''))
filas.sort(key=lambda r:r[0])
ini,fin=date(2026,12,26),date(2027,3,31)
assert [r[0] for r in filas]==[ini+timedelta(i) for i in range((fin-ini).days+1)],'faltan o sobran días'
CAB=['Fecha','Día','Semana','Tema de la semana','Protagonista','Deporte','Gancho','Historia','Cómo lleva a Clutch','Palabra','Qué se ofrece','Datos comprobados','Hueco','Estado','Fuente']
m=['# Un reel al día · del 26 de diciembre de 2026 al 31 de marzo de 2027','','Generado por `montar.py`: no editar a mano. Las historias están en `historias.py` y los guiones en `guiones.py`.','','| '+' | '.join(CAB[i] for i in(0,1,4,6,8,9,11,12,13))+' |','|'+'---|'*9]
for r in filas: m.append('| '+' | '.join([r[0].strftime('%d/%m')]+[str(r[i]) for i in(1,4,6,8,9,11,12,13)])+' |')
open('calendario.md','w').write('\n'.join(m)+'\n')
from openpyxl import Workbook
from openpyxl.styles import Font,PatternFill,Alignment
from openpyxl.formatting.rule import FormulaRule
wb=Workbook();w=wb.active;w.title='Calendario';w.append(CAB)
for r in filas:w.append(r)
for c,a in zip('ABCDEFGHIJKLMNO',[12,11,9,26,22,16,52,48,46,13,36,14,15,17,44]):w.column_dimensions[c].width=a
for row in w.iter_rows():
    for c in row:c.font=Font(name='Arial',size=10);c.alignment=Alignment(vertical='top',wrap_text=c.column<15)
for c in w[1]:c.font=Font(name='Arial',size=10,bold=True,color='FFFFFF');c.fill=PatternFill('solid',fgColor='222222')
for i in range(2,len(filas)+2):w.cell(i,1).number_format='dd/mm/yyyy';w.cell(i,7).font=Font(name='Arial',size=10,bold=True)
n=len(filas)+1
w.conditional_formatting.add(f'A2:O{n}',FormulaRule(formula=['$M2="Viral de Samu"'],fill=PatternFill('solid',bgColor='FFE9E4')))
w.freeze_panes='B2';w.auto_filter.ref=f'A1:O{n}'
r=wb.create_sheet('Resumen');tot=f'Calendario!$N$2:$N${n}'
R=[('Reels por estado',''),('Vídeo hecho',f'=COUNTIF({tot},"Vídeo hecho")+COUNTIF({tot},"Hecho")'),('Publicado',f'=COUNTIF({tot},"Publicado")'),('Guion escrito',f'=COUNTIF({tot},"Guion escrito")'),('Historia elegida',f'=COUNTIF({tot},"Historia elegida")'),('De Samu',f'=COUNTIF({tot},"De Samu")'),('Total','=SUM(B2:B6)'),('',''),('Cómo leerlo',''),('Filas en rojo claro: lunes, martes y viernes, los días que Samu reserva para vídeos virales. El resto son reels extra.',''),('Todos los guiones salen de fuentes leídas. En «A tener en cuenta» de cada guion está lo que hay que volver a mirar antes de grabar.',''),('La última semana de marzo repite lo que mejor haya funcionado, según el plan de Samu: esas historias pueden cambiar.','')]
for x in R:r.append(x)
r.column_dimensions['A'].width=80;r.column_dimensions['B'].width=10
for row in r.iter_rows():
    for c in row:c.font=Font(name='Arial',size=10,bold=c.row in(1,7,9));c.alignment=Alignment(wrap_text=True,vertical='top')
wb.save(SAL+'/calendario.xlsx')
FU={h[0]:(h[1],h[6],h[8]) for h in H};e=html.escape
M=['# Guiones','','Generado por `montar.py`. Los reels duran entre 45 y 55 segundos.',''];X=['<html><body><h1>Guiones de los reels diarios</h1><p>Cada guion lleva la voz y lo que se ve, el texto para publicar y la fuente de los datos. Los reels duran entre 45 y 55 segundos. Están todos hasta el 31 de marzo. Cada semana se cambian los que haga falta, según los que mejor hayan funcionado.</p>']
MES={'12':'Diciembre','01':'Enero','02':'Febrero','03':'Marzo'};visto=''
for f in sorted(G):
    if f[5:7]!=visto: visto=f[5:7];M+=['# '+MES[visto],''];X.append('<h1>'+MES[visto]+'</h1>')
    g=G[f];p,cta,src=FU[f];d=date.fromisoformat(f);q=f'{D[d.weekday()].capitalize()} {d.day}/{d.month:02d} · {p}: {g["titulo"].lower() if 0 else g["titulo"]}'
    of,url=CTA[cta];cie=f'¿Eres fisio o entrenador? Síguenos y comenta {cta}. '+('Te damos 30 días de prueba gratis.' if cta=='ACCESO' else f'Te enviamos gratis {of}.')
    if cta=='SIGUENOS': cie='¿Eres fisio o entrenador? Síguenos: contamos una historia así cada día.'
    REL={'Abraham Wald':'','Relevo de Estados Unidos':'los atletas de esta historia','Ferrari y un hospital':'Ferrari ni con el hospital','All Blacks':'los All Blacks','Andrés Iniesta y su fisio':'Andrés Iniesta ni con Emili Ricart','Luis Suárez y su fisio':'Luis Suárez ni con Walter Ferreira'}
    cap=g['caption'].split('\n\n')+['Hemos creado Clutch para eso.',cie]+([f'Clutch no tiene relación con {REL.get(p,p)}.'] if REL.get(p,p) else [])
    dat=[('Aspecto del vídeo',g['mundo']),('Qué se enseña de Clutch',g['app']),('Palabra y enlace',f'{cta} · {url}' if url else 'Solo seguir la cuenta'),('Fuente',src),('A tener en cuenta',g['notas'])]
    M+=['## '+q,'','| Voz | Qué se ve |','|---|---|']+[f'| {a} | {b} |' for a,b in g['voz']]+['','**Pie de foto**','']+['> '+x+'\n>' for x in cap]+['']+[f'- **{a}:** {b}' for a,b in dat]+['']
    X.append(f'<h2>{e(q)}</h2><table border="1" cellpadding="6" width="100%"><tr><td width="50%"><b>Voz</b></td><td width="50%"><b>Qué se ve</b></td></tr>'+''.join(f'<tr><td>{e(a)}</td><td>{e(b)}</td></tr>' for a,b in g['voz'])+'</table><h3>Pie de foto</h3>'+''.join(f'<p>{e(x)}</p>' for x in cap)+'<h3>Datos</h3><ul>'+''.join(f'<li><b>{a}:</b> '+(f'<a href="{e(b)}">{e(b)}</a>' if a=='Fuente' else e(b))+'</li>' for a,b in dat)+'</ul>')
open('guiones.md','w').write('\n'.join(M));open(SAL+'/guiones.html','w').write('<meta charset="utf-8">'+''.join(X)+'</body></html>')
print(len(filas),'días',len(G),'guiones')
