---
titulo: Un reel al día hasta el 31 de marzo
description: 96 días de reels virales con historias de deportistas, guiones completos y motor para fabricarlos sin créditos
canal: instagram
formato: reel
autor: fabian
fecha: 2026-12-25
estado: borrador
etapa: 02_texto
serie:
lleva_video: sí
---
# Un reel al día hasta el 31 de marzo

## Brief
- Tema: historias de deportistas y ciencia que acaban en una función de Clutch.
- Tipo de vídeo: alcance.
- Objetivo: que nos sigan fisios, readaptadores y preparadores.
- Quién publica: Fabián.
- CTA: síguenos, síguenos y comenta una palabra, o ACCESO (30 días gratis).
- Referencia: el reel del dolor (PR 30). Marca la animación, la música, los efectos, la voz y el texto.

- Enfoque desde el 26-12 (Fabián): no viralizar por viralizar. Tienen que llegar a fisios, preparadores y readaptadores que quieran comprar la app. Eso no es empezar todos igual: ganchos, palabras, entrada a Clutch y cierre cambian de un día al siguiente.
- «Su fisio» o «su cirujano», nunca con el nombre.
- Voz aprobada: la del Cazorla del 26-12, grabada seguida (`motor/voz.py relato`).

## Qué hay aquí
- `calendario.md` y `guiones.md`: para leer. Los genera `montar.py`.
- `historias.py`, `guiones.py` y `guiones/*.txt`: donde se edita. 93 guiones; los otros 3 días ya tenían pieza.
- `guiones/variado-*.txt`: los textos vigentes desde el 26-12; `motor/pro.py` los pasa a cada vídeo.
- `motor/serie.sh`: la cola que graba voz y música y exporta, de uno en uno.
- `motor/`: dibujo, voz, música, sonido y exportación. `reels/`: el código de cada vídeo hecho.
- `hechos.txt`: qué vídeos están terminados.

## Para Samu
- Tu calendario del trimestre tiene 3 virales por semana (lunes, martes y viernes). Fabián quiere uno al día.
- **28 de diciembre:** Fabián pidió el 26-12 que ese día vaya un reel suyo (Andy Murray, los calcetines). Estaba reservado para tu «El martes, otra vez en la camilla» (isquio): te queda libre para otra fecha.
- El resto de tus días no los he tocado: en la columna «Hueco» están marcados, y el resto figura como extra. Tenéis que hablarlo.
- El CTA es doble («síguenos y comenta»), como pidió Fabián el 25-12. Es distinto de la regla de un solo CTA.
- Salen nombres de deportistas sin permiso suyo: sin caras, escudos ni patrocinadores, y con «Clutch no tiene relación con…» en el pie. El riesgo de derechos de imagen sigue ahí.
- Hay que activar la etiqueta de IA de Instagram al subir cada uno.
- El guion del 21 de enero dice «hoy sale»: solo vale si el lanzamiento se confirma.
- El del 15 de febrero (Dembélé y su club) y el del 16 (Eva Carneiro) son delicados: léelos antes.

## Publicación
- Fecha y enlace: uno al día, desde el 26-12-2026.
- Métricas: revisión cada lunes.

Métricas de Instagram, una foto por semana (lunes): [metricas.csv](metricas.csv).

**Para Samu (30-12):** Fabián ha pedido rehacer el contenido hasta el 31-01 sobre los puntos de dolor del cliente (PR 42). Los reels de deportistas de esas fechas quedan sustituidos y sus vídeos se conservan en Drive. Febrero y marzo no cambian por ahora.
