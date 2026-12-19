# Dossier comercial · para posibles clientes

PDF de 16 páginas (A4 apaisado, fondo negro) para enviar a fisios, readaptadores, preparadores y clínicas.
PDF entregado: `/mnt/project-files/comercial/Clutch_Dossier_comercial_v4.pdf` (los PDF no se suben al repo).

- Fuente: `dossier.html` (+ `img/`). Contenido sacado de `../producto.md`, `../identidad.md` y `../mensajes.md`.
- v4 (19-12-2026): ajustado al alcance real de la v2 (doc «Alcance de la iteración CLUTCH v2»): fuera GPS, ACWR, Match Day, CSV, criterios automáticos; nueva página «En camino».
- Las pantallas de la app son **maquetas ilustrativas con datos ficticios**, hechas en HTML. Cuando haya capturas reales, se sustituyen.
- Regenerar: `node render.js "$PWD/dossier.html" salida.pdf` (Playwright + Chromium).

Para Samu / pendiente:
- Confirmar si en un dossier de venta enseñamos la tabla completa de precios (en contenido de redes no se hace).
- Contacto: CTA de WhatsApp https://wa.link/xaqfqd (botón + QR en la última página y en Planes).
- Capturas reales de la app para sustituir las maquetas.
- Página de comparación de planes: pendiente de que Fabián diga qué incluye cada plan (no inventarlo).
- Para Samu: `_shared/marca/producto.md` describe la versión completa; no coincide con el alcance de la v2.
