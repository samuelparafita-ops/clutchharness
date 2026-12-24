---
autor: fabian
fecha: 2026-12-24
duracion_aprox: varios hilos a lo largo del día
canales: [instagram, linkedin]
creditos: { heygen: 0, higgsfield: 0 }
---
# Reels virales y herramientas gratis

## Objetivo
Viralizar Instagram para vender la app y captar por LinkedIn con herramientas gratis.

## Qué se hizo
- Reel «Así se rompió Lamine Yamal» (55 s) y dos reels de chat con el paciente: [PR 30](https://github.com/samuelparafita-ops/clutchharness/pull/30).
- Calculadora de asimetría, con post e imagen: [PR 29](https://github.com/samuelparafita-ops/clutchharness/pull/29), publicada en https://calculadora-asimetria.vercel.app.
- 10 herramientas gratis: [PR 31](https://github.com/samuelparafita-ops/clutchharness/pull/31), publicadas en https://clutch-herramientas.vercel.app.

## Cómo (skills, herramientas, modelos, prompts clave)
- Reels: HTML y Three.js exportados con ffmpeg; voz Qwen3-TTS; música ACE-Step 1.5.
- Herramientas: HTML sin servidor, publicadas en Vercel.
- Referencias de Instagram: Sort Feed.

## Archivos
- `_shared/video/reel-animado.md` (nuevo), `_shared/video/voz.md`, `_shared/memoria/aprendizajes.md`, `_shared/memoria/decisiones.md`

## Resultado
Reel final entregado y herramientas en línea. Todavía no hay métricas.

## Pendiente / para el otro socio
**Samu**
- Fallo en la app: en Rendimiento, el cuadrante sale por defecto con el CMJ como eje de fuerza y el IMTP como eje de velocidad. Están al revés.
- Confirmar los cortes de 85 y 90 % de la calculadora, y si el color sale del peor porcentaje.
- Decidir si el cuadrante de la herramienta (saltos con carga, media) y el de la app (dos tests, mediana) se igualan.
- Cerrar con Fabián: «Reel animado» frente al estilo dibujado, la voz y el aviso de IA; 15 o 30 días de prueba; y la palabra del CTA, ACCESO en estas piezas y CLUTCH en `video/ctas.md`.

**Fabián**
- Revisar los criterios de vuelta al deporte y las tres sesiones de ejemplo antes de compartirlas.
- Escuchar entero el reel de Lamine, y decidir qué hacer con la foto de prensa del cierre si se va a promocionar.
- Vercel: el plan gratuito no permite uso comercial.
