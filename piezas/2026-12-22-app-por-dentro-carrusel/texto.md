# Texto · Así es Clutch por dentro

- **Título y fecha:** Así es Clutch por dentro · 2026-12-22
- **Canal:** Instagram (carrusel 4:5, 6 vídeos, 1080×1350, 30 fps)
- **Estado:** borrador → para revisión de Samu
- **Vídeos:** carpeta del proyecto `carruseles/2026-12-22-app-por-dentro/` (`clutch-app-01.mp4` a `06`). No van en el repo.
- **Herramienta y créditos:** montaje propio en HTML + ffmpeg, 0 créditos (sin HeyGen ni Higgsfield)

## Diapositivas

| # | Dur. | Titular | Texto | Qué se ve |
|---|---|---|---|---|
| 1 | 7,5 s | Así es Clutch **por dentro.** | Lo abres y ya sabes a quién mirar primero. | Inicio → Atención → clic en Carga → aviso de ACWR 1,90 |
| 2 | 7 s | Un atleta. **Una sola ficha.** | Dolor, carga, ACWR y perfil físico, juntos. | Ficha: indicadores y radar |
| 3 | 8 s | El pico de carga, **a la vista.** | ACWR, carga semanal y wellness, todo junto. | Pestaña Datos |
| 4 | 8 s | La semana, **de un vistazo.** | Y en cada sesión: bloques, series y reps. | Programación → clic en una sesión → bloques |
| 5 | 7,5 s | Tu biblioteca, **en un segundo.** | Buscas «isquio» y ya tienes los ejercicios delante. | Buscador de ejercicios |
| 6 | 6 s | Pruébala **con tus atletas.** | ACCESO · Escríbelo en comentarios y te damos 15 días de prueba gratis. Lanzamiento esperado · 21·01·2027 | Logo y CTA |

## Caption
Estructura pedida por Fabián (2026-12-22), como la del post de Relay. Sirve para el reel y para el carrusel.

Esto es Clutch.

Abres y ya sabes a qué atleta mirar primero. Su dolor, su carga y su perfil físico están en una sola ficha, y desde ahí preparas la semana con tu biblioteca de ejercicios.

Tus atletas abren un enlace y te dicen cómo están. Sin instalar nada y sin rellenar un Excel.

Hemos creado Clutch para que fisios, readaptadores y preparadores físicos dediquen menos tiempo a buscar datos y más a decidir.

Escribe ACCESO en comentarios y te damos 15 días de prueba gratis. Lanzamiento esperado: 21 de enero de 2027.

## Cómo está hecho
- Capturas a doble resolución de la app en vivo desde el Chrome de Fabián. El cursor, el desplazamiento, el tecleo y los clics se animan después sobre esas capturas: no es una grabación de pantalla continua.
- Nombres de atletas y profesionales cambiados a «Atleta N» y «Fisio 1» solo en pantalla; en la app no se ha modificado ni guardado nada.
- Rehacer: copiar `fuente/capturas/` del proyecto como `diseno/shots/` y descomprimir los logos en `diseno/logos/`; después `node exportar.js 0` … `5`.

## Para Samu
- La barra lateral queda fuera de plano porque la app aún muestra el logo antiguo.
- Los niveles de intensidad salen en inglés («Low», «Moderate») en Programación.
- La ficha usada muestra «Semana 5 de 2» en los criterios de fase (no sale en el vídeo): conviene revisarlo.
- Los vídeos llevan pista de audio en silencio; la música se elige al publicar.

## Versión en un solo vídeo (pedida por Fabián, 2026-12-22)
- 41 s, 30 fps, 0 créditos. Dos medidas en la carpeta del proyecto: `clutch-app-reel-9x16.mp4` (1080×1920, Instagram, cierre en plural: «te damos») y `clutch-app-linkedin-4x5.mp4` (1080×1350, LinkedIn, cierre en singular: «te doy»).
- Intro (0-5,5 s), pedida por Fabián: símbolo de la C solo, se desplaza a la izquierda, sale CLUTCH letra a letra con la estrella, aparece «Elite decisions. Zero noise.» y el símbolo vuelve al centro, gira y se convierte en la espiral que abre la app.
- Después, las 5 pantallas del carrusel a 1,2× y el cierre con ACCESO.
- Fuente: `diseno/video-unico/` (`v.html` + `rv.js`; necesita `shots/` y `logos/` al lado y un servidor local en el puerto 8123).
- Para Samu: no lleva voz ni subtítulos, que pide `_shared/video/estandar.md`. Decidir si se añaden antes de publicar.
