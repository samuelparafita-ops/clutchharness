# Montaje · de planos sueltos a vídeo terminado

El paso que pone la voz, los subtítulos, los rótulos, la música y el cierre. Lo hace el script `_tools/montar.py`, no una persona a mano, para que todos los vídeos salgan iguales y ninguno salga sin voz ni texto.

```
python3 -I _tools/montar.py piezas/{pieza}/montaje.json --comprobar   # ¿está todo?
python3 -I _tools/montar.py piezas/{pieza}/montaje.json               # monta
```

Necesita `ffmpeg` (macOS: `brew install ffmpeg`). El vídeo sale en `render/{pieza}.mp4` (fuera de git) con una hoja de revisión `render/{pieza}-revision.jpg`: un fotograma por plano para mirar los textos de un vistazo.

## El manifiesto: `piezas/{pieza}/montaje.json`
Copia de [_templates/montaje.json](../../_templates/montaje.json). Un plano por fila del guion, en el mismo orden.

| Campo | Qué es |
|---|---|
| `medios` | carpeta local con los archivos (por defecto, la de la pieza). Los .mp4 y .mp3 nunca entran en git |
| `aviso_ia` | texto del aviso de IA, o `""` si no hay nada realista generado ([estandar.md](estandar.md)) |
| `musica.archivo`, `musica.volumen` | pista con licencia; volumen 0,12-0,2. Opcional |
| `planos[].clip` | el plano animado (o una imagen fija, o una grabación de la app) |
| `planos[].voz` | la frase de voz de ese plano. **Obligatoria** |
| `planos[].subtitulo` | lo que dice la voz, escrito para leer: cifras en número, `*palabra*` en rojo-naranja. **Obligatorio** |
| `planos[].rotulo` | texto grande de arriba. **Obligatorio en el plano 1** (el gancho) |
| `planos[].mono` | `true` si el rótulo es reloj o dato (`04:59`) |
| `planos[].duracion` | solo si el plano tiene que durar más que su voz |
| `cierre.cta`, `cierre.linea` | la CTA grande y su línea ([ctas.md](ctas.md)). **CTA obligatoria** |
| `cierre.voz`, `cierre.subtitulo` | la CTA dicha y escrita. **Obligatorias** |
| `locucion` (en plano o cierre) | lo que dice la voz si no es igual que el subtítulo (números en letra, pausas `[pause]`). Lo usa `_tools/voz.py`, que rellena los `voz` |
| `estilo` | ajustes finos (`palabras_por_bloque`, `pausa_tras_voz`, `recortar_silencios`, tamaños). Normalmente no se toca |

Los archivos pueden ser rutas o **directamente los enlaces que devuelve Higgsfield**: el script los descarga una vez y los guarda en `.cache/`.

## Cómo decide los tiempos
- Antes de medir, el script quita el silencio del principio y del final de cada locución (las voces de Higgsfield traen medio segundo delante y hasta segundo y medio detrás; en un vídeo de 8 planos eso eran 8 s de aire). Las pausas de dentro de la frase se quedan. Se desactiva con `"estilo": {"recortar_silencios": false}`.
- Cada plano dura lo que su voz, más un respiro de 0,25 s. **La voz manda**: si el clip es más corto, se congela el último fotograma; si es más largo, se corta.
- Los subtítulos se trocean en bloques de hasta 4 palabras, cortando en la puntuación, y cada bloque dura en proporción a sus letras.
- El cierre dura lo que su voz más 0,6 s, con un mínimo de 2,5 s. Si el cierre lleva `linea`, no se pinta el subtítulo: la CTA y la línea ya son la versión escrita de lo que se dice.
- La música se baja sola cuando habla la voz y se funde al final. Todo se normaliza a -14 LUFS.

## Lo que no hace
- No genera nada: los planos y la voz vienen de 03_video.
- No corrige faltas: el subtítulo sale tal cual se escribe en el manifiesto.
- Transiciones: corte seco entre planos, que es lo que pide el ritmo de un reel. Si un vídeo necesita algo más (pantalla partida, grabación de la app con zoom), se prepara ese plano aparte y entra como un `clip` más.
