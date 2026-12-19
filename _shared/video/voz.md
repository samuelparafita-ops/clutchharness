# Voz en off · cómo suena Clutch en vídeo

Para el paso de locución de 03_video. **Una sola voz de marca** para todos los vídeos: la repetición crea reconocimiento.

## El perfil
- Español **de España**, sin acento neutro latino ni de doblaje.
- 30-40 años, el «compañero del cuerpo técnico» de [voz.md](../marca/voz.md): sabe mucho, no presume, te habla de tú.
- Timbre medio-grave, cálido, sin impostar. Nada de voz de anuncio ni de locutor de radio.
- Seguridad tranquila: afirma, no grita. Las pausas pesan más que el volumen.

## Cómo se consigue (por orden de preferencia)
1. **Voz clonada de una persona real** (Samu, Fabián o un locutor con permiso firmado): 30-60 s de audio limpio grabado con el móvil en una habitación sin eco, leyendo un texto de marca. Se sube con `create_voice` en Higgsfield y queda como Element. Es lo que mejor suena a España y a persona de verdad.
2. **Voz de catálogo** de Higgsfield (`list_voices`) con el modelo `seed_audio`, elegida por casting: la misma frase con 3-4 voces y se elige de oídas.
3. Locución grabada a mano y montada sin IA.

La voz elegida se apunta en `../memoria/decisiones.md` con su `voice_id` y `voice_type`.

**Voz actual (provisional, 18-12-2026): Julian**, catálogo de Higgsfield, `voice_id` `95429266-c0ac-4137-a209-63b8812b0f23`, `voice_type` `preset`, `seed_audio`, mp3. Primera pieza: isquio 1 (alcance) con `speech_rate` -10.

## Dirección por etapa (`seed_audio`)
| Etapa | `speech_rate` | Cómo |
|---|---|---|
| Alcance | -10 a 0 | más lento, pausas largas tras cada frase, tensión contenida |
| Valor | 0 a +10 | claro, preciso, cada número bien dicho |
| Conversión | +5 a +15 | seguro, con energía, sin prisa en el CTA |

## Escribir para que la IA lo diga bien
- Números y siglas **en letra** en el texto de locución: «noventa por ciento», «a ce doble uve erre», «cero coma ocho». En pantalla, en cifra.
- Un punto = una pausa. Frases de 4-12 palabras.
- Nada de paréntesis, barras ni emojis en el texto de voz.
- Se genera **por frases o bloques de 1-3 frases**, no el guion entero de golpe: así se puede repetir una frase sin rehacer todo y el montaje cuadra con los planos.
- Primero la voz, luego los planos: la locución marca la duración de cada plano.
