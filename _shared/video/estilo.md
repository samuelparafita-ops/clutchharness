# Estilo de los vídeos · dibujado

Para 03_video y para escribir prompts en 02_texto. **Única fuente del estilo:** los demás ficheros enlazan aquí y no repiten la coletilla.

**La regla (Samu, 2026-12-22):** nada de vídeos realistas ni personas realistas. Todo lo que se genera es dibujado, en la línea de las cuentas de [referencias.md](referencias.md). Lo único real que sale en pantalla es la app, grabada.

**Estado:** aprobado por Samu el 2026-12-22 con la lámina de estilo de abajo. Probado al animar el mismo día con el vídeo isquio 1: la línea, las sombras y los colores aguantan el movimiento sin volverse 3D ni foto.

## Cómo es
Cómic deportivo animado en 2D, de noche, con peso y profundidad. No es un dibujo plano de vectores.

| Rasgo | Sí | No |
|---|---|---|
| Línea | tinta oscura con grosor que varía: gruesa en la silueta, fina en los pliegues | contorno uniforme de icono o de vector |
| Sombra | dos tonos de corte duro y masas de negro | degradados suaves, piel con poros, volumen de render |
| Color | negros azulados, césped verde apagado, piel cálida, plata en los bordes | todo gris; morado neón o azul intenso (son de las referencias) |
| Acento | rojo-naranja `#FF3734` a `#FF8F4C` en **una** cosa por plano: la que cuenta la voz | brillos por todas partes |
| Luz | focos de estadio a contraluz que recortan la figura en plata | luz plana de frente |
| Fondo | tres capas (primer término, personaje, grada o sala), más simple que el personaje | fondo vacío o con tanto detalle como la figura |
| Encuadre | escorzo, picados, siluetas, primeros planos de manos y objetos | siempre de espaldas, centrado y a la misma distancia |
| Personas | adultos de proporción natural, cara simplificada y expresiva | caras fotográficas, anime infantil, parecido con un jugador real |

## Por qué falló la prueba del 17-12, y qué cambia
| Qué se vio | Qué se hace ahora |
|---|---|
| gris de arriba abajo, plano | el prompt pide color, dos tonos de sombra, contraluz y capas; se quita «flat» y «vector» |
| el brillo caía en la rodilla, no en el isquio | se nombra el sitio: *«back of the thigh, between the buttock and the knee»*; si cae mal, se repite el fotograma |
| el jugador recordaba a uno real | personajes con rasgos fijos (abajo); el parecido se rechaza |
| manos con bata blanca | chaqueta técnica gris; nada de bata |
| tres planos en un solo clip de 15 s | un fotograma aprobado y un clip por plano |
| sin voz, texto ni historia | animatic aprobado antes de animar ([higgsfield.md](higgsfield.md)) |

## Coletilla para fotogramas
Se copia igual al final de cada prompt de imagen:
```
STYLE: hand-drawn 2D animation frame in the look of a sports graphic novel. Expressive dark ink line, thick on the silhouette and thin on the folds. Hard-edged two-tone cel shading with large solid black shadow shapes. Blue-black night shadows, muted green grass, warm natural skin colour, silver rim light from stadium floodlights behind the figure. One single red-orange accent (#FF3734 to #FF8F4C) on the key element only, everything else restrained. Painted background in clear layers, simpler than the characters. Adult proportions, simplified expressive faces. Vertical 9:16, empty dark space in the upper third. Not photorealistic, no photographic skin, no 3D render, no flat vector icon look, no white coats, no text, no numbers, no logos, no resemblance to any real person.
```

## Coletilla para animar
Se añade al final del prompt de animación, que describe solo el movimiento:
```
2D hand-drawn animation. Keep the exact ink line, hard cel shading and colours of the start frame in every frame. The drawing never turns into live action or 3D. No text, no logos.
```

## Personajes
Se copian igual y se pasan además como referencia. Rasgos exagerados a propósito: tienen que reconocerse en silueta.
- **READAPTADOR:** `the REHAB SPECIALIST, a drawn adult man in his early 30s, tall and lean, angular face, short full dark beard, dark hair combed back, dark grey technical jacket with a high zipped collar, black smartwatch on the left wrist`
- **JUGADOR:** `the FOOTBALLER, a drawn adult man aged 23, athletic, clean-shaven round face, thick curly dark hair with shaved sides, plain charcoal football kit with a thin silver line down the shorts, no crest, no number`

## Lámina de estilo (aprobada por Samu, 2026-12-22)
Trabajos de Higgsfield (`nano_banana_3`) que se pasan como `image_references`:

| Qué | Id |
|---|---|
| READAPTADOR, hoja | `749d2147-36fa-4deb-b7a7-10814933ea7b` |
| JUGADOR, hoja | `3e45a575-bb44-49f2-ad56-a5d4885978c9` |
| Estadio (sale el isquio derecho; en la lámina va volteado para que sea el izquierdo, como en la sala) | `6e8f268a-ceac-4848-ae74-14981763364c` |
| Sala | `ac9932c7-30fe-4c0c-a5f4-62a7e2e20112` |

Lo aprendido al hacerla: la segunda hoja con la primera como referencia de estilo sale con la misma mano; la transparencia se extendió al gemelo hasta pedir que *solo* el muslo fuera transparente; un detalle se corrige mejor pasando la imagen y diciendo «redraw this exact image, change only…» que repitiendo el prompt entero. La pierna lesionada es siempre la misma en toda la pieza: se comprueba plano a plano.

## Cuando toca explicar: anatomía dibujada
El recurso de @clinify.es, con nuestra línea. En el mismo dibujo, la piel de la zona se vuelve transparente y deja ver el músculo:
```
the skin of the back of the thigh, between the buttock and the knee, becomes transparent like an x-ray drawing and reveals the hamstring muscle drawn in ink with clean fibres, glowing red-orange; the rest of the body stays in dark silhouette
```
Limpia y sin sangre. Un profesional la va a mirar: si el músculo no está donde toca, el plano se rechaza.

## Orden de trabajo
1. **Lámina de estilo (hecha):** los dos personajes y dos escenas (estadio y sala), los cuatro con `use_case: illustration` para que los haga el mismo modelo. Solo se repite si Samu cambia el estilo.
2. Cada fotograma lleva como `image_references` la lámina y los personajes que salen, además de la coletilla. Las palabras solas no mantienen el estilo de un plano a otro.
3. Modelo de imagen: `auto` con `use_case: illustration` (0,75 créditos por imagen a 2K el 22-12-2026).
4. Vídeo: desde el fotograma aprobado, con `seedance_2_5`, `mode: omni_reference`, el fotograma como `start_image` y la hoja del personaje que sale como `image_references`; `resolution: 720p`, `aspect_ratio: 9:16`, `generate_audio: false` y la coletilla para animar al final. Cuesta 28 créditos por 4 s, 35 por 5 s y 42 por 6 s (22-12-2026). Un borrador a 480p (`draft: true`) cuesta 12 por 4 s y sirve para probar un movimiento difícil, pero no para publicar: pasarlo a 1080p cuesta 64. Lo aprendido: el clip no siempre arranca igual que el fotograma (mirar el clip entero); si la lesión sale en la pierna que no toca, se anima el fotograma tal cual y se voltea el clip con `ffmpeg -vf hflip`; un acercamiento de cámara sube la cabeza hasta el rótulo, así que se mira el último fotograma y se ajusta `rotulo_y` o se quita el rótulo.

## Se rechaza si
Parece una foto o un render; la línea desaparece al moverse; cambia la cara, la barba, el pelo o la ropa; el acento sale en más de un sitio o en el sitio equivocado; todo se ve gris a tamaño de móvil; se parece a alguien real. Más lo de [higgsfield.md](higgsfield.md).
