# Higgsfield · vídeo, imagen y voz

Para los planos de los vídeos, fotogramas clave, personajes recurrentes y la voz en off. MCP `higgsfield`, cuenta de Google de Clutch (plan Plus). Cada generación gasta créditos: [../creditos.md](../creditos.md).

## Modelos que usamos
| Para qué | Modelo | Coste orientativo (dic. 2026) |
|---|---|---|
| Fotograma clave de un plano | `auto` (Seedream / Nano Banana) con `use_case: film_story`, 9:16 | ~1 crédito por imagen |
| Plano cinematográfico realista | `cinematic_studio_3_0`, 720p, sin audio, `start_image` = fotograma aprobado | ~25 créditos por 5 s (65 a 1080p) |
| Plano con personajes de referencia (varias imágenes) | `seedance_2_5`, modo `omni_reference`, 720p, sin audio | ~35 créditos por 5 s |
| Voz en off | **No se hace en Higgsfield**: sus voces no son nativas de España. Se usa `_tools/voz.py` (Google Chirp 3 HD, [voz.md](voz.md)) | 0 (cuota gratis de Google) |

El audio de los planos va **apagado**: la voz y la música se ponen en montaje.

## Cómo se produce un vídeo
1. **Voz primero**, frase a frase, con la voz de marca. Su duración marca la de cada plano.
2. **Fotogramas clave:** una imagen por plano, con los personajes como referencia. Se enseñan todos juntos y se aprueban antes de animar (barato y es donde se decide la calidad).
3. **Animar** cada fotograma aprobado (3-5 s). Un plano por llamada; se repite solo el que falle.
4. **Montaje** con `_tools/montar.py` ([montaje.md](montaje.md)): voz, planos, subtítulos, rótulos, reloj, cierre con logo y CTA, aviso de IA y música. Los enlaces que devuelve Higgsfield valen tal cual en el manifiesto. El Editing Room de Higgsfield sirve para retocar un plano (cambiar ángulo, reiluminar, quitar un objeto), no para poner voz ni subtítulos.

## Prompts
- Un prompt por plano: sujeto, acción, cámara (movimiento y lente), luz, estilo, 9:16.
- Estética Clutch ([../marca/visual.md](../marca/visual.md)): fotografía cinematográfica realista, luz contrastada, tonos oscuros, un único acento rojo-naranja. Coletilla: *«cinematic photorealistic, low-key lighting, dark arena atmosphere, high contrast, subtle warm red-orange accent light, shallow depth of field, 35mm, 9:16, no text»*.
- Nada de texto, logos, escudos ni marcas reales dentro de la imagen: la IA los escribe mal. Todo eso va en montaje.
- **La app nunca se genera con IA:** se graba la pantalla real con datos de demo y se monta.
- Nada de lesiones explícitas ni blanco clínico.

## Personajes recurrentes
El readaptador y el jugador de [../embudo.md](../embudo.md) se crean una vez como **Elements** (`elements_create`) a partir de un retrato aprobado, y se pasan como referencia en cada fotograma. Su nombre y su id van a `../memoria/decisiones.md`.

## Lo aprendido
- 2026-12-18: el vídeo de prueba salió sin voz ni texto porque los planos se generan mudos y sin rótulos y el montaje se dejó a mano. Desde entonces el montaje es un script que no monta si falta voz, subtítulo, gancho o CTA ([estandar.md](estandar.md)).
- 2026-12-17: la prueba en ilustración 2D (inspirada en @deporteepordeentro) se descartó: técnicamente correcta, pero plana y sin persuasión. Estilo base: realista cinematográfico.
- Las semillas y los prompts que funcionan van a `../memoria/prompts.md`.
