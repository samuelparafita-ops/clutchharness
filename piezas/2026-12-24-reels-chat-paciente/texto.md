# Texto · Reels de chat con el paciente

- **Fecha:** 2026-12-24 · **Canal:** Instagram (sirven igual en TikTok) · **Estado:** borrador → para revisión de Samu
- **Vídeos:** carpeta del proyecto `reels/2026-12-24-chat-paciente/`. No van en el repo.
- **Herramienta y créditos:** HTML + ffmpeg, 0 créditos. Capturas reales de la app; el cursor y los recuadros se animan encima.

## Reel 1 · Un número del 0 al 10 (18 s)
| Tiempo | Qué se ve |
|---|---|
| 0-10 s | Rótulo «Pedirle a un paciente un número del 0 al 10». Chat: Del 0 al 10, ¿cuánto te duele? / Bueno / Un número / Molesta / Del 0 al 10 / Depende / ¿De qué? / audio de 4:37 |
| 10-15 s | «En Clutch abre su enlace y marca un número.» Escala de dolor del reporte y ficha con Dolor 6/10 |
| 15-18 s | Logo · Escribe ACCESO y te damos 15 días de prueba gratis · Lanzamiento esperado: 21·01·2027 |

**Caption**

Del 0 al 10, ¿cuántas veces te ha pasado?

Hemos creado Clutch para que tu paciente abra un enlace, marque su dolor y tú lo veas en su ficha.

Envíaselo a ese compañero que también colecciona audios de cuatro minutos.

Escribe ACCESO y te damos 15 días de prueba gratis.

## Reel 2 · ¿Has hecho los ejercicios? (17,6 s)
| Tiempo | Qué se ve |
|---|---|
| 0-10 s | Rótulo «Preguntarle a un paciente si ha hecho los ejercicios». Chat: ¿Qué tal los ejercicios? / Genial / ¿Los has hecho todos? / Casi todos / ¿Cuántos días? / Uno / ¿Uno? / Bueno, los miré |
| 10-14,6 s | «En Clutch lo ves antes de preguntar.» Inicio, aviso de Adherencia |
| 14,6-17,6 s | El mismo cierre |

**Caption**

Los miró. Con mucha atención, eso sí.

En Clutch tu paciente contesta un cuestionario semanal y, si la adherencia baja, te sale un aviso en la pantalla de inicio.

Etiqueta al compañero que oye esto cada lunes.

Escribe ACCESO y te damos 15 días de prueba gratis.

## Para Samu
- No llevan voz en off ni música, que pide `_shared/video/estandar.md`: la historia se lee en el chat y solo suenan los mensajes. Decidir si se acepta como excepción para este formato.
- La pantalla dice «atleta» y el rótulo «paciente», a propósito: se habla a fisios que trabajan uno a uno.

## Rehacer
Copiar `carruseles/2026-12-22-app-por-dentro/fuente/capturas/` del proyecto como `diseno/shots/`. Después, en `diseno/`: `node exportar.js 0`, `python3 audio.py 0` y unir los dos con ffmpeg (igual con `1`).
