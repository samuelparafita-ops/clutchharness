// Textos de los carruseles. *así* va en naranja en los titulares y en negrita en el texto; | es salto de línea.
const CARRUSELES=[
{id:'1227',carpeta:'2026-12-27-dos-semanas-parado',slug:'clutch-parado',titulo:'Dos semanas parado. Levanta lo mismo.',
 dias:[
 {e:'LO QUE NO SE VE',h:'Lo sube igual.|*Lo frena peor.*',v:[['escena',[{t:2.6,r:[290,835,560,785],p:'Al subir, *despacio*',h:'casi igual'},{t:3.55,r:[290,835,560,785],p:'Al *frenar* la carga',h:'−15 %',hot:1}]]],n:'Fuerza de rodilla en 13 velocistas.|PMC10328257, 2023.'},
 {e:'EL ESTUDIO',h:'¿Cuánto pierde|*en dos semanas?*',z:84,p:'Trece velocistas pararon dos semanas. Al volver, les midieron la fuerza de la rodilla.',v:[['barras',[['Al levantar *despacio*','−0,7 %',30],['Al levantar *rápido*','−5,9 %',230],['Al *frenar* la carga','−15,0 %',560,1]]]],n:'Media de cuádriceps e isquios.|PMC10328257, 2023. Sin grupo de control.'},
 {e:'POR QUÉ IMPORTA',h:'En la barra|*no lo notas.*',p:'Le pones su peso de siempre, lo sube y parece que está igual. Pero frenar es justo lo que hace cuando:',v:[['foto',{f:'_prensa/mancuernas-ah.png',l:['*Aterriza* de un salto','*Cambia* de dirección','*Baja* una cuesta corriendo','Hace un *nórdico*: ahí perdieron entre un 8 y un 10 %']}]],n:'El estudio midió fuerza, no lesiones.'},
 {e:'QUÉ HACER',h:'Su primera semana,|*en tres pasos*',z:84,v:[['pasos',[['Una serie antes de poner el peso','Cinco repeticiones y una pregunta: *¿cuántas más podías hacer?*'],['La bajada, poco a poco','Menos series de nórdico y de bajadas lentas que antes de parar. Sube cada semana.'],['Al día siguiente, pregunta','*¿Te duele? ¿Cuánto, del 0 al 10?* Eso decide la segunda sesión.']]]],n:'Propuesta nuestra para gente sin lesión.|Adáptala a tu paciente.'},
 {e:'LA HERRAMIENTA',h:'De una serie,|*su peso de hoy*',p:'Hizo 5 repeticiones con 60 kg y le quedaban 2. Para empezar suave, esto es lo que le toca:',v:[['cap',{f:'h-rm-2.png',W:1579,r:[0,0,1579,1165]}]],n:'Calculadora gratis de Clutch.|Datos de ejemplo.'}],
 fin:{pal:'FUERZA',p:'Te enviamos *gratis* la calculadora para saber con cuánto peso empieza tu paciente.'},
 pie:`Tu paciente se va dos semanas. Vuelve, le pones su peso de siempre y lo levanta. ¿Está igual?

En un estudio con 13 velocistas, después de dos semanas sin entrenar la fuerza al levantar despacio casi no cambió. La fuerza al frenar bajó un 15 %.

Es lo que usa para aterrizar, cambiar de dirección o hacer un nórdico. Y en la barra no lo notas.

Guárdate los tres pasos de la primera semana para cuando vuelva de Navidad.

¿Eres fisio, readaptador o preparador? Síguenos y comenta FUERZA. Te enviamos gratis la calculadora para saber con cuánto peso empieza.

En el vídeo, Jayson Tatum (@celtics). El estudio no es sobre él.

Fuente: estudio en velocistas entrenados, 2023 (PMC10328257). Es pequeño y no tiene grupo de control.

#fisioterapia #readaptacion #preparacionfisica #fuerza #isquios`,
 resp:'Aquí la tienes: https://clutch-herramientas.vercel.app/rm. Pon una serie que haya hecho y te dice el peso de la siguiente. ¿Quién vuelve primero después de Navidad?',
 fuentes:['[Dos semanas de parón en velocistas entrenados](https://pmc.ncbi.nlm.nih.gov/articles/PMC10328257/): 13 hombres; concéntrica a 60°/s −0,7 %, a 300°/s −5,9 %, excéntrica −15,0 %; nórdico −7,9 % y −9,9 %. Sin grupo de control.','[En 20 hombres que entrenaban fuerza](https://www.pubmed.gov/28328712/), la fuerza en prensa tampoco bajó tras dos semanas.'],
 notas:['No escribir que el parón lesiona: el estudio solo midió fuerza.']},
{id:'1229',carpeta:'2026-12-29-un-punto-menos',slug:'clutch-dolor',titulo:'Ayer, un 6. Hoy, un 5. ¿Ha mejorado?',
 dias:[
 {e:'LA RESPUESTA',h:'Con un punto,|*aún no lo sabes.*',p:'El cambio que de verdad notan los pacientes es mayor. En la escala de 0 a 10:',v:[['banda',{f:'_fotos/nadal-prensa.jpg',alto:500,y:20,c:'Foto: Vale Alemanno · CC BY 2.0'}],['dos',[['*2 puntos*','menos de dolor'],['*o un 30 %*','menos que al empezar']]]],n:'Farrar et al., 2001. 2.724 pacientes con|dolor crónico, no lesión deportiva.'},
 {e:'EN LA CONSULTA',h:'Tres pacientes,|*tres lecturas*',v:[['lista',{f:['-De *6 a 5*. Un 17 % menos. Espera a tener más datos.','+De *6 a 4*. Dos puntos y un 33 %. Va mejor.','De *8 a 6*. Dos puntos, pero un 25 %. Va por buen camino.'],gap:44}],['tarjeta',{h:'No mires dos días. *Mira la línea.*',p:'Una mala noche mueve un punto. Cuatro semanas seguidas, no.'}]],n:'Ejemplos inventados.'},
 {e:'QUÉ HACER',h:'Pregunta siempre|*lo mismo*',v:[['pasos',[['El mismo momento','Al entrenar, al levantarse o al día siguiente. Elige uno y no lo cambies.'],['Las mismas palabras','*«Del 0 al 10, ¿cuánto te ha dolido hoy al entrenar?»*'],['Y qué pasó esa semana','Dos partidos en cuatro días explican una subida mejor que tu memoria.']]]],n:'Propuesta nuestra.'},
 {e:'LA HERRAMIENTA',h:'Y te dice si|*va mejor de verdad*',v:[['cap',{f:'h-dolor-2.png',W:1579,r:[0,0,1579,1290]}]],n:'Herramienta gratis de Clutch.|Datos de ejemplo.'}],
 fin:{pal:'DOLOR',fondo:{f:'h-dolor-2.png',W:1579,r:[0,0,1579,1000]},p:'Te enviamos *gratis* la herramienta para ver si tu paciente mejora de verdad.'},
 pie:`Ayer te dijo un 6. Hoy, un 5. ¿Ha mejorado?

Con un solo punto aún no lo sabes. En un estudio con 2.724 personas con dolor crónico, el cambio que notaban como mejora era de unos 2 puntos, o de un 30 %.

Por eso importa preguntar siempre lo mismo, en el mismo momento, y mirar la línea de varias semanas y no la diferencia entre dos días.

¿Tú en qué momento preguntas por el dolor: al entrenar o al día siguiente?

Síguenos y comenta DOLOR. Te enviamos gratis la herramienta para ver si tu paciente mejora de verdad.

En las fotos, Rafa Nadal. Ni el ejemplo ni el estudio son sobre él.

Fotos: Doha Stadium Plus Qatar (Vinod Divakaran) y Vale Alemanno, CC BY 2.0, recortadas.
Fuente: Farrar et al., 2001.

#fisioterapia #readaptacion #dolor #preparacionfisica`,
 resp:'Aquí la tienes: https://clutch-herramientas.vercel.app/dolor. Pon el dolor de cada semana y te dice si el cambio es de verdad. ¿Con qué lesión la vas a probar?',
 fuentes:['Fotos: [Nadal en Doha](https://www.flickr.com/photos/66463488@N06/12054449295), Doha Stadium Plus Qatar / Vinod Divakaran, y [Nadal en Roma](https://www.flickr.com/photos/thevhale/14309864633), Vale Alemanno. Las dos, [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/deed.es).','[Farrar et al., 2001](https://pubmed.ncbi.nlm.nih.gov/11690728/): 10 ensayos, 2.724 personas con dolor crónico. Unos 2 puntos o un 30 %.'],
 notas:['Es dolor crónico, no lesión deportiva: no quitar la nota de la diapositiva 2.']},
{id:'1231',carpeta:'2026-12-31-informe-medico',slug:'clutch-informe',titulo:'El médico abre tu informe. ¿Qué lee primero?',
 dias:[
 {e:'EL PROBLEMA',h:'Este informe|*cuesta leerlo.*',v:[['html','<div class="card" style="font-size:36px;line-height:1.45;color:#a9a9a9">«Paciente que acude a nuestro centro tras intervención de LCA, con buena evolución general. Se ha trabajado movilidad, fuerza y control motor. Refiere mejoría. Se continuará con el plan previsto según tolerancia…»</div>'],['lista',{f:['-¿Cuánto es «buena evolución»?','-¿Qué le falta?','-¿Qué necesitas que te conteste?'],gap:20}]],n:'Ejemplo inventado.'},
 {e:'EL ORDEN',h:'Cinco líneas.|*En este orden.*',v:[['html','<div class="card" style="display:flex;flex-direction:column;gap:32px;padding:46px 44px">'+[['Quién y qué','LCA derecho, 24 semanas'],['Cómo está','Dolor al entrenar: de 6 a 1'],['Los números','Cuádriceps, 86 % de la otra pierna'],['Qué le falta','Pasar del 90 % y entrenar con contacto'],['Tu pregunta','¿Ves algún motivo para esperar?']].map((x,i)=>`<div style="display:flex;gap:28px;align-items:center"><span class="a" style="font:70px/1 ID;width:52px;flex:none">${i+1}</span><div><h3 style="font-size:40px">${x[0]}</h3><p style="font-size:33px;color:#cfcfcf;margin-top:6px">${x[1]}</p></div></div>`).join('')+'</div>']],n:'Propuesta nuestra, con un ejemplo inventado.'},
 {e:'LA CLAVE',h:'Acaba con|*una pregunta.*',p:'Si no preguntas nada, lo normal es que no te conteste nadie.',v:[['dos',[['Así no','«Quedo a su disposición para cualquier duda.»'],['*Así sí*','«¿Ves algún motivo para no empezar con contacto cuando llegue al 90 %?»',1]]],['tarjeta',{h:'Que se pueda contestar con un sí o un no.',p:'Y que ocupe una línea.'}]],n:'Propuesta nuestra.'},
 {e:'LA HERRAMIENTA',h:'Una página,|*ya ordenada*',v:[['cap',{f:'h-informe-2.png',W:1579,r:[36,215,1500,1580],w:760}]],n:'Herramienta gratis de Clutch.|Datos de ejemplo.'}],
 fin:{pal:'INFORME',p:'Te enviamos *gratis* la plantilla: rellenas los datos y sale el informe en PDF.'},
 pie:`El médico abre tu informe entre un paciente y otro. ¿Qué es lo primero que lee?

Si empieza con tres párrafos de historia, puede que no llegue a lo importante. Nosotros lo ordenamos así:

1. Quién es y qué tiene.
2. Cómo está hoy.
3. Los números.
4. Qué le falta.
5. Tu pregunta.

Lo último es lo que más se olvida: si no preguntas nada, lo normal es que no te conteste nadie.

Síguenos y comenta INFORME. Te enviamos gratis la plantilla.

#fisioterapia #readaptacion #LCA #preparacionfisica`,
 resp:'Aquí la tienes: https://clutch-herramientas.vercel.app/informe. Rellenas los datos y lo guardas en PDF. ¿A quién se lo vas a mandar primero?',
 notas:['No usa estudios: la estructura es propuesta nuestra y así lo dice.']},
// Las diapositivas 2 a 5 son las de piezas/2026-12-25-esta-listo-para-volver; aquí solo salen la portada y la 6
{id:'0102',carpeta:'2027-01-02-le-dejas-jugar',slug:'clutch-vuelta',n:6,titulo:'¿Le dejas volver a jugar?',dias:[],
 fin:{pal:'VUELTA',fondo:{f:'h-vuelta-1.png',W:916,r:[0,0,916,570]},p:'Te enviamos *gratis* la herramienta para saber qué le falta a tu paciente.'},
 pie:`Cruzado. 6,7 meses desde la operación. Corre, salta y no le duele. ¿Le dejas volver a jugar?

En nuestro ejemplo cumple 8 de 14 criterios. Le faltan cinco y hay uno que nadie ha medido.

Dos de ellos pesan más, porque un estudio los relacionó con volver a lesionarse: la fuerza de cuádriceps comparada con la otra pierna y esperar a los 9 meses.

Lo hemos metido todo en una herramienta gratis: 8 lesiones, 83 criterios y qué respalda cada uno. No da el alta. Eso lo decides tú, con todo delante.

¿Eres fisio o entrenador? Síguenos y comenta VUELTA. Te la enviamos.

En la portada, Zlatan Ibrahimovic. El caso del cruzado es un ejemplo, no el suyo.

Foto: Doha Stadium Plus Qatar (Vinod Divakaran), CC BY 2.0, recortada.
Anatomía: BodyParts3D, © The Database Center for Life Science (CC BY 4.0).

#fisioterapia #readaptaciondeportiva #preparacionfisica #cruzado #LCA`,
 resp:'Aquí la tienes: https://clutch-herramientas.vercel.app/vuelta. Viene con un ejemplo de cruzado; cámbialo por tu paciente. ¿Qué lesión estás llevando ahora?',
 fuentes:['Foto: [Ibrahimovic en Doha](https://www.flickr.com/photos/dohastadiumplusqatar/11669637836), Doha Stadium Plus Qatar / Vinod Divakaran, [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/deed.es).','Las del original: [Grindem et al., 2016](https://pmc.ncbi.nlm.nih.gov/articles/PMC4912389).']},
{id:'0104',carpeta:'2027-01-04-minutos-por-esfuerzo',slug:'clutch-carga',titulo:'Corrió 30 minutos los dos días. ¿Cargó lo mismo?',
 dias:[
 {e:'LA CUENTA',h:'Mismos minutos.|*Casi el triple de carga.*',z:80,p:'Multiplica los minutos por lo duro que le pareció, del 0 al 10.',v:[['banda',{f:'_fotos/ribery.jpg',y:12,c:'Foto: Doha Stadium Plus Qatar · CC BY 2.0'}],['barras',[['*Lunes:* 30 min × esfuerzo 3','90',190],['*Jueves:* 30 min × esfuerzo 8','240',507,1]]]],n:'Se llama sRPE. Datos de ejemplo.'},
 {e:'EL ERROR',h:'Tu día suave|*quizá no lo es.*',p:'Una revisión con metaanálisis de 27 estudios comparó lo que planea el entrenador con lo que nota el deportista.',v:[['dos',[['Días duros','Sin diferencia clara'],['*Días suaves*','Le cuestan *más* de lo que tú habías planeado',1]]],['tarjeta',{h:'Lo que has escrito es tu plan.',p:'Lo que nota él es su carga. Hay que preguntárselo.'}]],n:'PMC8897524. La diferencia fue pequeña.'},
 {e:'QUÉ HACER',h:'Diez segundos|*por sesión*',v:[['pasos',[['Al acabar, una pregunta','*«Del 0 al 10, ¿cómo de dura ha sido la sesión entera?»*'],['Multiplica por los minutos','40 minutos y un 6 son 240. Vale para carrera, fuerza o campo.'],['Suma la semana','Y compárala con las cuatro anteriores, no con la de otro paciente.']]]],n:'La suma sale en unidades sin nombre.|Sirve para comparar al paciente consigo mismo.'},
 {e:'EN TU DÍA A DÍA',h:'En Clutch,|*la suma sale sola*',p:'Tu paciente responde desde un enlace. Tú ves cada semana al lado de la anterior, y la que se dispara *salta a la vista*.',v:[['cap',{f:'app-carga.png',W:1209,r:[0,0,1209,539]}]],n:'Pantalla real de la app,|con datos de ejemplo.'}],
 fin:{fondo:{f:'app-carga.png',W:1209,r:[0,0,1209,539]},pal:'ACCESO',p:'Te damos *30 días gratis* de Clutch para que lo pruebes con tus pacientes.'},
 pie:`El lunes corrió 30 minutos. El jueves, otros 30. ¿Cargó lo mismo?

Si el lunes le pareció un 3 y el jueves un 8, no: son 90 y 240. Es multiplicar los minutos por lo duro que le ha parecido la sesión, del 0 al 10.

Y ojo con los días suaves. En una revisión de 27 estudios, a los deportistas les costaban algo más de lo que su entrenador había planeado.

Pregúntaselo al acabar. Son diez segundos y te cambia la semana siguiente.

Síguenos y comenta ACCESO. Te damos 30 días gratis de Clutch.

Fuente: PMC8897524.

En la foto, Franck Ribéry. Lo que contamos no es sobre él.
Foto: Doha Stadium Plus Qatar (Mohan), CC BY 2.0, recortada.

#preparacionfisica #readaptacion #fisioterapia #cargadeentrenamiento`,
 resp:'Aquí puedes pedir tus 30 días gratis: https://clutch-acceso.vercel.app. ¿Cuántos pacientes llevas ahora?',
 fuentes:['Foto: [Franck Ribéry](https://www.flickr.com/photos/66463488@N06/8424525240/), Doha Stadium Plus Qatar (Mohan), [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/deed.es).','[Carga planeada y percibida, revisión con metaanálisis](https://pmc.ncbi.nlm.nih.gov/articles/PMC8897524): 27 estudios; diferencia solo en las sesiones suaves (esfuerzo −0,44; carga −0,54; p = 0,04).'],
 notas:['No se publica la fórmula de la ratio de carga: está pendiente de decidir. Minutos por esfuerzo sí es público y la app lo llama sRPE.']},
{id:'0106',carpeta:'2027-01-06-podia-una-mas',slug:'clutch-rir',titulo:'«No puedo más». Podía una más.',
 dias:[
 {e:'EL DATO',h:'Casi todos se|*quedan cortos*',p:'Doce estudios pidieron a la gente que dijera cuántas repeticiones le quedaban. De media, podían:',v:[['banda',{f:'_fotos/nadal-puno.jpg',alto:380,y:15,c:'Foto: Doha Stadium Plus Qatar · CC BY 2.0'}],['dato',{n:'1 más',t:'de las que decían.',z:190}]],n:'Halperin et al., 2022. 414 personas.|Media de 0,95, con mucha diferencia entre ellas.'},
 {e:'CUÁNDO FIARTE',h:'Acierta más|*si se lo pones fácil*',z:84,v:[['lista',{h:'Se equivoca menos con:',f:['+Series de *12 repeticiones o menos*','+*Más peso*','+La pregunta *cerca del final* de la serie'],gap:32}],['lista',{h:'No cambia mucho:',f:['Que lleve años entrenando','Que sea de brazos o de piernas'],gap:24}]],n:'Halperin et al., 2022.'},
 {e:'GUÁRDATE ESTO',h:'De «me quedan 2»|*al esfuerzo*',v:[['html','<div class="card" style="padding:26px 44px">'+[['Ninguna','10'],['1 más','9'],['2 más','8'],['3 más','7'],['4 más','6']].map((x,i)=>`<div style="display:flex;justify-content:space-between;align-items:center;padding:23px 0;${i?'border-top:2px solid #2c2c2c':''}"><span style="font-size:42px;color:#d6d6d6">${i?'Le quedaba'+(i>1?'n':''):'No le quedaba'} <b>${x[0].toLowerCase()}</b></span><span class="${i==2?'a':''}" style="font:84px/1 ID;letter-spacing:-.04em">${x[1]}</span></div>`).join('')+'</div>'],['html','<p class="p" style="margin-top:0">Pregúntale así: <b>«¿Cuántas más podías hacer bien?»</b></p>']],n:'Escala de esfuerzo (RPE) para fuerza.'},
 {e:'LA HERRAMIENTA',h:'Con eso, sale|*su próximo peso*',v:[['cap',{f:'h-rm-1.png',W:1579,r:[0,0,1579,840]}],['cap',{f:'h-rm-2.png',W:1579,r:[0,0,1579,440]}]],n:'Calculadora gratis de Clutch.|Datos de ejemplo.'}],
 fin:{fondo:{f:'h-rm-1.png',W:1579,r:[0,0,1579,840]},pal:'FUERZA',p:'Te enviamos *gratis* la calculadora: pones una serie y sale el peso de la siguiente.'},
 pie:`«No puedo más». Y casi siempre podía una más.

En una revisión de 12 estudios con 414 personas, la gente calculaba que le quedaban menos repeticiones de las que podía hacer. De media, una menos.

Acierta más con series cortas, con más peso y si se lo preguntas cerca del final.

Guárdate la tabla de la cuarta diapositiva: pasa de «me quedan 2» al esfuerzo, y del esfuerzo al peso de la próxima sesión.

Síguenos y comenta FUERZA. Te enviamos gratis la calculadora.

Fuente: Halperin et al., 2022.

En la foto, Rafa Nadal. Lo que contamos no es sobre él.
Foto: Doha Stadium Plus Qatar (Vinod Divakaran), CC BY 2.0, recortada.

#preparacionfisica #readaptacion #fuerza #fisioterapia`,
 resp:'Aquí la tienes: https://clutch-herramientas.vercel.app/rm. Pon una serie que haya hecho y te dice el peso de la siguiente. ¿Con qué ejercicio la vas a probar?',
 fuentes:['Foto: [Rafa Nadal](https://www.flickr.com/photos/dohastadiumplusqatar/6770965857/), Doha Stadium Plus Qatar (Vinod Divakaran), [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/deed.es).','[Halperin et al., 2022](https://pubmed.ncbi.nlm.nih.gov/34542869/): 12 estudios, 414 personas; media de 0,95 repeticiones por debajo (IC 95 %, 0,17 a 1,73).'],
 notas:['No animar a llegar al fallo con una lesión: ahí manda el dolor.']},
{id:'0108',carpeta:'2027-01-08-ocho-ejercicios',slug:'clutch-casa',titulo:'Le mandas 8 ejercicios. ¿Cuántos hace?',
 dias:[
 {e:'EL ESTUDIO',h:'Con dos,|*los hacía mejor.*',p:'A 15 personas mayores les mandaron 2, 5 u 8 ejercicios para casa. Una semana después les pidieron que los repitieran.',v:[['dos',[['*2 ejercicios*','Mejor ejecución que el grupo de 8',1],['8 ejercicios','La peor comparación del estudio']]],['tarjeta',{h:'Y decían cumplir lo mismo.',p:'Lo que cambiaba era cómo los hacían, no lo que contaban.'}]],n:'Henry et al., 1999. Muy pequeño y con|personas de 67 a 82 años.'},
 {e:'POR QUÉ LO DEJAN',h:'No siempre|*es pereza.*',p:'Una revisión buscó qué frena a los pacientes de fisioterapia. Lo que más se repite:',v:[['lista',{f:['Le *duele más* mientras lo hace','No se ve *capaz* de hacerlo','Ya se movía *poco* antes','No tiene a *nadie que le apoye*','Ansiedad o ánimo bajo'],gap:30}]],n:'Jack et al., 2010.'},
 {e:'QUÉ HACER',h:'Esta semana,|*quítale ejercicios*',z:84,v:[['pasos',[['Deja dos o tres','Los que de verdad cambian algo. El resto, contigo en la consulta.'],['Pégalos a algo que ya hace','*Después de lavarse los dientes. Antes de la ducha.*'],['Pregunta cuál se saltó','*«¿Cuál te ha costado más?»* se contesta con más sinceridad que *«¿los has hecho?»*.']]]],n:'Propuesta nuestra.'},
 {e:'LA HERRAMIENTA',h:'Y ves qué día|*se le cae*',v:[['cap',{f:'h-adherencia-2.png',W:1579,r:[0,0,1579,1690],w:760}]],n:'Calculadora gratis de Clutch.|Datos de ejemplo.'}],
 fin:{fondo:{f:'h-adherencia-2.png',W:1579,r:[0,0,1579,1690],w:760},pal:'CASA',p:'Te enviamos *gratis* la calculadora para ver cuánto hace tu paciente en casa y qué día falla.'},
 pie:`Le mandas 8 ejercicios para casa. ¿Cuántos hace? Y sobre todo, ¿cómo los hace?

En un estudio pequeño, con 15 personas mayores, quienes tenían 2 ejercicios los hacían mejor que quienes tenían 8. Y los dos grupos decían cumplir lo mismo.

Prueba esta semana: deja dos o tres, pégalos a algo que ya haga cada día y cambia la pregunta. En vez de «¿los has hecho?», «¿cuál te ha costado más?».

¿Cuántos sueles mandar tú?

Síguenos y comenta CASA. Te enviamos gratis la calculadora.

Fuentes: Henry et al., 1999. Jack et al., 2010.

#fisioterapia #readaptacion #ejercicioterapeutico #preparacionfisica`,
 resp:'Aquí la tienes: https://clutch-herramientas.vercel.app/adherencia. Marca los días que ha cumplido y te dice cuál falla. ¿Cuántos ejercicios le habías mandado?',
 fuentes:['[Henry et al., 1999](https://search.pedro.org.au/search-results/record-detail/1880): 15 personas de 67 a 82 años; mejor ejecución con 2 que con 8; sin diferencias en lo que decían cumplir. El grupo de 5 no se diferenció de ninguno.','[Jack et al., 2010](https://pmc.ncbi.nlm.nih.gov/articles/PMC2923776): barreras con pruebas sólidas.'],
 notas:['Es un estudio muy pequeño: no quitar la nota de la diapositiva 2.']},
{id:'0110',carpeta:'2027-01-10-la-pierna-buena',slug:'clutch-simetria',titulo:'La operada, al 90 % de la buena. ¿Y la buena?',
 dias:[
 {e:'EL ESTUDIO',h:'De 40 que pasan,|*quedan la mitad.*',z:84,p:'Setenta pacientes operados del cruzado, a los 6 meses. ¿Cuántos llegaban al 90 % en fuerza y saltos?',v:[['banda',{f:'_fotos/giannis.jpg',y:12,c:'Foto: Erik Drost · CC BY 2.0'}],['barras',[['Comparados con *la otra pierna, hoy*','57 %',420],['Comparados con *la otra pierna, antes de operar*','29 %',212,1]]]],n:'Wellsandt et al., 2017.'},
 {e:'QUÉ HA PASADO',h:'La buena|*también ha bajado.*',p:'Lleva meses entrenando menos. Un ejemplo con el cuádriceps, en N·m:',v:[['html','<div class="card" style="display:flex;flex-direction:column;gap:30px;padding:42px 44px">'+[['La operada, hoy','182','#fff'],['La buena, hoy','200','#fff'],['La buena, antes','232','#FF6049']].map(x=>`<div style="display:flex;justify-content:space-between;align-items:center"><span style="font-size:40px;color:#d6d6d6">${x[0]}</span><span style="font:76px/1 ID;letter-spacing:-.04em;color:${x[2]}">${x[1]}</span></div>`).join('')+'</div>'],['dos',[['91 %','de la buena, hoy. Parece que llega.'],['*78 %*','de la buena, antes. Aún le falta.',1]]]],n:'Datos inventados.'},
 {e:'QUÉ HACER',h:'Mide la buena|*cuanto antes*',v:[['pasos',[['El primer día que puedas','Antes de operar, o en las primeras semanas. Esa medida ya no vuelve.'],['Guárdala donde la encuentres','La vas a necesitar dentro de seis meses.'],['Compara con las dos','Con la buena de hoy y con la buena de antes. *Manda la más exigente.*']]]],n:'Propuesta nuestra a partir del estudio.'},
 {e:'LA HERRAMIENTA',h:'Te avisa cuando|*la simetría engaña*',z:84,v:[['cap',{f:'h-simetria-2.png',W:1579,r:[0,0,1579,500]}],['cap',{f:'h-simetria-2.png',W:1579,r:[20,1955,1540,340]}]],n:'Calculadora gratis de Clutch.|Datos de ejemplo.'}],
 fin:{fondo:{f:'h-simetria-2.png',W:1579,r:[0,0,1579,500]},pal:'ASIMETRIA',z:140,p:'Te enviamos *gratis* la calculadora para comparar las dos piernas, hoy y antes.'},
 pie:`Su pierna operada está al 90 % de la buena. Parece que llega. ¿Y la buena, cómo está?

En un estudio con 70 pacientes operados del cruzado, el 57 % pasaba el corte del 90 % si lo comparabas con la otra pierna ese día. Con la otra pierna antes de operar, lo pasaba el 29 %.

La buena también lleva meses entrenando menos. Por eso conviene medirla cuanto antes y guardar el dato.

¿Tú la mides antes de operar?

Síguenos y comenta ASIMETRIA. Te enviamos gratis la calculadora.

Fuente: Wellsandt et al., 2017.

En la foto, Giannis Antetokounmpo. Lo que contamos no es sobre él.
Foto: Erik Drost, CC BY 2.0, recortada.

#LCA #fisioterapia #readaptacion #preparacionfisica`,
 resp:'Aquí la tienes: https://calculadora-asimetria.vercel.app. Pon los datos de las dos piernas y, si la tienes, la medida de antes. ¿A qué paciente se la vas a pasar?',
 fuentes:['Foto: [Giannis Antetokounmpo](https://www.flickr.com/photos/edrost88/51915153421), Erik Drost, [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/deed.es).','[Wellsandt et al., 2017](https://pmc.ncbi.nlm.nih.gov/articles/PMC5483854): 70 pacientes; 40 (57,1 %) llegaban al 90 % comparando con la otra pierna; 20 (28,6 %) con la medida previa.','182, 200 y 232 N·m: el ejemplo que trae la calculadora.']},
{id:'0112',carpeta:'2027-01-12-y-por-el-sueno',slug:'clutch-sueno',titulo:'Le preguntas por la rodilla. ¿Y por el sueño?',
 dias:[
 {e:'EL ESTUDIO',h:'Dormir 8 horas|*también cuenta.*',p:'Preguntaron a 112 deportistas de instituto cuánto dormían y miraron sus lesiones.',v:[['banda',{f:'_fotos/serena.jpg',y:35,c:'Foto: Doha Stadium Plus Qatar · CC BY 2.0'}],['dato',{n:'68 %',t:'menos probabilidad de haberse lesionado en quienes dormían *8 horas o más*.'}]],n:'Milewski et al., 2014. Edad media, 15 años.|Es una asociación: no prueba la causa.'},
 {e:'QUÉ PREGUNTAR',h:'Cinco preguntas.|*Medio minuto.*',p:'Cada una, del 1 al 5. El 5 siempre es lo bueno.',v:[['lista',{f:['*Sueño:* ¿cómo has dormido?','*Fatiga:* ¿cómo de fresco estás?','*Estrés:* ¿cómo llevas la semana?','*Ánimo:* ¿con qué ganas vienes?','*Músculo:* ¿tienes agujetas?'],gap:32}]],n:'Las mismas cinco que usa Clutch.'},
 {e:'QUÉ HACER',h:'¿Y si contesta|*un 2?*',v:[['pasos',[['Un día suelto: apúntalo','No cambies el plan por una mala noche.'],['Tres días seguidos: habla','*«Esta semana duermes peor. ¿Qué ha pasado?»*'],['Mide contra él mismo','Hay quien siempre marca un 3. Lo que importa es que baje de lo suyo.']]]],n:'Propuesta nuestra.'},
 {e:'EN TU DÍA A DÍA',h:'En Clutch, lo ves|*antes de que llegue*',z:84,v:[['cap',{f:'app-wellness.png',W:1207,r:[0,0,1207,976],w:900}]],n:'Pantalla real de la app,|con datos de ejemplo.'}],
 fin:{fondo:{f:'app-wellness.png',W:1207,r:[0,0,1207,976],w:900},e:'PARA MAÑANA',h:'Guárdalo y',pal:'síguenos',z:168,sin:1,p:'Aquí tienes cosas que puedes usar *con tu próximo paciente*.'},
 pie:`Le preguntas por la rodilla. ¿Y por cómo ha dormido?

En una encuesta a 112 deportistas de instituto, quienes dormían 8 horas o más tenían un 68 % menos de probabilidad de haberse lesionado. Es una asociación, no prueba que dormir poco lesione, pero da para una pregunta más.

Sueño, fatiga, estrés, ánimo y agujetas. Cinco preguntas, del 1 al 5, y tardas medio minuto.

Guárdatelo para tu próxima sesión. ¿Cuál de las cinco no preguntas nunca?

Síguenos si quieres más cosas para usar con tus pacientes.

Fuente: Milewski et al., 2014.

En la foto, Serena Williams. Lo que contamos no es sobre ella.
Foto: Doha Stadium Plus Qatar (Vinod Divakaran), CC BY 2.0, recortada.

#readaptacion #preparacionfisica #fisioterapia #wellness`,
 fuentes:['Foto: [Serena Williams](https://www.flickr.com/photos/dohastadiumplusqatar/8868500843), Doha Stadium Plus Qatar (Vinod Divakaran), [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/deed.es).','[Milewski et al., 2014](https://pubmed.ncbi.nlm.nih.gov/25028798/) y [nota de prensa con los datos](https://www.eurekalert.org/news-releases/775980): 112 deportistas, media de 15 años; 68 % menos probabilidad con 8 horas o más.'],
 notas:['Son adolescentes: no presentarlo como un dato de adultos.']},
{id:'0114',carpeta:'2027-01-14-se-le-olvida',slug:'clutch-sesion',titulo:'Se lo has explicado tres veces. Y se le olvida.',
 dias:[
 {e:'EL DATO',h:'No es que|*no te escuche.*',p:'De lo que un sanitario le cuenta a su paciente, se olvida al momento entre un:',v:[['banda',{f:'_fotos/neymar.jpg',y:20,c:'Foto: Doha Stadium Plus Qatar · CC BY 2.0'}],['dato',{n:'40 y 80 %',t:'Y de lo que recuerda, *casi la mitad está mal*.',z:176}]],n:'Kessels, 2003.'},
 {e:'QUÉ AYUDA',h:'Contado, un 14 %.|*Con dibujos, un 80 %.*',z:82,p:'Instrucciones que se recordaban bien, según cómo se dieron:',v:[['barras',[['Solo *de palabra*','14 %',92],['Con *dibujos sencillos*','+80 %',530,1]]]],n:'Estudio citado en Kessels, 2003.|No era con ejercicios de fisioterapia.'},
 {e:'QUÉ HACER',h:'Escribe|*cuatro cosas*',v:[['pasos',[['Qué','El ejercicio, con una foto o un vídeo.'],['Cuánto','*3 series de 8. Descansa un minuto.*'],['Cómo de duro','*Acaba notando que podías hacer dos más.*'],['Cuándo parar','*Si pasa de 3 sobre 10, baja el peso y escríbeme.*']]]],n:'Propuesta nuestra. El 3 es un ejemplo:|pon el límite de tu paciente.'},
 {e:'LA HERRAMIENTA',h:'Así le llega|*al móvil*',v:[['cap',{f:'h-sesion-2.png',W:1579,r:[0,0,1579,1790],w:720}]],n:'Herramienta gratis de Clutch.|Sesión de ejemplo.'}],
 fin:{fondo:{f:'h-sesion-2.png',W:1579,r:[0,0,1579,1790],w:720},pal:'SESION',p:'Te enviamos *gratis* la herramienta para dejar una sesión escrita en dos minutos.'},
 pie:`Se lo has explicado tres veces. Y el martes te pregunta cuántas series eran.

No es que no te escuche. Según una revisión, los pacientes olvidan al momento entre el 40 y el 80 % de lo que les cuenta un sanitario. Y de lo que recuerdan, casi la mitad está mal.

Escríbeselo. Qué hace, cuánto, cómo de duro y cuándo parar. Con eso ya no depende de su memoria.

¿Tú cómo se lo mandas: papel, WhatsApp o de palabra?

Síguenos y comenta SESION. Te enviamos gratis la herramienta.

Fuente: Kessels, 2003.

En la foto, Neymar. Lo que contamos no es sobre él.
Foto: Doha Stadium Plus Qatar (Vinod Divakaran), CC BY 2.0, recortada.

#fisioterapia #readaptacion #ejercicioterapeutico #preparacionfisica`,
 resp:'Aquí la tienes: https://clutch-herramientas.vercel.app/sesion. Escribes la sesión y se la mandas por WhatsApp. ¿Cómo se las pasas ahora?',
 fuentes:['Foto: [Neymar](https://www.flickr.com/photos/dohastadiumplusqatar/17145642931/), Doha Stadium Plus Qatar (Vinod Divakaran), [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/deed.es).','[Kessels, 2003](https://pmc.ncbi.nlm.nih.gov/articles/PMC539473): 40 a 80 % olvidado al momento; casi la mitad de lo recordado, incorrecto; 14 % de palabra y más del 80 % con pictogramas (Houts et al.).']},
{id:'0116',carpeta:'2027-01-16-y-tu',slug:'clutch-papeleo',titulo:'Tu último paciente se fue a las ocho. ¿Y tú?',
 dias:[
 {e:'LA CUENTA',h:'Media hora|*por paciente*',p:'Lo que no ve nadie, cada semana y por cada uno:',v:[['html','<div class="card" style="padding:22px 44px">'+[['Preparar sus sesiones','12 min'],['Mensajes de seguimiento','8 min'],['Pasar datos al Excel','6 min'],['Informes','4 min']].map((x,i)=>`<div style="display:flex;justify-content:space-between;align-items:center;padding:28px 0;${i?'border-top:2px solid #2c2c2c':''}"><span style="font-size:42px;color:#d6d6d6">${x[0]}</span><span style="font:62px/1 ID;letter-spacing:-.03em">${x[1]}</span></div>`).join('')+'</div>']],n:'Cifras de ejemplo. Pon las tuyas.'},
 {e:'AL MES',h:'Con 25 pacientes,|*esto es lo que sale*',z:82,v:[['dato',{n:'63 h',t:'al mes. Más de *siete jornadas* de ocho horas sin tratar a nadie.',z:300}]],n:'30 min × 25 pacientes, más 2 horas sueltas|a la semana. Es un ejemplo.'},
 {e:'QUÉ HACER',h:'Por dónde|*empezar a cortar*',v:[['pasos',[['Deja de escribir desde cero','Guarda tus cinco sesiones más usadas y cambia solo lo que toque.'],['Una hora para los mensajes','Todos juntos, no uno cada diez minutos.'],['Apunta en el momento','Un dato en la sesión son segundos. Por la noche, hay que acordarse.']]]],n:'Propuesta nuestra.'},
 {e:'LA HERRAMIENTA',h:'¿Y a ti, cuántas|*se te van?*',v:[['cap',{f:'h-papeleo-2.png',W:1579,r:[0,0,1579,1925],w:670}]],n:'Calculadora gratis de Clutch.|Datos de ejemplo.'}],
 fin:{fondo:{f:'h-papeleo-2.png',W:1579,r:[0,0,1579,1925],w:670},pal:'PAPELEO',p:'Te enviamos *gratis* la calculadora para saber cuántas horas se te van al mes.'},
 pie:`Tu último paciente se fue a las ocho. ¿Y tú, a qué hora acabaste?

Haz la cuenta. Doce minutos preparando sus sesiones, ocho de mensajes, seis pasando datos y cuatro de informes. Media hora por paciente y semana.

Con 25 pacientes y un par de horas sueltas, son unas 63 horas al mes. Es un ejemplo: el tuyo puede ser mejor o peor.

Empieza por una cosa: guarda tus cinco sesiones más usadas y deja de escribirlas desde cero.

Síguenos y comenta PAPELEO. Te enviamos gratis la calculadora.

#fisioterapia #clinicadefisioterapia #readaptacion #preparacionfisica`,
 resp:'Aquí la tienes: https://clutch-herramientas.vercel.app/papeleo. Pon tus minutos y te dice cuántas horas son al mes. ¿Qué es lo que más tiempo te quita?',
 fuentes:['Sin estudios. Las cifras son el ejemplo que trae la calculadora: (30 min × 25 + 2 h) × 4,33 semanas = 63 h.']},
{id:'0118',carpeta:'2027-01-18-le-duele-un-4',slug:'clutch-paras',titulo:'Le duele un 4. ¿Paras?',
 dias:[
 {e:'LA REGLA',h:'Depende de|*mañana.*',p:'Es la regla que se usa en estudios con el tendón de Aquiles. Puede seguir si se cumplen las dos:',v:[['pasos',[['Mientras entrena, 5 o menos','En la escala de 0 a 10, también justo al acabar.'],['Al día siguiente, como antes','El dolor de la mañana ha vuelto a su nivel de siempre.']]],['tarjeta',{h:'Si falla una de las dos, *baja la carga.*'}]],n:'Modelo de control del dolor.|Springer, s40814-021-00792-5.'},
 {e:'EL ESTUDIO',h:'Siguieron corriendo.|*Y mejoraron igual.*',z:82,p:'38 pacientes con dolor de Aquiles, el mismo programa. Unos siguieron corriendo y saltando con esta regla. Otros pararon 6 semanas.',v:[['banda',{f:'_fotos/federer.jpg',y:30,c:'Foto: Doha Stadium Plus Qatar · CC BY 2.0'}],['barras',[['*Siguieron:* de 57 a','85',470,1],['*Pararon:* de 57 a','91',503]]]],n:'Puntuación VISA-A a los 12 meses. Sin diferencia|significativa. Silbernagel et al., 2007.'},
 {e:'GUÁRDATE ESTO',h:'Sigue, baja|*o para*',v:[['html',[['#22C55E','Sigue','Hasta un 5 al entrenar. Mañana, como siempre.'],['#F5A524','Baja','Pasa de 5, o mañana está peor que antes.'],['#E5484D','Para y revisa','Sube semana a semana, se hincha, falla la pierna o le despierta por la noche.']].map(x=>`<div class="card" style="display:flex;gap:34px;align-items:center;padding:40px"><span style="flex:none;width:76px;height:76px;border-radius:50%;background:${x[0]};box-shadow:0 0 50px ${x[0]}66"></span><div><h3>${x[1]}</h3><p>${x[2]}</p></div></div>`).join('')]],n:'Propuesta nuestra a partir de la regla. No vale|para fracturas ni recién operados.'},
 {e:'EN TU DÍA A DÍA',h:'En Clutch, te lo|*marca al acabar*',p:'Tu paciente pone su dolor desde un enlace y tú ves si *mañana* ha vuelto a lo suyo.',v:[['cap',{f:'app-escala.png',W:980,r:[0,0,980,195]}],['cap',{f:'app-evolucion.png',W:1211,r:[0,0,1211,598],w:920}]],n:'Pantallas reales de la app,|con datos de ejemplo.'}],
 fin:{fondo:{f:'app-evolucion.png',W:1211,r:[0,0,1211,598],w:920},pal:'DOLOR',p:'Te enviamos *gratis* la herramienta para seguir su dolor semana a semana.'},
 pie:`Está entrenando y te dice que le duele un 4. ¿Paras?

Con el tendón de Aquiles hay una regla sencilla: puede seguir si no pasa de 5 mientras entrena y si a la mañana siguiente está como siempre.

En un estudio con 38 pacientes, unos siguieron corriendo y saltando con esa regla y otros pararon seis semanas. Al año habían mejorado los dos grupos, sin diferencia clara.

Guárdate el semáforo de la cuarta diapositiva. Y recuerda que no vale para todo: ni fracturas, ni recién operados.

¿Tú dónde pones el límite?

Síguenos y comenta DOLOR. Te enviamos gratis la herramienta.

Fuente: Silbernagel et al., 2007.

En la foto, Roger Federer. Lo que contamos no es sobre él.
Foto: Doha Stadium Plus Qatar (Vinod Divakaran), CC BY 2.0, recortada.

#tendinopatia #fisioterapia #readaptacion #preparacionfisica`,
 resp:'Aquí la tienes: https://clutch-herramientas.vercel.app/dolor. Apunta su dolor cada semana y verás la línea. ¿Es de Aquiles o de otra cosa?',
 fuentes:['Foto: [Roger Federer](https://www.flickr.com/photos/dohastadiumplusqatar/6770966823/), Doha Stadium Plus Qatar (Vinod Divakaran), [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/deed.es).','[Silbernagel et al., 2007](https://search.pedro.org.au/search-results/record-detail/18389): 38 pacientes; VISA-A de 57 a 85 (siguieron) y de 57 a 91 (reposo activo) a los 12 meses, sin diferencia significativa.','[Descripción de la regla](https://link.springer.com/article/10.1186/s40814-021-00792-5): 5 de 10 como máximo y vuelta a lo normal a la mañana siguiente.'],
 notas:['Las señales de «para y revisa» son criterio nuestro: que Fabián las valide antes de publicar.']},
{id:'0120',carpeta:'2027-01-20-lo-sabes',slug:'clutch-test',titulo:'Tu paciente está peor que el lunes. ¿Lo sabes?',
 dias:[
 {e:'LAS CINCO PRIMERAS',h:'Contesta sí|*o no*',v:[['html','<div class="card" style="display:flex;flex-direction:column;gap:36px;padding:46px 44px">'+['¿Sabes hoy quién tiene más dolor que la semana pasada?','¿Te enteras de si no hace sus ejercicios antes de verlo?','¿Usas criterios medidos para pasar de fase?','¿Repites los mismos tests en las mismas condiciones?','¿Guardas los datos del lado sano desde el principio?'].map((x,i)=>`<div style="display:flex;gap:28px;align-items:center;font-size:39px;line-height:1.28;color:#e2e2e2"><span class="a" style="font:66px/1 ID;width:66px;flex:none">${i+1}</span>${x}</div>`).join('')+'</div>']],n:'Piensa en tus diez últimos pacientes.'},
 {e:'LAS CINCO SIGUIENTES',h:'Y ahora,|*las difíciles*',v:[['html','<div class="card" style="display:flex;flex-direction:column;gap:36px;padding:46px 44px">'+['¿Tu paciente sabe qué le falta para volver?','¿Encuentras todos sus datos en un minuto?','¿Recibe su programación por escrito?','¿Reutilizas sesiones en vez de escribirlas de cero?','¿Puedes mandar un informe con datos en cinco minutos?'].map((x,i)=>`<div style="display:flex;gap:28px;align-items:center;font-size:39px;line-height:1.28;color:#e2e2e2"><span class="a" style="font:66px/1 ID;width:66px;flex:none">${i+6}</span>${x}</div>`).join('')+'</div>']],n:'Un punto por cada sí.'},
 {e:'SI HAY MUCHOS NOES',h:'Empieza por|*uno solo*',v:[['pasos',[['Pide «hecho» o «no hecho»','Un mensaje al acabar cada sesión. Con eso ya te enteras.'],['Enséñale su lista','Lo que cumple y lo que le falta, *marcado con él delante*.'],['Un informe siempre igual','Una página, las mismas cinco líneas, para todos.']]]],n:'Propuesta nuestra.'},
 {e:'LA HERRAMIENTA',h:'Tu nota, y por|*dónde empezar*',v:[['cap',{f:'h-test-2.png',W:1579,r:[0,0,1579,1590],w:800}]],n:'Test gratis de Clutch.|Respuestas de ejemplo.'}],
 fin:{fondo:{f:'h-test-2.png',W:1579,r:[0,0,1579,1590],w:800},pal:'TEST',p:'Te enviamos *gratis* el test: diez preguntas, tu nota y lo primero que te conviene cambiar.'},
 pie:`Tu paciente está peor que el lunes. ¿Lo sabes, o te enterarás el jueves cuando entre por la puerta?

Hay diez preguntas que dicen mucho de cómo sigues a tus pacientes. Contéstalas pensando en los diez últimos, no en el mejor.

Si te salen muchos noes, no lo cambies todo. Empieza por una cosa: pídeles un «hecho» o «no hecho» al acabar cada sesión.

¿Cuántos síes te han salido?

Síguenos y comenta TEST. Te enviamos gratis el test con tu nota.

#fisioterapia #clinicadefisioterapia #readaptacion #preparacionfisica`,
 resp:'Aquí lo tienes: https://clutch-herramientas.vercel.app/test. Son diez preguntas y al final te dice por dónde empezar. ¿Qué nota te ha salido?',
 fuentes:['Sin estudios: las diez preguntas son nuestras, las mismas del test gratis.']},
{id:'0122',carpeta:'2027-01-22-solo-un-esguince',slug:'clutch-esguince',titulo:'«Es solo un esguince». El cuarto este año.',
 dias:[
 {e:'EL DATO',h:'«Solo»|*se queda corto.*',p:'Después de un primer esguince de tobillo, un año más tarde seguía con inestabilidad:',v:[['banda',{f:'_fotos/curry.jpg',y:10,c:'Foto: Erik Drost · CC BY 2.0'}],['dato',{n:'4 de 10',t:'Se le vuelve a torcer, le falla o no se fía de él.',z:220}]],n:'Hasta un 40 %, según PMC6602403.'},
 {e:'LA PISTA',h:'A las dos semanas|*ya avisa.*',z:84,p:'Siguieron a 82 personas desde su primer esguince. Lo que hacía sospechar que no se recuperarían:',v:[['pasos',[['A las 2 semanas','No podía *caer de un salto* sobre esa pierna.'],['A los 6 meses','Llegaba menos lejos en el *test de equilibrio en estrella* y notaba el tobillo peor en su día a día.']]]],n:'Doherty et al., 2016. Orienta, pero se equivoca:|a las 2 semanas acierta en 2 de cada 3.'},
 {e:'QUÉ MIRAR',h:'Que no duela|*no basta.*',v:[['lista',{h:'Antes de que vuelva a jugar:',f:['*Dolor:* al jugar y en las últimas 24 horas','*Tobillo:* movilidad, fuerza y resistencia','*Confianza:* ¿se fía o lo protege?','*Equilibrio:* parado y en movimiento','*Su deporte:* saltos, giros y un entrenamiento completo'],gap:34}]],n:'Consenso de 155 profesionales (PAASS, 2021).|No fija cortes: los pones tú.'},
 {e:'LA HERRAMIENTA',h:'Los 16 puntos,|*uno a uno*',v:[['cap',{f:'h-tobillo-2.png',W:1579,r:[0,0,1579,1405],w:860}]],n:'Herramienta gratis de Clutch.|Paciente inventado.'}],
 fin:{fondo:{f:'h-tobillo-2.png',W:1579,r:[0,0,1579,1405],w:860},pal:'VUELTA',p:'Te enviamos *gratis* la herramienta con los 16 puntos del tobillo y otras siete lesiones.'},
 pie:`«Es solo un esguince». El cuarto este año.

Hasta 4 de cada 10 personas siguen con el tobillo inestable un año después del primero. Y a veces ya se ve pronto: en un estudio con 82 personas, no poder caer de un salto sobre esa pierna a las dos semanas era una mala señal.

Así que «no me duele» no basta. Mira también la fuerza, la confianza, el equilibrio y lo que hace en su deporte.

¿Cuál de los cinco es el que más se te olvida?

Síguenos y comenta VUELTA. Te enviamos gratis la herramienta.

Fuentes: PMC6602403. Doherty et al., 2016. PAASS, 2021.

En la foto, Stephen Curry. Lo que contamos no es sobre él.
Foto: Erik Drost, CC BY 2.0, recortada.

#esguincedetobillo #fisioterapia #readaptacion #preparacionfisica`,
 resp:'Aquí la tienes: https://clutch-herramientas.vercel.app/vuelta. Elige «Tobillo» y marca lo que cumple. ¿Es su primer esguince?',
 fuentes:['Foto: [Stephen Curry](https://www.flickr.com/photos/edrost88/51916406429), Erik Drost, [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/deed.es).','[Inestabilidad crónica de tobillo](https://pmc.ncbi.nlm.nih.gov/articles/PMC6602403): hasta un 40 % tras un primer esguince lateral.','[Doherty et al., 2016](https://pure.ulster.ac.uk/en/publications/recovery-from-a-first-time-lateral-ankle-sprain-and-the-predictor-6/): 82 personas; a las 2 semanas clasifica bien al 67,6 %; a los 6 meses, al 84,8 %.','[PAASS, 2021](https://pubmed.ncbi.nlm.nih.gov/34158354/): 16 puntos, consenso de 155 profesionales.']},
{id:'0124',carpeta:'2027-01-24-luego-no-volvio',slug:'clutch-aviso',titulo:'Primero cambió la cita. Luego no volvió.',
 dias:[
 {e:'EL DATO',h:'La mejor pista|*ya la tenías.*',p:'Miraron las citas de unos 445.000 pacientes de fisioterapia en 828 clínicas. Lo que mejor avisaba de que alguien iba a faltar:',v:[['banda',{f:'_fotos/raul.jpg',y:12,c:'Foto: Doha Stadium Plus Qatar · CC BY 2.0'}],['tarjeta',{h:'*Que ya había cancelado antes.*',p:'También pesaba dejar pasar *mucho tiempo* entre una cita y la siguiente.',hot:1}]],n:'Bhavsar et al., 2021. Estados Unidos.|Estudia faltas a una cita, no abandonos.'},
 {e:'LAS SEÑALES',h:'Antes de irse,|*va avisando*',v:[['lista',{f:['Cambia la cita *dos veces* seguidas','Tarda más en *contestar*','Deja de contarte si ha hecho los *ejercicios*','Ya no le duele y *no sabe para qué viene*','Se va sin *pedir la siguiente*'],gap:38}]],n:'De nuestra experiencia, no de un estudio.'},
 {e:'QUÉ ESCRIBIR',h:'Un mensaje|*que no persigue*',v:[['chat',[['yo','Hola, Marta. El jueves bajaste escaleras *sin dolor* por primera vez.'],['yo','Te falta fuerza para correr tranquila. Yo calculo *tres sesiones*.'],['yo','¿Te viene mejor martes o jueves?'],['el','El jueves. Pensaba que ya estaba 😅']]]],n:'Lo que ha ganado, lo que falta|y una pregunta fácil. Ejemplo inventado.'},
 {e:'EN TU DÍA A DÍA',h:'En Clutch, te|*salta el aviso*',p:'Quién lleva días sin responder o ha dejado de cumplir, en la primera pantalla.',v:[['cap',{f:'app-atencion.png',W:1100,r:[0,0,1100,825],w:860}]],n:'Pantalla real de la app,|con datos de ejemplo.'}],
 fin:{fondo:{f:'app-atencion.png',W:1100,r:[0,0,1100,825],w:860},pal:'AVISO',p:'Te enviamos *gratis* la calculadora de lo que te cuesta cada paciente que lo deja a medias.'},
 pie:`Primero cambió la cita. Luego tardó en contestar. Y un día ya no volvió.

En un estudio con unos 445.000 pacientes de fisioterapia, lo que mejor avisaba de que alguien iba a faltar era que ya hubiera cancelado antes.

Cuando veas la señal, no preguntes «¿vas a venir?». Recuérdale lo que ha ganado, dile qué le falta y ponle fácil la respuesta: «¿martes o jueves?».

¿Tú qué les escribes cuando desaparecen?

Síguenos y comenta AVISO. Te enviamos gratis la calculadora.

Fuente: Bhavsar et al., 2021.

En la foto, Raúl González. Lo que contamos no es sobre él.
Foto: Doha Stadium Plus Qatar (Mohan), CC BY 2.0, recortada.

#fisioterapia #clinicadefisioterapia #readaptacion #preparacionfisica`,
 resp:'Aquí la tienes: https://clutch-herramientas.vercel.app/abandono. Pon tus números y verás lo que se queda sin hacer al año. ¿Te pasa más al principio o al final del proceso?',
 fuentes:['Foto: [Raúl González](https://www.flickr.com/photos/dohastadiumplusqatar/8423419003), Doha Stadium Plus Qatar (Mohan), [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/deed.es).','[Bhavsar et al., 2021](https://pmc.ncbi.nlm.nih.gov/articles/PMC8162651): unos 445.000 pacientes, 828 clínicas; el predictor más fuerte fue el número de cancelaciones previas.'],
 notas:['Las cinco señales van como experiencia nuestra: que Fabián las valide o las cambie.']},
{id:'0126',carpeta:'2027-01-26-casi-nadie-lo-hace',slug:'clutch-nordico',titulo:'Recorta las lesiones de isquio. Casi nadie lo hace.',
 dias:[
 {e:'EL EJERCICIO',h:'El nórdico.|*Y funciona.*',p:'579 futbolistas aficionados. La mitad lo hizo durante 13 semanas. Lesiones de isquio por cada 1.000 horas:',v:[['banda',{f:'_fotos/ibrahimovic-corre.jpg',y:6,c:'Foto: Doha Stadium Plus Qatar · CC BY 2.0'}],['barras',[['*Sin* nórdico','0,8',560],['*Con* nórdico','0,25',175,1]]]],n:'Van der Horst et al., 2015.|Cuando se lesionaban, era igual de grave.'},
 {e:'LA REALIDAD',h:'Lo hacía entero|*uno de cada diez.*',z:86,p:'Preguntaron a 50 clubes, 32 de ellos de Champions, por tres temporadas:',v:[['barras',[['Programa *completo*','10,7 %',75,1],['A *medias*','6 %',42],['*No* lo seguían','83,3 %',540]]]],n:'Bahr et al., 2015. Temporadas de 2012 a 2014.'},
 {e:'QUÉ HACER',h:'El mejor es|*el que se hace*',v:[['pasos',[['Empieza con muy poco','Una sesión a la semana y pocas repeticiones.'],['Sube cuando no se queje','Primero otra sesión. Después, más repeticiones.'],['Ponle sitio fijo','Al final del entrenamiento y nunca el día antes de jugar.'],['Apunta quién lo hace','En el estudio, cumplieron el *91 %*.']]]],n:'Propuesta nuestra. El 91 %,|de Van der Horst et al., 2015.'},
 {e:'EN TU DÍA A DÍA',h:'En Clutch, queda|*puesto y contado*',p:'Lo metes en su sesión con series, repeticiones y descanso. Él te dice cómo le fue.',v:[['cap',{f:'app-sesion.png',W:1100,r:[0,245,1100,250]}],['cap',{f:'app-semana.png',W:1100,r:[0,0,1100,415]}]],n:'Pantallas reales de la app,|con datos de ejemplo.'}],
 fin:{fondo:{f:'app-semana.png',W:1100,r:[0,0,1100,415]},e:'PARA MAÑANA',h:'Guárdalo y',pal:'síguenos',z:168,sin:1,p:'Y mándaselo a quien *siempre se lo salta*.'},
 pie:`Hay un ejercicio que recorta las lesiones de isquio. Y casi nadie lo hace.

En un estudio con 579 futbolistas aficionados, quienes hicieron el nórdico durante 13 semanas tuvieron 0,25 lesiones por cada 1.000 horas. Los demás, 0,8.

Pero cuando preguntaron a 50 clubes de élite, solo lo hacían entero en 1 de cada 10 temporadas.

El problema no es el ejercicio: es que se cumpla. Empieza con poco, ponle un sitio fijo y apunta quién lo hace.

Guárdatelo, y mándaselo a quien siempre se lo salta.

Fuentes: Van der Horst et al., 2015. Bahr et al., 2015.

En la foto, Zlatan Ibrahimovic. Lo que contamos no es sobre él.
Foto: Doha Stadium Plus Qatar (Vinod Divakaran), CC BY 2.0, recortada.

#isquiotibiales #nordico #preparacionfisica #readaptacion #fisioterapia`,
 fuentes:['Foto: [Zlatan Ibrahimovic](https://www.flickr.com/photos/dohastadiumplusqatar/11669637836), Doha Stadium Plus Qatar (Vinod Divakaran), [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/deed.es).','[Van der Horst et al., 2015](https://pubmed.ncbi.nlm.nih.gov/25794868/): 579 jugadores, 13 semanas y 25 sesiones; 0,25 frente a 0,8 por 1.000 horas; cumplimiento del 91 %; sin diferencia en la gravedad.','[Bahr et al., 2015](https://nih.brage.unit.no/nih-xmlui/handle/11250/2390432): 50 clubes, 150 temporadas-club; 10,7 % completo, 6 % parcial, 83,3 % no.'],
 notas:['Los datos de los clubes son de 2012 a 2014: no decir que hoy sigue igual.','Decimos que el ejercicio recorta lesiones, nunca que lo haga Clutch.']},
{id:'0128',carpeta:'2027-01-28-saltan-lo-mismo',slug:'clutch-perfil',titulo:'Saltan lo mismo. Entrenan distinto.',
 dias:[
 {e:'EL ESTUDIO',h:'Lo que le falta,|*o lo de todos*',p:'84 futbolistas y jugadores de rugby, nueve semanas. Cuánto mejoró su salto:',v:[['barras',[['Entrenó *lo que le faltaba*: fuerza','+14,2 %',500,1],['Entrenó *lo que le faltaba*: velocidad','+12,7 %',447,1],['El mismo plan *para todos*','+2,3 %',81]]]],n:'Jiménez-Reyes et al., 2017.|El grupo que no entrenó bajó un 1,4 %.'},
 {e:'QUÉ LE FALTA',h:'¿Fuerza|*o velocidad?*',v:[['dos',[['*Le falta fuerza*','Salta bien sin peso y se hunde en cuanto le pones carga.|| *Dale:* cargas altas y pocas repeticiones.'],['*Le falta velocidad*','Con carga se defiende. Sin peso, no despega.|| *Dale:* saltos sin carga o con ayuda, a tope.']]],['tarjeta',{h:'Mirando solo la altura, parecen iguales.',p:'Hay que verlo saltar con varias cargas.'}]],n:'Explicación simplificada.'},
 {e:'CÓMO MEDIRLO',h:'Con un salto|*no lo ves*',v:[['pasos',[['Salta sin peso','Quédate con la mejor de dos o tres.'],['Repite con dos o más cargas','Las que pueda saltar bien. Apunta kilos y altura.'],['Calcula su perfil','Te dice hacia qué lado se va y cuánto.'],['Vuelve a medir en unas semanas','Cuando se equilibra, *toca cambiar el plan*.']]]],n:'Para gente sana que ya sabe saltar con carga.'},
 {e:'LA HERRAMIENTA',h:'Y sale en|*un cuadrante*',v:[['cap',{f:'h-cuadrante-2.png',W:1579,r:[0,0,1579,2080],w:620}]],n:'Herramienta gratis de Clutch.|Datos de ejemplo.'}],
 fin:{fondo:{f:'h-cuadrante-2.png',W:1579,r:[0,0,1579,2080],w:620},pal:'PERFIL',p:'Te enviamos *gratis* la herramienta para ver si a tu atleta le falta fuerza o velocidad.'},
 pie:`Dos atletas saltan lo mismo. ¿Les pondrías el mismo plan?

En un estudio con 84 futbolistas y jugadores de rugby, quienes entrenaron lo que les faltaba mejoraron su salto un 14,2 % (fuerza) y un 12,7 % (velocidad). Con el mismo plan para todos, un 2,3 %.

Mirando solo la altura no lo ves. Hay que hacerle saltar con varias cargas y comparar.

¿Tú mides el salto con peso o solo sin él?

Síguenos y comenta PERFIL. Te enviamos gratis la herramienta.

Fuente: Jiménez-Reyes et al., 2017.

#preparacionfisica #readaptacion #fuerza #saltovertical`,
 resp:'Aquí la tienes: https://clutch-herramientas.vercel.app/cuadrante. Pon sus saltos con cada carga y te sale su perfil. ¿Con qué mides el salto?',
 fuentes:['[Jiménez-Reyes et al., 2017](https://pmc.ncbi.nlm.nih.gov/articles/PMC5220048): 84 deportistas, 9 semanas; +14,2 %, +12,7 %, +7,2 % (equilibrados, 6 personas), +2,3 % (sin individualizar) y −1,4 % (control).'],
 notas:['La herramienta y el cuadrante de la app no calculan lo mismo (ver la pieza de los lead magnets): por eso aquí no sale la pantalla de la app.']},
{id:'0130',carpeta:'2027-01-30-y-su-cabeza',slug:'clutch-miedo',titulo:'Su rodilla está lista. ¿Y su cabeza?',
 dias:[
 {e:'EL DATO',h:'Uno de cada tres|*no volvió.*',z:88,p:'Una revisión juntó 28 estudios de gente operada del cruzado. Entre quienes no volvieron al deporte:',v:[['barras',[['Dio un motivo *psicológico*','65 %',455,1]]],['tarjeta',{h:'El más repetido: *miedo a romperse otra vez.*',p:'Lo dijeron tres de cada cuatro.'}]],n:'795 de 2.175 no volvieron. PMC6537068.'},
 {e:'CÓMO SE NOTA',h:'No te lo va a decir.|*Lo vas a ver.*',z:86,v:[['lista',{f:['Cae siempre sobre *la otra pierna*','Frena antes de *cambiar de dirección*','Pregunta si *seguro que puede*','Entrena bien, pero *evita el contacto*','Pone una excusa el día del *primer partido*'],gap:38}]],n:'De nuestra experiencia, no de un estudio.'},
 {e:'QUÉ HACER',h:'Pregúntale,|*y mídelo*',v:[['pasos',[['Hazle la pregunta','*«Del 0 al 10, ¿cuánto te fías de esa rodilla?»*'],['Pásale un cuestionario','El ACL-RSI mide si se siente preparado. Un corte que se usa es *56 sobre 100*.'],['Entrena lo que le da miedo','En pequeño y subiendo poco a poco, hasta que le aburra.']]]],n:'Propuesta nuestra. El 56,|de un estudio de 2017.'},
 {e:'LA HERRAMIENTA',h:'Un criterio más,|*al lado de la fuerza*',z:82,v:[['cap',{f:'h-vuelta-2.png',W:1579,r:[0,0,1579,1275],w:920}]],n:'Herramienta gratis de Clutch.|Paciente inventado.'}],
 fin:{fondo:{f:'h-vuelta-2.png',W:1579,r:[0,0,1579,1275],w:920},pal:'VUELTA',p:'Te enviamos *gratis* la herramienta con los 14 criterios del cruzado. Este también está.'},
 pie:`Su rodilla está lista. Fuerza, saltos, todo en verde. Y él sigue sin querer entrar al choque.

En una revisión de 28 estudios con operados del cruzado, uno de cada tres no volvió a su deporte. De ellos, el 65 % dio un motivo psicológico, y el más repetido fue el miedo a romperse otra vez.

Se puede preguntar, se puede medir y se puede entrenar. Empieza por una frase: «del 0 al 10, ¿cuánto te fías de esa rodilla?».

¿Tú se lo preguntas?

Síguenos y comenta VUELTA. Te enviamos gratis la herramienta con los 14 criterios.

Fuente: PMC6537068.

#LCA #readaptacion #fisioterapia #preparacionfisica`,
 resp:'Aquí la tienes: https://clutch-herramientas.vercel.app/vuelta. En «Cruzado» está también si se siente preparado. ¿En qué mes va tu paciente?',
 fuentes:['[Factores psicológicos y vuelta al deporte tras el cruzado](https://pmc.ncbi.nlm.nih.gov/articles/PMC6537068): 28 estudios; 795 de 2.175 (36,6 %) no volvieron; 514 (64,7 %) por un motivo psicológico; 394 de ellos (76,7 %), miedo a otra lesión.','Corte de 56 en ACL-RSI: [Gokeler et al., 2017](https://pubmed.ncbi.nlm.nih.gov/27423208/).'],
 notas:['Las cinco señales van como experiencia nuestra: que Fabián las valide o las cambie.']},
];
if(typeof module!='undefined')module.exports=CARRUSELES;
