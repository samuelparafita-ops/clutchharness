# Dossier comercial · para posibles clientes

PDF de 18 páginas (A4 apaisado, fondo negro) para enviar a fisios, readaptadores, preparadores y clínicas.
PDF entregado: `/mnt/project-files/comercial/Clutch_Dossier_comercial_v12.pdf` (los PDF no se suben al repo).

- Fuente: `dossier.html` (+ `img/`). Contenido sacado de `../producto.md`, `../identidad.md` y `../mensajes.md`.
- v4 (19-12-2026): ajustado al alcance real de la v2 (doc «Alcance de la iteración CLUTCH v2»): fuera GPS, Match Day, CSV, criterios automáticos; nueva página «En camino».
- Las pantallas de la app son **maquetas ilustrativas con datos ficticios**, hechas en HTML. Cuando haya capturas reales, se sustituyen.
- Regenerar: `node render.js "$PWD/dossier.html" salida.pdf` (Playwright + Chromium).

Para Samu / pendiente:
- Confirmar si en un dossier de venta enseñamos la tabla completa de precios (en contenido de redes no se hace).
- Contacto: CTA de WhatsApp https://wa.link/xaqfqd (botón + QR en la última página y en Planes).
- Capturas reales de la app para sustituir las maquetas.
- Página «Qué incluye cada plan» (v5, aprobada por Fabián 19-12-2026): Básico = 1 profesional y 25 atletas activos; Pro = 5 profesionales y 60 atletas activos + comparativas de grupo, Mi Clínica completa, cuestionario semanal y adherencia, informe de wellness del equipo.
- **Para Samu:** confirmar que la app puede limitar atletas activos y profesionales por plan, y separar esas funciones entre Básico y Pro.
- Para Samu: `_shared/marca/producto.md` describe la versión completa; no coincide con el alcance de la v2.
- v6: carga interna/externa y ACWR SÍ están en la app (Fabián, 19-12-2026); solo falta decidir la fórmula. Van en el Básico.
- v7: el Pro añade soporte directo con los desarrolladores y código de afiliado (Fabián, 19-12-2026). Código de afiliado (v8, en los dos planes): días gratis por cada profesional que se suscribe con tu código. Mensual 15/30, semestral 30/45, anual 45/60 días (Básico/Pro).
- v9: orden final de la parte comercial: Qué incluye cada plan → Tarifas → Referidos («Recomienda Clutch. Llévate meses gratis.»).
- v10 (20-12-2026): textos revisados contra la app en vivo: umbrales editables, calendario, anamnesis, notas, radar de perfil físico, simetría/LSI, catálogo de tests, rendimiento de equipo, migración desde Excel/CSV, cartera y renovaciones. «En camino» reducido a 6.
- v11 (20-12-2026): capturas reales (img/real/) de la cuenta de pruebas con datos de ejemplo (Atleta 1–8, importados por Migración; se pueden deshacer 7 días desde Migración › Importaciones anteriores). La app aún usa el logo antiguo.
- v12 (22-12-2026): el plan Pro añade «La app con tu marca» (logo, colores e imagen propios). Fabián confirma que estará disponible en el lanzamiento.
