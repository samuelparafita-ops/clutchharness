# Texto · 10 herramientas gratis

- **Título y fecha:** 10 herramientas gratis · 2026-12-24
- **Canal:** LinkedIn (perfil de Fabián, en singular); sirven también para Instagram
- **Estado:** borrador → para revisión de Samu
- **Todas juntas:** https://clutch-herramientas.vercel.app
- **Créditos gastados:** 0

| Herramienta | Gancho para el post | Enlace |
|---|---|---|
| Cuadrante fuerza-velocidad | ¿Le falta fuerza o velocidad? | https://clutch-herramientas.vercel.app/cuadrante |
| ¿Está listo para volver? | Seis meses no es un criterio. | https://clutch-herramientas.vercel.app/vuelta |
| Informe para el médico | El médico no lee tu Excel. | https://clutch-herramientas.vercel.app/informe |
| Sesión lista en 2 minutos | Deja de mandar entrenos en un Excel. | https://clutch-herramientas.vercel.app/sesion |
| Evolución del dolor | Dice que va igual. La gráfica dice otra cosa. | https://clutch-herramientas.vercel.app/dolor |
| ¿Cuántas horas te roba el papeleo? | Trabajas gratis más horas de las que crees. | https://clutch-herramientas.vercel.app/papeleo |
| Test de tu consulta | ¿Tu consulta aprueba? 10 preguntas. | https://clutch-herramientas.vercel.app/test |
| Calculadora de adherencia | El ejercicio no falla. Falla que no lo hace. | https://clutch-herramientas.vercel.app/adherencia |
| Calculadora de RM y cargas | ¿Con cuánto peso debería entrenar hoy tu paciente? | https://clutch-herramientas.vercel.app/rm |
| Paciente que abandona | Cada paciente que abandona te cuesta más de lo que crees. | https://clutch-herramientas.vercel.app/abandono |

## Mensaje privado para quien la pida
Hola, [nombre]. Aquí tienes [la herramienta]: [enlace]
Viene con un ejemplo; escribe encima tus datos. No se guarda nada.
¿Cómo lo haces tú ahora?

## Fuentes
- Cuadrante: [Samozino 2008](https://pubmed.ncbi.nlm.nih.gov/18789803/) y [2012](https://pubmed.ncbi.nlm.nih.gov/21775909/) para el cálculo; [Jiménez-Reyes 2017](https://pmc.ncbi.nlm.nih.gov/articles/PMC5220048) para los cortes de 90 y 110 %; límites en [fiabilidad, 2021](https://pmc.ncbi.nlm.nih.gov/articles/PMC7850492) y [40 deportistas de equipo](https://nih.brage.unit.no/nih-xmlui/handle/11250/2833742).
- Vuelta al deporte (8 lesiones, 86 criterios; el respaldo de cada uno sale en la propia herramienta):
  - Cruzado, 14: [Grindem 2016](https://pmc.ncbi.nlm.nih.gov/articles/PMC4912389) y [guía Aspetar 2023](https://pubmed.ncbi.nlm.nih.gov/36731908/); el 56 de ACL-RSI, de [Gokeler 2017](https://pubmed.ncbi.nlm.nih.gov/27423208/). Pasar los tests y nueva lesión: [metaanálisis 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC11064852/).
  - Isquio, 11: [De Vos 2014](https://repub.eur.nl/pub/57440), [Delphi 2017](https://bjsm.bmj.com/content/51/22/1583), [Londres 2023](https://pubmed.ncbi.nlm.nih.gov/36650032/) (solo el resumen), [van der Horst 2016](https://pmc.ncbi.nlm.nih.gov/articles/PMC4887544). El 2026-12-30 Fabián añadió tres: entrenar al 100 % (criterio de Clutch, sin estudio), velocidad máxima y volumen de HSR ([consenso italiano 2019](https://pmc.ncbi.nlm.nih.gov/articles/PMC6797382)).
  - Aductor, 10: [Serner 2020](https://pmc.ncbi.nlm.nih.gov/articles/PMC6990618). Tobillo, 16: [PAASS 2021](https://pubmed.ncbi.nlm.nih.gov/34158354/).
  - Gemelo, 11: [Green 2022](https://pmc.ncbi.nlm.nih.gov/articles/PMC8761182). Cuádriceps, 9: [consenso italiano 2019](https://pmc.ncbi.nlm.nih.gov/articles/PMC6797382).
  - Aquiles, 6: [Habets 2018](https://pmc.ncbi.nlm.nih.gov/articles/PMC5808052). Hombro, 9: [Matache 2022](https://pesquisa.bvsalud.org/paraguay/resource/es/mdl-34332051) (solo el resumen) y [revisión de 11 estudios](https://pmc.ncbi.nlm.nih.gov/articles/PMC12747614/).
- Dolor: [Farrar 2001](https://pubmed.ncbi.nlm.nih.gov/11690728/), 2 puntos y 30 %. Es dolor crónico, no lesión deportiva.
- RM: [Helms 2016](https://core.ac.uk/download/85256189.pdf) y [Reynolds 2006](https://www.unm.edu/~rrobergs/478RMStrengthPrediction.pdf); fórmulas de Epley y Brzycki.
- Papeleo, abandono, adherencia, test, sesión e informe no usan estudios. Las cifras de partida son ejemplos y así lo dicen.

## Para Samu
- **El cuadrante no calcula lo mismo que la app.** La app cruza IMTP (N/kg) con velocidad máxima (m/s) y usa la mediana del equipo. La herramienta usa F0 y V0 sacados de saltos con carga, y la media del grupo. Decidir si se igualan.
- Los criterios de vuelta al deporte se contrastaron con la literatura el 2026-12-25, a petición de Fabián. Isquio: fuera «varios entrenamientos completos» (el Delphi de 2017 lo descartó como criterio) y dentro la extensión activa de rodilla.
- Validar Fabián: las tres sesiones de ejemplo (rodilla, isquio, tobillo).
- Decisiones de la herramienta, no de un estudio: objetivo de adherencia del 80 % (editable) y las 10 preguntas del test.
- Prueba gratis: 30 días, por ser piezas nuevas. Se cambia en `base/base.js`, constante `DIAS_PRUEBA`.
- El bloque final del cuadrante enseña el cuadrante real de la app (Rendimiento), con IMTP y velocidad máxima. El radar se quitó a petición de Fabián.
- **Fallo en la app:** en Rendimiento, el cuadrante sale por defecto con el CMJ como «Eje fuerza» y el IMTP como «Eje velocidad». Así, un atleta con poca fuerza en el IMTP aparece como «Fuerte, déficit velocidad». Hay que darles la vuelta.
- La app también deja elegir los tests de cada eje; IMTP y velocidad máxima es la pareja de la captura.
- Las capturas del informe y del cuadrante están en tema claro y las demás en oscuro.
- Fuera de esta tanda: semáforo del paciente y carga de la semana (falta decidir los cortes), vuelta a correr y error de medida (falta evidencia).
