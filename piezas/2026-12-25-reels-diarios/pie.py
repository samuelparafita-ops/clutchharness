# python3 pie.py AAAA-MM-DD · imprime el pie de foto listo para publicar: historia (guiones.py) + frase de Clutch + llamada
import sys;sys.dont_write_bytecode=True
from guiones import G,TIPO
from pro import cta
from historias import H,CTA
ENLACE={
'12-26':'En Clutch le enseñas dónde estaba hace dos meses y dónde está hoy, en la misma pantalla.',
'12-27':'En Clutch cada test se compara con el suyo anterior.',
'12-28':'En Clutch lo apuntas el primer día en su ficha y, al lado, ves cómo baja su dolor.',
'12-29':'En Clutch lo marca ese mismo día y a ti te salta el aviso.',
'12-30':'En Clutch tienes el dolor y los tests delante antes de decidir.',
'12-31':'En Clutch su historia está entera en la ficha y sale en un informe ordenado.',
'01-01':'En Clutch le enseñas de dónde salió, dónde está y qué le falta.',
'01-02':'En Clutch tenéis delante la fase en la que está y los criterios que le faltan para la siguiente.',
'01-03':'En Clutch guardas tus ejercicios y montas una sesión a su medida en un momento.',
'01-04':'En Clutch ves lo que ha hecho esta semana junto a lo que venía haciendo.',
'01-05':'En Clutch tienes esa carga delante antes de añadir otra sesión.',
'01-06':'En Clutch programas a cada persona lo suyo: sus ejercicios, su carga y su semana.',
'01-07':'En Clutch ves la diferencia entre las dos piernas en cada test, sin sacar la calculadora.',
'01-08':'En Clutch dejas escritos los criterios que tiene que cumplir para subir de nivel.',
'01-09':'En Clutch guardas ese punto de partida y ves cómo cambia.',
'01-10':'En Clutch ves la diferencia en cada test, y cómo se va cerrando.',
'01-11':'En Clutch está todo en una sola ficha.',
'01-12':'En Clutch cada paciente tiene su historial ordenado por fechas.',
'01-13':'En Clutch lo marca después de la sesión y, si algo va mal, te salta un aviso.',
'01-14':'En Clutch abres una sesión que ya tienes hecha y la ajustas para esa persona.',
'01-15':'En Clutch abres la ficha y ves lo que toca decidir hoy.',
'01-16':'En Clutch ves los tests de todos tus atletas juntos y los comparas de un vistazo.',
'01-17':'En Clutch montas el plan de cada persona a su medida.',
'01-18':'En Clutch lo marca al terminar la sesión y te salta un aviso si se pasa.',
'01-19':'En Clutch ves cada mañana a quién hay que prestarle atención.',
'01-20':'En Clutch queda registrado qué le funciona y desde cuándo.',
'01-21':'',
'01-22':'En Clutch ves juntos su dolor y los criterios que ya cumple.',
'01-23':'En Clutch cada fase tiene sus criterios, para que se vea el camino entero.',
'01-24':'En Clutch lo ves antes de empezar: cómo ha dormido, cómo está y si le duele.',
'01-25':'En Clutch tienes esa cifra en cada test, con su fecha.',
'01-26':'En Clutch dejas escrito cómo es el cuerpo de cada paciente, no el del libro.',
'01-27':'En Clutch puedes enseñarle su evolución semana a semana.',
'01-28':'En Clutch comparas a cada paciente consigo mismo, test a test.',
'01-29':'En Clutch tienes las dos piernas una al lado de la otra.',
'01-30':'En Clutch ves los dos lados en cada test.',
'01-31':'En Clutch ves lo que tenía programado y lo que te cuenta de cada sesión.'}
REL={'La doctora del Chelsea':'el Chelsea','Abraham Wald':'','Michael Jordan':'Michael Jordan ni con los Chicago Bulls','Billy Beane':'Billy Beane ni con los Oakland Athletics'}
TEMA={'VUELTA':'#vueltaalacompeticion','DOLOR':'#dolor','ACCESO':'#fisioterapeutas','SESION':'#entrenamientodefuerza','ASIMETRIA':'#valoracionfuncional','FUERZA':'#entrenamientodefuerza','PAPELEO':'#clinicadefisioterapia','INFORME':'#clinicadefisioterapia','CASA':'#ejercicioterapeutico','AVISO':'#clinicadefisioterapia','PERFIL':'#entrenamientodefuerza','SIGUENOS':'#fisioterapeutas'}
OFERTA={'VUELTA':'los criterios para decidir cuándo vuelve, por lesión','DOLOR':'la herramienta para seguir el dolor de tus pacientes','ASIMETRIA':'la calculadora de asimetría','SESION':'la herramienta para montar sesiones'}
COMPARTE=['Mándaselo a ese compañero con el que comentas los casos.','Guárdalo para enseñárselo a tu próximo paciente.','¿Te ha pasado algo parecido? Cuéntalo en comentarios.','','¿Tú qué habrías hecho? Te leemos.']
def pie(f):
    h=[x for x in H if x[0]==f][0];c=h[6];n=REL.get(h[1],h[1]).replace(' y su fisio','')
    r=G[f]['voz'][0][0].split('. ')[0];i=[k for k in (r.find('?'),r.find('... ')) if k>0];r=r[:min(i)+1] if i else r.rstrip('.')+'.' # la pregunta o la primera frase del gancho
    ll=cta(c,TIPO[f][2],f).replace('*','') # el mismo cierre que dice el vídeo
    en=ENLACE.get(f[5:]) or (f'En Clutch lo tienes en la ficha: {G[f]["app"]}.' if f[5:]!='01-21' else '')
    return '\n\n'.join(x for x in [r,G[f]['caption'],en,'' if TIPO[f][2]=='compártelo' else COMPARTE[int(f[-2:])%5],ll,'#fisioterapia #readaptaciondeportiva #preparacionfisica #lesionesdeportivas '+TEMA[c],f'Clutch no tiene relación con {n}.' if n else ''] if x)
if __name__=='__main__': print(pie(sys.argv[1]))
