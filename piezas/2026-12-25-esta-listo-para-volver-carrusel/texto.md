# Texto · ¿Le dejas volver a jugar? (carrusel)

- **Título y fecha:** ¿Le dejas volver a jugar? · 2026-12-25
- **Canal:** Instagram (carrusel 4:5, 6 diapositivas, 1080×1350), en plural
- **Estado:** borrador → para revisión de Samu
- **Archivos:** carpeta del proyecto `carruseles/2026-12-25-esta-listo-para-volver/`. La 1 es un vídeo de 9,4 s sin sonido; el .mp4 no va al repo.
- **Herramienta y créditos:** Three.js + ffmpeg, con movimientos captados de personas reales (CMU). 0 créditos.
- **Objetivo:** que nos sigan fisios y entrenadores, y dar acceso a «[¿Está listo para volver?](https://clutch-herramientas.vercel.app/vuelta)».

## Diapositivas

| # | Titular | Texto | Visual |
|---|---|---|---|
| 1 | ¿Le dejas **volver a jugar?** | Cruzado · 6,7 meses desde la operación. Corre ✓ Salta ✓ No le duele ✓ · Decide antes de deslizar | **VÍDEO:** el atleta corre, salta y el fisio le dobla la rodilla en la camilla; se va marcando cada casilla. Al final, los dos de pie: él con el balón, el fisio de brazos cruzados te mira |
| 2 | Eso se ve. **Esto, no.** | Corre, salta y no le duele. Pero al medirlo: | Captura de la herramienta: «Todavía no, 8 de 14», lo que le falta y lo que no se ha medido |
| 3 | De los seis, **dos pesan más.** | Un estudio los relacionó con volver a lesionarse. Cuádriceps por debajo del 90 % de la otra pierna: 33 % (15 de 45); por encima: 12,5 % (3 de 24). Esperar a los 9 meses: −51 % de riesgo con cada mes de espera, hasta el noveno | Barras y el cuádriceps encendido |
| 4 | 8 lesiones. **83 criterios.** | Eliges la lesión, marcas lo que cumple y ves qué le falta y qué respalda cada criterio. | Capturas de la herramienta |
| 5 | Y en Clutch, **en su ficha.** | Pones los criterios de cada fase y los vas marcando. Queda quién lo marcó y qué día, junto a su dolor y su carga. | Pantallas reales de la app |
| 6 | Síguenos y comenta **VUELTA** | Te enviamos gratis la herramienta para saber qué le falta a tu paciente. | El fisio y su atleta |

## Caption

Cruzado. 6,7 meses desde la operación. Corre, salta y no le duele. ¿Le dejas volver a jugar?

En nuestro ejemplo cumple 8 de 14 criterios. Le faltan cinco y hay uno que nadie ha medido.

Dos de ellos pesan más, porque un estudio los relacionó con volver a lesionarse: la fuerza de cuádriceps comparada con la otra pierna y esperar a los 9 meses.

Lo hemos metido todo en una herramienta gratis: 8 lesiones, 83 criterios y qué respalda cada uno. No da el alta. Eso lo decides tú, con todo delante.

¿Eres fisio o entrenador? Síguenos y comenta VUELTA. Te la enviamos.

Anatomía: BodyParts3D, © The Database Center for Life Science (CC BY 4.0). Movimiento: mocap.cs.cmu.edu (NSF EIA-0196217).

#fisioterapia #readaptaciondeportiva #preparacionfisica #cruzado #LCA

## Respuesta a quien comente VUELTA
> Aquí la tienes: https://clutch-herramientas.vercel.app/vuelta. Viene con un ejemplo de cruzado; cámbialo por tu paciente. ¿Qué lesión estás llevando ahora?

## Fuentes
- **33 % y 12,5 %, y 51 % por mes:** [Grindem et al., 2016](https://pmc.ncbi.nlm.nih.gov/articles/PMC4912389). 106 deportistas de deportes de giro. Los porcentajes son de los que volvieron al deporte de más exigencia (45 por debajo del 90 % y 24 por encima).
- **8 de 14:** el ejemplo que trae la propia herramienta (cruzado, 203 días). 5 no cumple y 1 sin medir. No es un paciente real.
- **8 lesiones y 83 criterios:** herramienta a 25-12-2026 (PR 31). Si cambian, hay que rehacer la 4.
- **Pantallas de Clutch:** captura del 22-12-2026. Se ha tapado «Semana 5 de 2», que sale mal en la app.

## Para Samu
- **Calendario:** encaja en el sábado 2 de enero («Vuelta al deporte», comenta VUELTA). El viernes 5 de febrero hay un reel con una pregunta muy parecida («Mes 9, sin dolor y con el club llamando»): conviene darle otro enfoque.
- [ctas.md](../../_shared/video/ctas.md) pide una sola CTA. Aquí hay dos (seguir y comentar) porque lo pidió Fabián el 25-12-2026 para los posts de Instagram.
- No escribir que cumplir los criterios evita recaídas: es una asociación.
- El vídeo va sin sonido. Al subirlo se puede añadir música desde Instagram. Activar la etiqueta de IA.
- Los muñecos son genéricos (Quaternius, CC0), sin escudos ni parecido con nadie.
- El enlace se envía a mano a quien comente.

## Rehacer
En `diseno/`, con `fuente/` de la carpeta del proyecto: descomprimir `lib.tar.gz` ahí y copiar `app-datos.png` a `img/`.
- Vídeo: `node exportar-portada.js video 3`. Pruebas sueltas: `node exportar-portada.js foto 1,3,5`. Fondo de la 6: `node exportar-portada.js fondo`.
- Diapositivas 2 a 6: `node exportar.js`.
- `sala.js` es el escenario, `jugador.js` y `cuerpo.js` los muñecos y `musculo.html` la pierna de la 3.
