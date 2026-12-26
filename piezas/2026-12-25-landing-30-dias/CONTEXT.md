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
- La landing solo puede añadir filas. Se ven en `/panel` (`web/panel/`): tabla, casilla de contactado, botón de eliminar y descarga para Excel. Se entra con correo y contraseña.
- Entra quien tenga usuario en Supabase (Authentication, Users) **y** su correo en la tabla `privado.administradores`. Ahora, solo el correo de Clutch.
- Eliminar en el panel borra la fila de la base de datos y no se puede deshacer.
- `api/latido.js` toca la base una vez al día para que el plan gratuito no la pause.

## Cómo se cambia
1. Edita `web/`, haz commit y push.
2. Despliegue nuevo del proyecto `clutch-acceso` de Vercel (equipo BUILT FROM HEALTH) con `vercel.json`, `package.json`, `build.sh`, `api/latido.js` y un `ref.txt` con el commit. No se publica solo.

## Para Samu
- El aviso de privacidad (`web/privacidad/index.html`) solo dice «Clutch» y el correo: Fabián decidió el 2026-12-25 no poner nombre o empresa, NIF ni dirección. El RGPD pide identificar al responsable, así que está incompleto.

## Publicación
- Fecha y enlace: https://clutch-acceso.vercel.app
- Métricas:
