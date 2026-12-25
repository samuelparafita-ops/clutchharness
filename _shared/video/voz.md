# Voz en off · cómo suena Clutch en vídeo

Para el paso de locución de 03_video. **Una sola voz de marca** para todos los vídeos: la repetición crea reconocimiento.

## El perfil
- Español **de España**, sin acento neutro latino ni de doblaje.
- 30-40 años, el «compañero del cuerpo técnico» de [voz.md](../marca/voz.md): sabe mucho, no presume, te habla de tú.
- Timbre medio-grave, cálido, sin impostar. Nada de voz de anuncio ni de locutor de radio.
- Seguridad tranquila: afirma, no grita. Las pausas pesan más que el volumen.

## Motor: Google Cloud Text-to-Speech, Chirp 3 HD (decidido 19-12-2026)
- Voces nativas de España (`es-ES-Chirp3-HD-<Voz>`), gratis hasta 1 millón de caracteres al mes (un vídeo gasta ~500), uso comercial permitido.
- Script: `_tools/voz.py` (`voces`, `casting`, `locucion`). La clave va en el entorno (Network secret de `texttospeech.googleapis.com`, cabecera `X-Goog-Api-Key`) o en `GOOGLE_TTS_API_KEY` en local; nunca en el repo ni en el chat.
- Voz de marca: **`es-ES-Chirp3-HD-Charon`**, elegida por Samu de oídas el 22-12-2026 entre 6 candidatas (Charon, Orus, Algieba, Alnilam, Iapetus, Schedar). Es el valor por defecto de `_tools/voz.py`. Alcance a ritmo 0,95.
- Ritmo con `--ritmo` (0,25-2,0; 1 = normal) y pausas en el campo `locucion` del manifiesto: `[pause short]`, `[pause]`, `[pause long]`.
- Samu no quiere usar su voz (19-12-2026). Clonar la de Fabián o la de un locutor con permiso sigue siendo posible.

## Cómo se consigue (por orden de preferencia, antes del 19-12)
1. **Voz clonada de una persona real** (Samu, Fabián o un locutor con permiso firmado): 30-60 s de audio limpio grabado con el móvil en una habitación sin eco, leyendo un texto de marca. Se sube con `create_voice` en Higgsfield y queda como Element. Es lo que mejor suena a España y a persona de verdad.
2. **Voz de catálogo** de Higgsfield (`list_voices`) con el modelo `seed_audio`, elegida por casting: la misma frase con 3-4 voces y se elige de oídas.
3. Locución grabada a mano y montada sin IA.

La voz elegida se apunta en `../memoria/decisiones.md` con su `voice_id` y `voice_type`.

**Descartadas (19-12-2026): las voces de catálogo de Higgsfield.** Probamos Julian y Samu la vetó: «no es una voz nativa en español». El catálogo (`list_voices`) no indica idioma ni acento y sus voces son de origen inglés: al hablar español arrastran acento. No se vuelve a usar una voz de catálogo en español. Camino: voz clonada de una persona real (opción 1).

### Grabar la voz para clonar
- Móvil a un palmo de la boca, habitación pequeña con muebles o ropa (sin eco), sin música ni ventilador. Nota de voz o grabadora, el archivo tal cual (m4a, mp3 o wav).
- 45-60 s, leyendo con calma y en el tono del vídeo (contando algo a un compañero, no anunciando). Si te trabas, sigue: se recorta luego.
- Texto para leer: [voz-texto-clonado.md](voz-texto-clonado.md).
- Quien presta la voz da su permiso por escrito (vale un mensaje) y se apunta en `../memoria/decisiones.md`.

## Dirección por etapa
| Etapa | ritmo Google (`speech_rate` en seed_audio) | Cómo |
|---|---|---|
| Alcance | 0,92-1,0 (-10 a 0) | más lento, pausas largas tras cada frase, tensión contenida |
| Valor | 1,0-1,08 (0 a +10) | claro, preciso, cada número bien dicho |
| Conversión | 1,05-1,12 (+5 a +15) | seguro, con energía, sin prisa en el CTA |

## Escribir para que la IA lo diga bien
- Números y siglas **en letra** en el texto de locución: «noventa por ciento», «a ce doble uve erre», «cero coma ocho». En pantalla, en cifra.
- «Clutch» se pronuncia a la inglesa, **kləCH** («clatch»), en cualquier locución (Fabián, 2026-12-24).
- Un punto = una pausa. Frases de 4-12 palabras.
- Nada de paréntesis, barras ni emojis en el texto de voz.
- Se genera **por frases o bloques de 1-3 frases**, no el guion entero de golpe: así se puede repetir una frase sin rehacer todo y el montaje cuadra con los planos.
- Primero la voz, luego los planos: la locución marca la duración de cada plano.
