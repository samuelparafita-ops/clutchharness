# Texto · Calculadora de asimetría

- **Título y fecha:** Calculadora de asimetría · 2026-12-23
- **Canal:** LinkedIn (perfil de Fabián, en singular)
- **Estado:** borrador → para revisión de Samu
- **Imagen:** 4:5, 2160×2700: `node diseno/exportar.js salida.png`. PNG en la carpeta del proyecto: `linkedin/2026-12-23-calculadora-simetria/clutch-linkedin-asimetria.png`
- **Créditos gastados:** 0

## Post

He creado esta calculadora de asimetría.
Metes la fuerza y el CMJ a una pierna, derecha e izquierda.
Y te avisa cuando el número te está engañando.

Porque engaña más de lo que parece.

En un estudio con 70 operados de cruzado, a los 6 meses 40 llegaban al 90 % de simetría en fuerza y saltos.
Lesionada contra sana. Lo de siempre.

Luego compararon la lesionada con otra cosa: lo que daba la pierna sana antes de operar.

24 de esos 40 ya no llegaban.

La pierna sana también pierde durante la baja.
Y si las dos bajan, la simetría sale bonita.

Es un estudio pequeño, y el 90 % no garantiza nada. Pero ese número, solo, se queda corto.

Con la calculadora ves:

→ Las dos piernas en un radar, con la diferencia en cada test.
→ Cuánto le falta para llegar, en newtons o en centímetros.
→ Un aviso si la simetría engaña, cuando tienes la medida anterior.
→ Un resumen para copiar y mandar al médico o al paciente.

Es una parte de lo que estoy construyendo con Clutch: los tests, el dolor y la carga de cada paciente, en el mismo sitio.

La calculadora es gratis y sin registro.

Comenta ASIMETRIA y te la envío.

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
- La primera línea es de Fabián (24-12). También pidió «asimetría»: cambia el nombre de la herramienta y la palabra clave, ASIMETRIA. La carpeta conserva el nombre antiguo.
- La imagen junta el radar de la calculadora con capturas reales de la app (readiness, dolor, carga y criterios de fase), con datos de ejemplo.
- 24-12: Fabián pidió fuerza por pierna, CMJ a una pierna y un radar con las dos superpuestas. Como cada test tiene su unidad, en cada eje el 100 % es la pierna que mejor sale y el centro es el 50 %. Exagera la diferencia a la vista; por eso la escala va escrita debajo.
- Cortes del semáforo: 85 y 90 %, los de la app. El usuario los puede cambiar. Confirmar entre los dos antes de publicar.
- El color sale del peor porcentaje: frente a la sana de hoy o frente a la medida anterior. Es una decisión de esta herramienta, no de la app: confirmar.
- En el estudio, la medida «anterior» es de antes de operar, ya con la lesión. No escribir «antes de lesionarse».
- No quitar «es un estudio pequeño» ni «el 90 % no garantiza nada».
- La prueba dice 15 días. Se cambia en `herramienta/plantilla.html`, constante `DIAS_PRUEBA`, y luego `python3 herramienta/montar.py`.
- `herramienta/index.html` es un solo archivo: se puede colgar tal cual en cualquier web de Clutch.
