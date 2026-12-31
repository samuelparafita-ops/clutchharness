# Crea la carpeta de cada reel (guion.json, reel.html y capturas). Desde esta carpeta: python3 crear.py [fecha-nombre ...] · no pisa un guion.json que ya exista
import json,os,shutil,sys
sys.path[:0]=['motor','.']
from nueva import sub,efectos,ST,CAP
FC=json.load(open('../2026-12-25-reels-diarios/frases-clutch.json'))['frases']
# carpeta: palabra, capturas, frase de Clutch, instrumentos, bpm, tono, frases (la última, la de la app), cierre
R={
'2026-12-31-siete':('ACCESO',{'inicio':'inicio','noti':'noti'},'10','curious pulsing analog synth, soft vibraphone notes, muted phone-like blips',100,'D minor',[
 "Tu paciente te avisó *el lunes*. Le dolía *un siete*. Y tú lo has leído *el jueves*.",
 "No es que te dé igual. Es que estaba debajo de *doce audios*, *un meme* y la foto de una *comida*.",
 "Así que *el martes* entrenó. Y *el miércoles*, también.",
 "Cuando llevas a *veinte*, el que se queja mucho no se te escapa. Se te escapa el que avisa *una sola vez*.",
 "Imagínate abrir el día y ver primero *a quién mirar*. El que marca *dolor alto*, el que ha disparado *la carga* y el que *no contesta*."],
 "¿A quién tendrías que mirar *hoy*? *Síguenos*, y comenta *acceso*: te damos *treinta días gratis*."),
'2027-01-01-ventanas':('ACCESO',{'evolucion':'evolucion','carga':'carga','ficha':'ficha'},'7','plucky marimba and bouncing upright bass, light percussion',108,'C minor',[
 "Tu paciente te pregunta *cómo va*. Y tú abres *cuatro ventanas*.",
 "El historial, en *una libreta*. La fuerza, en la *app del aparato*. El dolor, en *un WhatsApp*. Y el programa, en *un PDF* que ya no sabes si es *el último*.",
 "Él te mira. *Tú buscas*. Y al final le dices que bien, que *va bien*.",
 "Lo sabías *todo*. Pero lo tenías *repartido*.",
 "¿Y si estuviera en *la misma pantalla*? *Su dolor*, *su carga* y *sus tests*, uno al lado del otro."],
 "*Síguenos*, y comenta *acceso*: te damos *treinta días gratis*."),
'2027-01-02-pulgar':('ACCESO',{'wellness':'wellness'},'3','funky muted guitar plucks, hand claps, playful clavinet',110,'E minor',[
 "Le preguntas cómo ha dormido, *del uno al diez*. Y te contesta con *un pulgar*.",
 "Y eso, si contesta. Porque *cada mañana* preguntas a *veinte*, y te responden *tres*.",
 "¿El pulgar es *un siete*, o es *un nueve*?",
 "Pues decídelo rápido, y *pásalo a mano*, antes de que entre *el primero*.",
 "Imagínate mandarles *un enlace*. Lo abren *sin crearse una cuenta*, tocan cinco respuestas y a ti te llega *ordenado*."],
 "*Síguenos*, y mándaselo al que pregunta esto *cada mañana*. Y comenta *acceso*: te damos *treinta días gratis*."),
# desde el 3 de enero: «tool» es la herramienta que se regala en el cierre
'2027-01-03-domingo':('INFORME',{'ficha':'ficha','informe':'app-informe','evolucion':'evolucion','carga':'carga','tool':'t-informe'},'4','slow swing brushes and sleepy upright piano, comic bassoon and pizzicato',98,'G minor',[
 "*Domingo*, nueve y media de la noche. En tu casa están viendo *una serie*. Y tú, pegando *una gráfica* en un Word.",
 "La mueves *un milímetro*, y el texto entero se te va a *la página cuatro*.",
 "La vuelves a poner. Y ahora ha desaparecido *el logo*.",
 "No te hiciste fisio para *pelearte* con *los márgenes*.",
 "Lo suyo sería abrir *su ficha*, darle a *generar informe* y que saliera *con sus gráficas*."],
 "¿Cuántos *domingos* llevas así? *Síguenos*, y comenta *informe*: te damos gratis *la plantilla*."),
'2027-01-04-tresporocho':('SESION',{'sesion':'app-sesion','ej':'ej1','tool':'t-sesion'},'2','heavy stomp and claps, gritty bass guitar riff, cowbell',116,'A minor',[
 "Has escrito *sentadilla búlgara*, tres por ocho, más veces que *tu propio nombre*.",
 "Así que *copias* la sesión de uno, y *la pegas* en la de otro. Y se te olvida cambiar *los kilos*.",
 "Y la que levanta *cuarenta*, se encuentra la barra del que levanta *noventa*.",
 "¿Te gustaría partir de *tu propia plantilla*, con tus *ejercicios guardados*, y tocar solo *lo que cambia*?"],
 "*Síguenos*, y comenta *sesion*: te damos gratis la herramienta para *montarla*."),
'2027-01-05-sabado':('VUELTA',{'criterios':'criterios','tool':'t-vuelta'},'8','tense tremolo strings, hand drums, football crowd-like swells, deep bass',104,'B minor',[
 "Me encuentro bien, ¿puedo *jugar el sábado*? *Tú sabes que no*. Pero no tienes cómo *enseñárselo*.",
 "Le dices que *es pronto*. Y lo que oye es que eres *un exagerado*.",
 "Luego llama *su padre*. Y luego, *su entrenador*.",
 "*Una sensación* se discute. *Una lista* con lo que falta, bastante menos.",
 "Imagínate enseñarle *la pantalla*. Lo que *ya cumple*, lo que *le falta*, *quién* lo marcó y *qué día*."],
 "*Síguenos*, y comenta *vuelta*: te damos gratis la lista de *criterios* para ocho lesiones."),
'2027-01-06-dejo':('DOLOR',{'evolucion':'app-dolor','tool':'t-dolor'},'6','intimate felt piano, warm cello, soft heartbeat kick',92,'F major',[
 "No se enfadó. No se quejó. Un día, simplemente, *dejó de venir*.",
 "La última vez decía que *no notaba cambios*. Y tú sabías que había pasado de *un siete* a *un tres*.",
 "Pero *no se lo enseñaste*.",
 "Se compara con *ayer*. Y de ayer a hoy no cambia *casi nada*.",
 "¿Y si en cada revisión le enseñaras *su propia línea*, desde *el primer día*?"],
 "*Síguenos*, y comenta *dolor*: te damos gratis la herramienta para enseñarle *su evolución*."),
'2027-01-07-portatil':('ACCESO',{'prog':'prog','ficha':'ficha'},'0','glitchy electronic clicks, detuned music box, driving synth bass',112,'F minor',[
 "Se te ha roto *el portátil*. ¿A cuántos pacientes *has perdido*?",
 "Porque allí estaba *todo*. Las sesiones, los tests y lo que le dolía *a cada uno*.",
 "Y la copia de seguridad la ibas a hacer *este fin de semana*. Desde *septiembre*.",
 "Mañana, a las nueve, entra *el primero*. Y no te acuerdas ni de *qué rodilla* era.",
 "Imagínate abrir *otro ordenador*, entrar con *tu usuario* y que sigan *todos ahí*."],
 "¿Cuándo hiciste *la última copia*? *Síguenos*, y comenta *acceso*: te damos *treinta días gratis*."),
'2027-01-08-baja':('ACCESO',{'ficha':'ficha','sesion':'app-sesion'},'5','quirky detective walking bass, finger snaps, muted trumpet stabs',106,'C minor',[
 "Tu compañero está *de baja*. Y sus pacientes entran en *diez minutos*.",
 "Le escribes: ¿qué estaba haciendo *Marta*? Y te contesta: *lo de siempre*.",
 "Abres su libreta, y pone *igual que el otro día, más peso*. ¿Qué otro día? ¿*Cuánto* peso?",
 "Así que sales, sonríes y le preguntas *a Marta* qué le toca *a Marta*.",
 "¿Y si abrieras *su ficha* y estuviera *su dolor*, sus tests y *la sesión de hoy*, ya preparada?"],
 "*Síguenos*, y mándaselo a *tu compañero*. Y comenta *acceso*: te damos *treinta días gratis*."),
'2027-01-09-viernes':('ACCESO',{'inicio':'inicio','aviso':'app-atencion'},'1','lo-fi boom bap drums, dusty electric piano, subtle clock ticks',96,'E minor',[
 "Dejó de contestar *el martes*. Y te has dado cuenta *el viernes*.",
 "No es que pases de tus pacientes. Es que el que *no contesta* no hace *ruido*.",
 "*El miércoles* tampoco entrenó. Y *el jueves* ya estaba pensando en *dejarlo*.",
 "Y tú, mientras, contestando a los que *sí escriben*.",
 "Imagínate que, al empezar el día, lo primero que vieras fuera *quién falta por contestar*."],
 "¿Quién lleva días *sin escribirte*? *Síguenos*, y comenta *acceso*: te damos *treinta días gratis*."),
}
from guiones import R2;R.update(R2)
for d,(pal,cap,n,ins,bpm,tono,V,c) in R.items():
    D=f'reels/{d}/'
    if (sys.argv[1:] and d not in sys.argv[1:]) or os.path.exists(D+'guion.json'): continue
    os.makedirs(D+'shots',exist_ok=True);os.makedirs(D+'voz',exist_ok=True);shutil.copy('motor/reel.html',D)
    for f in cap.values(): shutil.copy(CAP+f+'.png',D+'shots/')
    F=[dict(k=f'r{i+1}',voz=v.replace('*',''),sub=sub(v),pausa=.42) for i,v in enumerate(V)];sil=F[-1]['k']
    F.append(dict(k=f'r{len(F)+1}',voz='CLUTCH:'+n,sub=FC[n]['sub'],pausa=.42));lo=F[-1]['k']
    F.append(dict(k=f'r{len(F)+1}',voz=c.replace('*',''),sub=sub(c,pal),pausa=.9))
    ef=[e for e in efectos(F,[],sil) if not(e[1]==lo and e[2])]
    seg=round(sum(len(f['voz'].split()) for f in F)*.40+14)
    json.dump(dict(nombres='WhatsApp. PDF. Acceso.',palabra=pal,anchoHerramienta=850,silencio=sil,capturas={k:f+'.png' for k,f in cap.items()},musica=dict(estilo=ST.format(ins),partes='[Verse - ticking plucks and bass]\n[Build up]\n[Climax]\n[Outro]',bpm=bpm,tono=tono,segundos=seg),frases=F,efectos=ef),open(D+'guion.json','w'),ensure_ascii=False,indent=1)
    print(d,seg);[print('  ',f['sub']) for f in F]
