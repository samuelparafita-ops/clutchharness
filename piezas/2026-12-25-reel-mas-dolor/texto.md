# Texto · Eligieron más dolor

- **Fecha:** 2026-12-25 · **Canal:** Instagram (sirve igual en TikTok) · **Estado:** borrador → para revisión de Samu
- **Vídeo:** carpeta del proyecto `reels/2026-12-25-mas-dolor/`. No va en el repo.
- **Herramienta y créditos:** dibujo por código (canvas 2D) + ffmpeg, voz Qwen3-TTS (Apache 2.0) y música ACE-Step 1.5 (MIT). 0 créditos.

## Guion (45 s)
| Tiempo | Voz | Qué se ve |
|---|---|---|
| 0-4 s | ¿Por qué casi siete de cada diez personas eligieron pasar más dolor? | Una mano entra en agua con hielo; la cámara se aleja y son diez, y se encienden siete |
| 4-9 s | En 1993, les hicieron meter la mano en agua helada. Una vez, un minuto. | El laboratorio y «1993» en la pared; cronómetro hasta 60 y 14 °C |
| 9-15 s | Y otra vez, ese mismo minuto y treinta segundos más. Con el agua, un grado menos fría. | Dos tanques; el segundo sigue hasta 90 y sube a 15 °C |
| 15-19 s | ¿Cuál quisieron repetir? La larga. Más dolor, pero mejor final. | Un foco elige el segundo tanque |
| 19-23 s | Porque tu memoria no suma el dolor. Se queda con el peor momento y con el último. | Dentro de una cabeza, las barras caen y quedan dos |
| 23-30 s | Así que, cuando tu paciente te dice que esta semana, un siete, ese siete no es su semana. Es lo que recuerda de ella. | La consulta; el 7 se convierte en el jueves de una semana de doses y treses |
| 30-37 s | Imagínate que lo marca después de cada sesión, desde un enlace. Ves cómo evoluciona. Y si pasa de cuatro, te salta un aviso. | Capturas reales: escala de dolor, evolución y aviso |
| 37-39 s | Por eso hemos creado Clutch. | Logo |
| 39-45 s | ¿Eres fisio o entrenador? Síguenos y comenta DOLOR. Te damos gratis la herramienta para ver su evolución. | Un fisio y un entrenador; Seguir, el comentario y la herramienta real |

## Caption

Casi siete de cada diez eligieron la prueba con más dolor.

Era 1993. Una mano en agua helada durante un minuto. Luego la otra: el mismo minuto y treinta segundos más, con el agua un grado menos fría. La mayoría quiso repetir la larga.

La memoria no suma el dolor. Se queda sobre todo con el peor momento y con el último.

Por eso, cuando tu paciente te dice «esta semana, un 7», te cuenta lo que recuerda, no lo que ha pasado.

Hemos creado Clutch para que marque su dolor después de cada sesión y tú veas cómo evoluciona.

¿Eres fisio o entrenador? Síguenos y comenta DOLOR. Te enviamos gratis la herramienta para ver la evolución de tu paciente.

Estudio: Kahneman y cols., Psychological Science, 1993.

## Fuentes
- **El experimento:** [Kahneman y cols., 1993](https://ius.uzh.ch/dam/jcr:5ae9adc9-61ec-4174-b37c-4b752f36c23b/Kahnemann%20et%20al.%20-%20When%20More%20Pain%20is%20Preferred%20to%20Less%20(1993).pdf). 32 hombres; 60 s a 14 °C frente a esos 60 s más otros 30 s subiendo hasta unos 15 °C; 22 de 32 (69 %) eligieron repetir la larga. El orden y la mano se alternaban, y eran manos distintas.
- **En pacientes con dolor:** [97 pacientes de reumatología](https://researchconnect.stonybrook.edu/en/publications/peak-and-end-effects-in-patients-daily-recall-of-pain-and-fatigue/): el peor momento y el último influyen en el dolor que recuerdan del día, con un efecto pequeño. [Broderick y cols., 2008](https://pmc.ncbi.nlm.nih.gov/articles/PMC2617790): el dolor recordado sale más alto que la media de lo apuntado en el momento.
- **Función de Clutch:** reporte de la sesión, evolución y aviso de dolor por encima de 4 (capturas del 22-12-2026). «Sin instalar nada»: el enlace del atleta funciona sin cuenta, comprobado en la app el 25-12-2026.

## Para Samu
- La semana del gráfico (2, 3, 2, 7, 3, 2, 4) es un ejemplo inventado, y en pantalla pone «ejemplo».
- «Tu memoria no suma el dolor» simplifica el estudio. En pacientes el efecto es pequeño: no decir que el dato del paciente no vale.
- Las capturas son del modo oscuro. El 25-12-2026 la app se abría en modo claro.
- [estilo.md](../../_shared/video/estilo.md) pide tinta de cómic hecha con Higgsfield. Aquí el dibujo es por código, con sus colores, su luz de contorno y sus personajes, porque Fabián eligió esta vía el 25-12-2026.
- [ctas.md](../../_shared/video/ctas.md) pide una sola CTA. Aquí hay dos (seguir y comentar) porque lo pidió Fabián el 25-12-2026.
- El enlace de la herramienta hay que enviarlo a mano a quien comente. Al subirlo, activar la etiqueta de IA de Instagram: el vídeo no lleva el rótulo porque Fabián pidió quitarlo.

## Rehacer
En `diseno/`, copiar de la carpeta del proyecto `fuente-voz/*` a `voz/`, `fuente-musica/dolor.wav` a `musica/` y `fuente-capturas/*` a `shots/`. Después `python audio.py` (sonido y tiempos), `node exportar.js video 4` (imagen, 2 min), `node portada.js` y unir `mudo.mp4` y `audio.wav` con ffmpeg (-14 LUFS). `dibujo.js` es el motor, reutilizable: cámara, luz de contorno, manos, personas y agua. `reel.html` son las escenas. La voz sale de `voz/generar-voz.py`, menos r8, que es la r5 del [reel del fisio de Ronaldo](../2026-12-25-reel-fisio-de-ronaldo/texto.md); la música, de `generar-musica.py` (semilla 3).
