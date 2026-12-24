# Texto · Calculadora de asimetría

- **Título y fecha:** Calculadora de asimetría · 2026-12-23
- **Canal:** LinkedIn (perfil de Fabián, en singular)
- **Estado:** borrador → para revisión de Samu
- **Imagen:** 4:5, 2160×2700: `node diseno/exportar.js salida.png`. PNG en la carpeta del proyecto: `linkedin/2026-12-23-calculadora-simetria/clutch-linkedin-asimetria.png`
- **Créditos gastados:** 0

## Post

La pierna sana te está engañando.
40 operados de cruzado llegaban al 90 % de simetría.
24 de ellos, en realidad, no llegaban: la sana también había bajado.

He creado esta calculadora de asimetría para que no te pase.

El dato sale de un estudio con 70 operados, a los 6 meses.
Primero compararon la lesionada con la sana de ese día. Lo de siempre.
Luego, con lo que daba la sana antes de operar.

Y ahí 24 de los 40 se quedaron fuera.

La pierna sana también pierde durante la baja.
Y si las dos bajan, la simetría sale bonita.

Es un estudio pequeño, y el 90 % no garantiza nada. Pero ese número, solo, se queda corto.

Metes la fuerza y el CMJ a una pierna, derecha e izquierda, y ves:

→ Las dos piernas en un radar, con la diferencia en cada test.
→ Cuánto le falta para llegar, en newtons o en centímetros.
→ Un aviso si la simetría engaña, cuando tienes la medida anterior.
→ Un resumen para copiar y mandar al médico o al paciente.

Es una parte de lo que estoy construyendo con Clutch: los tests, el dolor y la carga de cada paciente, en el mismo sitio.

La calculadora es gratis y sin registro.

¿Tú guardas los datos de la pierna sana antes de la operación?
Cuéntamelo y te la paso.

Elite decisions. Zero noise.

#Readaptación #Fisioterapia #PreparaciónFísica

## Primer comentario
El estudio: Wellsandt y cols., JOSPT, 2017: https://pmc.ncbi.nlm.nih.gov/articles/PMC5483854

## Mensaje privado para quien comente
Hola, [nombre]. Aquí tienes la calculadora: https://calculadora-asimetria.vercel.app
Viene con un ejemplo de cruzado; escribe encima los datos de tu paciente. No se guarda nada.
¿Con qué lesiones trabajas más?

## Para Samu
- El gancho lo eligió Fabián (24-12), y su frase «He creado esta calculadora de asimetría» va justo después. También pidió «asimetría» en el nombre de la herramienta y que el post acabe con una pregunta, sin palabra clave. Hay que pasar la calculadora a mano a quien conteste. La carpeta conserva el nombre antiguo.
- La imagen junta el radar de la calculadora con capturas reales de la app (readiness, dolor, carga y criterios de fase), con datos de ejemplo.
- 24-12: Fabián pidió fuerza por pierna, CMJ a una pierna y un radar con las dos superpuestas. Como cada test tiene su unidad, en cada eje el 100 % es la pierna que mejor sale y el centro es el 50 %. Exagera la diferencia a la vista; por eso la escala va escrita debajo.
- Cortes del semáforo: 85 y 90 %, los de la app. El usuario los puede cambiar. Confirmar entre los dos antes de publicar.
- El color sale del peor porcentaje: frente a la sana de hoy o frente a la medida anterior. Es una decisión de esta herramienta, no de la app: confirmar.
- En el estudio, la medida «anterior» es de antes de operar, ya con la lesión. No escribir «antes de lesionarse».
- No quitar «es un estudio pequeño» ni «el 90 % no garantiza nada».
- La prueba dice 15 días. Los 30 días son solo desde el reel de Lamine en adelante (Fabián, 24-12). Se cambia en `herramienta/plantilla.html`, constante `DIAS_PRUEBA`, y luego `python3 herramienta/montar.py`.
- Publicada en Vercel: https://calculadora-asimetria.vercel.app (proyecto `calculadora-asimetria`, cuenta de Fabián). Es la carpeta `web/`. Los cambios no se publican solos: tras `python3 herramienta/montar.py` hay que hacer un despliegue nuevo.
