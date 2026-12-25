# Texto · El fisio que estaba detrás de Ronaldo

- **Fecha:** 2026-12-25 · **Canal:** Instagram (sirve igual en TikTok) · **Estado:** borrador → para revisión de Samu
- **Formato:** [Reel animado](../2026-12-24-reel-lamine-yamal/texto.md), con otro guion, otros escenarios y otros planos. Fabián pidió que no pareciera el mismo vídeo que el de Lamine. La [primera versión de Ronaldo](../2026-12-25-reel-ronaldo/texto.md) se conserva.
- **Vídeo:** carpeta del proyecto `reels/2026-12-25-fisio-de-ronaldo/`. No va en el repo.
- **Herramienta y créditos:** Three.js + ffmpeg, movimientos captados de personas reales (CMU), voz Qwen3-TTS (Apache 2.0) y música nueva hecha con ACE-Step 1.5 (MIT). 0 créditos.
- **Objetivo:** que nos sigan fisios y entrenadores. El protagonista es el fisio, no el futbolista. Cierre: seguir la cuenta y comentar VUELTA para recibir gratis «[¿Está listo para volver?](https://clutch-herramientas.vercel.app/vuelta)».

## Guion
| Bloque | Voz | Qué se ve |
|---|---|---|
| Gancho | A este hombre no lo conoces. Pero detrás del Mundial de Ronaldo Nazario está él. Nilton Petrone, su fisio. | Un hombre de brazos cruzados a oscuras, «¿Quién es?»; mira en la tele a Ronaldo celebrando; se enciende la luz y sale su nombre |
| Problema | Rodilla rota por segunda vez. Los médicos dudan. Y Ronaldo, de noche, le pide: dime que volveré a jugar. | Habitación de hospital de noche, la rodilla vendada, el fisio sentado a su lado |
| Trabajo | Nueve horas al día. Primero, doblar la rodilla. Luego, andar. Después, fuerza. Y por fin, correr. | Un edificio abierto por delante: la cámara sube y en cada planta hay una fase, de la noche al atardecer |
| Giro | Dos goles en la final. Todos recuerdan los goles. Nadie recuerda las fases. | Celebra delante de la tele; el edificio entero, de noche, apaga sus plantas una a una |
| Clutch | Por eso hemos creado Clutch. Cada fase, con sus criterios. Lo que ya cumple y lo que le falta. Para que tu trabajo se vea. | Las plantas se encienden otra vez; capturas reales: fase del atleta y «Criterios de la fase» |
| Cierre | ¿Tú también estás detrás? Síguenos y comenta VUELTA. Te damos gratis la herramienta para saber si está listo para volver. | El fisio delante y su atleta corriendo detrás; Seguir, la herramienta real y el comentario |

## Caption

A este hombre no lo conoces. Se llama Nilton Petrone y era el fisio de Ronaldo Nazario.

En abril de 2000 la rodilla de Ronaldo se rompió por segunda vez. Los médicos dudaban de que volviera. Petrone cuenta que trabajaban nueve o diez horas al día.

En 2002 Ronaldo ganó el Mundial, con dos goles en la final. Todos recuerdan los goles. Nadie recuerda las fases.

Por eso hemos creado Clutch: cada fase con sus criterios, lo que tu paciente ya cumple y lo que le falta.

¿Eres fisio o entrenador y también estás detrás? Síguenos y comenta VUELTA. Te enviamos gratis la herramienta para saber si está listo para volver.

Clutch no tiene relación con Nilton Petrone, con Ronaldo Nazario ni con ningún club o selección. Movimiento: mocap.cs.cmu.edu (NSF EIA-0196217).

## Fuentes
- **Petrone era su fisio, le pidió de noche que le dijera que volvería a jugar, los médicos dudaban, y nueve o diez horas al día:** entrevista a Nilton Petrone en [FourFourTwo](https://www.fourfourtwo.com/performance/training/ronaldos-kneecap-exploded-it-was-his-thigh). Allí dice que trató a Ronaldo de 1996 a 2003.
- **Segunda rotura, 12 de abril de 2000:** misma entrevista y las fuentes de la [primera versión](../2026-12-25-reel-ronaldo/texto.md).
- **Mundial de 2002, ocho goles y dos en la final contra Alemania:** [Enciclopédia das Copas](https://enciclopediadascopas.com.br/2025/05/04/como-foi-o-processo-de-recuperacao-da-grave-lesao-de-ronaldo-para-a-copa-de-2002/).
- **Función de Clutch:** criterios de fase, que marca el profesional a mano (captura del 22-12-2026).

## Para Samu
- El orden doblar, andar, fuerza y correr es el habitual de una recuperación así. No es el plan documentado de Petrone: las entrevistas no detallan los ejercicios.
- El vídeo no dice que Petrone, Ronaldo o su club usen Clutch, y el caption lo aclara. Usar sus nombres para promocionar una app tiene riesgo de derechos. Petrone no es futbolista y sale con nombre y apellido: lo más seguro sería pedirle permiso antes, y quizá hasta lo comparta.
- Los dos son muñecos genéricos (Quaternius, CC0), sin parecido de cara, escudos ni patrocinadores.
- [ctas.md](../../_shared/video/ctas.md) pide una sola CTA. Aquí hay dos (seguir y comentar) porque lo pidió Fabián el 25-12-2026.
- Si se publica este, no publicar también la primera versión: cuentan la misma historia. El hueco del 8 de marzo del [calendario](../../calendario/2027-T1.md) queda libre.
- La herramienta no trae tendón rotuliano, aunque deja añadir criterios propios. El enlace hay que enviarlo a mano a quien comente.
- Al subirlo, activar la etiqueta de IA de Instagram.

## Rehacer
En `diseno/`, con las fuentes de la carpeta del proyecto: descomprimir `fuente-3d/lib.tar.gz`, copiar `fuente-voz/*` a `voz/`, `fuente-musica/fisio.wav` a `musica/` y `fuente-capturas/*` a `shots/`. Después `python audio.py` (sonido y tiempos), `node exportar.js video 4` (imagen) y unir `mudo.mp4` y `audio.wav` con ffmpeg. `edificio.js` son los escenarios, `cuerpo.js` las posturas y `reel.html` las escenas. La voz sale de `voz/generar-voz.py` y la música de `generar-musica.py`.
