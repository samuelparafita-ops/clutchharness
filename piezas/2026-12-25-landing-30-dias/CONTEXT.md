---
titulo: Landing para pedir 30 días de prueba
description: Página con formulario para solicitar acceso; destino de la CTA «acceso»
canal: instagram
formato: página web
autor: fabian
fecha: 2026-12-25
estado: borrador
etapa: conversión
serie:
lleva_video: no
---
# Landing para pedir 30 días de prueba

Ficha de la pieza. El estado de arriba nombra el último paso aprobado (ver `CONTEXT.md` de la raíz).

## Brief
- Tema: formulario para pedir los 30 días de prueba (campos, opciones y mensaje final, los que escribió Fabián)
- Objetivo (alcance, leads, autoridad): leads
- Quién publica: la marca
- CTA (síguenos · comenta PALABRA + recurso · acceso a la app): acceso a la app
- Referencias: `_shared/marca/`, capturas reales de la app (22-12-2026)

## Cómo funciona
- `web/` es la página. Al enviar, `formulario.js` añade una fila a la tabla `solicitudes` del proyecto de Supabase `clutch-solicitudes` (`base-de-datos.sql`).
- La página solo puede añadir filas. Se leen, se marcan como contactadas y se exportan desde el panel de Supabase, con la cuenta de Fabián.
- `api/latido.js` toca la base una vez al día para que el plan gratuito no la pause.

## Cómo se cambia
1. Edita `web/`, haz commit y push.
2. Despliegue nuevo del proyecto `clutch-acceso` de Vercel (equipo BUILT FROM HEALTH) con `vercel.json`, `package.json`, `build.sh`, `api/latido.js` y un `ref.txt` con el commit. No se publica solo.

## Para Samu
- Falta el responsable de los datos en `web/privacidad/index.html` (marcado como pendiente). Hasta que esté, no se difunde el enlace.

## Publicación
- Fecha y enlace: https://clutch-acceso.vercel.app
- Métricas:
