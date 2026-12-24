# Texto · Calculadora de simetría

- **Título y fecha:** Calculadora de simetría · 2026-12-23
- **Canal:** LinkedIn (perfil de Fabián, en singular)
- **Estado:** borrador → para revisión de Samu
- **Imagen:** 4:5, 2160×2700: `node diseno/exportar.js salida.png`. PNG en la carpeta del proyecto: `linkedin/2026-12-23-calculadora-simetria/clutch-linkedin-simetria.png`
- **Créditos gastados:** 0

## Post

Tu paciente llega al 90 % de simetría.
Es el corte que usamos casi todos para la vuelta.
Y aun así, ese número te puede estar engañando.

Lo vieron en un estudio con 70 operados de cruzado.

A los 6 meses, 40 llegaban al 90 % en fuerza y saltos.
Lesionada contra sana. Lo de siempre.

Luego compararon la lesionada con otra cosa: lo que daba la pierna sana antes de operar.

24 de esos 40 ya no llegaban.

Porque la pierna sana también pierde durante la baja.
Y si las dos bajan, la simetría sale bonita.

Es un estudio pequeño, y el 90 % no garantiza nada. Pero ese número, solo, se queda corto.

Así que he hecho una calculadora.

Metes la fuerza y el CMJ a una pierna, derecha e izquierda.
Y ves las dos piernas en un radar, con la diferencia en cada test.
Cuánto le falta para llegar. En newtons o en centímetros, no en sensaciones.
Y si tienes la medida anterior, te avisa cuando la simetría engaña.

Al final sale un resumen para copiar y mandar al médico o al paciente.

Es gratis y sin registro.

Comenta SIMETRIA y te la envío.

Elite decisions. Zero noise.

#Readaptación #Fisioterapia #PreparaciónFísica

## Cierre alternativo (sin palabra clave)
¿Tú guardas los datos de la pierna sana antes de la operación? Cuéntamelo y te paso la calculadora.

## Primer comentario
El estudio: Wellsandt y cols., JOSPT, 2017: https://pmc.ncbi.nlm.nih.gov/articles/PMC5483854

## Mensaje privado para quien comente
Hola, [nombre]. Aquí tienes la calculadora: [enlace]
Viene con un ejemplo de cruzado; escribe encima los datos de tu paciente. No se guarda nada.
¿Con qué lesiones trabajas más?

## Para Samu
- 24-12: Fabián pidió fuerza por pierna, CMJ a una pierna y un radar con las dos superpuestas. Como cada test tiene su unidad, en cada eje el 100 % es la pierna que mejor sale y el centro es el 50 %. Exagera la diferencia a la vista; por eso la escala va escrita debajo.
- Cortes del semáforo: 85 y 90 %, los de la app. El usuario los puede cambiar. Confirmar entre los dos antes de publicar.
- El color sale del peor porcentaje: frente a la sana de hoy o frente a la medida anterior. Es una decisión de esta herramienta, no de la app: confirmar.
- En el estudio, la medida «anterior» es de antes de operar, ya con la lesión. No escribir «antes de lesionarse».
- No quitar «es un estudio pequeño» ni «el 90 % no garantiza nada».
- La prueba dice 15 días. Se cambia en `herramienta/plantilla.html`, constante `DIAS_PRUEBA`, y luego `python3 herramienta/montar.py`.
- `herramienta/index.html` es un solo archivo: se puede colgar tal cual en cualquier web de Clutch.
