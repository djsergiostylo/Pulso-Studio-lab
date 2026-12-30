# Pulso Studio — versiones

Regla: `index.html` = versión actual. Cada versión estable se guarda en `versions/pulso-studio-vX.Y.html` ANTES de tocar nada.

| Versión | Fecha | Qué incluye |
|---|---|---|
| v1.0 | 2026-10-29 | Base estable: fusión Pocket Sub + Pulso 16 + AbletoWeb, 9 canales, pestañas agrupadas, audio 48 kHz, STAB precalculado, limitador sin cambio en Play, export fuera de Claude. Suena OK en PC. |
| v1.1 | 2026-10-29 | EQ tipo Pro-Q: hasta 8 bandas por canal y master, campana/shelf/notch, cortes de graves y agudos 12–96 dB/oct, Q ajustable, 10 Hz–24 kHz, doble toque crea banda, presets Sin sub / Sin graves. Proyectos antiguos se migran solos. |
| v1.2 | 2026-10-30 | Layout compacto "Directo": secuenciador en 1 línea por pista, mezclador con faders + M/S y 6 macros (DJ, Reverb, Delay, Drive, Sidechain, Master) siempre visibles bajo el grid, herramientas y ajustes plegados. Arregla gráficas de FX/Master rotas en v1.1. |

## Pendiente → v1.2
- Deshacer 20 pasos, Song→abrir patrón, ACID 32 pasos.

## v1.2.1 (rama nueva en git)
Desde aquí cada cambio es un commit con etiqueta (c01, c02…). Revertir uno: `git revert <etiqueta>`. Volver a un punto: `git checkout <etiqueta>`.

| Etiqueta | Fecha | Qué cambia | Cómo revertir |
|---|---|---|---|
| v1.2.1 | 2026-10-30 | Punto de partida: copia de v1.2, solo cambia la etiqueta de versión | — |

Mejoras previstas: 1) pantalla completa y pestañas abajo, 2) gestos y vibración, 3) kits/presets de sonido, 4) más pistas y capas, 5) separar el código en archivos.

## v1.5 (2026-10-30)
- Añade Vista táctil para ampliar una pista y editar 8 pasos por página (1–8 / 9–16).
- Conserva las 9 pistas y el modo de 16 pasos; amplía el ancho disponible en pantallas grandes.
- Solo cambian la interfaz y los estilos; motor de audio intacto.


## v1.6 (2026-10-30)
- En pantallas de 360–420 px, los 8 pasos de Vista táctil se distribuyen en el ancho disponible y alcanzan 44 px de alto.
- En pantallas más estrechas se conserva el desplazamiento horizontal para mantener un tamaño de toque útil.
- Cambio exclusivamente visual; motor de audio y formato de proyecto intactos.


## v1.7 (2026-10-30)
- En modo Paso, arrastra horizontalmente por una pista para activar o borrar varios pasos de una vez; si el primero está encendido, el gesto apaga la fila atravesada.
- El toque corto sigue editando un paso y el toque largo sigue cambiando su velocidad; el gesto de arrastre se agrupa como una sola acción de deshacer.
- La vista táctil muestra una indicación breve y conserva el desplazamiento en pantallas de menos de 360 px.
- El motor de audio queda intacto; la preescucha reutiliza la función existente una vez por gesto.
| v1.7 | 2026-10-30 | Arrastre horizontal por fila, con toque corto, toque largo de velocidad y Deshacer en una acción; motor intacto. |
| v1.8 | 2026-10-30 | Navegación principal agrupada en Crear, Canción, Mezcla y Proyecto. Mix, FX, EQ y Canal comparten el espacio Mezcla; se recuerda el último subapartado. Acceso guardar renombrado Proyecto. Motor intacto. |
| v1.9 | 2026-10-30 | Parámetros detallados de cada FX plegables; controles de encendido y gráfico siempre visibles, acceso desde el navegador de efectos y estado abierto preservado al ajustar parámetros. Sin cambios en el motor de audio. |

## v2.0 (2026-10-30)
- Guarda como perfil EQ predeterminado las curvas ajustadas para cada sonido: Kick, Snare, Clap, Hat, Open Hat, Tom, Sub, Acid y Stab; master plano.
- Añade **EQ Bypass · NO/SÍ** para alternar la EQ global entre activa y bypass. Conserva los valores de todas las bandas y recuerda la preferencia en el navegador.
- Reutiliza los nodos de EQ existentes; sin cambios en voces, scheduler, mezcla, efectos ni generación de sonido.
## v2.1 (2026-10-30)
- Añade una biblioteca local para guardar, aplicar y eliminar kits de batería personales con los ajustes de tono, caída, drive y las muestras cargadas en los seis canales de batería.
- Limita los kits a 24 MB y conserva las muestras fuera del proyecto JSON. Se bloquea la aplicación del kit durante la reproducción para evitar cambios de sonido en mitad del compás.
- El cambio no altera patrones ni modifica la estructura del motor de audio.
## v2.2 (2026-10-30)
- Añade herramientas táctiles para copiar, mover y repetir compases del arreglo, incluyendo los patrones asignados y la activación de las dos pistas de audio.
- Incluye deshacer específico para la última edición de compases.
- El apartado Proyecto muestra cuándo se han guardado los cambios y avisa si hay cambios pendientes o no se pudo guardar en este dispositivo.
- Repara el marcador del estado de guardado para conservar el listado de proyectos y la inicialización del resto de controles.
- Corrige el recorrido de pestañas con teclado y conserva el clic normal.
- Sin cambios en el motor de audio.
## v2.3 (2026-10-30)
- La navegación principal y las herramientas secundarias se anuncian como pestañas accesibles, con paneles asociados y selección actual explícita.
- Añade navegación por teclado con flechas, Inicio y Fin; los botones táctiles siguen funcionando igual.
- Sin cambios en el motor de audio.
- Navegación por teclado verificada en GitHub Pages (30-10-2026): pestañas principales y secundarias responden a flechas, Inicio y Fin; resultado correcto.

## v2.4 (2026-10-30)
- Separa la estructura HTML, los estilos y la lógica JavaScript en archivos independientes. La versión archivada conserva el documento autónomo.
- Sin cambios intencionales en funciones ni en el motor de audio. Comprobación funcional pendiente para una sesión posterior.

## v2.5 (2026-10-30)
- Añade una vibración breve al tocar pasos y pads en dispositivos que admiten la API háptica del navegador.
- Sin cambios intencionales en el motor de audio. Comprobación funcional pendiente para una sesión posterior.

## v2.6 (2026-10-30) — Claude
- Verificadas v2.4 y v2.5 en navegador (400 px): sin errores de consola, pestañas, subpestañas, reproducción, pads y vibración funcionan.
- Canción: al mantener pulsada una casilla de patrón se abre ese patrón en el secuenciador (pendiente heredado de v1.2). Un toque corto sigue cambiando A→B→C→D→vacío.
- Deshacer ya tenía 100 pasos y rehacer; no requiere cambios.
- Para revertir: git revert del commit v2.6.

## v2.7 (2026-10-30) — Claude
- ACID de 32 pasos: en Más herramientas, LEN sube hasta 32 solo para ACID (tocar LEN alterna 16/32). Aparece el selector Pasos 1–16 / 17–32 sobre la rejilla.
- Datos: todas las filas guardan ahora 32 pasos. Los proyectos, guardados y códigos PS1 antiguos de 16 pasos se amplían solos (fixP) y siguen funcionando.
- Aleatorio, Euclídeo y copiar/pegar pista respetan el largo de 32.
- En modo canción/cadena, los pasos 17–32 de ACID se leen del patrón que suena en los compases pares.
- Probado: migración de guardado antiguo, edición en la página 2, reproducción, código PS1 (crear e importar), sin errores de consola.
- Para revertir: git revert del commit v2.7.

## v2.8 (2026-10-30) — Claude
- Kits de sonido listos en Canal (con una batería elegida): Original, 808, 909, Lo-fi, Seco, Techno. Cada kit mueve tono, caída, filtro, drive, reverb y delay de las 6 baterías a la vez. `Original` los devuelve a los valores iniciales.
- Presets por canal melódico (al elegir SUB, ACID o STAB): SUB (Sub sine, Saw sucio, Pluck, 808 largo, Glide), ACID (Clásico, Squelch, Suave, Duro), STAB (Rave, Seco corto, Pad largo, Dub). Cambian onda y mandos de ese canal.
- No cambia el motor de audio ni el formato de guardado: solo mueve mandos que ya existían.
- Valores elegidos sin escucharlos en un móvil: ajústalos a oído.
- Probado: aplicar kits y presets, mandos y guardado se actualizan, sin errores de consola.
- Para revertir: git revert del commit v2.8.

## v2.9 (2026-10-30) — Claude
- Nuevo canal melódico LEAD (10.ª pista): dos osciladores desafinados, filtro con envolvente, glide, acento, onda elegible. Mandos: Corte, Ancho, Glide, Largo, Filtro, Drive, Reverb, Delay. Presets: Saw lead, Square, Pluck, Glide.
- Datos: cada patrón guarda ahora también las notas de LEAD (`cn`/`cv`). Proyectos y códigos antiguos de 9 pistas se amplían solos (fixP) y siguen funcionando. Nuevo ajuste `lwave` (onda del LEAD).
- Entra en rejilla, mezclador, EQ, canal, aleatorio, euclídeo y copiar/pegar sin cambios extra.
- Probado: aparece la pista, se editan pasos, se guarda, suena Play y los mandos/presets cambian, sin errores de consola. No escuchado en móvil.
- Para revertir: git revert del commit v2.9 (los patrones ya guardados conservan las notas de LEAD sin usarlas).

## v2.10 (2026-10-30) — Claude
- Pantalla completa en móvil (ancho ≤ 700 px): sin marco, sin sombra, sin esquinas redondeadas y con solo 6 px de margen. La rejilla gana ~15 % de ancho en un móvil de 375 px. Escritorio y tablet no cambian.
- Botón **Pantalla completa** en ⚙ Aspecto · Estilo · Ayuda (se oculta si el navegador no la ofrece).
- Preparada para instalarse como app: `manifest.webmanifest` (modo fullscreen) e `icon.svg`, más meta de tema. Para que se ofrezca instalar hace falta servirla por HTTPS (p. ej. GitHub Pages); no verificado.
- iPhone: Safari no tiene pantalla completa por botón; usa Compartir → Añadir a pantalla de inicio.
- Probado a 375 px: sin scroll horizontal y sin errores. No probado en móvil real.
- Para revertir: git revert del commit v2.10.

## v2.11 (2026-10-30) — Claude
- Capas en las 6 baterías: en Mezcla → Canal, tarjeta **Capas**. Cada batería puede sumar una segunda voz (por ejemplo Kick + Tom, Snare + Clap) dentro del mismo canal, con su nivel ajustable. La voz de la capa usa el tono y la caída de su propia batería y pasa por el volumen, EQ y efectos del canal que la lleva.
- Datos: cada canal guarda `ly` (voz de la capa, -1 = sin capa) y `lv` (nivel). Proyectos antiguos se completan solos (`fixC`).
- La capa no corta el Open con el Hat ni se encadena con otras capas.
- Probado: elegir capa, nivel, guardado, Play sin errores. No escuchado en móvil.
- Para revertir: git revert del commit v2.11.

## v2.12 (2026-10-30) — Claude
- Canción: 4 pistas de audio en vez de 2 (AUDIO 1–4), cada una con su archivo, BPM original, bucle y volumen. Copiar, mover, repetir y deshacer compás las incluyen.
- Datos: `lanes` guarda ahora a1–a4. Los proyectos antiguos de 2 pistas se completan solos (`fixSong`). Los audios se guardan en este móvil, igual que antes.
- Probado: 4 filas en la cuadrícula, marcar compases, copiar/deshacer, cargar un audio de prueba en AUDIO 4, reproducir en modo canción y quitar el audio, sin errores. No probado el export WAV con las 4 pistas ni en móvil.
- Para revertir: git revert del commit v2.12.

## v2.13 (2026-10-30) — Claude
- Gesto: deslizar el dedo en horizontal por la pantalla LCD cambia de patrón (← siguiente, → anterior, vuelve de D a A). Un toque corto sigue alternando info / onda / espectro. Vibración breve al cambiar.
- Verificado también: el export WAV completo funciona con LEAD, capas y las 4 pistas de audio (6 MB, sin errores).
- Probado con eventos simulados; en móvil real hay que comprobar que el navegador no se queda el gesto (se pidió touch-action: pan-y en el LCD).
- Para revertir: git revert del commit v2.13.

## v2.14 (2026-10-30) — Claude
- Módulos separados: transporte, secuenciador, selector de patrón, tarjetas y mezclador son ahora paneles con borde y relieve, con título en serigrafía (marca de color a la izquierda). Teclas del transporte con relieve; Play en color de acento.
- Carátulas: 10 aspectos cambiables. Nuevas: **Plata 303**, **Gris MPC** y **Papel**; retocadas Neón y Naranja. Siguen Auto, Oscuro, Claro, Violeta y Verde.
- El selector de carátula pasa a la pestaña 💾 Proyecto (tarjeta **Carátula**, con muestra de color), ya no está escondido abajo. El estilo Hardware (con tornillos) sigue en ⚙ Aspecto · Estilo · Ayuda.
- Solo CSS y 2 líneas de JS (~3 KB). No cambia el audio ni el formato de guardado.
- Probado a 390 px con Plata, MPC y Papel; sin errores. Los nombres de pista se aclararon para que se lean sobre fondos grises.
- Para revertir: git revert del commit v2.14.

## v2.15 (2026-10-30) — Claude
- Ajustes de diseño tras revisar todas las pantallas con las carátulas:
  - Gris MPC: los nombres de canal (KICK, SNRE…) del mezclador y la rejilla ya se leen.
  - FX: los 6 mandos de macros (DJ, Reverb, Delay, Drive, Sidechain, Master) forman un módulo **Macros** con panel y título.
  - Canción: nuevos módulos **Patrones** y **Reproducción** (agrupa PATRÓN/CANCIÓN y 8/16/32 compases).
- Solo CSS y una tarjeta en el HTML. No cambia audio ni datos.
- Para revertir: git revert del commit v2.15.

## v2.16 (2026-10-30) — Claude
- Contraste de botones y letras: medí en las 10 carátulas y 6 pantallas (Crear, Canción, Mix, FX, Canal, Proyecto) el contraste entre texto y fondo. Arreglados los que estaban por debajo de 4,5:1.
  - **Plata, Papel, Claro, Auto, Naranja, Gris MPC:** Play, pestañas de abajo y subpestañas, nombres de canal, etiquetas de mandos, notas y resúmenes.
  - El botón Play en reposo usa el color del texto y una barra de acento debajo; el color de acento se reserva para los botones activados.
  - En Claro, Auto, Papel y Gris MPC los botones activados (acento) tienen texto con contraste suficiente.
  - Los botones de estilo del pie (⚙ Aspecto · Estilo · Ayuda) se leen en todas las carátulas.
- Resultado: Neón, Oscuro, Verde y Violeta ya estaban bien. Tras los cambios solo quedan lecturas de 4,3:1 en Gris MPC, que he subido con un fondo algo más oscuro.
- Solo CSS. No cambia audio ni datos.
- Para revertir: git revert del commit v2.16.

## v2.17 (2026-10-30) — Claude
- **Mezcla → Mix** en bloques con color: **Baterías** (naranja: Kick, Snare, Clap, Hat, Open, Tom) y **Sintes y master** (violeta: Sub, Acid, Stab, Lead, Mst). Los 11 faders caben en una pantalla sin desplazarse (antes 2 filas desiguales y master suelto).
- La fila de patrones A·B·C·D de la cabecera se oculta en Mezcla (Mix/FX/EQ/Canal) y Proyecto, donde no sirve: ~44 px más de sitio.
- **Canción** de ~2300 px a ~1250 px, en bloques con color: **Patrones** (turquesa, en una fila), **Reproducción · compases** (amarillo, en una línea), **Arreglo** (rosa: cuadrícula + Rellenar/Vaciar). **Editar compases** pasa a estar plegado.
- Las 4 pistas de audio son filas plegables con su color: nombre, archivo y botones Cargar/Quitar siempre a la vista; BPM original, bucle, volumen y onda se abren al tocar la fila.
- Probado a 390 px: mute, fader, abrir canal desde la mezcla, abrir/cerrar pistas de audio, modo canción y editar compases; sin errores.
- Para revertir: git revert del commit v2.17.

## v2.18 (2026-10-30) — Claude
- **FX** en acordeón y por grupos: **Master**, **Espacio** (Reverb, Delay), **Color y modulación** (Chorus, Filtro, Bitcrush) y **Dinámica** (Sidechain, Compresor). Solo se muestra abierto el gráfico de un efecto a la vez; el resto queda en una fila con su interruptor On/Off. Tocar la fila (o su chip arriba) lo abre. De ~1990 px a ~1230 px.
- **Canal**: las pestañas de canal ya no repiten M/S (están en Mix) y **Sample propio** y **Mis kits guardados** quedan plegados. De ~1360 px a ~950 px.
- Probado: abrir/cerrar efectos, interruptor On/Off sin cerrar el acordeón, cambio de canal; sin errores.
- Para revertir: git revert del commit v2.18.

## v2.19 (2026-10-30) — Claude
- **Pads** en un bloque con título: 6 baterías en 3×2 y los 4 sintes (Sub, Acid, Stab, Lead) en una fila de 4. Todo cabe en una pantalla sin desplazarse (antes LEAD quedaba solo en una cuarta fila).
- **Proyecto** en bloques con color: **Carátula** (turquesa), **Guardar en este móvil** (amarillo), **Copias y compartir** (rosa; une Archivo de proyecto y Compartir beat) y **Exportar audio** (violeta). Botones de carátula más pequeños y textos más cortos.
- Corregida la nota de Exportar audio, que decía que el WAV iba dentro de un .zip: fuera de Claude se descarga como .wav.
- Probado: tocar un pad, guardar proyecto, crear e importar código; sin errores.
- Para revertir: git revert del commit v2.19.

## v2.20 (2026-10-30) — Claude
- **Crear**: el selector de páginas del ACID de 32 (Pasos 1–16 / 17–32) pasa a la misma fila que **Vista táctil**, a la derecha. La rejilla sube unos 50 px y se ve más del secuenciador sin desplazarse.
- Botones de esa fila algo más bajos (36 px).
- Probado: ACID 16↔32, cambio de página, Vista táctil; sin errores.
- Para revertir: git revert del commit v2.20.

## v2.21 (2026-10-30) — Claude
- **Compartir por enlace**: en 💾 Proyecto → Copias y compartir, nuevo botón **🔗 Enlace**. Crea una dirección de la web con el beat dentro (`...#PS1:código`) y abre el menú de compartir del móvil (o la copia al portapapeles). Quien abra el enlace ve un aviso "Este enlace trae un beat. ¿Cargarlo?" y, si acepta, el beat se carga y se puede deshacer con ↶.
- Los botones quedan en "Código · 🔗 Enlace · Importar". El formato del código no cambia: los códigos antiguos siguen funcionando.
- Probado: crear enlace, cambiar el tempo, abrir el enlace en la misma página y volver al beat original (aviso mostrado una vez, dirección limpiada, sin errores). No probado abriendo el enlace en una pestaña nueva ni con el menú de compartir real del móvil.
- Para revertir: git revert del commit v2.21.

## v2.22 (2026-10-30) — Claude
- **Panel Sonido fijo bajo el secuenciador**: **Canal, Mix, FX y EQ** ya no están en una pestaña aparte. Viven en un panel pegado abajo, encima de la barra de pestañas, dentro de **Crear** (secuenciador y pads). Mientras editas el sonido sigues viendo el secuenciador y puedes cambiar de patrón A–D, tocar pasos, dar a Play y ver los pilotos.
- El panel se despliega con **▴ Sonido · CANAL** y se pliega al tocarlo de nuevo; las pestañas del panel (Canal · Mix · FX · EQ) lo abren. Recuerda si estaba abierto y qué vista tenía. Al elegir un canal en la rejilla, el panel muestra ese canal; tocar el nombre de un canal en la Mix abre su Canal.
- La barra de abajo pasa a 3 pestañas: **Crear · Canción · Proyecto** (se quita Mezcla).
- Con el panel abierto, la pantalla LCD se compacta un poco para dejar sitio a la rejilla.
- Datos nuevos guardados en este móvil: `snd` (vista) y `dockOpen`. No cambia el formato de proyectos, audio ni códigos.
- Probado a 390 px: abrir/cerrar, cambiar entre Canal/Mix/FX/EQ, editar un mando de Canal, aplicar un kit, cambiar de patrón con el panel abierto, Play, panel en Pads, desaparición en Canción; sin errores. Pendiente de probar en móvil real el espacio útil (con el panel abierto se ven unas 5–6 pistas a la vez y el resto se desplaza).
- Para revertir: git revert del commit v2.22 (vuelve la pestaña Mezcla).

## v2.23 (2026-10-30) — Claude
- El panel **Sonido** (Canal · Mix · FX · EQ) tiene su **propio color**, distinto del acento del secuenciador, para que se vea como un conjunto aparte: borde superior grueso, cabecera tintada, botón Sonido, pestañas, canal elegido, mandos de Canal y marcas de título.
- Color por carátula: naranja en Neón, Oscuro, Auto oscuro, Violeta y Verde; violeta en Claro y Papel; azul en Plata; cian en Gris MPC; gris casi negro en Naranja.
- Solo CSS. Probado en Neón; las otras carátulas se comprobaron por valores (contraste de texto sobre el color del panel, todos por encima de 4,5:1).
- Para revertir: git revert del commit v2.23.

## v2.24 (2026-10-30) — Claude
- Dentro del panel **Sonido**, cada canal conserva **su color** (el mismo que en el secuenciador):
  - **Canal:** botones KICK, SNRE, CLAP… con su color (borde inferior y texto); el canal elegido se rellena con su color. Mandos, botón Sidechain, título y presets usan el color del canal elegido.
  - **Mix:** cada tira con borde superior y nombre teñidos de su color; Mute/Solo activados en el color del canal.
  - **EQ:** ya lo tenía; se mantiene.
  - El rótulo **Sonido · CANAL** del panel toma el color del canal elegido.
- El conjunto Sonido sigue con su color propio (naranja/violeta/azul/cian según carátula) en borde, cabecera y pestañas.
- Solo CSS. Probado en Neón con ACID y en Mix; sin errores.
- Para revertir: git revert del commit v2.24.

## v2.25 (2026-10-30) — Claude
- **Altura del panel Sonido a tu gusto**: asa (barrita) arriba del panel. Arrástrala hacia arriba para ver más del panel o hacia abajo para ver más secuenciador; doble toque la devuelve a la altura normal; con teclado, flechas ↑↓. Se recuerda en este móvil (`dockH`). Si el panel está plegado, tocar o arrastrar el asa lo abre.
- Probado: arrastre (208→328 px), teclado, doble toque y que se guarda; sin errores.
- Para revertir: git revert del commit v2.25.

## v2.26 (2026-10-30) — Claude
- La etiqueta de versión de la pantalla LCD ya no tapa el BPM: pasa a la línea de abajo, a la izquierda del tempo. Comprobado en las tres vistas de la pantalla (info, onda y espectro).
- Para revertir: git revert del commit v2.26.

## v2.27 (2026-10-30) — Claude
- **Menos luces, menos consumo**: al reproducir solo se anima el cursor del secuenciador. Se apagan por defecto los destellos de los LED de cada canal, el pulso de luz de la rejilla con el bombo, los destellos de pads y chips y los 16 puntos de la pantalla LCD (que además libera una línea de altura).
- Botón **Luces extra** en ⚙ Aspecto · Estilo · Ayuda para volver a encenderlas. Se recuerda (`lights`).
- Pantallas LCD de onda/espectro a 15 imágenes por segundo en vez de 30 (con Luces extra siguen a 30) y medidores de Mix a 20 por segundo.
- Medido con un contador de cambios en la página durante 4 s de Play: **661 cambios/s con luces → 272/s sin ellas (−59 %)**, y 248/s con la Mix abierta tras limitar los medidores. Medición de actividad del navegador, no de CPU ni de batería real.
- Para revertir: git revert del commit v2.27.

## v2.28 (2026-10-30) — Claude
- **Optimización de rendimiento** contra cortes de audio y lentitud:
  - Audio con más margen: la latencia por defecto pasa de «Rápido» a **«Equilibrado»** (botón **Audio: …** en ⚙ Aspecto · Estilo · Ayuda; Rápido / Equilibrado / Estable; se aplica al recargar). Con búferes más grandes el móvil tolera mejor los picos de carga.
  - Efectos apagados = **ramas desconectadas del grafo** (chorus, filtro LFO, bitcrusher, reverb, delay y compresor): el navegador ya no los calcula. Antes todos procesaban siempre aunque estuvieran en Off.
  - Menos sobremuestreo: el recorte final sin sobremuestreo (solo actúa cerca de 0 dBFS) y el drive de canal/master a 2x en vez de 4x; las baterías precalculadas a 2x en vez de 4x (la mitad de trabajo al arrancar y al mover Tono/Caída).
  - **Guardado agrupado**: antes cada toque escribía todo el proyecto en el móvil de forma inmediata; ahora se junta en una sola escritura 0,4 s después del último cambio y se fuerza al salir de la página.
  - EQ y FX en vivo a 20 imágenes/s (antes 30).
- Medido (exportando 2 vueltas con el mismo proyecto limpio): **3,7 s → 2,7 s (−27 %)**; con baterías de drive (kits 808/909/Techno) hasta **−50 %**. Nivel idéntico (pico 0,569, RMS −12,7 dB) en ambas versiones. No es una medición en un móvil real.
- Para revertir: git revert del commit v2.28.

## v2.29 (2026-10-30) — Claude
- **Quitada la Vista táctil** (botón, páginas 1–8/9–16, aviso de arrastre y todo su código y estilos): no se usaba y ocupaba una fila entera. El secuenciador sube ~40 px más.
- La fila de encima de la rejilla solo aparece cuando el ACID tiene 32 pasos (Pasos 1–16 / 17–32); si no, no ocupa sitio.
- Sigue funcionando tocar, mantener pulsado (fuerza) y arrastrar en horizontal para pintar varios pasos.
- Probado: tocar pasos, ACID 16↔32 (la fila aparece y desaparece), Play; sin errores.
- Para revertir: git revert del commit v2.29 (vuelve la Vista táctil).

## v2.30 (2026-10-30) — Claude
- **Capas en los sintes** (SUB, ACID, STAB, LEAD): en la tarjeta **Capas** de Canal, además de las baterías, cada sinte puede sumar su misma voz a otra altura: **+1 octava, −1 octava, +5.ª o +2 octavas**, con su nivel ajustable. SUB conserva además su "Capa +1 octava" de siempre.
- La voz de la capa no corta a la principal en los sintes monofónicos (SUB, ACID, LEAD) ni toca su legato/slide; el slide del ACID sigue en la voz principal.
- Datos: `lo` (semitonos de la capa) y `lv` (nivel) por canal; proyectos antiguos se completan solos.
- Coste: cada capa activa duplica las voces de ese canal. Medido con las 4 capas encendidas: 112 osciladores creados en 5 s frente a 47 sin capas. Si el móvil va justo, apaga capas o sube Audio a **Estable**.
- Probado: botones en los 4 sintes, guardado, batería sin cambios, Play con capas; sin errores. No escuchado en móvil.
- Para revertir: git revert del commit v2.30.

## v2.31 (2026-10-30) — Claude
- **Más volumen sin saturar**: medí la salida del proyecto por defecto. El limitador final dejaba el pico en 0,569 (−4,9 dBFS), unos 5 dB por debajo del máximo. Subida de ganancia final de +2 dB: pico **0,684 (−3,3 dBFS)** y nivel medio **−11,3 dB** en vez de −13,7 dB (**+2,4 dB**), sin ninguna muestra cerca de 1,0. Afecta a todos los proyectos (también a la exportación).
- Capas: el nivel por defecto de una capa nueva baja del 50 % al **40 %** (las capas ya guardadas no cambian).
- Hallazgos de la medición (proyecto por defecto, cada canal en solo): Kick, Snare, SUB y ACID llegan al techo del limitador; la capa de octava/quinta apenas cambia el nivel porque el limitador la comprime; Hat y Stab quedan ~10–12 dB por debajo del pico del bombo (normal en hats; Stab algo bajo, se puede subir en Mix).
- No he escuchado el resultado: son ajustes basados en medidas. Si algo suena fuerte o duro, baja el Master en Mix o el limitador.
- Para revertir: git revert del commit v2.31.

## v2.32 (2026-10-30) — Claude
- **Graves del kick protegidos**: el sidechain (el kick baja a SUB, ACID y STAB) pasa de profundidad 55 % / liberación 30 % a **85 % / 55 %**: la caída es más profunda y dura más, así el kick manda los primeros ~100 ms. Se aplica también a los proyectos ya guardados.
- Niveles de fábrica: **SUB .85 → .72** y **ACID .62 → .55**, solo si sigues con el valor de fábrica (si los has movido, no se tocan).
- Qué medí: en el patrón por defecto, alineando bien el análisis con los golpes de bombo, el SUB queda 2,6–3,6 dB por debajo del kick justo después del golpe y la banda 30–70 Hz de la mezcla es igual a la del kick solo (63,6 frente a 63,8 dB), es decir **ahí no se tapan**. Mi primera medición estaba desalineada 0,15 s (la exportación recorta el margen inicial) y daba un resultado falso. Por eso no toco filtros ni el tono del ACID; si te pasa en tu proyecto, depende de tus notas, niveles o kit: mándame el código (Proyecto → Código) para medirlo con tu caso.
- Comprobado en directo que el sidechain funciona: la ganancia del SUB cae a 0,03 en cada golpe del kick y vuelve en ~0,5 s con liberación alta.
- Para revertir: git revert del commit v2.32.

## v2.33 (2026-10-31) — Claude
- Secuenciador: columna de nombres con barra de color del canal, nombre y botones M/S debajo (antes ocultos). Filas algo mas altas.
- Para revertir: git revert del commit v2.33.

## v2.34 (2026-10-31) — Claude
- Nombres y botones M/S del secuenciador legibles en las 10 caratulas y los 2 estilos (contraste medido >= 4,5:1, tambien con M/S activados).
- Proyecto: Caratula y Estilo (Hardware/Ableton) juntos en la tarjeta Aspecto. El desplegable de abajo pasa a Pantalla - Audio - Ayuda.
- Para revertir: git revert del commit v2.34.

## v2.35 (2026-10-31) — Claude
- Boton Audio: debajo del nombre muestra que hace cada modo (menos/medio/mas bufer, retraso, cortes). Se aplica al recargar.
- Para revertir: git revert del commit v2.35.

## v2.36 (2026-10-31) — Claude
- Audio ya no se corta al mover el panel Sonido (modo Escenario/pantalla completa): el secuenciador programa 0,6 s por adelantado mientras se arrastra, se abre/cierra el panel o cambia la ventana; el arrastre se limita a 1 vez por fotograma y guarda al soltar.
- Para revertir: git revert del commit v2.36.

## v2.37 (2026-10-31) — Claude
- BPM: el numero y TAP quedan centrados en vertical dentro de su boton.
- Para revertir: git revert del commit v2.37.

## v2.38 (2026-10-31) — Claude
- BPM por defecto 132 (proyectos nuevos o sin guardar; los ya guardados conservan su BPM).
- Para revertir: git revert del commit v2.38.

## v2.39 (2026-10-31) — Claude
- La pantallita tambien muestra 132 desde el primer momento (en v2.38 se veia 110 un instante).
- Para revertir: git revert del commit v2.39.

## v2.40 (2026-10-31) — Claude
- Gris MPC: el rail de los deslizadores (Canal, Mix, FX) era casi invisible sobre el panel gris (1,2:1); ahora se ve (3,4:1).
- Para revertir: git revert del commit v2.40.

## v2.41 (2026-10-31) — Claude
- Caratula Naranja: chasis mandarina con degradado suave, paneles y teclas en crema; el naranja queda como marco y acento. Textos y botones comprobados >= 4,5:1 en Crear, Canal, Mix, FX, EQ, Pads, Cancion y Proyecto.
- Para revertir: git revert del commit v2.41.

## v2.42 (2026-10-31) — Claude
- Todas las caratulas: acentos de las oscuras (Neon, Oscuro, Violeta, Verde) y de Plata/Claro menos chillones, texto claro menos deslumbrante, rail de los deslizadores visible (--rail), nombres de canal y dB legibles en las claras. Contraste >= 4,5:1 medido en Crear, Canal, Mix, FX, EQ, Pads, Cancion y Proyecto en las 10 caratulas.
- Para revertir: git revert del commit v2.42.

## v2.43 (2026-10-31) — Claude
- FX compacto: cabeceras de grupo como franja de color, tarjetas con barra y fondo propios, efectos cerrados = una linea, parametros siempre visibles al abrir (sin 'Parametros avanzados'), grafica y deslizadores mas bajos. Contraste >= 4,5:1 en las 10 caratulas.
- Para revertir: git revert del commit v2.43.

## v2.44 (2026-10-31) — Claude
- FX con aspecto de modulo: cabecera con degradado del color del efecto, icono en insignia, interruptor con LED, pantalla con marco de color, deslizadores con relleno de color, valores en etiqueta. Misma estructura y funciones que v2.43; contraste >= 4,5:1 en las 10 caratulas.
- Para revertir: git revert del commit v2.44.

## v2.45 (2026-10-31) — Claude
- FX: los Macros se pliegan en una sola linea (34 px en vez de 130 px). Toca 'Macros' para desplegar; el estado se guarda (campo mfold, plegado por defecto).
- Para revertir: git revert del commit v2.45.

## v2.46 (2026-10-31) — Claude
- FX: la cadena de efectos es ahora una tira de modulos (Envios: Reverb, Delay · Master: Master, Chorus, Filtro, Crush, Sidechain, Compresor) con LED de encendido en cada uno. Se toca un modulo y solo se muestra ese efecto debajo; ya no hay que hacer scroll entre efectos. Toca el LED para encender o apagar sin cambiar de efecto.
- Para revertir: git revert del commit v2.46.

## v2.47 (2026-10-31) — Claude
- Doble toque para resetear (Macros, barra Master y deslizadores de FX): ahora solo cuenta un toque corto y quieto sobre el mismo control; un arrastre ya no cuenta, asi que ajustar varias veces seguidas no resetea por error ni afecta a otro macro.
- Para revertir: git revert del commit v2.47.

## v2.48 (2026-10-31) — Claude
- Cache: GitHub Pages guarda app.js y styles.css 10 minutos (max-age=600), por eso el navegador lateral y el movil iban por detras. index.html enlaza ahora app.js?v=2.48 y styles.css?v=2.48: cada version nueva cambia el numero y el navegador baja los archivos nuevos al instante. Al subir version hay que cambiarlo tambien.
- Para revertir: git revert del commit v2.48.

## v2.49 (2026-10-31) — Claude
- Modo escenario y Pantalla completa pasan a la fila de los patrones A B C D (iconos junto a Modo), visibles en Crear, Cancion y Proyecto, tambien dentro del modo escenario. Salen del desplegable del pie, que se llama ahora 'Pantalla y audio'.
- Para revertir: git revert del commit v2.49.

## v2.50 (2026-10-31) — Claude
- Deshacer y rehacer mas grandes (iconos de 20 px en botones de 34 px, antes 14,7 px y 26 px); la fila de transporte se reparte mejor (3:1 con el tempo) sin cortar PLAY ni BORRAR.
- Para revertir: git revert del commit v2.50.

## v2.51 (2026-10-31) — Claude
- Transporte: PLAY grande (icono triangulo, color de acento) que pasa a STOP rojo con icono cuadrado al sonar; Azar, Borrar, Deshacer y Rehacer mas proporcionados y mas altos (40 px). El boton de sonar al pulsar (altavoz) baja a la fila de A B C D, junto a Escenario y Pantalla completa. Contraste >= 5:1.
- Para revertir: git revert del commit v2.51.

## v2.52 (2026-10-31) — Claude
- Transporte: Borrar mas pequeno y separado de las flechas; Deshacer y Rehacer mas anchos (13% del bloque cada uno, flecha de 24 px).
- Para revertir: git revert del commit v2.52.

## v2.53 (2026-10-31) — Claude
- Nueva pestana Aspecto (abajo a la derecha, junto a Crear, Cancion y Proyecto) con Caratula (10 colores en rejilla), Estilo (Hardware/Ableton) y Luces extra / Audio. Salen de Proyecto, que conserva guardar, compartir, exportar y la ayuda.
- Para revertir: git revert del commit v2.53.

## v2.54 (2026-10-31) — Claude
- Luces extra: descripcion corta bajo el boton (que hace, gasta bateria, mejor apagado si el audio suena entrecortado). Texto de las descripciones sin opacidad para mejor contraste.
- Para revertir: git revert del commit v2.54.

## v2.55 (2026-10-31) — Claude
- Aspecto: la tarjeta Pantalla y audio pasa a dos fichas iguales (Luces extra y Audio) con icono, estado en pastilla (Apagado/Encendido, Rapido/Equilibrado/Estable) y descripcion. Contraste >= 4,5:1 en las 10 caratulas, tambien con Luces extra encendido.
- Para revertir: git revert del commit v2.55.

## v2.56 (2026-10-31) — Claude
- Aspecto: caratulas ordenadas con Auto primero y luego de la mas oscura a la mas clara (Violeta, Neon, Verde, Oscuro, Gris MPC, Naranja, Plata 303, Papel, Claro). El orden se calcula por la luminosidad del color de fondo.
- Para revertir: git revert del commit v2.56.

## v2.57 (2026-10-31) — Claude
- Secuenciador: el primer paso de cada tiempo (1, 5, 9, 13) ya no lleva un borde izquierdo grueso que parecia solaparse con la casilla de al lado; se marca solo con un fondo algo mas claro.
- Para revertir: git revert del commit v2.57.

## v2.58 (2026-10-31) — Claude
- Deshacer/Rehacer globales: ahora guardan todo el proyecto (secuencia, canales, mezcla, FX, EQ de canal y master, master, cancion, tempo, escala), no solo los patrones. Los ajustes seguidos de un deslizador se agrupan en un paso (0,6 s de calma); grabar con los pads es un solo paso. El mensaje dice que se deshizo (SECUENCIA, FX, EQ, MEZCLA, CANAL, MASTER, CANCION, TEMPO, SONIDO). Al deshacer solo se vuelve a calcular lo necesario (reverb y voces solo si cambiaron).
- No entran en el historial las preferencias de pantalla (caratula, estilo, luces, audio, EQ bypass) ni Play/Stop. Historial maximo 100 pasos.
- Para revertir: git revert del commit v2.58.

## v2.59 (2026-10-31) — Claude
- Historial: mientras haya un dedo apoyado (arrastrar un deslizador, incluso pausando sin soltar) no se cierra ningun paso; el gesto entero es un solo paso de deshacer. Un gesto nuevo cierra antes el anterior, asi que dos movimientos separados siguen siendo dos pasos.
- Para revertir: git revert del commit v2.59.

## v2.60 (2026-10-31) — Claude
- Barra inferior mas fina: 47 px en vez de 60 px (icono de 16 px, textos iguales). El resto de la pantalla (dock Sonido, hojas) se ajusta solo porque usan la misma medida (--nav).
- Para revertir: git revert del commit v2.60.

## v2.61 (2026-10-31) — Claude
- El panel Sonido queda pegado a la barra inferior tambien al llegar al final del scroll (antes quedaba una ranura de ~11 px por el relleno del contenedor). Altura de la barra 47 px exactos (--nav). Hueco medido: 0-1 px arriba, en medio y al final, con el panel plegado y desplegado.
- Para revertir: git revert del commit v2.61.

## v2.62 (2026-10-31) — Claude
- Flecha del boton Sonido mas grande: chevron dibujado de 18 px con trazo de 3 px (antes un triangulo de texto de 10 px). Apunta arriba con el panel plegado y gira 180 grados al abrirlo.
- Para revertir: git revert del commit v2.62.

## v2.63 (2026-10-31) — Claude
- Pestana activa de la barra inferior mas vistosa: fondo de color de la caratula, barra superior de ancho completo (4 px), icono mas grande con brillo y texto en negrita. Contraste >= 5,4:1 en las 10 caratulas (Naranja usa un fondo mas claro).
- Para revertir: git revert del commit v2.63.

## v2.64 (2026-10-31) — Claude
- Titulo SECUENCIADOR centrado, con subrayado de acento y mas grande (13,5 px en vez de 9,5 px).
- Para revertir: git revert del commit v2.64.

## v2.65 (2026-10-31) — Claude
- Titulo SECUENCIADOR: vuelve a su tamano original (9,5 px), solo centrado y con subrayado. La v2.64 lo habia agrandado por error.
- Para revertir: git revert del commit v2.65.

## v2.66 (2026-10-31) — Claude
- Titulo SECUENCIADOR: vuelve exactamente a como estaba (9,5 px, barra de color a la izquierda, sin subrayado ni margenes nuevos) y solo se centra el texto.
- Para revertir: git revert del commit v2.66.

## v2.67 (2026-10-31) — Claude
- FX: los rotulos ENVIOS y MASTER pasan a texto vertical en una tira fina de 16 px, sin caja ni borde de boton (antes parecian botones y no hacian nada). Los modulos ganan ancho. Contraste >= 4,8:1 en las 10 caratulas.
- Para revertir: git revert del commit v2.67.

## v2.68 (2026-10-31) — Claude
- Nueva pestana MACRO (primera del panel Sonido: Macro, Canal, Mix, FX, EQ). Contiene el SUBIDON, un deslizador grande que mueve el usuario y sube a la vez filtro de graves (hasta 1 kHz), reverb, delay (mezcla y feedback) y drive. Al soltar: Drop (vuelve de golpe y suena un golpe de kick + open hat) o Quedarse. Curva Suave/Normal/Explosivo, chips para elegir que sube y barras en vivo. Los 6 macros de siempre pasan de FX a MACRO; FX queda con la cadena de efectos. Ajustes del subidon guardados (campo sb). El subidon no entra en el historial salvo en modo Quedarse.
- Pendiente de esta tanda: Redoble en directo y efectos de pulsar (repetidor, parar cinta, lanzar reverb/delay, bitcrush, filtro barrido). El chip Ruido de la maqueta no esta todavia.
- Para revertir: git revert del commit v2.68.

## v2.69 (2026-10-31) — Claude
- Subidon: el filtro de graves llega mas alto al 100 %: 4,8 kHz (antes 1 kHz). Recorrido medido: 50 % = 309 Hz, 75 % = 1,2 kHz, 100 % = 4,8 kHz.
- Para revertir: git revert del commit v2.69.

## v2.70 (2026-10-31) — Claude
- Macro DJ: el lado de filtro de graves (HP) llega ahora a 4,8 kHz al 100 % (antes 460 Hz), igual que el subidon. Recorrido: 25 % = 79 Hz, 50 % = 309 Hz, 75 % = 1,2 kHz, 100 % = 4,8 kHz. Un valor de HP guardado antes suena igual pero cae en otra posicion del deslizador. El lado LP no cambia.
- Para revertir: git revert del commit v2.70.

## v2.71 (2026-10-31) — Claude
- Subidon: el filtro sube de forma mas progresiva en el tramo final. La velocidad del barrido (octavas por cada 10 % de recorrido) baja poco a poco de 1,0 a 0,5 en vez de ser constante. Frecuencias medidas: 10 % = 42 Hz, 30 % = 164 Hz, 50 % = 535 Hz, 70 % = 1,5 kHz, 90 % = 3,4 kHz, 100 % = 4,8 kHz. El macro DJ no cambia.
- Para revertir: git revert del commit v2.71.

## v2.72 (2026-10-31) — Claude
- Subidon: resonancia en el filtro de graves, creciente con el recorrido (Q de 0,7 a 3,5, pico de unos +11 dB en la frecuencia de corte al 100 %). Al soltar vuelve a 0,7. Solo actua si el chip Filtro esta activo.
- Para revertir: git revert del commit v2.72.

## v2.73 (2026-10-31) — Claude
- Subidon editable: 5 deslizadores muy compactos en dos columnas (Filtro tope 1-10 kHz, Resonancia Q 0,7-8, Pico de resonancia = en que punto del recorrido es maxima, Drive maximo, Espacio = reverb + delay maximos) y boton Valores de fabrica. Doble toque en un deslizador lo devuelve a su valor. Con los valores de fabrica el subidon suena igual que en v2.72. Se guardan con el proyecto (S.sb.p).
- Para revertir: git revert del commit v2.73.

## v2.74 (2026-10-31) — Claude
- Manual completo: MANUAL.md (fuente unica, se ve en GitHub) con 15 capturas reales en manual/img/ (390x844, carátula Neon) y pagina manual.html que lo carga y lo muestra con indice y colores de la carátula elegida. Nuevo boton Abrir el manual en la pestana Aspecto. README enlaza el manual.
- Las capturas se generaron con Chrome sin pantalla y un script; al cambiar la interfaz hay que rehacerlas.
- Para revertir: git revert del commit v2.74.

## v2.75 (2026-10-31) — Claude
- Pausa real: el botón Play pasa a Pausa mientras suena; al pausar se queda en ese paso y Play sigue desde ahí. Nuevo botón Stop (cuadrado) que para del todo y vuelve al inicio.
- Para revertir: git revert del commit v2.75.

## v2.76 (2026-10-31) — Claude
- En pausa la posición sigue iluminada (rejilla, luces y compás en Canción); solo se apaga con Stop.
- Para revertir: git revert del commit v2.76.

## v2.77 (2026-10-31) — Claude
- El botón Stop pasa a la izquierda de Play.
- Para revertir: git revert del commit v2.77.

## v2.78 (2026-10-31) — Claude
- Fila de transporte sin letras desbordadas: Play 3 px mas estrecho, Stop y deshacer/rehacer mas finos, BPM con mas hueco y ajuste extra para pantallas de 380 px o menos. Medido a 401 y 360 px sin desbordes.
- Para revertir: git revert del commit v2.78.

## v2.79 (2026-10-31) — Claude
- La palabra TAP pasa justo debajo del número de BPM.
- Para revertir: git revert del commit v2.79.

## v2.80 (2026-10-31) — Claude
- Letra de Play mas pequena (13 a 11 px; 10 px en pantallas de 380 px o menos). El icono no cambia.
- Para revertir: git revert del commit v2.80.

## v2.81 (2026-10-31) — Claude
- Azar ahora muta: cambia solo unos pocos pasos (cerca del 20 %, minimo 2) de la pista elegida, y mantiene el resto. Si la pista esta vacia, genera un patron nuevo entero como antes. Se puede deshacer con ↶.
- Para revertir: git revert del commit v2.81.

## v2.82 (2026-10-31) — Claude
- El boton Azar toma el color de la pista elegida (Kick naranja, Acid verde, Stab violeta...), con letra oscura para que se lea.
- Para revertir: git revert del commit v2.82.

## v2.83 (2026-10-31) — Claude
- Pads pasa a ser la pestana de tocar: Bateria (10 pads, 5x2) y Notas (8 pads, 4x2) con pads pequenos. Nuevo boton Bateria junto a Notas.
- En Notas se elige el sonido dentro del propio modo (SUB, ACID, STAB, LEAD, con su color) y la octava (OCT - / +).
- Nueva vista Piano roll en Crear: filas = notas de la escala, columnas = pasos; tocar o arrastrar pinta y borra, una nota por paso. Elegir sonido, octava, pagina 1-16 / 17-32 en ACID, cursor de reproduccion, deshacer con el boton general.
- El Piano roll incluye los 10 sonidos (dos filas de botones), cada uno con su propia escala. En las baterias la fila 0 es el sonido original y las demas lo afinan en semitonos (mas grave o mas agudo). Dato nuevo p.dn (afinacion por paso de cada bateria) con migracion en fixP: los proyectos antiguos se cargan igual.
- Sin cambios en el formato de guardado.
- Para revertir: git revert del commit v2.83.

## v2.84 (2026-10-31) — Claude
- Al elegir un sonido en cualquier sitio (piano roll, Ecualizador, Canal, Pads), el sonido elegido cambia de verdad: el nombre y el color de Azar y del panel Sonido se actualizan siempre. En el Ecualizador, elegir un canal tambien lo selecciona para Azar y Borrar (MST no cambia el canal). Al reves tambien: el Ecualizador sigue al sonido elegido en otros sitios (si no esta en MST). Todas las rutas de eleccion pasan ya por la misma funcion (setCh).
- Tipos de banda del EQ ordenados de graves a agudos: corte grave, shelf grave, campana, notch, shelf agudo, corte agudo.
- EQ: un canal sin bandas ya no usa filtros (queda desactivado solo). Al anadir o activar una banda, el bypass general se apaga solo y la EQ se activa.
- Ajustes rapidos del EQ (Plano, Sin sub, Sin graves, +Graves, -Barro, Brillo) pegados justo debajo de la grafica.
- Ajuste rapido Plano ya no borra las bandas: pone a 0 dB las de ganancia (campana, shelf) y desactiva (OFF) las de corte y notch. Los puntos siguen ahi.
- Notch con Profundidad (de -0,5 a -24 dB): se ajusta con el deslizador o arrastrando el punto. -24 dB es el notch de siempre; menos profundidad suena como una campana estrecha con corte. Los notch ya guardados siguen sonando igual. Plano deja el notch activo con -0,5 dB.
- Grafica del EQ: la linea del notch ya no baila al arrastrarlo (el dibujo no tomaba suficientes puntos en un corte tan estrecho; ahora anade puntos alrededor de su frecuencia). El sonido no cambia, solo el dibujo.
- La grafica del EQ muestra el nombre del sonido que se esta ecualizando (KICK, SNRE... o MASTER), con su color, arriba a la derecha.
- Grafica del EQ rotulada: ejes con unidad (+24 dB, 0 dB, -24 dB) y leyenda (linea = ajuste del EQ, area = sonido real).
- Corregido: index.html llevaba app.js?v=2.75 y styles.css?v=2.75 desde la v2.75, asi que el movil podia cargar archivos viejos de la cache. Ahora ?v=2.84.
- Para revertir: git revert del commit v2.84.

## v2.85 (2026-10-31) — Claude
- Piano roll: barra Fuerza de las notas nuevas (suave 45 %, normal 75 %, fuerte 100 %) encima de la rejilla. Las notas y golpes que pintes salen con esa fuerza, y en la rejilla se ven mas o menos opacos segun su fuerza.
- Piano roll: boton Aplicar esta fuerza a todas las notas de este sonido (se puede deshacer), y Azar dentro del piano roll usa la fuerza de la barra para las notas nuevas. Antes los patrones creados con Azar traian fuerzas al azar, por eso se veian con distinta intensidad.
- Piano roll: menos margen a la izquierda (columna de notas de 30 a 23 px y menos relleno), asi las casillas son un 10 % mas anchas en el movil.
- Piano roll: espacios verticales ajustados (botones de sonido mas bajos, fuerza y boton A todas en una sola linea, menos separacion entre bloques, filas de 24 px, texto de ayuda mas corto). Todo el piano roll cabe ahora sobre el panel Sonido, incluida la fila de octavas.
- Espacio util en toda la app: fuera los titulos repetidos sobre la rejilla (Secuenciador) y los pads (la subpestana ya lo dice), panel Sonido 8 px mas bajo y siempre pegado a la barra inferior, y pads mas grandes (86 y 96 px) para aprovechar el hueco libre de esa pantalla.
- Mezcla: el medidor de nivel pasa a la derecha de cada fader, pegado a la escala de dB (antes estaba a la izquierda del fader).
- Mezcla: el canal MST muestra el ultimo pico (dBFS) que ha pasado por el master, en naranja cuando la senal llega al recortador final por encima de 0,8 (empieza a saturar) y en rojo por encima de 0,97 (distorsiona). Se mide ANTES del fader del master, asi que bajar ese fader no lo evita: hay que bajar el Limitador o los canales. Con un boton pequeno para reiniciarlo. Solo mide con la pestana Mix abierta; ignora lo que baje de -60 dB.
- Mezcla: atajo del Limitador (deslizador bajo los faders), sincronizado con FX > Master; doble toque lo devuelve a su valor por defecto.
- Limitador de -12 a +12 dB (antes solo +0 a +12): por debajo de 0 baja el techo del limitador, asi el master no llega tan arriba; por encima de 0 empuja mas la senal. Los proyectos y codigos antiguos se migran solos (un +3,6 dB guardado sigue siendo +3,6 dB); nuevo dato limv en el guardado.
- Limitador en Mix: escala de dB a lo largo de toda la barra (marcas cada 3 dB, numeros cada 6) con el punto central 0 dB marcado como por defecto, y un vumetro ENTRADA con el nivel que llega al limitador. Una marca vertical indica donde empieza a limitar (se mueve al cambiar el limitador) y la barra se pone naranja cuando la entrada la pasa. Solo mide con Mix abierto.
- Mezcla reordenada: Limitador arriba del todo, el master tumbado justo debajo (fader horizontal, medidor y escala de dB, nivel y pico con su boton de reinicio) y despues Baterias y Sintes. Los 4 sintes comparten ahora su grupo sin el master. Tocar la placa MASTER no cambia de pestana: despliega u oculta debajo los ajustes del master (Low pass, Resonancia, High pass, Medios, Frec. medios, Brillo, Ancho estereo, Drive, Swing y Humanizar), sincronizados con FX > Master (el Limitador y el Volumen ya estan arriba y en el fader). Doble toque restablece cada ajuste.
- Master con aspecto de consola: placa MASTER con un LED de saturacion (apagado, naranja o rojo), fader con tapa metalica y ranura, medidor de LEDs con segmentos verde, amarillo y rojo, escala de dB, y pantalla LCD con NIVEL y PICO (con su boton de reinicio). Se distingue claramente de los canales.
- Limitador en Mix: cabecera plegable (toca el nombre para plegar o desplegar; plegado solo deja el nombre y el valor), nombre centrado sin cambiar el tamano de letra, y aspecto de consola con el tono de acento de cada caratula (el master usa el tono neutro). Textos con contraste minimo 4,5:1 en las 9 caratulas; la pantalla NIVEL/PICO del master usa los colores de pantalla de la caratula.
- La placa MASTER lleva la misma flecha que el desplegable Sonido (hacia abajo cerrado, hacia arriba abierto) junto al nombre.
- Medidor del master: los LEDs apagados se ven con su color (verde, amarillo y rojo) sobre una carcasa oscura fija, sin velo blanquecino en las caratulas claras; barra un poco mas alta (14 px). El fader del master toma el color de pista de cada caratula en vez de ser casi negro.
- Valores por defecto revisados (proyectos nuevos y doble toque): Limitador +3,6 dB -> 0,0 dB (centro del nuevo rango), Drive del master 10 % -> 0 %, Ganancia del compresor +3,6 dB -> +0,0 dB. El resto de parametros de FX y Master ya eran neutros. Los proyectos guardados conservan sus valores.
- Nuevo tools/bump-version.py: sube la version en index.html (etiqueta y ?v= de app.js y styles.css) de una vez; con --check comprueba que todo coincide con el CHANGELOG.
- Para revertir: git revert del commit v2.85.

## v2.86 (2026-10-31) — Claude
- Nuevo ajuste Resonancia HP en el master (resonancia del filtro High pass, de 0 a 100 %): se guarda con el proyecto, entra en deshacer y tiene doble toque para restablecer. Aparece en FX > Master, tras High pass.
- Panel de ajustes del master en Mix reordenado: Low pass y High pass en la primera fila; Medios y Resonancia HP en la segunda. La Resonancia LP ya no sale en ese panel (sigue en FX > Master).
- Subidon: el volumen ya no baja ni sube de golpe al mover la barra. El Drive de la barra ya no aumenta el volumen (+16 dB con el valor anterior) y, ademas, mientras mueves la barra el volumen se mide (energia suavizada, comparada con la de justo antes) y se corrige solo, con hasta +18 dB de ayuda. En las pruebas el nivel se queda dentro de 1,2 dB del de antes hasta el 50 % de la barra (5 %: +0,1; 10 %: +0,2; 15 %: +0,6; 20 %: +0,7; 30 %: +1,2; 50 %: -0,8); al 75 % y al 100 % el filtro High pass quita casi todos los graves y la ayuda no alcanza (-5,5 y -8,8 dB). Al soltar vuelve al nivel de antes (-0,1 dB). Drive del Subidon por defecto 55 % -> 30 %.
- Limitador en Mix: el vumetro ENTRADA llega hasta +12 dB (antes se quedaba en 0 dB y no se veia cuanto se pasaba), con una raya en 0 dB, el valor numerico del pico al lado de ENTRADA y la barra en rojo cuando la suma de los canales pasa de 0 dB antes del limitador.
- Limitador rehecho como limitador de verdad: dos barras en Mix. TECHO (de -12 a 0 dBFS, por defecto -1): lo que pase de ahi se atenua, lo que no llega al techo pasa sin cambios. ENTRADA (de 0 a +12 dB, por defecto 0): sube la senal antes de limitar, solo si tu lo pides. Se quita la subida oculta de +2 dB que llevaba el limitador (antes el techo era -2 dBFS y luego subia +2 dB, siempre dentro del recortador final) y el recortador suave final empieza ahora en 0,92 en vez de 0,8. El vumetro ENTRADA muestra tambien la reduccion en dB (RED.). El aviso del pico del master se basa en esa reduccion (naranja mas de 3 dB, rojo mas de 6 dB) y en el recortador final. Los proyectos antiguos se migran con el mismo volumen (un +3,6 dB de antes pasa a Entrada +3,6 dB; un techo bajado pasa a Techo). FX > Master tiene los dos ajustes (Limitador: techo, Limitador: entrada). Nuevo dato lig; limv pasa a 3.
- Para revertir: git revert del commit v2.86.

## v2.87 (2026-10-31) — Claude
- Previsualizacion al compartir el enlace (Open Graph y Twitter Card): nuevo preview.png (1200x630) en la raiz, descripcion y titulo del documento "Pulso Studio · Tu groovebox en el móvil". El unico <title> pasa al <head> (antes estaba suelto en el <body>).
- Texto del pie: "PS-9 · groovebox" -> "Pulso Lab · groovebox". Las copias antiguas de versions/ no se tocan.
- Solo cambia index.html (app.js y styles.css intactos; sube la ?v= para refrescar la cache).
- Para revertir: git revert del commit v2.87.

## v2.88 (2026-10-31) — Claude
- Barra de volumen de escucha dentro de la pantalla LCD (siempre visible): arrastrar sube y baja, tocar el altavoz silencia (y vuelve al mismo nivel), doble toque en la barra vuelve al 100 %. Tocar la barra no cambia la vista de la LCD.
- Es un volumen de escucha, aparte del Master: va despues de la mezcla y solo suena en vivo, asi que el WAV exportado y la grabacion no lo llevan y el proyecto no lo guarda. Se recuerda en el dispositivo (ovol, omute). Curva cuadratica para que el control sea mas fino abajo.
- Para revertir: git revert del commit v2.88.

## v2.89 (2026-10-31) — Claude
- La etiqueta de version pasa justo encima de las letras BPM, junto al 132, alineada a la derecha. Ahora va dentro del bloque del tempo (sigue con class="ver", asi que tools/bump-version.py la actualiza igual).
- Corrige la v2.88: se habia subido la etiqueta pero no el ?v= de app.js y styles.css (quedaban en 2.87 y podian servirse en cache). Ahora las tres coinciden.
- Para revertir: git revert del commit v2.89.

## v2.90 (2026-11-01) — Claude
- Menos chasquidos al apagar un efecto en directo (chorus, filtro, crusher, reverb, delay y compresor): antes se desconectaba al instante, sin esperar a que terminara el fundido de nivel. Ahora espera un poco y despues corta. Al encenderlo, o en el render WAV, conecta ya. Si lo reactivas durante la espera, se cancela la desconexion.
- Nuevo ajuste "Cortes" en Pantalla y audio (3 niveles: Rapido 40 ms, Normal 100 ms, Seguro 250 ms). Mas espera = salida mas limpia; menos = mas riesgo de clics. Es del dispositivo (clave xfade en SAVE), se aplica al momento y no viaja en el .json.
- La reverb usa una semilla fija: suena igual en directo, al recargar y en el WAV exportado (antes la respuesta era aleatoria cada vez).
- Para revertir: git revert del commit v2.90.

## v2.91 (2026-11-01) — Claude
- Sidechain sobre los retornos: el kick tambien baja las colas de reverb y delay. Nuevo mando "Reverb y delay" en la tarjeta Sidechain (por defecto 35 %; a 0 % queda como antes). Usa dos ganancias nuevas entre cada retorno y el master, sin ningun filtro extra, asi que casi no cuesta CPU.
- Nuevo interruptor "Fantasma" en Sidechain: con el kick en mute (o con otro canal en solo) el bombeo sigue sonando. Apagado por defecto, como antes. Util en un breakdown sin bombo.
- Los dos ajustes nuevos (ret, ghost) viajan en el .json dentro de sc; los proyectos antiguos reciben los valores por defecto al cargar.
- Para revertir: git revert del commit v2.91.

## v2.92 (2026-11-01) — Claude
- Al exportar el WAV se calcula su volumen integrado (LUFS, norma ITU BS.1770 / EBU R128: ponderacion K, bloques de 400 ms y puertas -70 y -10 LU) y su pico de muestra. Se muestra bajo el boton, en Proyecto > Exportar audio. Se calcula sobre el audio ya renderizado: no cuesta nada en directo. Verificado con senos de referencia (0, -6 y -20 dB dan 0, -6 y -20 LUFS).
- Pestana EQ: contador "Filtros del EQ: N en total" (cada banda suma 1; los cortes suman pendiente/12: 96 dB/oct = 8). Aviso "Medio" desde 60 y "ALTO" desde 120. Los umbrales son orientativos y no estan medidos en moviles. El EQ de fabrica suma 21.
- No cambia el audio ni el formato de guardado.
- Para revertir: git revert del commit v2.92.

## v2.93 (2026-11-01) — Claude
- Nuevo interruptor "Comp. drive" en la tarjeta Master de FX: compensa el volumen del drive del master y del drive de cada canal, para que el drive aporte saturacion y no volumen. Antes, un drive del 10 % subia la mezcla unos 12 dB y al 50 % unos 16 dB (medido exportando el WAV).
- Con "Comp. drive" encendido el nivel se queda a unos 0-1,4 dB del nivel sin drive (medido en el WAV de la demo), pero los picos bajan 6-8 dB: el sonido es mas denso, no mas fuerte. Para ganar volumen real usa "Limitador: entrada".
- Por defecto va encendido en instalaciones nuevas y APAGADO en proyectos y guardados anteriores (no tienen la clave dcomp), para que sigan sonando igual. La clave dcomp viaja en el .json y en SAVE.
- Nodos nuevos de ganancia tras cada drive (master y 10 canales); el Subidon mantiene su propia compensacion y suma la nueva sin duplicarla. Referencia de la compensacion: seno de 0,12 en el master y de 0,3 en los canales.
- Para revertir: git revert del commit v2.93.

## v3.0 (2026-11-10) — Claude
- Rediseño completo STYLO: el aparato pasa a parecer un instrumento de hardware (chasis metálico oscuro, pantalla de fósforo, teclas retroiluminadas, pads de goma con luz, faders con capuchón metálico, LEDs). Tipografía técnica nueva (Chakra Petch y Share Tech Mono).
- Navegación por módulos en la barra inferior: Groove (secuenciador y pads), Synth (piano roll), Mixer (canales), FX (efectos y ecualizador), Master y Menú (Canción, Proyecto y Aspecto). Mixer, FX, EQ y Master pasan a pantalla completa; el panel fijo Sonido se queda en Groove y Synth con Macro y Canal.
- Módulo Master nuevo: medidores reales de PICO (con retención) y RMS de la salida, placa del master con sus ajustes siempre a la vista, limitador, acceso al EQ del master y exportación de audio (antes en Proyecto).
- Exportar WAV en 16 bits (con dither) o 24 bits. La elección es del dispositivo (clave wbit en SAVE).
- Carátulas: 4 variantes del mismo diseño (Stylo, Acid, Hielo, Rojo 909). Se retiran las 10 antiguas y los estilos Hardware/Ableton; quien tuviera una antigua pasa sola a Stylo.
- Fila de transporte sin desbordes a 360 px.
- No cambia el motor de sonido ni el formato de guardado: proyectos, .json y códigos PS1 anteriores se abren igual. Un panel Sonido guardado en Mix, FX o EQ se abre en Canal.
- Probado en Chromium a 390 y 360 px sin errores de consola: reproducción, mute, efectos, EQ, guardado antiguo, .json, código PS1 y WAV de 16 y 24 bits.
- Revisión antes de publicar: al abrir la app la fila Secuenciador / Pads salía vacía hasta tocar un módulo (corregido); Azar y Borrar ya no se cortan a 320 px; color de la app instalada actualizado. Probado con pantalla táctil emulada (iPhone 13, iPhone SE, Pixel 5 e iPad Mini).
- Para revertir: git revert del commit v3.0.

## v3.1 (2026-11-10) — Claude
- Aspecto: nuevo selector "Fondo (chasis)" con cinco tonos: Negro (el de siempre), Grafito, Azul noche, Gris acero y Plata (claro, con letras oscuras). Va aparte del color de las luces (antes "Carátula", ahora "Luces"), así que se combinan como quieras.
- La pantalla, la rejilla y las ranuras de los faders siguen oscuras en todos los fondos. En los fondos claros, los textos que iban con el color del canal o de las luces pasan al color de letra normal para que se lean.
- El fondo es un ajuste del dispositivo (clave bg en SAVE): se recuerda en el móvil y no viaja en el .json. No cambia el audio ni el formato de guardado.
- Para revertir: git revert del commit v3.1.

## v3.2 (2026-11-11) — Claude
- Equilibrio de la mezcla: clap, hats y stab quedaban entre 17 y 25 dB por debajo del bombo y el fader no daba para subirlos. Ahora salen más fuertes de origen (clap +8 dB, hat y open +10,5 dB, stab +9,5 dB, lead +6 dB). Medido en el WAV de la demo, respecto al pico del bombo: clap de -16,6 a unos -8 dB, hat de -22,8 a unos -12 dB, stab de -25 a unos -16 dB. Los samples propios no cambian.
- Más nivel de salida: +6 dB limpios justo antes del limitador (la mezcla salía con 11 dB sin usar). La demo pasa de -25,0 a -18,9 LUFS y de -11,4 a -5,1 dBFS de pico, sin que el limitador llegue a actuar. El vúmetro ENTRADA del limitador ya cuenta esa ganancia.
- Reverb nueva: caída exponencial real, agudos que se apagan antes y 8 primeras reflexiones distintas a cada lado (antes era ruido con una caída lineal, sin reflexiones). Suena un 60 % más presente con el mismo valor de Mezcla. Sigue usando semilla fija y cuesta lo mismo.
- Estéreo: el stab y el lead reparten sus osciladores desafinados a izquierda y derecha (antes toda la mezcla era prácticamente mono: -57 dB de señal lateral; ahora -31,7 dB en la demo y -7 dB en el stab solo). Siguen sonando bien en mono.
- Chorus: la parte con efecto ya no lleva graves (corte a 170 Hz), así el bombo y el sub se quedan centrados.
- Compresor: se descuenta la ganancia automática del navegador. Antes, encenderlo subía la mezcla unos 5,5 dB; ahora la baja lo que comprime (unos 2,4 dB en la demo) y el nivel se recupera con Ganancia.
- OJO: los proyectos anteriores se abren igual, pero sonarán distinto: más fuertes, con hats, clap y stab más presentes, y más bajos si llevaban el compresor encendido. No cambia el formato de guardado.
- Para revertir: git revert del commit v3.2.

## v3.3 (2026-11-11) — Claude
- Modelos de sonido por batería (Sonido > Canal > "Modelo de sonido"): Kick Clásico, Duro o Largo; Snare Clásico o Rimshot; Hat y Open Metal o Ruido; Tom o Cencerro. El primero de cada lista es el sonido de siempre, así que nada cambia si no lo tocas.
- Cuatro kits nuevos: Hard, Industrial, Minimal y Dub. Los kits ahora también eligen el modelo de cada batería (los antiguos lo dejan en el clásico).
- Doce presets nuevos: Sub (Rumble, Reese, Golpe), Acid (Chillón, Burbuja, Oscuro), Lead (Sirena, Hoover, Campana) y Stab (Techno, Frío, Detroit).
- El modelo es del proyecto: clave md de cada canal, viaja en el .json y en el código PS1. Los proyectos anteriores no la tienen y se abren con el clásico (migración en fixC).
- Medido exportando cada modelo en solo: todos suenan, sin errores, a un nivel parecido al del clásico de su canal. No están escuchados.
- Para revertir: git revert del commit v3.3.

## v3.4 (2026-12-30) — Claude
- Bombo nuevo: los tres modelos de antes (Clásico, Duro y Largo) están rehechos y hay tres más: **Rumble** (cola grave que respira en las semicorcheas, al tempo del proyecto), **Distorsión** (se rompe por arriba y conserva el grave limpio) y **House** (corto y redondo). Un golpe nuevo corta la cola del anterior.
- **Pegada** (Master y FX > Master, 60 % por defecto): compresor de grupo que no reacciona a los graves, saturación suave de picos a 4x y ganancia, justo antes del limitador. A 0 % no toca la señal. Es del proyecto: clave pun en PROJ y SAVE.
- El fader del master ya no lleva una bajada oculta: 0 dB en pantalla son 0 dB, y ese es ahora el valor de fábrica.
- El primer Play ya usa el limitador real. Antes la primera reproducción sonaba con uno de reserva hasta que parabas.
- El WAV exportado empieza justo en el golpe (antes 3,2 ms tarde), así encaja mejor en bucle.
- Medido en el WAV del patrón inicial: de -19,3 a -9,7 LUFS, pico de -5,4 a -1,0 dBFS. A igual volumen, la diferencia entre el golpe y el hueco baja unos 1,4 dB y el pico del golpe unos 4 dB: es el precio del nivel. No está escuchado.
- OJO: los proyectos anteriores se abren igual, pero suenan distintos y mucho más fuertes (migPun: reciben Pegada 60 % menos lo que ya subían con la Entrada del limitador). Los samples propios del bombo no cambian.
- Para revertir: git revert del commit v3.4.

## v3.5 (2026-12-30) — Claude
- Todas las baterías se calculan ahora muestra a muestra, como el bombo: más cuerpo, más aire y sin alias.
- Cada golpe tiene entre 2 y 4 variantes que se van turnando, así que los golpes seguidos ya no son una copia.
- Modelos nuevos: Snare Duro y House; Clap Sala y Seco (los claps ahora son estéreo); Hat Fino y Shaker; Open Ride y Crash; Tom Grave, Conga y Clave. Los que había conservan su sitio en la lista, con sonido rehecho.
- La EQ de fábrica de Snare, Clap y Hat se abre para no apagar las voces nuevas. En los proyectos guardados solo cambia si seguía la de fábrica sin tocar (eqMig).
- Medido: el patrón inicial queda en -9,4 LUFS y pico de -1,0 dBFS. En 16 hats seguidos, el parecido entre golpes es de 0,12 a 0,41 (1 sería una copia). No está escuchado.
- Para revertir: git revert del commit v3.5.

## v3.6 (2026-12-30) — Claude
- ACID tiene motor propio (procesador de audio 'acid'): oscilador sin alias, filtro en escalera de 4 polos con saturación, envolvente, acento y slide continuos. La nota se mantiene hasta la siguiente cuando esta lleva slide, como en una 303.
- Mando nuevo **Distorsión** en ACID (clave ds del canal), además del Drive del canal.
- La resonancia ya no vacía el volumen: entre 0 y 100 % el nivel varía unos 3,5 dB.
- SUB tiene modelos: Clásico, Rumble (late en semicorcheas), Reese, FM y Órgano.
- La EQ de fábrica de SUB cortaba en 145 Hz y habría apagado los bajos nuevos: ahora corta en 900 Hz. En proyectos guardados solo cambia si seguía la de fábrica.
- Los navegadores sin AudioWorklet siguen con el acid anterior. No está escuchado.
- Para revertir: git revert del commit v3.6.

## v3.7 (2026-12-30) — Claude
- STAB y LEAD tienen siete motores a elegir en Modelo de sonido. El primero es el de siempre; los nuevos son FM, Supersaw, Órgano, Piano, Pad y Ruido.
- Los dos primeros mandos cambian de nombre según el motor (por ejemplo Brillo y Relación en FM, Tiradores y Percusión en Órgano).
- STAB permite elegir el acorde: Menor 7, Menor, Mayor, Mayor 7, Menor 9, Sus 4, Quinta o una sola nota.
- Todo viaja con el proyecto (claves md y ct del canal). Los proyectos anteriores siguen con el motor y el acorde de siempre.
- Medido exportando cada motor en solo: todos suenan y sin errores. No está escuchado.
- Para revertir: git revert del commit v3.7.

## v3.8 (2026-12-30) — Claude
- Tarjeta "Sonidos" en Canal: entre 8 y 15 sonidos por instrumento (109 en total), con filtro por estilo (Duro, Acid, Lento, House) y favoritos.
- Tocar un sonido lo pone y lo hace sonar, también con la música en marcha. "Volver al sonido anterior" recupera el que había antes de empezar a probar.
- Sustituye a los presets de Sub, Acid, Stab y Lead, que siguen dentro de la biblioteca.
- Kits nuevos: Techno duro, Bodega, Acid, Lento y House.
- Los favoritos son del dispositivo (clave fav en SAVE).
- Comprobado: los 109 suenan. No están escuchados.
- Para revertir: git revert del commit v3.8.

## v3.9 (2026-12-30) — Claude
- Cada audio cargado se guarda una vez en "Mi biblioteca" y se puede poner en cualquier canal y en cualquier proyecto. Se ve el espacio que ocupa y se puede borrar.
- El proyecto recuerda qué sample lleva cada canal (clave sid) y qué audio lleva cada pista de Canción. Antes los samples eran del móvil y se mezclaban entre proyectos.
- Sub, Acid, Stab y Lead también aceptan samples, y siguen las notas. Límite: de 8 a 30 segundos.
- Los samples y audios que ya hubiera pasan solos a la biblioteca; las claves antiguas no se borran. Un proyecto anterior conserva los samples que estén cargados, como antes.
- Los kits guardan también el modelo de sonido y el filtro.
- La app pide al navegador que no borre estos datos (persist).
- Comprobado: migración, cargar, deshacer y rehacer, usar el mismo en dos canales, recargar la página, abrir otro proyecto y borrar.
- Para revertir: git revert del commit v3.9.

## v3.10 (2026-12-30) — Claude
- **Grabar micro**: hasta 30 s, sin los filtros de voz del sistema. El silencio del principio queda recortado, sin borrarse.
- **Muestrear patrón**: convierte lo que suena (con efectos y master) en un sample que hace bucle exacto. Medido: un compás a 132 BPM dura 1,8182 s y los bordes están a cero.
- Editor en cada canal: inicio, final, semitonos, invertir y bucle, con la forma de onda. No modifica el audio original; los ajustes van en el proyecto (clave sm).
- Comprobado con un micrófono simulado: grabar, muestrear, editar, recargar y exportar WAV. Falta probarlo con el micro de un móvil real.
- Para revertir: git revert del commit v3.10.

## v3.11 (2026-12-30) — Claude
- **Exportar proyecto con sus audios**: un archivo .pulso con el proyecto y los samples y pistas que usa.
- **Copia completa** y **Recuperar copia** (Menú, Proyecto): todos los proyectos, samples, kits y favoritos. Recuperar no borra nada: añade lo que falte y, si un nombre se repite con otro contenido, lo guarda como "(copia)".
- El botón de cargar admite .json y .pulso.
- El límite de proyectos guardados pasa de 30 a 100.
- Comprobado: el proyecto abierto en un navegador limpio exporta el mismo sonido; repetir la copia no duplica nada; un archivo cortado se rechaza sin tocar lo guardado.
- Para revertir: git revert del commit v3.11.

## v3.12 (2026-12-30) — Claude
- Vista nueva en Groove: **Pista**. Un solo canal en 2 filas de 8 pasos (4 si el Acid tiene 32), con la nota, la fuerza y las marcas a la vista. En 360 px cada paso mide unos 41 × 78 px; en la rejilla completa miden 17 × 41.
- Tiene los mismos gestos que la rejilla: tocar, arrastrar para pintar y mantener para cambiar la fuerza.
- La rejilla completa pasa a llamarse "Todo".
- Ninguna letra baja de 10 px. Antes había textos de 7 y 8 px.
- Iconos dibujados a mano en lugar de emojis, que cambiaban de aspecto en cada móvil.
- Las explicaciones largas quedan plegadas detrás de "? Ayuda". Los avisos de estado siguen a la vista.
- Corregido: la versión ya no pisa el tempo en la pantalla y la escala de decibelios no invade el canal de al lado.
- Para revertir: git revert del commit v3.12.

## v3.14 (2026-12-30) — Claude
- **Móvil en horizontal**: módulos en una tira a la izquierda, pantalla, transporte y sonido en una columna, y el secuenciador entero a la derecha. Groove cabe sin scroll en 844 × 390 y en 667 × 375.
- **Ordenador** (desde 1100 px de ancho): secuenciador, mixer con medidores y panel de sonido a la vez, en Groove y en Synth.
- **Atajos de teclado**: espacio, intro, números, flechas, Q-I y A-K para los pasos, Mayús+M/S, Ctrl+C/V/Z, Supr y +/−. La lista está en Menú, Aspecto.
- Las dos distribuciones comparten código, por eso salen en una sola versión.
- Comprobado en 667 × 375, 844 × 390, 1280 × 720 y 1440 × 900, en todos los módulos: sin textos cortados ni errores.
- Para revertir: git revert del commit v3.14.

## v3.15 (2026-12-30) — Claude
- 16 patrones (A a P) en 4 bancos; el botón › pasa al banco siguiente. Un punto marca los que tienen notas.
- Con la música en marcha, el patrón que elijas entra al empezar el compás siguiente; mientras tanto se ve marcado como "en cola". Antes cambiaba a mitad de compás.
- Duplicar copia al primer patrón vacío. Antes pisaba el siguiente.
- En Canción se elige un patrón en una fila de colores y se toca en los compases; "Repartir patrones usados" rellena con los que tengan notas.
- Los proyectos de 4 patrones se abren igual, y si solo se usan 4 se guardan en el formato de siempre. Los vacíos no ocupan.
- Para revertir: git revert del commit v3.15.

## v3.16 (2026-12-30) — Claude
- En **Pista**, mantener un paso abre su editor: fuerza, acento, redoble, slide y los ajustes del canal solo para ese paso (también volumen y panorama).
- Los cambios de filtro, envíos, volumen y panorama duran hasta el siguiente golpe del canal; los del propio sonido, solo ese golpe.
- **Suena**: 1 de cada 2, 1 de cada 4, 25 %, 50 %... por paso.
- **Grabar movimiento**: con la música en marcha, lo que hagas con los mandos de Canal se apunta paso a paso. Al soltar, el mando vuelve a su sitio.
- Un rombo marca los pasos con cambios. Se copian con la pista, se deshacen, se borran con la nota y salen igual en el WAV.
- Drive queda fuera: su curva no se puede cambiar a tiempo dentro de un paso. En el Acid está Distorsión, que sí se puede.
- Se guarda en cada patrón (clave lk).
- Para revertir: git revert del commit v3.16.

## v3.17 (2026-12-30) — Claude
- Vista nueva en Groove: **Directo**. Repetir (1/4 a 1/32), Corte (1/8 y 1/16), Filtro (solo graves o solo agudos), Eco y Freno de cinta. Suenan mientras mantienes el dedo y se pueden combinar con varios.
- En Filtro y Eco, subir o bajar el dedo cambia la cantidad.
- Lo repetido se ajusta a la semicorchea, y al soltar la música sigue donde le toca: el secuenciador nunca se para.
- Debajo, los diez canales para silenciar o devolver con un toque.
- Medido en los 10 botones: en reposo la salida es idéntica a la entrada, 60 ms después de soltar vuelve a ser idéntica (el Eco deja su cola) y no aparecen saltos mayores que los de la propia música.
- No salen en el WAV exportado; sí en la grabación en tiempo real.
- Para revertir: git revert del commit v3.17.

## v4.0 (2026-12-30) — Claude
- **Sin conexión**: después de abrirla una vez con internet, la app se abre y suena sin red (sw.js). Con internet siempre se pide lo último, así que las versiones nuevas llegan igual que antes.
- **MIDI** (Menú, Aspecto): tocar y grabar con un teclado, baterías por el canal 10, Play y Stop, y asignar cualquier mando a cualquier control. En iPhone el navegador no lo permite.
- **Pistas separadas**: un ZIP con un WAV por canal, todos alineados y del mismo largo, con su EQ, envíos y sidechain.
- Contraste corregido en los nombres del Mixer con los fondos Gris acero y Plata, y en la etiqueta TAP.
- Manual rehecho para todo lo nuevo desde la v3.4, con capturas de Pista, Directo, Sonidos, Samples, horizontal y ordenador.
- Comprobado: abrir y reproducir sin red, llegada de una versión nueva con una copia vieja guardada, un teclado MIDI simulado y 7 pistas exportadas del mismo largo. Falta probarlo con un controlador y un móvil reales.
- Para revertir: git revert del commit v4.0.

## v4.1 (2026-12-30) — Claude
- Aspecto nuevo de fábrica: fondo obsidiana, tarjetas con borde de cristal ahumado, textura de aluminio mate y letra JetBrains Mono con números de ancho fijo.
- **Knobs**: los ajustes de Canal, FX, Master, Macros, Subidón y del editor de paso son mandos estriados con anillo de luz. Se arrastran arriba o abajo. Por dentro son los mismos controles, así que doble toque, deshacer, MIDI y cambios por paso siguen igual.
- Faders con ranura y capuchón de aluminio. Medidores de LED por segmentos con el color según el nivel real y raya de pico retenido en cada canal.
- Osciloscopio con retícula y trazo con halo; espectro por bloques en violeta con guías de frecuencia. Ocupan todo el ancho de la pantalla. El área del EQ también pasa a violeta.
- Colores de canal nuevos: baterías cálidas desde ámbar y sintes fríos, con LEAD en cian. Directo se enciende en ámbar.
- Luces y fondos anteriores siguen en Aspecto. Quien tenía el aspecto de fábrica pasa al nuevo una sola vez; una elección propia se respeta (clave v41 en SAVE).
- Comprobado: seis tamaños de pantalla sin textos cortados, contraste de 4,5:1 en las 30 combinaciones y consumo parecido al de la v4.0.
- El sonido no cambia.
- Para revertir: git revert del commit v4.1.

## v4.2 (2026-12-30) — Claude
- **Pad XY**: filtro y eco con un dedo. A la izquierda quita agudos, a la derecha quita graves, en el centro queda limpio y hacia arriba añade eco. Se lee la frecuencia y la cantidad.
- Se combina con los botones de efectos y, como ellos, solo suena mientras mantienes el dedo. Con teclado se maneja con las flechas.
- Los botones de Directo son algo más bajos para que quepa todo en la pantalla.
- Medido: en el centro la salida es idéntica a la entrada, y 60 ms después de soltar vuelve a serlo (el eco deja su cola).
- Para revertir: git revert del commit v4.2.

## v4.3 (2026-12-30) — Claude
- **Diseño**, en Menú → Aspecto: Obsidiana (de fábrica) o Clásico, el aspecto de la v4.0 con barras deslizantes. Cambia al momento, sin parar la música.
- Los proyectos, los samples y el sonido son los mismos. Cada diseño recuerda sus luces y su fondo. La elección se guarda en el dispositivo (claves ui y look en SAVE).
- El pad XY de Directo está en los dos.
- Arreglado: el botón Deshacer se encendía al cambiar un ajuste del dispositivo, aunque no hubiera nada que deshacer.
- Arreglado: título de las pistas de audio poco legible sobre los fondos Gris acero y Plata.
- Comprobado: el Clásico tiene los mismos estilos que la v4.0 en las 12 vistas y cuatro tamaños de pantalla.
- Para revertir: git revert del commit v4.3.

## v4.4 (2026-12-30) — Claude
- La cabecera ocupa menos y sus botones son más grandes: Stop, Play, deshacer, rehacer y tempo. La rejilla gana altura y ya no se repite el tempo.
- **Herramientas**, junto a los patrones en Groove y Synth: Azar, Borrar pista, copiar, pegar, largo, Swing, Humanizar, Escucha, Escenario y Pantalla. Azar y Borrar ya no están pegados a Play. El panel sigue abierto mientras eliges pista o patrón.
- Swing y Humanizar salen de Master y de FX → Master. Los mandos MIDI que tuvieran asignados se conservan.
- El volumen de escucha se ve también con el móvil tumbado.
- Los avisos largos de la pantallita se leen enteros.
- Arreglado en ordenador: después de pulsar un botón con el ratón, Espacio podía repetir ese botón en vez de hacer Play o Pausa.
- Corregido en el manual: el Subidón es una barra que se desliza a la derecha, no un knob como decía la v4.1.
- Para revertir: git revert del commit v4.4.

## v4.5 (2026-12-30) — Claude
- **Pads** mucho más grandes: seis baterías en tres columnas y cuatro sintes debajo. En modo Notas también llenan la pantalla.
- **Directo** entra entero en la pantalla, con los canales a la vista y sin desplazar. Tumbado, los efectos van a la izquierda y el pad XY a la derecha.
- **M y S** más grandes en la rejilla: de 21×17 a 26×32 px en un móvil de 390 px. En Pista hay botones **Silenciar** y **Solo** a lo ancho.
- **Pista** y el piano roll de **Synth** crecen hasta llenar el hueco que quedaba vacío.
- Para revertir: git revert del commit v4.5.

## v4.6 (2026-12-30) — Claude
- **Toca el nombre de un canal en el Mixer** y se abre debajo su sonido, sus envíos a Reverb y Delay y su EQ, sin salir del Mixer. El canal elegido se marca con su color.
- Nueva pestaña **EQ** en el panel Sonido: el ecualizador del canal a mano también en Groove y Synth. El del master y el bypass general siguen en FX → Ecualizador.
- **Mixer** más grande: los faders llenan la pantalla. Tumbado se ven los diez canales en una fila, y en ordenador el panel va al lado.
- Arreglado: dar a Play encendía Deshacer sin que hubieras cambiado nada.
- Arreglado: en ordenador, los medidores de Groove no se movían hasta cambiar de módulo.
- Para revertir: git revert del commit v4.6.

## v4.7 (2026-12-30) — Claude
- **FX** se queda solo con los efectos, en tres filas: **Envíos** (Reverb, Delay), **Color** (Chorus, Filtro, Crush) y **Dinámica** (Sidechain, Compresor). La gráfica de cada efecto es más grande.
- **Master** va por orden: medidores, **Tono**, **Dinámica** y limitador. Cada ajuste está en un solo sitio.
- **Tono** tiene una gráfica con lo que hacen juntos los filtros, los medios y el brillo.
- **Resonancia LP** y «Comp. drive» estaban solo en FX y pasan a Master. «Comp. drive» se llama ahora **Drive sin subir volumen**.
- Las asignaciones MIDI de los mandos que había en FX → Master pasan solas a su sitio nuevo.
- Para revertir: git revert del commit v4.7.

## v4.8 (2026-12-30) — Claude
- **Canción** empieza por el arreglo, en bloques de 8 compases que caben en el móvil sin desplazar de lado. Cada casilla dibuja las notas de su patrón y los compases iguales seguidos salen unidos. Las filas de audio aparecen al cargar un audio. Debajo quedan Patrones y cadena, y Pistas de audio.
- **Proyecto** reúne todo lo de exportar: audio (WAV, pistas separadas y grabar en vivo), archivo del proyecto, enlace, código y copia de seguridad. Master tiene un botón que lleva allí.
- Exportar audio dice qué va a salir (patrón, cadena o canción) y cuánto dura.
- **Ajustes** es el nuevo nombre de Aspecto: aspecto, pantalla y audio, MIDI, manual y atajos.
- Arreglado: con Cadena, una vuelta exportaba solo el primer patrón. Ahora son todos, con un máximo de 32 compases.
- Arreglado: el cursor de la canción no se marcaba en el primer compás.
- Para revertir: git revert del commit v4.8.

## v4.9 (2026-12-30) — Claude
- **Ordenador:** los módulos pasan de la barra de abajo a una barra a la izquierda, que no tapa nada. El secuenciador, los pads y la canción aprovechan todo el alto.
- **FX en ordenador:** los siete efectos a la vista, cada uno con su gráfica y sus mandos.
- **Ecualizador:** en horizontal y en ordenador la curva ocupa toda la altura, con canales y bandas al lado.
- **Móvil tumbado:** FX, Ecualizador, Master y Menú usan la columna que quedaba vacía bajo el transporte.
- Los atajos de teclado salen abiertos en Ajustes al usar un ordenador.
- Arreglado: la marca de 20k del ecualizador salía cortada.
- Arreglado: en modo escenario, el botón Salir tapaba mandos en horizontal y en ordenador. Ahora va a la izquierda.
- En vertical no cambia nada más.
- Para revertir: git revert del commit v4.9.

## v4.10 (2026-12-30) — Claude
- **Menú → Ritmos**, pantalla nueva: 8 temas completos de 32 compases y 16 loops de techno, acid, house, trance, drum & bass, electro, breakbeat, UK garage y trap. Un toque lo carga y lo toca; otro lo para. Cada tema enseña su arreglo en colores y por dónde va.
- Cada ritmo trae sus sonidos, mezcla, efectos y arreglo, y se edita como cualquier proyecto.
- Lo que tuvieras cambiado se guarda antes en Proyecto, con un aviso. Deshacer también lo recupera.
- En la primera visita, la pantallita avisa de los temas y Menú se abre en Ritmos.
- Los datos están en un archivo nuevo, `ritmos.js`, con el formato explicado al principio.
- Para revertir: git revert del commit v4.10.

## v4.11 (2026-12-30) — Claude
- La barrita para subir y bajar el panel Sonido pasa de 14 a 20 px, con la raya más grande y 8 px más de zona invisible por encima.
- También se arrastra desde la fila de botones (Sonido, Macro, Canal, EQ): un toque los pulsa, deslizar el dedo mueve el panel.
- Arrastrado hasta abajo, el panel se cierra. Al reabrirlo recupera la altura que tenía.
- En vertical, el panel tiene aspecto de cajón aparte: esquinas redondeadas, borde y fondo con el color de las luces, y más sombra. En los dos diseños.
- Para revertir: git revert del commit v4.11.

## Manual (2026-10-31) — Claude
- Manual actualizado a la v2.86: capturas nuevas de todas las pantallas (390x844 a doble resolucion) y secciones nuevas o reescritas de Transporte (Stop, Pausa, Azar que muta), Pads (Bateria y Notas), Piano roll, Mix (Limitador con Techo y Entrada, Master tumbado), FX, EQ y Consejos.
- Galeria de vistas justo despues del indice: 12 miniaturas rotuladas (Crear: Secuenciador, Modos de paso, Pads Bateria, Pads Notas, Piano roll melodico y de bateria; Panel Sonido: Macro, Canal, Mix, Mix con master desplegado, FX y EQ). Cada una lleva a su seccion. En GitHub se ve como tabla y en manual.html como cuadricula de 2 o 3 columnas.
- Nuevo tools/capturas-manual.js: regenera las capturas del manual con Chrome sin pantalla (instrucciones al principio del archivo).
