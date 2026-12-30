// Carruseles de enero sobre los dolores de quien puede comprar Clutch. *así* va en naranja en los titulares y en negrita en el texto; | es salto de línea.
// Los del 2, 6, 8, 14 y 20 de enero ya estaban hechos: salen de piezas/2026-12-27-carruseles-nutricion (0116, 0120, 0108, 0114 y 0124).
const TAGS='\n\n#fisioterapia #readaptacion #preparacionfisica #clinicadefisioterapia';
const ACC='Aquí tienes tus 30 días: https://clutch-acceso.vercel.app. ¿Con qué lo llevas ahora: Excel, papel u otra cosa?',ACP='Te damos *30 días gratis* para probarlo con tus pacientes.';
const fila=(c,o='')=>`<div style="display:grid;grid-template-columns:${c};align-items:center;${o}">`;
const CARRUSELES=[
{id:'0104',carpeta:'2027-01-04-quien-va-peor',slug:'clutch-excel',titulo:'Tienes 23 pacientes en un Excel. ¿Quién va peor?',
 dias:[
 {e:'HAZ LA PRUEBA',h:'¿A quién le duele|*más hoy?*',p:'Tienes diez segundos.',v:[['html',`<div style="background:#fff;border-radius:18px;overflow:hidden;color:#1d2733;font-size:35px">${fila('70px 1.2fr 1fr 1fr','background:#1F7244;color:#fff;font-family:IS')}${['','Paciente','Dolor','Fecha'].map(x=>`<span style="padding:18px 16px">${x}</span>`).join('')}</div>${[['Marta','7','12/12'],['Luis','mejor','—'],['Aitor','3/10','lunes'],['Nuria','','15/12'],['Pablo','igual','15-dic'],['Sara','5 (?)','ayer'],['Iván','ver nota','']].map((r,i)=>`${fila('70px 1.2fr 1fr 1fr','border-top:2px solid #d5dbe0')}<span style="padding:19px 16px;background:#eef1f3;color:#8a949d;font-size:28px">${i+2}</span>${r.map((x,j)=>`<span style="padding:19px 16px;border-left:2px solid #d5dbe0;${j==1?'color:#D5301F;font-family:IS':''}">${x||'&nbsp;'}</span>`).join('')}</div>`).join('')}</div>`]],n:'Pacientes inventados.|Las celdas, seguro que te suenan.'},
 {e:'LAS SEÑALES',h:'Se te ha quedado|*pequeño si:*',v:[['lista',{f:['El dolor está escrito de *cuatro maneras*','Tienes *dos versiones* y no sabes cuál vale','Para ver cómo va, *subes y bajas* la hoja','Apuntas en papel y lo *pasas por la noche*','Si faltas tú, *nadie más* lo entiende'],gap:40}]],n:'Con tres o más, te cuesta más|mantenerlo que usarlo. Criterio nuestro.'},
 {e:'SI SIGUES EN EXCEL',h:'Tres arreglos|*para mañana*',v:[['pasos',[['El dolor, siempre un número','De 0 a 10. Sin «mejor», sin «igual», sin celdas vacías.'],['Una fila por día','No borres el dato de ayer para escribir el de hoy.'],['Una copia cada viernes','Con la fecha en el nombre. Se tarda diez segundos.']]]],n:'Propuesta nuestra.'},
 {e:'SI QUIERES DEJARLO',h:'En Clutch, el que|*va peor sale solo*',z:86,p:'Es lo primero que ves al abrir. Sin buscar en ninguna celda.',v:[['cap',{f:'app-atencion.png',W:1100,r:[0,0,1100,825],w:860}]],n:'Pantalla real de la app,|con datos de ejemplo.'}],
 fin:{fondo:{f:'app-atencion.png',W:1100,r:[0,0,1100,825],w:860},pal:'ACCESO',p:ACP},
 pie:`Tienes a todos tus pacientes en un Excel. ¿Quién va peor hoy?

Si para contestar tienes que abrirlo, buscar la fila y descifrar un «mejor» de hace dos semanas, el problema no eres tú. Se te ha quedado pequeño.

Desliza: cinco señales y tres arreglos por si quieres seguir con él.

¿Cuántas señales cumples?

Síguenos y comenta ACCESO: te damos 30 días gratis para probar Clutch con tus pacientes.`+TAGS,resp:ACC},

{id:'0110',carpeta:'2027-01-10-que-tal-bien',slug:'clutch-preguntas',titulo:'«¿Qué tal?» «Bien.» Y no sabes nada.',
 dias:[
 {e:'QUÉ PREGUNTAR',h:'Cinco preguntas.|*Un número cada una.*',z:86,v:[['html',`<div class="card" style="padding:14px 44px">${[['¿Cómo has dormido?','Sueño'],['¿Cómo de cansado estás?','Fatiga'],['¿Te duelen los músculos?','Dolor muscular'],['¿Cómo llevas el estrés?','Estrés'],['¿Y de ánimo?','Ánimo']].map((x,i)=>`<div style="padding:25px 0;${i?'border-top:2px solid #2c2c2c':''};display:flex;justify-content:space-between;align-items:center"><span style="font:40px/1.2 IS">${x[0]}</span><span style="display:flex;gap:10px">${[1,2,3,4,5].map(n=>`<span style="width:50px;height:50px;border-radius:14px;font:26px/50px JB;text-align:center;background:${n==[4,2,3,3,5][i]?'#FF6049':'#26282c'};color:${n==[4,2,3,3,5][i]?'#fff':'#8d8d8d'}">${n}</span>`).join('')}</span></div>`).join('')}</div>`]],n:'De 1 a 5, y 5 es lo mejor.|Las cinco escalas que usa Clutch.'},
 {e:'QUÉ NO',h:'Y esto,|*quítalo*',v:[['lista',{f:['-«¿Todo bien?» Ya sabes lo que va a decir','-Veinte preguntas: el jueves *deja de contestar*','-Preguntar a media tarde, *cuando ya ha entrenado*','-Pedir un dato que luego *no vas a mirar*'],gap:44}]],n:'De nuestra experiencia, no de un estudio.'},
 {e:'¿SIRVE DE ALGO?',h:'Lo que te cuenta|*vale más de lo que crees*',z:78,v:[['dato',{n:'56',t:'estudios revisados. Lo que contaba el deportista reflejaba los cambios de carga *mejor que muchas medidas objetivas*.',z:300}]],n:'Saw et al., 2016. Con deportistas.|Compara con pulso, sangre y otras medidas.'},
 {e:'CÓMO TE LLEGA',h:'Contesta en el móvil.|*Tú lo ves aquí.*',z:84,p:'Abre un enlace y responde. Sin crear cuenta.',v:[['cap',{f:'app-wellness.png',W:1207,r:[0,0,1207,976],w:800}]],n:'Pantalla real de la app,|con datos de ejemplo.'}],
 fin:{fondo:{f:'app-wellness.png',W:1207,r:[0,0,1207,976],w:900},pal:'ACCESO',p:ACP},
 pie:`«¿Qué tal?» «Bien.» Y sigues sin saber si hoy puede entrenar.

Cambia la pregunta. Cinco números cada mañana: sueño, fatiga, dolor muscular, estrés y ánimo. Se contesta en menos de un minuto.

En una revisión de 56 estudios con deportistas, lo que ellos contaban reflejaba los cambios de carga mejor que muchas medidas objetivas.

¿Tú qué les preguntas?

Síguenos y comenta ACCESO: 30 días gratis para probar Clutch.

Fuente: Saw et al., 2016.`+TAGS,resp:ACC,fuentes:['Saw AE, Main LC, Gastin PB. Br J Sports Med 2016;50:281-291. PMC4789708.']},

{id:'0112',carpeta:'2027-01-12-y-en-marzo',slug:'clutch-primera',titulo:'Hoy te lo cuenta todo. ¿Y en marzo?',
 dias:[
 {e:'DOS MESES DESPUÉS',h:'Y entonces|*te pregunta*',v:[['chat',[['el','Oye, ¿tú crees que he mejorado?'],['yo','Sí, claro. Mucho.'],['el','¿Cuánto?'],['yo','…']]]],n:'Si el primer día no apuntaste nada,|no hay con qué comparar.'},
 {e:'EL PRIMER DÍA',h:'Apunta|*estas cinco cosas*',v:[['html',[['Dolor en un gesto','«Al bajar escaleras, un 6»'],['El lado sano','Mídelo hoy. Será tu referencia'],['Qué hacía antes','«Corría tres días por semana»'],['Cuándo y cómo fue','La fecha, no «hace un tiempo»'],['Qué quiere volver a hacer','Y para cuándo']].map((x,i)=>`<div class="card" style="padding:24px 34px;display:flex;gap:26px;align-items:center"><i class="a" style="font:400 62px/1 ID;width:52px">${i+1}</i><div><div style="font:400 39px/1.15 ID">${x[0]}</div><div style="font-size:32px;color:#cfcfcf;margin-top:6px">${x[1]}</div></div></div>`).join('')]],n:'Propuesta nuestra. Suma lo que|pida cada lesión.'},
 {e:'CÓMO ESCRIBIRLO',h:'Que lo entienda|*tu yo de marzo*',v:[['dos',[['Así no','«Molestias al bajar. Fuerza regular. Quiere volver a correr.»'],['*Así sí*','«Bajar escaleras: 6. Sentadilla a una pierna: 4 frente a 12. Carrera de 10 km el 18 de abril.»',1]]]],n:'Ejemplo inventado.'},
 {e:'Y EN MARZO',h:'Se lo enseñas|*y ya está*',p:'Cada registro queda en su ficha. El día que pregunta, le giras la pantalla.',v:[['cap',{f:'app-evolucion.png',W:1211,r:[0,0,1080,598],w:920}]],n:'Pantalla real de la app,|con datos de ejemplo.'}],
 fin:{fondo:{f:'h-dolor-2.png',W:1579,r:[0,0,1579,1290],w:760},pal:'DOLOR',p:'Te enviamos *gratis* la herramienta para ver si su dolor baja de verdad.'},
 pie:`El primer día te lo cuenta todo. Y dos meses después te pregunta: «¿tú crees que he mejorado?».

Si no apuntaste cómo llegó, solo puedes decirle que sí y que se fíe.

Cinco cosas para la primera visita: el dolor en un gesto concreto, el lado sano medido, qué hacía antes, cuándo fue y qué quiere volver a hacer.

¿Qué añadirías tú?

Síguenos y comenta DOLOR. Te enviamos gratis la herramienta.`+TAGS,resp:'Aquí la tienes: https://clutch-herramientas.vercel.app/dolor. Pon su dolor de cada semana y te dice si baja de verdad. ¿Cada cuánto se lo preguntas?'},

{id:'0116',carpeta:'2027-01-16-el-sabado-juego',slug:'clutch-sabado',titulo:'«El sábado juego, ¿no?» Y le tienes que decir que no.',
 dias:[
 {e:'LO QUE PASA',h:'Con un «yo creo|*que no», pierdes*',z:86,v:[['chat',[['el','Pero si no me duele nada'],['yo','Ya, pero yo esperaría un poco'],['el','El míster dice que me ve bien'],['yo','Bueno… tú verás']]]],n:'Opinión contra opinión,|gana el que más ganas tiene.'},
 {e:'QUÉ DECIR',h:'Un no,|*en tres frases*',v:[['pasos',[['Lo que ya tiene','«Corres sin dolor y saltas *casi* igual con las dos.»'],['Lo que le falta, con número','«De fuerza estás en el 78 %. El mínimo que pusimos es 90.»'],['Cuándo lo volvéis a mirar','«El jueves 28 repetimos el test. Si sale, juegas.»']]]],n:'Números de ejemplo. El mínimo lo pones tú|y se lo dices desde el principio.'},
 {e:'LA DIFERENCIA',h:'Ya no discute|*contigo*',v:[['dos',[['«Tú no me dejas»','Eres quien le quita el partido. Y buscará a otro que le diga que sí.'],['*«Me falta un 12 %»*','Tiene un número, una fecha y algo que hacer hasta entonces.',1]]]],n:'De nuestra experiencia, no de un estudio.'},
 {e:'LA LISTA',h:'Enséñasela|*con él delante*',v:[['cap',{f:'h-vuelta-2.png',W:1579,r:[0,0,1579,1275],w:900}]],n:'Herramienta gratis de Clutch.|Paciente inventado.'}],
 fin:{fondo:{f:'h-vuelta-2.png',W:1579,r:[0,0,1579,1275],w:920},pal:'VUELTA',p:'Te enviamos *gratis* la lista de criterios para decidir si vuelve o espera.'},
 pie:`«El sábado juego, ¿no?». No le duele, el míster le ve bien y tú tienes que decirle que no.

Si le contestas «yo esperaría», es tu opinión contra sus ganas. Dale otra cosa: lo que ya tiene, lo que le falta con un número y el día que lo volvéis a mirar.

¿Cómo se lo dices tú?

Síguenos y comenta VUELTA. Te enviamos gratis la lista de criterios.`+TAGS,resp:'Aquí la tienes: https://clutch-herramientas.vercel.app/vuelta. Márcala con el paciente delante y se ve qué le falta. ¿Qué lesión tiene el tuyo?'},

{id:'0118',carpeta:'2027-01-18-cambiar-da-pereza',slug:'clutch-cambio',titulo:'Dejar el Excel da pereza. Son cuatro pasos.',
 dias:[
 {e:'ANTES DE EMPEZAR',h:'No te lo lleves|*todo*',v:[['lista',{f:['+Pacientes que vienen *ahora*','+Su último dolor y sus tests','+Fecha de la lesión y fase','-Los que se fueron *hace dos años*','-Columnas que nadie rellena','-Colores que solo entiendes tú'],gap:34}]],n:'Guarda el Excel viejo.|No lo borres.'},
 {e:'EL CAMBIO',h:'Cuatro pasos,|*en este orden*',v:[['html',[['Limpia una hoja','Una fila por paciente y el dolor en número.'],['Elige a tres pacientes','No a los veinte. A los tres que más ves.'],['Una semana con los dos','Excel y ficha a la vez. Solo una.'],['Pasa al resto','Y desde ese día, el Excel solo se consulta.']].map((x,i)=>`<div class="card paso" style="padding:28px 36px"><i class="a" style="font-size:76px;width:64px">${i+1}</i><div><h3 style="font-size:41px">${x[0]}</h3><p style="font-size:32px;margin-top:8px">${x[1]}</p></div></div>`).join('')]],n:'Propuesta nuestra.'},
 {e:'EL ERROR',h:'Lo que hace que|*vuelvas al Excel*',v:[['tarjeta',{h:'*Quererlo pasar todo un domingo*',p:'Te cansas en el paciente número ocho y el lunes abres lo de siempre.',hot:1}],['tarjeta',{h:'Usar los dos durante meses',p:'Al final no sabes cuál está bien. Pon fecha para dejar uno.'}]],n:'De nuestra experiencia, no de un estudio.'},
 {e:'EN CLUTCH',h:'De una fila|*a una ficha*',p:'Subes tu lista en Excel o CSV y cada paciente tiene la suya, con su dolor, su carga y sus tests.',v:[['cap',{f:'app-ficha.png',W:1200,r:[0,0,1200,345],w:940}]],n:'Pantalla real de la app,|con datos de ejemplo.'}],
 fin:{fondo:{f:'app-ficha.png',W:1200,r:[0,0,1200,345],w:940},pal:'ACCESO',p:ACP},
 pie:`Sabes que el Excel se te ha quedado pequeño. Y también sabes la pereza que da cambiar.

No lo pases todo un domingo. Empieza con tres pacientes, una semana, y luego el resto.

Cuatro pasos y qué dejar atrás, en el carrusel. Guárdalo para el día que te animes.

¿Qué es lo que más te frena?

Síguenos y comenta ACCESO: 30 días gratis para probar Clutch.`+TAGS,resp:ACC},

{id:'0122',carpeta:'2027-01-22-cuatro-ventanas',slug:'clutch-lunes',titulo:'Lunes, 8:55. Cuatro ventanas abiertas y él ya está en la sala.',
 dias:[
 {e:'LO QUE BUSCAS',h:'Cada cosa,|*en un sitio*',v:[['html',`<div style="display:grid;grid-template-columns:1fr 1fr;gap:26px">${[['#1F7244','Excel','Su último test'],['#2AA04A','WhatsApp','Cómo durmió ayer'],['#C2382B','PDF','Qué le toca hoy'],['#B98A3A','Libreta','Si le dolió el viernes']].map(x=>`<div class="card" style="padding:0;overflow:hidden"><div style="background:${x[0]};padding:20px 30px;font:36px/1 IS;display:flex;justify-content:space-between"><span>${x[1]}</span><span>×</span></div><div style="padding:44px 30px 52px;font:400 44px/1.15 ID">${x[2]}</div></div>`).join('')}</div>`]],n:'¿Cuántas tienes tú abiertas ahora?'},
 {e:'ANTES DE QUE ENTRE',h:'Solo necesitas|*tres respuestas*',v:[['pasos',[['¿Cómo está desde el último día?','Dolor y sueño, en número.'],['¿Qué hizo de lo que le mandaste?','Todo, la mitad o nada.'],['¿Qué toca hoy?','Y qué cambia si la primera respuesta es mala.']]]],n:'Propuesta nuestra.'},
 {e:'CÓMO DEJARLO',h:'El viernes,|*una línea por paciente*',z:84,v:[['html',`<div class="card hot" style="font:37px/1.5 JB;padding:44px"><div style="color:#FF6049;margin-bottom:18px">Marta · rodilla · semana 9</div>Dolor 3, estable.<br>Hizo 2 de 3 sesiones.<br>Lunes: subir prensa a 45 kg.<br><span style="color:#8d8d8d">Si llega con 5 o más, mantener.</span></div>`],['tarjeta',{h:'Un minuto por paciente',p:'El lunes no tienes que acordarte de nada.'}]],n:'Ejemplo inventado.'},
 {e:'CON CLUTCH',h:'Abres su ficha.|*Está todo.*',p:'Dolor, carga, tests y la sesión de hoy, en la misma pantalla.',v:[['cap',{f:'app-ficha.png',W:1200,r:[0,0,1200,345],w:940}]],n:'Pantalla real de la app,|con datos de ejemplo.'}],
 fin:{fondo:{f:'h-test-2.png',W:1579,r:[0,0,1579,1590],w:760},pal:'TEST',p:'Te enviamos *gratis* diez preguntas para ver qué falla en tu seguimiento.'},
 pie:`Lunes, 8:55. El Excel, el WhatsApp, un PDF y la libreta. Y tu paciente ya está en la sala.

Antes de que entre solo necesitas tres respuestas: cómo está, qué hizo y qué toca hoy.

Déjalas escritas el viernes. Un minuto por paciente y el lunes empiezas de otra manera.

¿Cuántas ventanas abres tú?

Síguenos y comenta TEST. Te enviamos gratis las diez preguntas.`+TAGS,resp:'Aquí lo tienes: https://clutch-herramientas.vercel.app/test. Son diez preguntas y al final te dice por dónde empezar. ¿Qué nota te ha salido?'},

{id:'0124',carpeta:'2027-01-24-ya-la-habias-escrito',slug:'clutch-plantilla',titulo:'Otra sesión desde cero. Y ya la habías escrito.',
 dias:[
 {e:'MIRA BIEN',h:'Dos pacientes.|*Casi la misma sesión.*',z:84,v:[['html',`<div class="card" style="padding:16px 40px">${fila('1.7fr 1fr 1fr','font:30px/1 JB;color:#8d8d8d;padding:26px 0')}<span></span><span>Marta</span><span>Luis</span></div>${[['Puente de glúteo','2 × 12','2 × 12'],['Prensa a una pierna','4 × 8','4 × 8'],['Peso','*40 kg*','*65 kg*'],['Sentadilla al cajón','3 × 8','3 × 8'],['Tope de dolor','*3*','*2*'],['Elevación de talón','3 × 12','3 × 12']].map(r=>`${fila('1.7fr 1fr 1fr','border-top:2px solid #2c2c2c;padding:27px 0;font-size:37px')}${r.map((x,j)=>`<span style="${j&&x[0]=='*'?'font:400 44px/1 ID;color:#FF6049':j?'color:#bdbdbd':'font-family:IS'}">${x.replace(/\*/g,'')}</span>`).join('')}</div>`).join('')}</div>`]],n:'En naranja, lo único que cambia.|Pacientes y sesiones inventados.'},
 {e:'SEPÁRALO',h:'Qué se guarda|*y qué se piensa*',v:[['dos',[['Se guarda','Ejercicios, orden, series, descansos y el vídeo de cada uno.'],['*Se piensa*','Peso, tope de dolor y qué quitas si hoy llega mal.',1]]]],n:'Tu criterio está en la segunda.|Dedícale ahí el tiempo.'},
 {e:'QUÉ HACER',h:'Empieza|*por cinco*',v:[['pasos',[['Mira tus últimas veinte sesiones','Verás que hay cuatro o cinco que se repiten.'],['Guárdalas sin peso ni nombre','*Rodilla, fuerza, fase 2.* Con eso la encuentras.'],['Copia, cambia y envía','Solo tocas lo que va en naranja.']]]],n:'Propuesta nuestra.'},
 {e:'EN CLUTCH',h:'La eliges|*y la ajustas*',p:'Guardas tus sesiones como plantilla, con ejercicios de la biblioteca o tuyos.',v:[['cap',{f:'app-sesion.png',W:1100,r:[0,0,1100,500],w:940}]],n:'Pantalla real de la app,|con datos de ejemplo.'}],
 fin:{fondo:{f:'h-sesion-2.png',W:1579,r:[0,0,1579,1790],w:720},pal:'SESION',p:'Te enviamos *gratis* la herramienta para dejar una sesión escrita en dos minutos.'},
 pie:`Estás escribiendo una sesión desde cero. Y hace tres semanas escribiste casi la misma.

Entre dos pacientes parecidos cambian el peso, el tope de dolor y poco más. Ahí está tu criterio. Lo demás se guarda una vez.

Mira tus últimas veinte sesiones. ¿Cuántas eran distintas de verdad?

Síguenos y comenta SESION. Te enviamos gratis la herramienta.`+TAGS,resp:'Aquí la tienes: https://clutch-herramientas.vercel.app/sesion. Eliges los ejercicios y te deja el mensaje listo para mandar. ¿Qué sesión repites más?'},

{id:'0126',carpeta:'2027-01-26-a-quien-miras',slug:'clutch-avisos',titulo:'Tienes veinte pacientes y diez minutos. ¿A quién miras?',
 dias:[
 {e:'AVISO 1',h:'Le duele más|*que su normal*',p:'Un 4 no dice nada si siempre está en 4. Mira a quien ha subido.',v:[['html',`<div class="card" style="padding:40px">${[['Marta',[4,4,4,4],0],['Luis',[1,1,2,4],1]].map(r=>`<div style="display:flex;align-items:center;justify-content:space-between;padding:26px 0"><span style="font:400 50px/1 ID;width:170px">${r[0]}</span><span style="display:flex;gap:18px;align-items:flex-end;height:210px">${r[1].map((n,i)=>`<span style="width:112px;height:${n*42+34}px;border-radius:14px;background:${r[2]&&i==3?'linear-gradient(#FF3734,#FF8F4C)':'#3a3d44'};font:34px/1 JB;text-align:center;padding-top:14px">${n}</span>`).join('')}</span></div>`).join('<div style="border-top:2px solid #2c2c2c"></div>')}</div>`]],n:'Dolor de los últimos cuatro días.|Los dos están hoy en 4. Llama a Luis.'},
 {e:'AVISO 2',h:'Esta semana|*ha hecho mucho más*',z:86,p:'No por el número, sino por el salto.',v:[['cap',{f:'app-carga.png',W:1209,r:[0,0,1209,539],w:920}],['tarjeta',{h:'*De 582 a 931 en una semana*',p:'Pregúntale qué pasó y cómo está antes de tocar la siguiente sesión.',hot:1}]],n:'Pantalla real de la app, con datos de ejemplo.'},
 {e:'AVISO 3',h:'Lleva días|*callado*',v:[['chat',[['yo','¿Pudiste hacer la sesión del lunes?'],['yo','¿Cómo va la rodilla?']]],['tarjeta',{h:'*El silencio también es un dato*',p:'Dos días sin contestar: escríbele. Una semana: llámale.',hot:1}]],n:'Los plazos son propuesta nuestra.'},
 {e:'EN CLUTCH',h:'Los tres avisos,|*en la primera pantalla*',z:82,p:'Empiezas por ellos. A los demás los ves en su cita.',v:[['cap',{f:'app-atencion.png',W:1100,r:[0,0,1100,825],w:820}]],n:'Pantalla real de la app,|con datos de ejemplo.'}],
 fin:{fondo:{f:'app-atencion.png',W:1100,r:[0,0,1100,825],w:860},pal:'ACCESO',p:ACP},
 pie:`Tienes veinte pacientes y diez minutos antes de empezar. ¿A quién miras?

No a todos. A quien le duele más que de costumbre, a quien ha hecho mucho más esta semana y a quien lleva días sin contestar.

El resto puede esperar a su cita.

¿Tú a quién abres primero?

Síguenos y comenta ACCESO: 30 días gratis para probar Clutch.`+TAGS,resp:ACC},

{id:'0128',carpeta:'2027-01-28-y-no-lo-sabe',slug:'clutch-evolucion',titulo:'Ha bajado de un 7 a un 3. Y no lo sabe.',
 dias:[
 {e:'POR QUÉ',h:'Él compara|*con ayer*',v:[['dos',[['Él mira','Ayer un 3. Hoy un 3. *«Sigo igual.»*'],['*Tú miras*','En noviembre un 7. Hoy un 3. *«Vas por la mitad.»*',1]]]],n:'Los dos tenéis razón.|Solo que él no tiene el dato.'},
 {e:'ENSÉÑASELO',h:'Una gráfica|*y te callas*',v:[['cap',{f:'h-dolor-2.png',W:1579,r:[0,0,1579,1290],w:860}]],n:'Herramienta gratis de Clutch.|Datos de ejemplo.'},
 {e:'EN CONSULTA',h:'Un minuto,|*cada tres semanas*',v:[['pasos',[['Que lo adivine','«¿Cuánto dirías que te dolía el primer día?»'],['Gírale la pantalla','Primero el principio. Luego el día de hoy.'],['Una cosa que ya hace','«En noviembre no bajabas escaleras. Ayer bajaste cuatro pisos.»']]]],n:'Propuesta nuestra. Si la gráfica no baja,|enséñasela igual y decidid qué cambia.'},
 {e:'EN SU FICHA',h:'Ya está hecha|*cuando la necesitas*',z:86,p:'Cada vez que registra su dolor, la gráfica de Clutch se actualiza.',v:[['cap',{f:'app-evolucion.png',W:1211,r:[0,0,1080,598],w:920}]],n:'Pantalla real de la app,|con datos de ejemplo.'}],
 fin:{fondo:{f:'h-dolor-2.png',W:1579,r:[0,0,1579,1290],w:760},pal:'DOLOR',p:'Te enviamos *gratis* la herramienta para hacerle la gráfica en dos minutos.'},
 pie:`Llegó con un 7. Hoy está en un 3. Y te dice que sigue igual.

No te miente. Compara con ayer, y ayer también era un 3. Nadie le ha enseñado de dónde viene.

Cada tres semanas, un minuto: que adivine cuánto le dolía el primer día y le giras la pantalla.

¿Se lo enseñas a los tuyos?

Síguenos y comenta DOLOR. Te enviamos gratis la herramienta.`+TAGS,resp:'Aquí la tienes: https://clutch-herramientas.vercel.app/dolor. Pon su dolor de cada semana y te hace la gráfica. ¿Con qué paciente la vas a probar?'},

{id:'0130',carpeta:'2027-01-30-manana-tienes-fiebre',slug:'clutch-relevo',titulo:'Mañana tienes fiebre. ¿Quién sigue con él?',
 dias:[
 {e:'TU COMPAÑERO',h:'Abre su ficha|*y encuentra esto*',v:[['html',`<div style="background:#FBF7EC;color:#33475b;border-radius:14px;padding:56px 54px;font:400 52px/1.5 ID;transform:rotate(-1.5deg)">Rodilla. Va bien.<br>Seguir igual.<br><span style="color:#D5301F">Ojo con lo del otro día.</span></div>`],['tarjeta',{h:'¿Igual que qué? ¿Qué otro día?',p:'Lo que falta está en tu cabeza. Y tú estás en la cama.'}]],n:'Nota inventada.|Aunque seguro que has leído alguna.'},
 {e:'LA NOTA DE RELEVO',h:'Cinco líneas|*y puede seguir*',v:[['lista',{f:['*Qué tiene* y en qué semana va','*Cómo está*: dolor y último test, con fecha','*Qué toca* en la próxima sesión','*Qué no puede hacer* todavía','*Cuándo parar* y a quién avisar'],gap:42}]],n:'Propuesta nuestra.'},
 {e:'UN EJEMPLO',h:'Se escribe|*en dos minutos*',v:[['html',`<div class="card hot" style="padding:20px 44px">${[['Qué tiene','Cruzado, rodilla derecha. Semana 14.'],['Cómo está','Dolor 2. Cuádriceps al 78 % (12 ene).'],['Qué toca','Prensa 4 × 8 con 60 kg y bici.'],['Qué no','Saltos a una pierna y giros.'],['Cuándo parar','Dolor de 4 o rodilla hinchada.']].map((x,i)=>`<div style="padding:25px 0;${i?'border-top:2px solid #2c2c2c':''}"><div style="font:27px/1 JB;color:#FF6049;margin-bottom:12px">${x[0]}</div><div style="font:38px/1.25 IS">${x[1]}</div></div>`).join('')}</div>`]],n:'Paciente inventado.|Los límites los pones tú.'},
 {e:'SIN ESCRIBIRLA',h:'Lo que ya apuntas,|*en un informe*',z:86,p:'En Clutch eliges las gráficas, añades tu comentario y sale el informe.',v:[['cap',{f:'app-informe.png',W:744,r:[0,0,744,468],w:860}]],n:'Pantalla real de la app.'}],
 fin:{fondo:{f:'h-informe-2.png',W:1579,r:[36,215,1500,1580],w:760},pal:'INFORME',p:'Te enviamos *gratis* la plantilla: rellenas y tienes el informe en una página.'},
 pie:`Mañana tienes fiebre. Tu compañero abre la ficha de tu paciente y pone: «Va bien. Seguir igual».

¿Igual que qué?

Cinco líneas y puede seguir sin llamarte: qué tiene, cómo está, qué toca, qué no puede hacer todavía y cuándo parar.

¿Si faltas tú, quién sabe cómo van los tuyos?

Síguenos y comenta INFORME. Te enviamos gratis la plantilla.`+TAGS,resp:'Aquí la tienes: https://clutch-herramientas.vercel.app/informe. La rellenas y la guardas en PDF. ¿A quién se lo mandas tú?'},
];
if(typeof module!='undefined')module.exports=CARRUSELES;
