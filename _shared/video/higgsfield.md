# Higgsfield · vídeo, imagen y voz

Para los planos de los vídeos, fotogramas clave y personajes recurrentes. **Todo se genera dibujado, nada realista:** [estilo.md](estilo.md). MCP `higgsfield`, cuenta de Google de Clutch (plan Plus). Cada generación gasta créditos: [../creditos.md](../creditos.md).

## Modelos que usamos
Costes consultados el 22-12-2026 con `estimate_video_cost` (gratis; pídelo siempre antes de presupuestar, cambian).

| Para qué | Modelo | 720p, 5 s | 1080p, 5 s |
|---|---|---|---|
| Fotograma clave | `auto` con `use_case: illustration`, 9:16, 2K, con la lámina de estilo y los personajes como `image_references` | 0,75 créditos por imagen | |
| Plano que parte de un fotograma aprobado | `cinematic_studio_3_0`, `start_image`, `generate_audio: false` | 25 | 65 |
| Plano con varios personajes o referencias | `auto` (Seedance 2.6), `mode: omni_reference`, `bitrate_mode: high`, `generate_audio: false` | 35 | 80 |
| Control de cámara, lente y luz por menú | `cinematic_studio_video_4_0`, `bitrate_mode: high`, `generate_audio: false` | 35 | 80 |
| Borrador barato de un movimiento difícil | `seedance_2_5`, `draft: true` (480p); si gusta se termina con `draft_job_id` | 15 | |
| Música | `elevenlabs_music_v2_5`, `force_instrumental: true` | ~5 créditos por 35 s | |
| Efectos | `search_sound_effects` + `download_sound_effect` (Epidemic Sound) | 0 créditos | |
| Voz en off | **No se hace en Higgsfield**: sus voces no son nativas de España. Se usa `_tools/voz.py` ([voz.md](voz.md)) | | |

**Resolución: 1080p donde se mira, 720p donde no.** El vídeo sale a 1080 × 1920; un clip de 720p se amplía y se nota en las líneas finas del dibujo.
- A 1080p: el plano 1 (el gancho) y los primeros planos de cara o manos.
- A 720p: planos generales, oscuros o de menos de 2 s.
- Con 7 planos, dos a 1080p: 2 × 65 + 5 × 25 = 255 créditos. Todo a 720p son 175; todo a 1080p, 455.

Todos los modelos generan **4 s como mínimo**. Se paga el clip entero aunque el plano dure 2 s; `desde` en el manifiesto elige el mejor tramo.

## Cómo se produce un vídeo
1. **Voz primero**, frase a frase, con la voz de marca. Su duración marca la de cada plano.
2. **Fotogramas clave:** una imagen por plano, con los personajes como referencia. Se enseñan todos juntos y se aprueban antes de animar (barato y es donde se decide la calidad).
3. **Animatic:** se monta con los fotogramas fijos y la voz (`"animatic": true`). El ritmo, el gancho y los textos se corrigen aquí, que es gratis.
4. **Animar** cada fotograma aprobado, con al menos 0,5 s más de lo que dura su voz. **Primero el plano 1:** si el gancho no convence, no se anima el resto. Se mira cada clip entero y se repite solo el que falle.
5. **Sonido:** música y efectos (abajo).
6. **Montaje** con `_tools/montar.py` ([montaje.md](montaje.md)): voz, planos, subtítulos, rótulos, reloj, cierre con logo y CTA, aviso de IA y música. Los enlaces que devuelve Higgsfield valen tal cual en el manifiesto. El Editing Room de Higgsfield sirve para retocar un plano (cambiar ángulo, reiluminar, quitar un objeto), no para poner voz ni subtítulos.

## Prompts
- **Dos prompts por plano, no uno.** El del **fotograma** describe la imagen: sujeto, encuadre, luz, estilo, 9:16. El de **animación** describe solo lo que cambia: la imagen ya la tiene, y volver a describirla hace que la reinvente.
- **Animación:** una acción física, un movimiento de cámara y qué se queda quieto, con sus tiempos si hay más de un momento. *«[0-2s] he sprints, [2-3s] his right hand grabs the back of his thigh and he slows down. Low camera tracks parallel at constant distance. Background crowd stays soft and out of focus.»*
- La cámara lenta se pide al principio: *«Played in slow motion.»*
- **Hueco para el texto, ya en el fotograma:** *«head and face in the middle third of the frame, empty dark space in the upper third»*. Si no, el rótulo cae encima de la frente.
- **Estilo:** las dos coletillas (fotograma y animación) y los personajes se copian de [estilo.md](estilo.md), sin cambiarles una palabra. Nada de vocabulario de cámara real (*35mm, photorealistic, shallow depth of field*): empuja hacia la foto.
- Nada de texto, logos, escudos ni marcas reales dentro de la imagen: la IA los escribe mal. Todo eso va en montaje.
- **La app nunca se genera con IA:** se graba la pantalla real con datos de demo y se monta.
- Nada de lesiones explícitas ni blanco clínico.

## Qué se rechaza
Se mira el clip entero, no el primer fotograma. Se repite si: cambia la cara o la ropa, manos o piernas se deforman o se cruzan, el pie resbala sobre el suelo, aparece texto o un logo inventado, no se mueve nada, o el movimiento no es el que cuenta la voz. Dos intentos fallidos con el mismo prompt: se simplifica la acción o se cambia el fotograma, no se insiste.

## Sonido
La voz sola suena a presentación. Lo que hace que tenga peso es lo de debajo:
- **Música:** instrumental y acorde con la etapa (alcance: pulso grave y tenso; valor: limpio y constante; conversión: con empuje). El montaje la nivela solo.
- **Efectos:** 3-6 por vídeo, solo donde la imagen los pide: el golpe del gancho, el cambio a la camilla, el móvil que vibra, el logo. Nada de un «whoosh» en cada corte. Van en `sfx` ([montaje.md](montaje.md)).
- **Uso comercial:** Higgsfield no lo restringe en lo generado ([sus condiciones](https://higgsfield.ai/creator-hub/help-center/account-and-privacy/who-owns-my-generations-and-can-i-use-them-commercially)), aunque no habla de la música en concreto. Si Instagram reclama una pista, se cambia por una de la Meta Sound Collection.

## Personajes recurrentes
El readaptador y el jugador de [../embudo.md](../embudo.md) se crean una vez como **Elements** (`elements_create`) a partir de su hoja de personaje **dibujada** y aprobada ([estilo.md](estilo.md)), y se pasan como referencia en cada fotograma. Su nombre y su id van a `../memoria/decisiones.md`.

## Lo aprendido
- 2026-12-18: el vídeo de prueba salió sin voz ni texto porque los planos se generan mudos y sin rótulos y el montaje se dejó a mano. Desde entonces el montaje es un script que no monta si falta voz, subtítulo, gancho o CTA ([estandar.md](estandar.md)).
- 2026-12-17: la prueba en ilustración 2D (inspirada en @deporteepordeentro) se descartó: técnicamente correcta, pero plana y sin persuasión. El 22-12 Samu fijó que los vídeos son dibujados: se corrige lo que falló en aquella prueba, no se vuelve al realismo ([estilo.md](estilo.md)).
- Las semillas y los prompts que funcionan van a `../memoria/prompts.md`.
- 2026-12-22: el conector ofrece Seedance 2.6 como modelo por defecto (antes 2.5). Los clips llegan a 24 fps y, a 720p, con unos 2 Mb/s: por eso `bitrate_mode: high` y el montaje a 24 fps.

Guía de prompts: [Seedance 2.6, Runware](https://runware.ai/docs/models/bytedance-seedance-2-6/guides/prompting.md) (consultada el 22-12-2026).
