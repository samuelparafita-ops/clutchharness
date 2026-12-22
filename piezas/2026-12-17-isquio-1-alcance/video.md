# Vídeo · El martes, otra vez en la camilla

- Enlace (Higgsfield): fotogramas y clips en la biblioteca de la cuenta de Clutch (ids abajo)
- Drive (subcarpeta de la pieza): pendiente de subir. Copia de trabajo en el proyecto: `videos/isquio-1/` (clips/1-7.mp4, `isquio-1-final-v1-sin-musica.mp4`, `isquio-1-final-v2-con-musica.mp4`)
- Herramienta y modelo: fotogramas `nano_banana_3` (`use_case: illustration`), planos `seedance_2_5` 720p, `omni_reference` con `start_image`
- Voz / personajes: Charon (Google Chirp 3 HD, ritmo 0,95); READAPTADOR y JUGADOR de `_shared/video/estilo.md`
- Créditos gastados (22-12): fotogramas 3-7 3,75 · borrador plano 1 12 · 7 planos 720p ~231 · música 4,95

- Montaje: `piezas/2026-12-17-isquio-1-alcance/montaje.json` → render/2026-12-17-isquio-1-alcance.mp4 (31,2 s)

## Fotogramas y clips
| Plano | Fotograma | Clip 720p | Notas |
|---|---|---|---|
| 1 | `6e8f268a-ceac-4848-ae74-14981763364c` (lámina) | `fddaa425-d196-468c-ac56-ef3cca69d639` | el clip se voltea en horizontal (ffmpeg hflip) para que la lesión sea en la pierna izquierda; `desde` 0,8 |
| 2 | `ac9932c7-30fe-4c0c-a5f4-62a7e2e20112` (lámina) | `b9858954-5d39-4f54-be3b-d953343344de` | `rotulo_y` 290 para no tapar la cabeza |
| 3 | `03c89dcd-1dab-4d0a-a8af-c2b043adafeb` | `46c76e96-8e60-4390-8d15-6e9b540a4413` | |
| 4 | `3218916c-6123-4bdd-8f20-9456670ac1ac` | `83d5dd79-9da0-4a46-ab19-ef82f20f21e0` | |
| 5 | `e7e4dc8c-6b42-4c83-a4dd-0ab914a17272` | `4546568c-c202-470c-b1b1-ccd172cb1adf` | |
| 6 | `a7cc979f-749e-4bea-9aa4-720092be46d4` | `b02b8923-49f3-4ba1-91d3-118127e7bbfe` | |
| 7 | `2ba0d9c5-ac7a-489d-b160-99bee39a2f0b` | `275b0f99-61e5-4332-9d5c-fb88caddd5dc` | sin rótulo: con el acercamiento tapaba la cara |

Borrador 480p del plano 1: `ec87012e-ae1f-4a97-b49b-86fa87227a30` (sirvió para comprobar que el dibujo aguanta al animarlo).

## Revisión (estandar.md)
- [ ] Visto entero dos veces en un móvil, con sonido y sin él (Samu)
- [x] Voz de principio a fin (Charon, elegida de oídas por Samu)
- [x] Subtítulos sin faltas
- [x] Gancho legible en el primer fotograma
- [x] Ningún texto en zonas que tapa la interfaz (hoja de revisión mirada)
- [x] Sin texto ni logos inventados por la IA; nada deforme
- [ ] CTA dicha y escrita; su destino existe (falta la cuenta de Instagram)
- [x] Todo dibujado según `_shared/video/estilo.md`
- [x] Aviso de IA en el vídeo; etiqueta de IA al subir
- [x] Música con licencia para cuenta de empresa: ElevenLabs Music v2.5 en Higgsfield (job 074d4577-7a9c-48dd-8f89-a9b369aecc5c), instrumental de 34 s, pulso grave y acorde final; 13 dB bajo la voz y se aparta sola cuando habla
- [x] Música y efectos sin tapar ninguna palabra (medido: rellena los huecos entre frases, la voz manda)
- [ ] Portada dentro del recorte 3:4

## Notas
- Los clips de Seedance salen a 720x1280 y el montaje los amplía a 1080: pierden algo de nitidez. Si hace falta más calidad, finalizar a 1080p cuesta bastante más (64 créditos por un borrador de 4 s).
- El fotograma inicial no siempre se respeta del todo en `omni_reference` (el plano 7 arranca mirando abajo): mirar el clip entero antes de montarlo.
