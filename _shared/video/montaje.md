# Montaje · de planos sueltos a vídeo terminado

El paso que pone la voz, los subtítulos, los rótulos, la música y el cierre. Lo hace el script `_tools/montar.py`, no una persona a mano, para que todos los vídeos salgan iguales y ninguno salga sin voz ni texto.

```
python3 -I _tools/montar.py piezas/{pieza}/montaje.json --comprobar   # ¿está todo? abre los archivos, no monta
python3 -I _tools/montar.py piezas/{pieza}/montaje.json               # monta
```

Necesita `ffmpeg` (macOS: `brew install ffmpeg`). En `render/` (fuera de git) deja:
- `{pieza}.mp4`: el vídeo.
- `{pieza}-revision.jpg`: inicio, mitad y final de cada plano, con la zona segura marcada. Las deformaciones de la IA suelen salir al final del clip.
- `{pieza}-portada.jpg`: la portada del reel, con el titular dentro del recorte 3:4.

## Animatic o vídeo final
| | Animatic (`"animatic": true`) | Final (por defecto) |
|---|---|---|
| Para qué | validar ritmo, voz y textos antes de gastar en animar | publicar |
| Imágenes fijas | sí, con un acercamiento lento | no monta (salvo `"fijo": true` en ese plano) |
| Clip más corto que su voz | avisa | no monta: se quedaría congelado |
| Clip de menos de 720 px | avisa | no monta |
| Sin música | sí | no monta, salvo motivo en `musica.sin` |
| Sale como | `{pieza}-animatic.mp4` | `{pieza}.mp4` |

## El manifiesto: `piezas/{pieza}/montaje.json`
Copia de [_templates/montaje.json](../../_templates/montaje.json). Un plano por fila del guion, en el mismo orden.

| Campo | Qué es |
|---|---|
| `medios` | carpeta local con los archivos (por defecto, la de la pieza). Los .mp4 y .mp3 nunca entran en git |
| `aviso_ia` | texto del aviso de IA, o `""` si no hay nada realista generado, tampoco la voz ([estandar.md](estandar.md)) |
| `animatic` | `true` mientras haya fotogramas sin animar; se quita para el vídeo final |
| `musica.archivo` | pista con licencia. El script mide su nivel y la deja 13 dB por debajo de la voz |
| `musica.desde`, `musica.bajo_voz` | segundo en el que empieza la pista; dB por debajo de la voz si 13 no convence |
| `musica.sin` | el motivo, si el vídeo va sin música a propósito |
| `planos[].clip` | el plano animado (o una imagen fija, o una grabación de la app) |
| `planos[].desde` | segundo del clip en el que empieza el plano, para usar el mejor tramo |
| `planos[].fijo` | `true` si el plano es una imagen quieta a propósito |
| `planos[].sfx`, `cierre.sfx` | efectos: `[{"archivo": "sfx/golpe.mp3", "en": 0.4, "nivel_db": -14, "dura": 2}]`. `en` son segundos desde el inicio del plano; `nivel_db`, el pico (-8 un golpe, -14 un detalle, -24 un ambiente) |
| `planos[].voz` | la frase de voz de ese plano. **Obligatoria** |
| `planos[].subtitulo` | lo que dice la voz, escrito para leer: cifras en número, `*palabra*` en rojo-naranja. **Obligatorio** |
| `planos[].rotulo` | texto grande de arriba. **Obligatorio en el plano 1** (el gancho). Que añada algo a la voz: si dice lo mismo que el subtítulo, solo se pinta el rótulo |
| `planos[].rotulo_y` | píxeles desde arriba, si el rótulo tapa una cara (por defecto 370) |
| `planos[].mono` | `true` si el rótulo es reloj o dato. Un reloj (`04:59`) corre hacia atrás solo |
| `planos[].duracion` | solo si el plano tiene que durar más que su voz |
| `cierre.cta`, `cierre.linea` | la CTA grande y su línea ([ctas.md](ctas.md)). **CTA obligatoria** |
| `cierre.voz`, `cierre.subtitulo` | la CTA dicha y escrita. **Obligatorias** |
| `cierre.fondo`, `cierre.logo`, `cierre.logo_ancho` | color, PNG y ancho del logo, si no es el cierre de siempre |
| `portada` | `{"plano": 1, "segundo": 1.0, "titular": "..."}`. Por defecto, la mitad del plano 1 con su rótulo |
| `locucion` (en plano o cierre) | lo que dice la voz si no es igual que el subtítulo (números en letra, pausas `[pause]`). Lo usa `_tools/voz.py`, que rellena los `voz` |
| `estilo` | ajustes finos (`palabras_por_bloque`, `pausa_tras_voz`, `recortar_silencios`, tamaños). Normalmente no se toca |

Los archivos pueden ser rutas o **directamente los enlaces que devuelve Higgsfield**: el script los descarga una vez y los guarda en `.cache/`.

## Cómo decide los tiempos
- Antes de medir, el script quita el silencio del principio y del final de cada locución (las voces de Higgsfield traen medio segundo delante y hasta segundo y medio detrás; en un vídeo de 8 planos eso eran 8 s de aire). Las pausas de dentro de la frase se quedan. Se desactiva con `"estilo": {"recortar_silencios": false}`.
- Cada plano dura lo que su voz, más un respiro de 0,25 s. **La voz manda**: si el clip es más corto, se ralentiza hasta un 15 % y, si ni así llega, no monta; si es más largo, se corta.
- **Fotogramas por segundo:** los de los clips (24 en Higgsfield). Pasarlos a 30 repite uno de cada cinco y el movimiento va a tirones.
- **Subtítulos sincronizados con el audio:** el script busca los silencios de la locución y los empareja con la puntuación del subtítulo. Por eso la puntuación importa: una coma escrita donde la voz respira. Los bloques son de hasta 4 palabras y nunca acaban en «en», «de», «un»…
- El cierre dura lo que su voz más 0,6 s, con un mínimo de 2,5 s. Si el cierre lleva `linea`, no se pinta el subtítulo: la CTA y la línea ya son la versión escrita de lo que se dice.
- Todas las voces se igualan entre sí, la música se baja sola cuando se habla y se funde al final. El conjunto queda a -14 LUFS y, si se desvía más de 1, el vídeo no pasa.

## Lo que no hace
- No genera nada: los planos y la voz vienen de 03_video.
- No corrige faltas: el subtítulo sale tal cual se escribe en el manifiesto.
- Transiciones: corte seco entre planos, que es lo que pide el ritmo de un reel. Si un vídeo necesita algo más (pantalla partida, grabación de la app con zoom), se prepara ese plano aparte y entra como un `clip` más.

Pruebas del script, sin gastar nada: `python3 _tools/test_montar.py`.
